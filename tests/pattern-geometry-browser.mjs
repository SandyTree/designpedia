import {chromium} from '@playwright/test';import assert from 'node:assert/strict';import {mkdir} from 'node:fs/promises';import {pathToFileURL,fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));const base=process.env.DESIGNPEDIA_TEST_URL||pathToFileURL(root+'index.html').href;
const browser=await chromium.launch({channel:'chrome',headless:true});const page=await browser.newPage({viewport:{width:1440,height:1000}});const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
await mkdir(root+'test-results',{recursive:true});
const slugs=['symmetry-types','repeat-patterns','stripe-free-scatter','star-patterns','knotwork','spirals','golden-section','projection-types','depth-cues','figure-and-ground','composition-guides'];
async function visit(slug){await page.goto(base+'#/patterns/'+slug);await page.locator('.pattern-demo').waitFor();}
async function noOverflow(label){assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),label+' overflows');}
const set=(key,option)=>page.locator(`[data-set="${key}"][data-option="${option}"]`).click();
const slide=(key,value)=>page.locator(`[data-range="${key}"]`).evaluate((el,v)=>{el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));},value);
const reading=()=>page.locator('[data-reading]').textContent();
const clean=async label=>assert.ok(!/undefined|NaN|Infinity/.test(await page.locator('.pattern-demo').innerHTML()),label);
try{
  for(const width of [1440,390,320]){
    await page.setViewportSize({width,height:1000});
    for(const slug of slugs){
      await visit(slug);await noOverflow(slug+'/'+width);await clean(slug);
      for(const button of await page.locator('[data-set],[data-cue],[data-cues]').all()){await button.click();await clean(slug+' '+await button.textContent());assert.ok((await reading()).length>10);await noOverflow(slug+'/'+await button.textContent()+'/'+width);}
      for(const input of await page.locator('[data-range]').all()){const key=await input.getAttribute('data-range');for(const end of ['min','max']){await slide(key,await input.getAttribute(end));await clean(slug+' '+key+' '+end);}}
      assert.ok(await page.locator('#recommended-reading a[href="#/patterns/reading-designa"]').count());
    }
    await page.goto(base+'#/patterns/reading-designa');await page.locator('.reading-cover img').evaluate(el=>el.decode());assert.equal(await page.locator('#chapters h3').count(),7);assert.equal(await page.locator('#covered-here li').count(),slugs.length);await noOverflow('reading/'+width);
    for(const topic of ['Pattern & geometry','Drawing & depth']){await page.goto(base+'#/topics/'+encodeURIComponent(topic));await page.getByRole('heading',{name:topic,exact:true,level:1}).waitFor();await noOverflow(topic+'/'+width);}
  }
  await page.setViewportSize({width:1440,height:1000});
  await visit('stripe-free-scatter');assert.match(await reading(),/Upright stripes/);await set('plan','diagonal');assert.match(await reading(),/Diagonal/);await set('plan','scatter');assert.match(await reading(),/Even scatter/);await page.locator('[data-cell="1"]').click();assert.match(await reading(),/Upright stripes/);assert.equal(await page.locator('[data-cell][aria-pressed=true]').count(),6);
  /* A plain plait on a five-by-three grid is one strand, because five and three share no factor. */
  await visit('knotwork');assert.match(await reading(),/One endless strand/);await set('start','chain');assert.match(await reading(),/One endless strand/);await set('start','ring');assert.match(await reading(),/3 separate strands/);
  await set('start','plait');await page.locator('[data-cross="5,2"]').focus();await page.keyboard.press('Enter');assert.match(await reading(),/1 break\./);assert.equal(await page.evaluate(()=>document.activeElement.dataset.cross),'5,2');await page.keyboard.press('Enter');await page.keyboard.press('Enter');assert.match(await reading(),/No breaks yet/);
  await visit('golden-section');await slide('cut','61.8');assert.match(await reading(),/That is the golden section/);await slide('cut','55');assert.match(await reading(),/to the right/);await slide('cut','68');assert.match(await reading(),/to the left/);
  await visit('depth-cues');await page.locator('[data-cue="haze"]').click();assert.equal(await page.locator('[data-cue][aria-pressed=true]').count(),1);await page.locator('[data-cues=""]').click();assert.equal(await page.locator('[data-cue][aria-pressed=true]').count(),0);
  await visit('spirals');assert.ok(await page.locator('[data-range="angle"]').isVisible());await set('kind','even');assert.ok(!await page.locator('[data-range="angle"]').isVisible());
  assert.deepEqual(errors,[]);console.log('PASS: eleven pattern, depth, and proportion demos and the Designa reading page on desktop and phone.');
}finally{await browser.close();}
