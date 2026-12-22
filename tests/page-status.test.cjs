const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const context={window:{}};
const files=[...fs.readFileSync(path.join(root,'index.html'),'utf8').matchAll(/<script src="\.\/([^"]+)"/g)].map(m=>m[1]).filter(file=>/content\.js$|collections-data|page-|^icons/.test(file));
for(const file of files)vm.runInNewContext(fs.readFileSync(path.join(root,file),'utf8'),context);
const {Designpedia:{articles},DesignpediaStatus:{types,notices,readable},DesignpediaDates:dates,DesignpediaIcons:icons}=context.window;
test('every notice names a real page, a known status, and what is missing',()=>{
  for(const [slug,[type,note]] of Object.entries(notices)){
    assert.ok(articles.some(a=>a.slug===slug),slug+' has a notice but no page');
    assert.ok(types[type],slug+' has an unknown status: '+type);assert.match(note,/\S.*\.$/,slug);
  }
  Object.values(types).forEach(({glyph})=>assert.ok(icons[glyph],glyph));
});
test('update dates are real calendar days, and undated pages are reported',t=>{
  for(const [slug,date] of Object.entries(dates))assert.equal(new Date(date+'T00:00:00Z').toISOString().slice(0,10),date,slug);
  assert.equal(readable('2026-01-09'),'9 January 2026');
  const undated=articles.filter(a=>!dates[a.slug]).map(a=>a.slug);
  if(undated.length)t.diagnostic('No update date yet, run "npm run dates": '+undated.join(', '));
});
