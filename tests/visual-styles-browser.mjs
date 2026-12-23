import {chromium} from '@playwright/test';import assert from 'node:assert/strict';import {mkdir} from 'node:fs/promises';import {pathToFileURL,fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));const base=process.env.DESIGNPEDIA_TEST_URL||pathToFileURL(root+'index.html').href;
const browser=await chromium.launch({channel:'chrome',headless:true});const page=await browser.newPage({viewport:{width:1440,height:1000}});const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});page.on('requestfailed',r=>errors.push('failed '+r.url()));
await mkdir(root+'test-results',{recursive:true});
const slugs=['icon-types','illustration-styles','game-icon-conventions'];
async function visit(slug){await page.goto(base+'#/patterns/'+slug);await page.locator('.pattern-demo').waitFor();}
async function noOverflow(label){assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),label+' overflows');}
const set=(key,option)=>page.locator(`[data-set="${key}"][data-option="${option}"]`).click();
const slide=(key,value)=>page.locator(`[data-range="${key}"]`).evaluate((el,v)=>{el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));},String(value));
try{
  for(const width of [1440,390,320]){
    await page.setViewportSize({width,height:1000});
    for(const slug of slugs){
      await visit(slug);await noOverflow(slug+'/'+width);
      for(const button of await page.locator('[data-set]').all()){
        if(!await button.isVisible())continue;
        await button.click();assert.equal(await button.getAttribute('aria-pressed'),'true');
        const key=await button.getAttribute('data-set');assert.equal(await page.locator(`[data-set="${key}"][aria-pressed="true"]`).count(),1);
        await noOverflow(slug+'/'+await button.textContent()+'/'+width);
      }
      assert.ok(await page.locator('.pattern-demo img').evaluateAll(images=>images.every(i=>i.complete&&i.naturalWidth>0)),slug+' has a missing picture');
    }
    for(const topic of ['Icons','Illustration & aesthetics','Game design']){await page.goto(base+'#/topics/'+encodeURIComponent(topic));await page.getByRole('heading',{name:topic,exact:true,level:1}).waitFor();await noOverflow(topic+width);}
  }
  await page.setViewportSize({width:1440,height:1000});
  await visit('icon-types');assert.equal(await page.locator('.type-tile:visible').count(),12);await set('family','depth');assert.equal(await page.locator('.type-tile:visible').count(),5);
  await set('family','all');await slide('size',16);assert.equal(Math.round((await page.locator('.type-stage img').first().boundingBox()).width),16);
  await set('type','glass');assert.equal(await page.locator('.style-detail h3').textContent(),'Glass');assert.equal(await page.locator('.size-strip .too-small').count(),3);
  await visit('illustration-styles');assert.equal(await page.locator('.style-pin').count(),18);
  const boxes=await page.locator('.style-pin').evaluateAll(pins=>pins.map(p=>{const r=p.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom,p.textContent];}));
  const plane=await page.locator('.style-plane').boundingBox();
  boxes.forEach((a,i)=>{assert.ok(a[0]>=plane.x-1&&a[2]<=plane.x+plane.width+1&&a[1]>=plane.y-1&&a[3]<=plane.y+plane.height+1,a[4]+' leaves the map');boxes.slice(i+1).forEach(b=>assert.ok(a[2]<=b[0]+1||b[2]<=a[0]+1||a[3]<=b[1]+1||b[3]<=a[1]+1,a[4]+' covers '+b[4]));});
  await set('group','time');assert.equal(await page.locator('.style-pin.dimmed').count(),10);await set('view','gallery');assert.equal(await page.locator('.style-pin:visible').count(),8);
  await set('style','art-deco');assert.equal(await page.locator('.style-detail h3').textContent(),'Art Deco');assert.ok((await page.locator('.style-source a').getAttribute('href')).includes('tate.org.uk'));
  await visit('game-icon-conventions');assert.equal(await page.locator('.hud-row .status-icon').count(),6);await set('effect','heal');assert.equal(await page.locator('[data-hud-kind]').textContent(),'Helps you');assert.equal(await page.locator('[data-output="stacks"]').textContent(),'4');
  await slide('stacks',7);assert.equal(await page.locator('.status-icon.large b').textContent(),'7');await slide('stacks',1);assert.equal(await page.locator('.status-icon.large b').count(),0);
  assert.equal(await page.locator('.ai-label').count(),2);assert.ok((await page.locator('.case-credit').textContent()).includes('ChatGPT'));
  assert.deepEqual(errors,[]);console.log('PASS: icon types, illustration map and game icon conventions on desktop and phone.');
}finally{await browser.close();}
