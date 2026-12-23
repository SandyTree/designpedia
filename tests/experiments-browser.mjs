import {chromium} from '@playwright/test';import assert from 'node:assert/strict';import {mkdir} from 'node:fs/promises';import {pathToFileURL,fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));const base=process.env.DESIGNPEDIA_TEST_URL||pathToFileURL(root+'index.html').href;
const browser=await chromium.launch({channel:'chrome',headless:true});const page=await browser.newPage({viewport:{width:1440,height:1000}});const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
await mkdir(root+'test-results',{recursive:true});
async function visit(slug){await page.goto(base+'#/patterns/'+slug);await page.waitForFunction(slug=>document.querySelector('main h1')?.textContent===window.Designpedia.articles.find(a=>a.slug===slug).title,slug);}
async function noOverflow(label){assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),label+' overflows');}
try{
  await page.goto(base+'#/');
  const slugs=await page.evaluate(()=>window.Designpedia.articles.filter(a=>a.kind.startsWith('experiment')).map(a=>a.slug));
  assert.equal(slugs.length,59);
  for(const width of [1440,390,320]){
    await page.setViewportSize({width,height:1000});
    for(const slug of slugs){await visit(slug);assert.equal(await page.locator('.demo').count(),1);await noOverflow(slug+'/'+width);}
    await page.goto(base+'#/topics/Experiments');await page.getByRole('heading',{name:'Experiments',exact:true,level:1}).waitFor();
    assert.equal(await page.locator('.pattern-card').count(),46);assert.equal(await page.locator('.topic-section').count(),9);await noOverflow('Topic '+width);
    await page.screenshot({path:`${root}test-results/experiments-topic-${width}.png`,fullPage:true});
  }
  for(const width of [1440,390]){
    await page.setViewportSize({width,height:1000});
    await visit('customer-interviews');
    const belief=page.locator('#card-belief'),original=await belief.inputValue();
    await belief.fill('<script>my belief</script>');
    for(const id of ['supported','unclear','challenged']){await page.locator(`[data-outcome="${id}"]`).click();assert.equal(await page.locator('[data-outcome][aria-pressed="true"]').count(),1);assert.ok(await page.locator('[data-outcome-text] a').count()>0);await noOverflow(id);}
    assert.equal(await belief.inputValue(),'<script>my belief</script>');
    await page.locator('[data-experiment-reset]').click();assert.equal(await belief.inputValue(),original);
    await page.locator('[data-card-clear]').click();assert.equal(await belief.inputValue(),'');await page.locator('[data-experiment-reset]').click();
    await page.screenshot({path:`${root}test-results/experiment-${width}.png`,fullPage:true});
    await visit('choosing-an-experiment');assert.equal(await page.locator('.experiment-results li').count(),44);
    await page.locator('#filter-lens').selectOption('F');await page.locator('#filter-evidence').selectOption('works');assert.equal(await page.locator('.experiment-results li').count(),2);
    await page.locator('#filter-time').selectOption('1');assert.equal(await page.locator('.experiment-results li').count(),0);assert.ok((await page.locator('.experiment-count').textContent()).startsWith('No experiment'));
    await page.locator('[data-experiment-reset]').click();assert.equal(await page.locator('.experiment-results li').count(),44);
    await page.screenshot({path:`${root}test-results/experiment-finder-${width}.png`,fullPage:true});
  }
  await page.setViewportSize({width:1440,height:1000});
  await visit('simple-landing-page');assert.equal(await page.locator('.technique-fit>div').count(),4);assert.equal(await page.locator('.chain-side').count(),2);
  await page.locator('.chain-after summary').click();assert.equal(await page.locator('.chain-after li').count(),await page.evaluate(()=>window.DesignpediaTechniqueLinks.leadsTo('simple-landing-page').length));await noOverflow('Open chain');
  await page.screenshot({path:`${root}test-results/technique-chain.png`,fullPage:true});
  await page.getByRole('link',{name:'See it on the experiment map'}).click();await page.locator('[data-node="simple-landing-page"][data-role="selected"]').waitFor();
  assert.equal(await page.locator('[data-node]').count(),44);assert.ok(await page.locator('.map-lines path.line-after').count()>3);
  await page.locator('[data-node="technical-spike"]').click();assert.ok((await page.locator('.map-detail h3').textContent()).includes('Technical spike'));
  await page.locator('[data-lens="F"]').click();assert.ok(await page.locator('.map-node.muted').count()>10);
  for(const i of [0,1,2]){await page.locator(`[data-route="${i}"]`).click();assert.equal(await page.locator('[data-role="route"]').count(),6);assert.equal(await page.locator('.map-route li').count(),6);}
  await page.screenshot({path:`${root}test-results/experiment-route.png`,fullPage:true});
  await page.locator('[data-map-reset]').click();assert.equal(await page.locator('[data-node="simple-landing-page"]').getAttribute('data-role'),'selected');
  await page.locator('[data-go]').first().click();assert.equal(await page.locator('[data-role="selected"]').count(),1);
  const readings=await page.evaluate(()=>window.Designpedia.articles.filter(a=>a.kind==='reading').map(a=>[a.slug,window.DesignpediaReadingCoverage.entriesOf(a).length]));
  for(const [slug,count] of readings){await visit(slug);assert.equal(await page.locator('.reading-coverage li').count(),count,slug);await noOverflow(slug);}
  await page.locator('[data-search]').click();await page.locator('#search-input').fill('a/b test');await page.locator('.search-result').first().click();await page.waitForURL('**#/patterns/split-test');
  assert.deepEqual(errors,[]);console.log('PASS: 59 experiment entries, editable test cards, outcomes, finder filters, topic groups and search across desktop and phone.');
}finally{await browser.close();}
