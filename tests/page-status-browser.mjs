import {chromium} from '@playwright/test';import assert from 'node:assert/strict';import {mkdir} from 'node:fs/promises';import {pathToFileURL,fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));const base=process.env.DESIGNPEDIA_TEST_URL||pathToFileURL(root+'index.html').href;
const browser=await chromium.launch({channel:'chrome',headless:true});const page=await browser.newPage({viewport:{width:1440,height:1000}});const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
await mkdir(root+'test-results',{recursive:true});
const open=async(route,title)=>{await page.goto(base+'#/'+route);await page.locator('main h1').filter({hasText:title}).waitFor();};
try{
  await open('','Explore the ideas');
  const {notices,types,dates,articles}=await page.evaluate(()=>({notices:window.DesignpediaStatus.notices,types:window.DesignpediaStatus.types,dates:window.DesignpediaDates,articles:window.Designpedia.articles.map(({slug,title})=>({slug,title}))}));
  const flagged=articles.filter(a=>notices[a.slug]);
  assert.equal(await page.locator('.page-badge').count(),flagged.length);
  for(const {slug,title} of articles){
    await open('patterns/'+slug,title);
    assert.equal(await page.locator('.page-updated time').count(),dates[slug]?1:0,slug);
    if(dates[slug])assert.equal(await page.locator('.page-updated time').getAttribute('datetime'),dates[slug]);
    assert.equal(await page.locator('.page-notice').count(),notices[slug]?1:0,slug);
    if(notices[slug]){const text=await page.locator('.page-notice').textContent();assert.ok(text.includes(types[notices[slug][0]].label)&&text.includes(notices[slug][1]),slug);}
  }
  if(flagged.length){
    await open('patterns/'+flagged[0].slug,flagged[0].title);
    await page.screenshot({path:root+'test-results/page-notice.png'});
    await page.getByRole('link',{name:'All pages that need work'}).click();
    await page.getByRole('heading',{name:'Pages that need work',level:1}).waitFor();
  }else await open('needs-work','Pages that need work');
  assert.equal(await page.locator('.pattern-card').count(),flagged.length);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await page.screenshot({path:root+'test-results/needs-work.png',fullPage:true});
  assert.deepEqual(errors,[]);
  console.log('Page status checks passed.');
}finally{await browser.close();}
