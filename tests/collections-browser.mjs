import {chromium} from '@playwright/test';import assert from 'node:assert/strict';import {mkdir} from 'node:fs/promises';import {pathToFileURL,fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));const base=process.env.DESIGNPEDIA_TEST_URL||pathToFileURL(root+'index.html').href;
const browser=await chromium.launch({channel:'chrome',headless:true});const page=await browser.newPage({viewport:{width:1440,height:1000}});const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
await mkdir(root+'test-results',{recursive:true});
const lists={'design-inspiration':'inspiration','design-awards':'awards','design-schools':'schools','assets-and-mockups':'assets'};
async function visit(slug){await page.goto(base+'#/patterns/'+slug);await page.locator('main h1').waitFor();}
async function noOverflow(label){assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),label+' overflows');}
const set=(key,option)=>page.locator(`[data-set="${key}"][data-option="${option}"]`).click();
const shown=()=>page.locator('[data-item]:visible').count();
try{
  for(const width of [1440,390,320]){
    await page.setViewportSize({width,height:1000});
    for(const [slug,list] of Object.entries(lists)){
      await visit(slug);await page.locator('.directory-demo').waitFor();
      const items=await page.evaluate(name=>window.DesignpediaCollections[name],list);
      assert.equal(await shown(),items.length);await noOverflow(slug+width);
      if(width!==320)await page.screenshot({path:`${root}test-results/collection-${slug}-${width}.png`,fullPage:true});
      for(const key of await page.locator('[data-set]').evaluateAll(es=>[...new Set(es.map(e=>e.dataset.set))])){
        for(const option of await page.locator(`[data-set="${key}"]`).evaluateAll(es=>es.map(e=>e.dataset.option))){
          await set(key,option);const expected=items.filter(i=>option==='all'||[].concat(i[key]).includes(option)).length;
          assert.ok(expected>0,`${slug} ${key} ${option} is never empty`);assert.equal(await shown(),expected);
          assert.ok((await page.locator('[data-directory-count]').textContent()).startsWith(expected+' of '+items.length));
        }
        await set(key,'all');
      }
    }
    await page.goto(base+'#/topics/'+encodeURIComponent('Inspiration & references'));await page.getByRole('heading',{name:'Inspiration & references',exact:true,level:1}).waitFor();
    assert.equal(await page.locator('.directory-preview,.directory-pictures').count(),4);await noOverflow('topic'+width);
    if(width!==320)await page.screenshot({path:`${root}test-results/collection-topic-${width}.png`,fullPage:true});
  }
  await page.setViewportSize({width:1440,height:1000});await page.mouse.move(0,0);
  await visit('design-inspiration');const playing=()=>page.locator('.example-media video').evaluateAll(videos=>videos.filter(v=>!v.paused).length);
  for(const item of await page.evaluate(()=>window.DesignpediaCollections.inspiration)){
    const caption=page.locator(`[data-item="${item.id}"] figcaption`);assert.equal(await caption.isVisible(),true);assert.ok((await caption.textContent()).includes(item.media.credit),item.id);
    assert.equal(await caption.locator('.example-credit a').first().getAttribute('href'),item.url);
  }
  assert.equal(await playing(),0);const toggles=page.locator('[data-preview]');
  await toggles.nth(0).focus();await page.keyboard.press('Enter');await page.waitForFunction(()=>document.querySelector('.example-media video').currentTime>0);assert.equal(await playing(),1);
  if(await toggles.count()>1){await toggles.nth(1).focus();await page.keyboard.press('Enter');await page.waitForFunction(()=>document.querySelectorAll('.example-media video')[1].currentTime>0);assert.equal(await playing(),1);}
  await page.keyboard.press('Enter');assert.equal(await playing(),0);
  await visit('design-awards');assert.equal(await page.locator('.award-cover svg').count(),await page.locator('[data-item]').count());
  await visit('design-schools');await set('region','online');await set('levels','master');assert.equal(await shown(),0);assert.equal(await page.locator('.directory-empty').isVisible(),true);
  await visit('segmented-timelines');assert.equal(await page.locator('#good-examples').locator('h3').getByRole('link',{name:/Histography/}).count(),1);assert.equal(await page.locator('#good-examples .example-credit a').getAttribute('href'),'https://histography.io/');
  await visit('tabs');assert.equal(await page.locator('#good-examples').count(),0);
  assert.deepEqual(errors,[]);console.log('PASS: four reference collections, filters, empty state and good-example links on desktop and phone.');
}finally{await browser.close();}
