import {chromium} from '@playwright/test';import assert from 'node:assert/strict';import {pathToFileURL,fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));const base=process.env.DESIGNPEDIA_TEST_URL||pathToFileURL(root+'index.html').href;
const browser=await chromium.launch({channel:'chrome',headless:true});const page=await browser.newPage({viewport:{width:1440,height:1000}});const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
async function visit(slug){await page.goto(base+'#/patterns/'+slug);await page.locator('main h1').waitFor();}
async function noOverflow(label){assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),label+' overflows');}
try{
  for(const width of [1440,390,320]){
    await page.setViewportSize({width,height:1000});
    await page.goto(base+'#/collections/Glossary');await page.locator('.glossary-preview').first().waitFor();
    assert.equal(await page.locator('.glossary-preview').count(),3);assert.equal(await page.locator('.photo-card~.pattern-title .pattern-glyph').count(),0);
    for(const img of await page.locator('.glossary-preview').all()){await img.scrollIntoViewIfNeeded();await img.evaluate(el=>el.decode());assert.equal(await img.evaluate(el=>el.complete&&el.naturalWidth>0),true);}
    await noOverflow('Glossary '+width);
    for(const slug of ['futures-cone','futures-wheel','futures-triangle']){
      await visit(slug);await page.locator('.futures-demo').waitFor();
      const ids=await page.locator('[data-future-choice]').evaluateAll(es=>es.map(e=>e.dataset.futureChoice));
      for(const id of ids){await page.locator(`[data-future-choice="${id}"]`).click();assert.equal(await page.locator(`[data-future-choice="${id}"]`).getAttribute('aria-pressed'),'true');await noOverflow(slug+'/'+width);}
      if(slug==='futures-cone'){
        await page.locator('#show-preferable').uncheck();assert.equal(await page.locator('#preferable-overlay').isVisible(),false);
        await page.locator('[data-futures-reset]').click();assert.equal(await page.locator('#show-preferable').isChecked(),true);assert.equal(await page.locator('[data-future-choice="possible"]').getAttribute('aria-pressed'),'true');
      }
    }
    await visit('assumptions');await page.locator('.venn-diagram').waitFor();assert.ok((await page.locator('.venn-diagram').textContent()).includes('Assumption vs observation'));
    await page.locator('.glossary-photo img').evaluate(el=>el.decode());assert.equal(await page.locator('.glossary-photo img').evaluate(el=>el.complete&&el.naturalWidth>0),true);await noOverflow('Venn '+width);
    await page.locator('#recommended-reading a').filter({hasText:'Testing Business Ideas'}).click();await page.waitForURL('**#/patterns/reading-testing-business-ideas');await page.locator('.reading-overview').waitFor();
    assert.equal(await page.locator('.reading-original').getAttribute('target'),'_blank');await noOverflow('Reading '+width);
  }
  await page.setViewportSize({width:1440,height:1000});await page.goto(base+'#/collections/Readings');await page.getByRole('heading',{name:'Readings',exact:true,level:1}).waitFor();
  assert.equal(await page.locator('.pattern-card').count(),15);assert.equal(await page.locator('.reading-cover-preview').count(),15);const readingLinks=await page.locator('.pattern-card').evaluateAll(es=>es.map(e=>e.getAttribute('href')));
  for(const href of readingLinks){await page.goto(base+href);await page.locator('.reading-overview').waitFor();await page.locator('.reading-cover img').evaluate(el=>el.decode());assert.ok(await page.locator('#read-with li').count()>=3);assert.equal(await page.locator('.method-demo,.futures-demo').count(),0);await noOverflow('Reading desktop');}
  await visit('iterative-design');await page.locator('.film-example').waitFor();
  assert.equal(await page.locator('.film-player iframe').count(),0,'Video loads only after deliberate play');
  await page.locator('.film-play img').evaluate(el=>el.decode());
  await page.route('https://www.youtube-nocookie.com/**',route=>route.fulfill({contentType:'text/html',body:'<title>Embed test</title><p>Player placeholder for navigation test.</p>'}));
  await page.locator('[data-film-play]').click();assert.ok((await page.locator('.film-player iframe').getAttribute('src')).includes('jFQUE_6Zhn0'));
  await page.locator('[data-film-choice="learning-to-fly"]').click();assert.equal(await page.locator('.film-player iframe').count(),0);
  assert.equal(await page.locator('.film-original').getAttribute('href'),'https://www.youtube.com/watch?v=ZDyEERuK31Y');
  await page.locator('[data-film-play]').click();assert.ok((await page.locator('.film-player iframe').getAttribute('src')).includes('ZDyEERuK31Y'));
  await page.locator('[data-film-choice="new-tail"]').click();await page.screenshot({path:root+'test-results/iteration-film-desktop.png',fullPage:true});
  for(const width of [390,320]){await page.setViewportSize({width,height:1000});await noOverflow('Film '+width);await page.locator('.film-play img').evaluate(el=>el.decode());}
  await page.setViewportSize({width:1440,height:1000});await page.goto(base+'#/collections/Readings');await page.locator('.reading-cover-preview').first().waitFor();for(const img of await page.locator('.reading-cover-preview').all()){await img.scrollIntoViewIfNeeded();await img.evaluate(el=>el.decode());}await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:root+'test-results/reading-cover-gallery.png',fullPage:true});
  await visit('futures-cone');await page.screenshot({path:root+'test-results/futures-cone-desktop.png',fullPage:true});
  await page.goto(base+'#/collections/Glossary');await page.locator('.glossary-preview').first().waitFor();await page.screenshot({path:root+'test-results/glossary-photo-cards.png',fullPage:true});
  await page.setViewportSize({width:390,height:1000});await visit('assumptions');await page.locator('.venn-diagram').waitFor();await page.screenshot({path:root+'test-results/assumption-venn-phone.png',fullPage:true});
  assert.deepEqual(errors,[]);console.log('PASS: futures interactions, preferable overlay/reset, glossary photographs, Venn, all nine reading pages and local recommendations across desktop and phone.');
}finally{await browser.close();}
