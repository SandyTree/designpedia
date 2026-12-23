import {chromium} from '@playwright/test';import assert from 'node:assert/strict';import {mkdir} from 'node:fs/promises';import {pathToFileURL,fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));const base=process.env.DESIGNPEDIA_TEST_URL||pathToFileURL(root+'index.html').href;
const browser=await chromium.launch({channel:'chrome',headless:true});const page=await browser.newPage({viewport:{width:1440,height:1000}});const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
await mkdir(root+'test-results',{recursive:true});
const slugs=['icon-recipe','faded-text-preview','countdown-chips','overlapping-portraits','breadcrumbs','layout-types','comic-page-layouts','panel-transitions','comic-lettering','icon-library'];
async function visit(slug){await page.goto(base+'#/patterns/'+slug);await page.locator('.pattern-demo').first().waitFor();}
async function noOverflow(label){assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),label+' overflows');}
const set=(key,option)=>page.locator(`[data-set="${key}"][data-option="${option}"]`).click();
const slide=(key,value)=>page.locator(`[data-range="${key}"]`).evaluate((el,v)=>{el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));},String(value));
try{
  for(const width of [1440,390,320]){
    await page.setViewportSize({width,height:1000});
    for(const slug of slugs){
      await visit(slug);await noOverflow(slug+'/'+width);
      for(const button of await page.locator('[data-set]').all()){
        await button.click();assert.equal(await button.getAttribute('aria-pressed'),'true');
        const key=await button.getAttribute('data-set');assert.equal(await page.locator(`[data-set="${key}"][aria-pressed="true"]`).count(),1);
        await noOverflow(slug+'/'+await button.textContent()+'/'+width);
      }
      await visit('icon-recipe');await visit(slug);
      if(width!==320)await page.screenshot({path:`${root}test-results/pattern-${slug}-${width}.png`,fullPage:true});
    }
    for(const topic of ['Layout','Comics & sequential art','Icons']){await page.goto(base+'#/topics/'+encodeURIComponent(topic));await page.getByRole('heading',{name:topic,exact:true,level:1}).waitFor();await noOverflow(topic+width);}
  }
  await page.setViewportSize({width:1440,height:1000});
  await visit('faded-text-preview');const text=page.locator('#fade-text'),toggle=page.locator('[data-fade-toggle]');
  const closed=(await text.boundingBox()).height;await toggle.focus();await page.keyboard.press('Enter');
  assert.equal(await toggle.getAttribute('aria-expanded'),'true');assert.ok((await text.boundingBox()).height>closed);
  await set('cue','ellipsis');assert.equal(await toggle.getAttribute('aria-expanded'),'false');
  await visit('countdown-chips');await page.locator('[data-chip-pause]').click();const held=await page.locator('[data-chip="call"] strong').textContent();
  await page.waitForTimeout(1600);assert.equal(await page.locator('[data-chip="call"] strong').textContent(),held,'Pause holds the time');
  await page.locator('[data-chip-pause]').click();await page.locator('[data-chip="call"].finished').waitFor({timeout:15000});assert.equal(await page.locator('[data-chip="call"] strong').textContent(),'Now');
  assert.equal(await page.locator('#announcement').textContent(),'The call starts now.');
  await page.locator('[data-chip-restart]').click();assert.equal(await page.locator('.count-chip.finished').count(),0);
  await visit('overlapping-portraits');await slide('size',12);assert.equal(await page.locator('.portrait-more').textContent(),'+8');
  await page.locator('[data-people]').click();assert.equal(await page.locator('#portrait-list li').count(),12);await slide('size',5);assert.equal(await page.locator('.portrait-more').count(),0);
  await visit('breadcrumbs');assert.equal(await page.locator('.crumb-trail li').count(),6);await set('mode','collapsed');assert.equal(await page.locator('.crumb-trail li').count(),4);
  await page.locator('[data-crumb-open]').click();assert.equal(await page.locator('.crumb-trail li').count(),6);
  await page.locator('[data-level="2"]').click();assert.equal(await page.locator('.crumb-title').textContent(),'Coast');assert.equal(await page.locator('.crumb-trail [aria-current="page"]').textContent(),'Coast');
  await page.locator('[data-crumb-reset]').click();assert.equal(await page.locator('.crumb-title').textContent(),'Oystercatcher');
  await visit('layout-types');const names=await page.locator('.layout-caption').allTextContents();
  for(const layout of ['grid','lead','bento','masonry','film','zigzag','diagonal','collage','orbit']){
    await set('layout',layout);assert.deepEqual(await page.locator('.layout-caption').allTextContents(),names,'Source order is stable');
    const boxes=await page.locator('.layout-stage>li').evaluateAll(es=>es.map(e=>{const r=e.getBoundingClientRect();return [r.width,r.height];}));assert.ok(boxes.every(([w,h])=>w>60&&h>60),layout+' '+JSON.stringify(boxes));
  }
  await visit('comic-page-layouts');const first=async()=>Number(await page.locator('.comic-stage>svg>svg').first().getAttribute('x'));
  assert.ok(await first()<100);await set('direction','rtl');assert.ok(await first()>100,'Manga order starts on the right');
  await set('path','off');assert.equal(await page.locator('.comic-stage polyline').count(),0);
  await visit('panel-transitions');await page.locator('[data-gap]').click();assert.equal(await page.locator('#gap-note').isVisible(),true);await set('type','scene');assert.equal(await page.locator('#gap-note').isVisible(),false);
  await visit('comic-lettering');await page.locator('[data-line]').fill('<b>hi</b> & bye');assert.equal(await page.locator('.letter-stage b').count(),0);assert.ok((await page.locator('.letter-stage>svg').getAttribute('aria-label')).includes('<b>hi</b> & bye'));
  await visit('icon-library');assert.equal(await page.locator('[data-library]:visible').count(),10);await set('credit','yes');assert.equal(await page.locator('[data-library]:visible').count(),1);
  await set('credit','all');await set('idea',3);assert.equal(await page.locator('[data-idea]:visible').count(),8);assert.equal(await page.locator('.own-icons').count(),await page.evaluate(()=>window.DesignpediaMyIcons.length?1:0));
  assert.deepEqual(errors,[]);console.log('PASS: ten pattern and resource demos on desktop and phone, including layouts, comic reading direction, countdown, breadcrumbs and icon filters.');
}finally{await browser.close();}
