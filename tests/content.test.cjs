const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const context = {window:{}};
vm.runInNewContext(fs.readFileSync(require('node:path').join(__dirname,'../content.js'),'utf8'), context);
const {articles, variants, createDays} = context.window.Designpedia;
test('the illustrative quarter contains every date once, with valid values',()=>{
  const days=createDays();
  assert.equal(days.length,90);assert.equal(days[0].date,'2026-01-01');assert.equal(days.at(-1).date,'2026-03-31');
  assert.equal(new Set(days.map(d=>d.date)).size,90);
  days.forEach((day,index)=>{assert.equal(day.date,new Date(Date.UTC(2026,0,index+1)).toISOString().slice(0,10));assert.ok(Number.isInteger(day.value)&&day.value>=0&&day.value<=4);});
  days[0].value=99;assert.notEqual(createDays()[0].value,99);
});
test('article links and section identifiers resolve without duplicate entries',()=>{
  assert.equal(new Set(articles.map(a=>a.slug)).size,articles.length);
  articles.forEach(article=>{
    assert.ok(article.sources.length>0);
    assert.equal(new Set(article.sections.map(s=>s.id)).size,article.sections.length);
    article.related.forEach(slug=>assert.ok(articles.some(a=>a.slug===slug),slug));
    article.sources.forEach(([,url])=>assert.equal(new URL(url).protocol,'https:'));
  });
  assert.equal(variants.length,6);assert.equal(new Set(variants.map(v=>v.id)).size,6);
});
