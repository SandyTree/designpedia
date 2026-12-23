import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import {pathToFileURL,fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const base=process.env.DESIGNPEDIA_TEST_URL||pathToFileURL(root+'index.html').href;
const browser=await chromium.launch({channel:'chrome',headless:true});
const page=await browser.newPage({viewport:{width:1440,height:1000}});const errors=[];
page.on('pageerror',error=>errors.push(error.message));
page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});
const slugs=['user-journeys','personas','moodboards','scenarios','projections','rapid-prototyping','iterative-design','comprehension-testing','hypotheses','assumptions','validation','assumption-mapping'];
async function visit(slug){await page.goto(base+'#/patterns/'+slug);await page.locator('.method-demo,.concept-diagram').waitFor();}
async function noOverflow(label){assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),label+' page overflow');}
try{
  await page.goto(base+'#/');await page.locator('.collection-links').waitFor();
  for(const [collection,count] of [['Patterns',27],['Methods & techniques',111],['Processes',8],['Glossary',29],['Readings',15],['Resources',5]]){
    await page.locator('.collection-links').getByRole('link',{name:collection,exact:true}).click();
    await page.waitForURL('**#/collections/'+encodeURIComponent(collection));
    await page.getByRole('heading',{name:collection,exact:true,level:1}).waitFor();
    assert.equal(await page.locator('.pattern-card').count(),count,collection);if(collection==='Methods & techniques')assert.equal(await page.locator('.technique-preview').count(),count);
  }
  for(const width of [1440,390,320]){
    await page.setViewportSize({width,height:1000});
    for(const slug of slugs){
      await visit(slug);await noOverflow(slug+'/'+width);
      assert.equal(await page.locator('.article-glyph svg[data-icon-set="hugeicons"]').count(),['assumptions','hypotheses','validation'].includes(slug)?0:1);
      assert.ok(await page.locator('a.source-pill[data-jump]').count()>0);
      if(['assumptions','hypotheses','validation'].includes(slug)){
        assert.equal(await page.locator('.concept-flow li').count(),4);assert.equal(await page.locator('.concept-flow h3 a').count(),4);assert.equal(await page.locator('.reading-recommendations article').count(),3);assert.equal(await page.locator('[data-method-variant],#method-note').count(),0);assert.ok((await page.locator('#psychology').textContent()).includes('Confirmation bias'));
        if(slug==='assumptions'&&width!==390)await page.screenshot({path:root+'test-results/glossary-'+width+'.png',fullPage:true});
      }else if(!['projections','assumption-mapping'].includes(slug)){
        const buttons=page.locator('[data-method-variant]');
        const ids=await buttons.evaluateAll(es=>es.map(e=>e.dataset.methodVariant));
        for(const id of ids){await page.locator(`[data-method-variant="${id}"]`).click();assert.equal(await page.locator('.method-example').getAttribute('data-method-example'),id);await noOverflow(slug+'/'+id+'/'+width);}
        await page.locator('#method-note').fill('<script>untrusted note</script>');
        await buttons.first().click();await buttons.last().click();
        assert.equal(await page.locator('#method-note').inputValue(),'<script>untrusted note</script>');
        assert.equal(await page.locator('.method-example script').count(),0);
        if(slug==='comprehension-testing'){
          assert.equal(await page.locator('.method-rubric').getAttribute('open'),null);
          await page.locator('.method-rubric summary').focus();await page.keyboard.press('Enter');
          assert.equal(await page.locator('.method-rubric').evaluate(el=>el.open),true);
        }
        await page.locator('[data-method-reset]').click();assert.equal(await page.locator('#method-note').inputValue(),'');
      }
    }
  }
  await page.goto(base+'#/topics/Evaluation%20%26%20learning');await page.locator('.topic-section').first().waitFor();
  assert.deepEqual(await page.locator('.topic-section-title').allTextContents(),['Techniques','Glossary']);
  assert.equal(await page.locator('.topic-section[aria-label="Glossary"] .pattern-card').count(),3);
  await page.screenshot({path:root+'test-results/evaluation-topic.png',fullPage:true});
  await visit('assumptions');await page.locator('.concept-flow').getByRole('link',{name:'Validation',exact:true}).click();await page.waitForURL('**#/patterns/validation');await page.getByRole('heading',{name:'Validation',level:1,exact:true}).waitFor();
  assert.equal(await page.locator('.concept-flow a[aria-current="page"]').textContent(),'Validation');
  await page.locator('.concept-flow').getByRole('link',{name:'Iteration',exact:true}).click();await page.waitForURL('**#/patterns/iterative-design');await page.locator('.method-demo').waitFor();
  await visit('projections');
  async function range(id,value){await page.locator('#'+id).evaluate((el,value)=>{el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}));},String(value));}
  assert.ok((await page.locator('#projection-result').textContent()).includes('130 places'));
  await range('projection-growth',30);await range('projection-months',6);
  assert.ok((await page.locator('#projection-result').textContent()).includes('280 places'));
  assert.equal(await page.locator('#projection-table tr').count(),7);
  await range('projection-growth',-10);assert.ok((await page.locator('#projection-result').textContent()).includes('40 places'));
  await page.locator('[data-method-reset]').click();assert.equal(await page.locator('#projection-growth').inputValue(),'10');
  await visit('assumption-mapping');await range('mapping-impact',90);await range('mapping-uncertainty',90);
  assert.ok((await page.locator('#mapping-result').textContent()).includes('investigating early'));
  await page.locator('#mapped-assumption').selectOption('1');await range('mapping-impact',10);await range('mapping-uncertainty',10);
  assert.ok((await page.locator('#mapping-result').textContent()).includes('Lower impact and lower uncertainty'));
  await page.locator('#mapped-assumption').selectOption('0');assert.equal(await page.locator('#mapping-impact').inputValue(),'90');
  await page.locator('[data-method-reset]').click();assert.equal(await page.locator('#mapping-impact').inputValue(),'80');
  await page.locator('#mapping-impact').focus();await page.keyboard.press('ArrowRight');assert.equal(await page.locator('#mapping-impact').inputValue(),'85');
  await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:root+'test-results/method-map-phone.png',fullPage:true});
  await page.setViewportSize({width:1440,height:1000});await visit('moodboards');
  await page.locator('[data-method-variant="bold"]').click();await page.screenshot({path:root+'test-results/method-moodboard-desktop.png',fullPage:true});
  await page.getByRole('button',{name:'Find an entry'}).click();await page.getByRole('searchbox').fill('assumption mapping');
  assert.ok((await page.locator('.search-results,.search-result').allTextContents()).join(' ').includes('Assumption mapping'));
  assert.deepEqual(errors,[]);
  console.log('PASS: all 12 method and glossary entries at desktop, 390px and 320px; collections, variants, notes, reset, comprehension rubric, projection calculations, assumption positions, keyboard and search.');
}finally{await browser.close();}
