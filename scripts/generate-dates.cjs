/* Write page-dates.js: the day each page's own content last changed, read from Git history.
   A page's content is its article data, its reference list, and its example where the example belongs to that page alone. */
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');
const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8',maxBuffer:1<<28,stdio:['ignore','pipe','ignore']});
if(git('rev-parse','--is-shallow-repository').trim()==='true')throw new Error('This clone has no full history. Run "git fetch --unshallow" first.');

const ownFile={heatmap:'calendar.js',streaks:'streaks.js',timeline:'timeline.js',citations:'citations.js'};
/* Changes to these alone do not make a page newer for its reader. */
const ignored=new Set(['related','aliases','glyph','category','collection']);

function snapshot(read){
  const html=read('index.html');if(!html)return new Map();
  const context=vm.createContext({window:{}});
  for(const [,file] of html.matchAll(/<script src="\.\/([^"]+)"/g)){
    if(['app.js','page-dates.js','page-status.js'].includes(file))continue;
    try{vm.runInContext(read(file)||'',context);}catch{/* Demo code that needs a browser. */}
  }
  const {Designpedia,DesignpediaPatternDemos,DesignpediaCollections}=context.window;
  return new Map((Designpedia?.articles||[]).map(article=>[article.slug,JSON.stringify([
    Object.entries(article).filter(([key])=>!ignored.has(key)).sort(([a],[b])=>a<b?-1:1),
    article.list?DesignpediaCollections?.[article.list]:null,
    String(DesignpediaPatternDemos?.demos?.[article.slug]||''),
    ownFile[article.kind]?read(ownFile[article.kind]):null
  ])]));
}
const snapshots=new Map();
const blobs=new Map();
const at=commit=>{
  if(!snapshots.has(commit)){
    const files=new Map(git('ls-tree',commit).trim().split('\n').map(line=>{const [info,name]=line.split('\t');return [name,info.split(' ')[2]];}));
    snapshots.set(commit,snapshot(file=>{
      const id=files.get(file);if(!id)return null;
      if(!blobs.has(id))blobs.set(id,git('cat-file','blob',id));
      return blobs.get(id);
    }));
  }
  return snapshots.get(commit);
};
const today=new Date();
const local=[today.getFullYear(),today.getMonth()+1,today.getDate()].map(n=>String(n).padStart(2,'0')).join('-');
const current=snapshot(file=>{try{return fs.readFileSync(path.join(root,file),'utf8');}catch{return null;}});
if(!current.size)throw new Error('No articles found.');
const dates={};
const record=(slug,date)=>{if(!dates[slug]||date>dates[slug])dates[slug]=date;};
for(const [slug,content] of current)if(at('HEAD').get(slug)!==content)record(slug,local);
/* A merge only counts when its result differs from every parent. */
for(const line of git('log','--format=%H|%cs|%P','HEAD').trim().split('\n')){
  const [commit,date,parents]=line.split('|');
  const before=parents.split(' ').filter(Boolean).map(at);
  for(const [slug,content] of at(commit))if(current.has(slug)&&before.every(parent=>parent.get(slug)!==content))record(slug,date);
}
const lines=Object.keys(dates).sort().map(slug=>`  '${slug}':'${dates[slug]}'`);
fs.writeFileSync(path.join(root,'page-dates.js'),'/* Written by `npm run dates` from Git history. Do not edit by hand. */\nwindow.DesignpediaDates={\n'+lines.join(',\n')+'\n};\n');
console.log(`Dated ${lines.length} pages.`);
