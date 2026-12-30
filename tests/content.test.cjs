const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const context = {window:{}};
vm.runInNewContext(fs.readFileSync(require('node:path').join(__dirname,'../content.js'),'utf8'), context);
vm.runInNewContext(fs.readFileSync(require('node:path').join(__dirname,'../methods-content.js'),'utf8'), context);
for(const file of ['futures-content.js','readings-content.js','patterns-content.js','visual-styles-content.js','games-content.js','comics-content.js','pattern-geometry-content.js','collections-data.js','collections-content.js','experiments-content.js','wiki-patterns-content.js','people-content.js','playbook-content.js','playbook-more-content.js','reflective-content.js','technique-links.js'])vm.runInNewContext(fs.readFileSync(require('node:path').join(__dirname,'../'+file),'utf8'),context);
const {articles, heatmapOptions, createDays, summarizeStreaks, timelineStages, timelineProgress} = context.window.Designpedia;
test('the illustrative year contains every date once, with valid values',()=>{
  const days=createDays();
  assert.equal(days.length,365);assert.equal(days[0].date,'2026-01-01');assert.equal(days.at(-1).date,'2026-12-31');
  assert.equal(new Set(days.map(d=>d.date)).size,365);
  days.forEach((day,index)=>{assert.equal(day.date,new Date(Date.UTC(2026,0,index+1)).toISOString().slice(0,10));assert.ok(Number.isInteger(day.value)&&day.value>=0&&day.value<=4);});
  days[0].value=99;assert.notEqual(createDays()[0].value,99);
});
test('individual timeline activities accumulate independently with separate mandatory totals',()=>{
  const done=new Set();let progress=timelineProgress(done);
  assert.equal(progress.completed,0);assert.equal(progress.mandatoryTotal,12);
  done.add('foundations/introduction');progress=timelineProgress(done);
  assert.equal(progress.completed,3);assert.equal(progress.phases[0].completed,3);
  done.add('foundations/core-concepts');progress=timelineProgress(done);
  assert.equal(progress.phases[0].completed,6);assert.equal(progress.mandatoryCompleted,6);
  done.add('foundations/discussion');progress=timelineProgress(done);
  assert.equal(progress.completed,8);assert.equal(progress.mandatoryCompleted,6);
  done.delete('foundations/introduction');progress=timelineProgress(done);
  assert.equal(progress.phases[0].completed,5);assert.equal(progress.mandatoryCompleted,3);
  timelineStages.forEach(stage=>stage.parts.forEach(part=>{assert.equal(typeof part.required,'boolean');assert.ok(part.id);}));
});
test('article links and section identifiers resolve without duplicate entries',()=>{
  assert.equal(new Set(articles.map(a=>a.slug)).size,articles.length);
  articles.forEach(article=>{
    assert.ok(article.sources.length>0);
    assert.equal(new Set(article.sections.map(s=>s.id)).size,article.sections.length);
    article.related.forEach(slug=>assert.ok(articles.some(a=>a.slug===slug),slug));
    article.sources.forEach(([,url])=>assert.equal(new URL(url).protocol,'https:'));
    assert.ok(article.glyph);
    article.sections.forEach(section=>[...Object.values(section.paragraphRefs||{}),...Object.values(section.bulletRefs||{})].flat().forEach(number=>assert.ok(article.sources[number-1],'Unresolved citation '+number)));
  });
  assert.equal(Object.values(heatmapOptions).reduce((n,options)=>n*options.length,1),27);
});
test('streaks distinguish current, longest, breaks, and missing calendar dates',()=>{
  const records=[1,1,0,1,1,1,0,1,1,1,1,0,1,1].map((value,i)=>({date:`2026-01-${String(i+1).padStart(2,'0')}`,value}));
  let stats=summarizeStreaks(records);assert.equal(stats.current,2);assert.equal(stats.longest,4);
  records[11].value=1;stats=summarizeStreaks(records);assert.equal(stats.current,7);assert.equal(stats.longest,7);
  records[13].value=0;assert.equal(summarizeStreaks(records).current,0);
  stats=summarizeStreaks([{date:'2026-01-01',value:1},{date:'2026-01-03',value:1}]);assert.equal(stats.current,1);assert.equal(stats.longest,1);
  assert.equal(summarizeStreaks([]).current,0);
});
test('timeline subdivisions reconcile to their parents and the course total',()=>{
  assert.equal(new Set(timelineStages.map(stage=>stage.id)).size,timelineStages.length);
  assert.equal(timelineStages.reduce((sum,stage)=>sum+stage.hours,0),17);
  timelineStages.forEach(stage=>{
    assert.ok(stage.hours>0);
    assert.equal(stage.parts.reduce((sum,part)=>sum+part.hours,0),stage.hours);
    stage.parts.forEach(part=>assert.ok(part.hours>0));
  });
});

test('methods have complete, linked entries and honest example metadata',()=>{
  const entries=articles.filter(a=>['method','concept'].includes(a.kind));assert.equal(entries.length,12);
  entries.forEach(a=>{assert.ok(a.collection);assert.ok(a.entryType);assert.ok(a.sections.some(s=>s.id==='limits'));assert.equal(a.checked,'11 December 2026');if(a.kind==='concept'){assert.equal(a.collection,'Glossary');assert.equal(a.variants,undefined);}else if(!['projections','assumption-mapping'].includes(a.slug)){assert.equal(a.variants.length,3);assert.equal(new Set(a.variants.map(v=>v[0])).size,3);}});
});

test('futures, reading pages, recommendations and photographs resolve',()=>{
 assert.equal(articles.filter(a=>a.kind==='futures').length,3);assert.equal(articles.filter(a=>a.kind==='reading').length,15);
 for(const a of articles){if(a.readings)for(const r of a.readings)assert.ok(articles.some(item=>item.slug===r.slug&&item.kind==='reading'));if(a.kind==='concept'){assert.ok(a.photo.author&&a.photo.url&&a.photo.license);assert.ok(fs.existsSync(require('node:path').join(__dirname,'../',a.photo.src)));}}
});

test('each reading uses an authentic publication visual or says that it is our own illustration',()=>{for(const a of articles.filter(a=>a.kind==='reading')){assert.ok(a.visual.alt&&a.visual.caption&&a.visual.url);if(a.visual.original)assert.match(a.visual.caption,/illustration, not the book/);assert.ok(fs.existsSync(require('node:path').join(__dirname,'../',a.visual.src)));}const iteration=articles.find(a=>a.slug==='iterative-design');assert.ok(iteration.sections.some(s=>s.film));assert.equal(iteration.sources.filter(s=>s[1].includes('youtube.com')).length,2);});

test('pattern entries have complete sections, demos and icon data',()=>{
  const entries=articles.filter(a=>a.kind==='pattern');assert.equal(entries.length,85);
  const demoSource=['pattern-demos.js','visual-styles-demos.js','games-demos.js','layout-demos.js','comics-demos.js','pattern-geometry-demos.js','icon-library.js','wiki-demos.js','playbook-demos.js','playbook-more-demos.js','reflective-demos.js'].map(file=>fs.readFileSync(require('node:path').join(__dirname,'../'+file),'utf8')).join('\n');
  entries.forEach(a=>{assert.deepEqual(Array.from(a.sections,s=>s.id),['overview','when-to-use','decisions','accessibility']);assert.ok(demoSource.includes(`demos['${a.slug}']`)||demoSource.includes(`demos.${a.slug}`),a.slug);assert.match(a.checked,/^(2[23]|30) December 2026$/);});
  for(const file of ['icon-sets.js','my-icons.js'])vm.runInNewContext(fs.readFileSync(require('node:path').join(__dirname,'../'+file),'utf8'),context);
  const {ideas,sets}=context.window.DesignpediaIconSets;assert.equal(ideas.length,10);assert.equal(Object.keys(sets).length,8);
  Object.values(sets).forEach(set=>{assert.equal(set.length,10);set.forEach(([attrs,body])=>{assert.ok(attrs.includes('viewBox'));assert.ok(!/<script|\son\w+=/i.test(body));});});
  context.window.DesignpediaMyIcons.forEach(p=>{assert.ok(p.project);p.icons.forEach(i=>assert.ok(i.name&&i.viewBox&&i.body));});
});

test('people models have complete sections, demos and sketches, and the map covers each one once',()=>{
  const entries=articles.filter(a=>a.kind==='people');assert.equal(entries.length,31);
  const demoSource=fs.readFileSync(require('node:path').join(__dirname,'../people-demos.js'),'utf8');
  entries.forEach(a=>{
    assert.deepEqual(Array.from(a.sections,s=>s.id),['overview','when-to-use','decisions','limits']);assert.equal(a.collection,'Glossary');
    assert.ok(demoSource.includes(`demos['${a.slug}']`)||demoSource.includes(`demos.${a.slug}=`),a.slug+' has no demo');
    assert.ok(new RegExp(`^    '?${a.slug}'?:`,'m').test(demoSource),a.slug+' has no sketch');
    assert.ok(!a.related.includes(a.slug),a.slug);
  });
  const {bands,problems}=context.window.DesignpediaPeople;const mapped=bands.flatMap(([,,slugs])=>Array.from(slugs));
  assert.deepEqual([...mapped].sort(),Array.from(entries,a=>a.slug).filter(slug=>slug!=='people-map').sort());
  Object.values(problems).forEach(([,matches])=>Object.keys(matches).forEach(slug=>assert.ok(mapped.includes(slug),slug)));
});

test('reference collections are complete, sourced and linked to real entries',()=>{
  const lists=context.window.DesignpediaCollections;const pages=articles.filter(a=>a.kind==='directory');
  assert.deepEqual(Array.from(pages,a=>a.list).sort(),Object.keys(lists).sort());
  const allowed={inspiration:{},awards:{students:['yes','no','unclear'],field:['broad','product','communication','digital']},schools:{region:['norway','nordic','europe','world','online'],levels:['bachelor','master','course']},assets:{type:['mockups','photos','art','illustration','type','3d'],credit:['no','yes','check']}};
  for(const [name,items] of Object.entries(lists)){
    assert.equal(new Set(items.map(i=>i.id)).size,items.length);
    items.forEach(item=>{
      assert.ok(item.name&&(item.text||item.look),item.id);
      for(const url of [item.url,item.source])assert.equal(new URL(url).protocol,'https:');
      for(const [key,values] of Object.entries(allowed[name]))for(const value of [].concat(item[key]))assert.ok(values.includes(value),item.id+' '+key);
      (item.shows||[]).forEach(slug=>assert.ok(articles.some(a=>a.slug===slug),slug));
    });
  }
});

test('experiments have complete test cards, drawings, page citations and honest scope',()=>{
  vm.runInNewContext(fs.readFileSync(require('node:path').join(__dirname,'../experiments.js'),'utf8'),context);
  const {families,evidenceKinds,times}=context.window.DesignpediaExperiments;const {drawn,preview,groups}=context.window.DesignpediaExperimentDemos;
  const experiments=articles.filter(a=>a.kind==='experiment');const tools=articles.filter(a=>['experiment-tool','experiment-picker','experiment-map'].includes(a.kind));
  assert.equal(experiments.length,44);assert.equal(tools.length,15);
  assert.deepEqual([...drawn].sort(),[...experiments,...tools].map(a=>a.slug).sort());
  experiments.forEach(a=>{assert.ok(families[a.family]&&evidenceKinds[a.evidence]&&times[a.time],a.slug);assert.match(a.lenses,/^D?F?V?$/);assert.ok(a.lenses);assert.equal(a.card.length,4);assert.ok(a.card.every(Boolean));assert.ok(!a.related.includes(a.slug),a.slug);assert.match(a.sources[0][0],/pp?\. \d+/);});
  tools.filter(a=>a.kind==='experiment-tool').forEach(a=>{assert.equal(a.variants.length,3);assert.equal(new Set(a.variants.map(v=>v[0])).size,3);});
  [...experiments,...tools].forEach(a=>{assert.ok(a.sections.some(s=>s.id==='limits'));assert.ok(!/undefined|NaN/.test(preview(a)));assert.equal(new Set(a.related).size,a.related.length,a.slug);});
  const category=articles.filter(a=>a.category==='Experiments');assert.equal(groups(category).flatMap(([,items])=>Array.from(items)).length,category.length);
});

test('inspiration previews and award covers exist and are credited',()=>{
  const path=require('node:path');const root=path.join(__dirname,'..');const sandbox={window:{}};
  vm.runInNewContext(fs.readFileSync(path.join(root,'covers.js'),'utf8'),sandbox);const covers=sandbox.window.DesignpediaCovers;
  const {inspiration,awards}=context.window.DesignpediaCollections;const credits=fs.readFileSync(path.join(root,'MEDIA_CREDITS.md'),'utf8');
  for(const item of inspiration){
    assert.ok(item.media.alt&&item.media.credit&&item.media.taken,item.id);
    assert.ok(['clip','image'].includes(item.media.type),item.id);
    for(const type of item.media.type==='clip'?['jpg','mp4']:['jpg'])assert.ok(fs.existsSync(path.join(root,'assets/inspiration',item.id+'.'+type)),item.id+'.'+type);
    assert.ok(credits.includes('`'+item.id+(item.media.type==='clip'?'.mp4`':'.jpg`')),item.id+' is credited');
  }
  for(const award of awards){assert.ok(award.brief.where,award.id);assert.ok(covers.has(award.id),award.id);}
});

test('technique links are unique, explained and join real entries, and every experiment is connected',()=>{
  const {links,leadsTo,leadUpTo}=context.window.DesignpediaTechniqueLinks;
  const slugs=new Set(articles.map(a=>a.slug));
  assert.equal(new Set(links.map(l=>l.from+'>'+l.to)).size,links.length);
  assert.equal(new Set(links.map(l=>l.why)).size,links.length);
  links.forEach(l=>{assert.ok(slugs.has(l.from)&&slugs.has(l.to)&&l.from!==l.to,l.from+'>'+l.to);assert.match(l.why,/[.?]$/);});
  articles.filter(a=>a.kind==='experiment').forEach(a=>{assert.ok(leadsTo(a.slug).length,a.slug);});
  assert.equal(articles.filter(a=>a.kind==='experiment'&&!leadUpTo(a.slug).length).map(a=>a.slug).join(),'expert-stakeholder-interviews');
  articles.find(a=>a.slug==='experiment-sequences').routes.forEach(([,,steps])=>steps.forEach(slug=>assert.ok(articles.some(a=>a.slug===slug&&a.kind==='experiment'),slug)));
});

test('reading pages list documented ideas, and no two entries share a title',()=>{
  vm.runInNewContext(fs.readFileSync(require('node:path').join(__dirname,'../reading-coverage.js'),'utf8'),context);
  const {entriesOf,covers}=context.window.DesignpediaReadingCoverage;
  for(const reading of articles.filter(a=>a.kind==='reading')){
    const entries=entriesOf(reading);assert.ok(entries.length||covers[reading.slug]?.basis,reading.slug);
    entries.forEach(e=>assert.ok(e.article&&e.article.kind!=='reading',reading.slug));
  }
  assert.ok(entriesOf(articles.find(a=>a.slug==='reading-testing-business-ideas')).length>=64);
  const key=title=>title.toLowerCase().replace(/[^a-z0-9]/g,'');
  assert.equal(new Set(articles.map(a=>key(a.title))).size,articles.length,'Two entries have the same title');
});
