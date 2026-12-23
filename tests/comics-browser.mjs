import {chromium} from '@playwright/test';import assert from 'node:assert/strict';import {mkdir} from 'node:fs/promises';import {pathToFileURL,fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));const base=process.env.DESIGNPEDIA_TEST_URL||pathToFileURL(root+'index.html').href;
const browser=await chromium.launch({channel:'chrome',headless:true});const page=await browser.newPage({viewport:{width:1440,height:1000}});const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
await mkdir(root+'test-results',{recursive:true});
const slugs=['iconic-abstraction','pictorial-vocabulary','masking-effect','panel-economy','panel-transitions','panel-time','still-motion','expressive-line','visual-symbols','word-picture-combinations','colour-in-comics','six-steps'];
async function visit(slug){await page.goto(base+'#/patterns/'+slug);await page.locator('.pattern-demo').first().waitFor();}
async function noOverflow(label){assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),label+' overflows');}
const set=(key,option)=>page.locator(`[data-set="${key}"][data-option="${option}"]`).click();
const reading=()=>page.locator('[data-reading]').textContent();
try{
  for(const width of [1440,390,320]){
    await page.setViewportSize({width,height:1000});
    for(const slug of slugs){
      await visit(slug);await noOverflow(slug+'/'+width);
      for(const button of await page.locator('[data-set]').all()){
        await button.click();assert.equal(await button.getAttribute('aria-pressed'),'true');
        assert.ok(!/undefined|NaN/.test((await page.locator('.pattern-demo').allInnerTexts()).join()+(await page.locator('.pattern-demo').last().innerHTML())),slug+' '+await button.textContent());
        assert.ok((await reading()).length>10);await noOverflow(slug+'/'+await button.textContent()+'/'+width);
      }
      assert.ok(await page.locator('#recommended-reading a[href="#/patterns/reading-understanding-comics"]').count());
      await visit(slug==='iconic-abstraction'?'panel-time':'iconic-abstraction');await visit(slug);
      if(width!==320)await page.screenshot({path:`${root}test-results/comics-${slug}-${width}.png`,fullPage:true});
    }
    await page.goto(base+'#/patterns/reading-understanding-comics');await page.locator('.reading-cover img').evaluate(el=>el.decode());assert.equal(await page.locator('#chapters h3').count(),9);await noOverflow('reading/'+width);
    await page.goto(base+'#/topics/'+encodeURIComponent('Comics & sequential art'));await page.getByRole('heading',{name:'Comics & sequential art',exact:true,level:1}).waitFor();await noOverflow('topic/'+width);
  }
  await page.setViewportSize({width:1440,height:1000});
  await visit('panel-economy');for(const [cut,count] of [['eight',8],['five',5],['three',3],['two',2]]){await set('cut',cut);assert.equal(await page.locator('.economy-stage li').count(),count);}
  await page.goto(base+'#/patterns/transition-chart');await page.waitForURL('**#/patterns/panel-transitions');assert.equal(await page.locator('.pattern-demo').count(),2);
  await page.evaluate(()=>localStorage.setItem('designpedia.saved','["transition-chart","panel-transitions"]'));await page.goto(base+'#/saved');await page.reload();await page.waitForSelector('.pattern-card');assert.equal(await page.locator('.pattern-card').count(),1);await page.evaluate(()=>localStorage.clear());
  await visit('panel-transitions');const total=async()=>(await page.locator('.tally strong').allTextContents()).map(Number);
  assert.deepEqual(await total(),[0,3,1,1,0,0]);await page.locator('[data-gap-type="0"]').selectOption('non');assert.deepEqual(await total(),[0,2,1,1,0,1]);await set('strip','mood');assert.deepEqual(await total(),[1,0,0,0,4,0]);
  await visit('visual-symbols');const steam=await reading();await set('subject','fish');assert.notEqual(await reading(),steam);
  await visit('word-picture-combinations');await set('combo','inter');const both=await reading();await set('view','words');assert.notEqual(await reading(),both);assert.ok(!(await page.locator('[data-scene] svg').getAttribute('aria-label')).includes('cake'));
  await visit('six-steps');assert.ok((await page.locator('.steps-list li').first().textContent()).startsWith('1.'));await set('order','meet');assert.ok((await page.locator('.steps-list li').first().textContent()).startsWith('6.'));
  await visit('colour-in-comics');await set('view','grey');assert.equal(await page.locator('[data-scene]').getAttribute('data-view'),'grey');
  assert.deepEqual(errors,[]);console.log('PASS: twelve comics technique demos and the reading page on desktop and phone.');
}finally{await browser.close();}
