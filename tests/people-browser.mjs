import {chromium} from '@playwright/test';import assert from 'node:assert/strict';import {mkdir} from 'node:fs/promises';import {pathToFileURL,fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));const base=process.env.DESIGNPEDIA_TEST_URL||pathToFileURL(root+'index.html').href;
const browser=await chromium.launch({channel:'chrome',headless:true});const page=await browser.newPage({viewport:{width:1440,height:1000}});const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});page.on('requestfailed',r=>errors.push('failed '+r.url()));
await mkdir(root+'test-results',{recursive:true});
async function visit(slug){await page.goto(base+'#/patterns/'+slug);await page.waitForFunction(s=>location.hash.endsWith(s)&&document.querySelector('.pattern-demo'),slug);}
async function noOverflow(label){assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),label+' overflows');}
/* Text and marks may not run outside a drawing, where they would be cut off. */
async function noClipping(label){
  const cut=await page.locator('.people-stage>svg text').evaluateAll(items=>items.filter(el=>{const a=el.getBoundingClientRect(),b=el.ownerSVGElement.getBoundingClientRect();return a.left<b.left-1||a.right>b.right+1||a.top<b.top-1||a.bottom>b.bottom+1;}).map(el=>el.textContent));
  assert.deepEqual(cut,[],label+' cuts off text');
}
const set=(key,option)=>page.locator(`[data-set="${key}"][data-option="${option}"]`).click();
const slide=(key,value)=>page.locator(`[data-range="${key}"]`).evaluate((el,v)=>{el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));},String(value));
const reading=()=>page.locator('[data-reading]').textContent();
try{
  await page.goto(base+'#/');await page.locator('.pattern-card').first().waitFor();
  const slugs=await page.evaluate(()=>window.Designpedia.articles.filter(a=>a.kind==='people').map(a=>a.slug));assert.equal(slugs.length,31);
  for(const width of [1440,390,320]){
    await page.setViewportSize({width,height:1000});
    for(const slug of slugs){
      await visit(slug);await noOverflow(slug+'/'+width);await noClipping(slug+'/'+width);
      for(const button of await page.locator('[data-set]').all()){
        await button.click();assert.equal(await button.getAttribute('aria-pressed'),'true');
        const label=slug+'/'+await button.textContent()+'/'+width;await noOverflow(label);await noClipping(label);
        assert.ok(!/undefined|NaN/.test(await page.locator('.pattern-demo').innerHTML()),label+' shows a missing value');assert.ok((await reading()).trim(),label);
      }
    }
    for(const topic of ['Psychology','Ergonomics','People & society','Culture']){await page.goto(base+'#/topics/'+encodeURIComponent(topic));await page.getByRole('heading',{name:topic,exact:true,level:1}).waitFor();await noOverflow(topic+width);}
  }
  await page.setViewportSize({width:1440,height:1000});
  await visit('people-map');assert.equal(await page.locator('.people-band li').count(),30);assert.equal(await page.locator('.people-band li.dim').count(),0);
  await page.locator('[data-set="problem"]').nth(1).click();const lit=await page.locator('.people-band li.lit').count();assert.ok(lit>1);assert.equal(await page.locator('.people-band li.dim').count(),30-lit);assert.equal(await page.locator('.people-why:not(:empty)').count(),lit);
  await page.locator('.people-band li.lit a').first().click();await page.waitForFunction(()=>!location.hash.endsWith('people-map'));
  await visit('natural-mapping');await page.locator('[data-knob="0"]').click();assert.match(await reading(),/Wrong burner.*0 right out of 1/);await page.locator('[data-knob="1"]').click();assert.match(await reading(),/Lit.*1 right out of 2/);assert.match(await page.locator('[data-burner="3"]').innerHTML(),/d5d9e6/);
  await visit('body-percentiles');await slide('level',160);assert.match(await reading(),/nearly everyone/);await slide('level',230);assert.match(await reading(),/ 6% /);await set('task','under');assert.match(await reading(),/nearly everyone/);
  await visit('memory-in-the-world');const code=await page.locator('[data-code]').textContent();await page.locator('[data-ready]').click();assert.ok(!/\d/.test(await page.locator('[data-code]').textContent()));await page.locator('[data-answer]').fill(code);await page.locator('[data-check]').click();assert.match(await reading(),/All 8 correct/);
  await visit('pointing-distance');await page.locator('.point-target').click();assert.match(await reading(),/Press Start first/);await page.locator('.point-start').click();await page.locator('.point-target').click();assert.equal(await page.locator('.point-log li').count(),1);
  for(const [size,px] of [['16',16],['80',80]]){await set('size',size);assert.equal(Math.round((await page.locator('.point-target').boundingBox()).width),px);}
  await visit('mental-models');for(const dial of ['21','25','30']){await set('dial',dial);assert.match(await reading(),/after 30 minutes at every setting/);}
  await visit('personal-space');for(const [cm,zone] of [[30,'Intimate'],[60,'Personal'],[200,'Social'],[400,'Public']]){await slide('cm',cm);assert.ok((await reading()).startsWith(zone),zone);}
  await visit('time-across-cultures');await set('system','sun');for(const [facing,where] of [['south','right'],['north','left'],['west','further away'],['east','closer to you']]){await set('facing',facing);assert.ok((await reading()).includes(where),facing);}
  await visit('feedback');await page.locator('[data-press]').click();await page.locator('[data-press]').click();assert.match(await reading(),/Pressed 2 times/);await set('answer','clear');await page.locator('[data-press]').click();assert.match(await reading(),/Heating/);await page.waitForFunction(()=>document.querySelector('[data-reading]').textContent.startsWith('Ready'));
  await visit('swiss-cheese-model');for(const [slices,holes,through] of [['1','large',/^5 of 9/],['1','small',/^3 of 9/],['4','large',/^1 of 9/],['4','small',/^None/]]){await set('slices',slices);await set('holes',holes);assert.match(await reading(),through,slices+holes);}
  await visit('learned-helplessness');await slide('tries',5);assert.match(await reading(),/^Gone/);await set('message','helpful');assert.match(await reading(),/^Solved/);
  await visit('flow');for(const [skill,challenge,name] of [[1,10,'Worry'],[10,1,'Boredom'],[5,6,'Flow']]){await slide('skill',skill);await slide('challenge',challenge);assert.ok((await reading()).startsWith(name),name);}
  await visit('kinds-of-time');await slide('step',7);assert.match(await reading(),/9:00.*on the dot/);await slide('step',12);assert.match(await reading(),/just missed/);await set('kind','event');assert.match(await reading(),/^Full/);await set('kind','circle');assert.match(await reading(),/Three tasks remain/);
  await page.goto(base+'#/patterns/reading-everyday-things');await page.locator('.reading-overview').waitFor();for(const slug of ['natural-mapping','slips-and-mistakes','time-across-cultures'])assert.ok(await page.locator(`.reading-coverage a[href$="${slug}"], [class*="coverage"] a[href$="${slug}"]`).count()>0,slug);
  assert.deepEqual(errors,[]);console.log('PASS: 30 models of people and their map, every setting, on desktop and phone.');
}finally{await browser.close();}
