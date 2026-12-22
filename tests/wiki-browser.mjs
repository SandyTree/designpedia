import {chromium} from '@playwright/test';import assert from 'node:assert/strict';import {mkdir} from 'node:fs/promises';import {pathToFileURL,fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));const base=process.env.DESIGNPEDIA_TEST_URL||pathToFileURL(root+'index.html').href;
const browser=await chromium.launch({channel:'chrome',headless:true});const context=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'reduce'});const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
await mkdir(root+'test-results',{recursive:true});
const slugs=['relationship-chart','provenance-chain','interactive-map','appearances-grid','coverage-bar','script-swap','derivation-chain','inline-spoiler','sparse-timeline'];
async function visit(slug){await page.goto(base+'#/patterns/'+slug);await page.waitForFunction(s=>location.hash.endsWith(s)&&document.querySelector('#interactive-example .demo'),slug);}
async function noOverflow(label){assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),label+' overflows');}
const set=(key,option)=>page.locator(`[data-set="${key}"][data-option="${option}"]`).click();
const slide=(key,value)=>page.locator(`[data-range="${key}"]`).evaluate((el,v)=>{el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));},String(value));
const reading=()=>page.locator('[data-reading]').textContent();
try{
  for(const width of [1440,390,320]){
    await page.setViewportSize({width,height:1000});
    for(const slug of [...slugs,'citation-pills']){
      await visit(slug);await noOverflow(slug+'/'+width);
      if(width!==320)await page.locator('#interactive-example').screenshot({path:`${root}test-results/wiki-${slug}-${width}.png`});
      for(const button of await page.locator('[data-set]').all()){await button.click();assert.equal(await button.getAttribute('aria-pressed'),'true');await noOverflow(slug+'/'+await button.textContent()+'/'+width);}
    }
  }
  await page.setViewportSize({width:1440,height:1000});
  await visit('relationship-chart');
  const lit=()=>page.locator('.kin-person:not(.dim)').allTextContents();
  await page.locator('[data-person="7"]').click();assert.deepEqual((await lit()).sort(),['Ada','Bo','Dalia','Gus','Hana']);
  assert.equal(await page.locator('g[data-tie][data-kind="disputed"]:not(.dim)').count(),0,'A sibling’s disputed branch stays dim');
  await set('trace','down');await page.locator('[data-person="4"]').click();assert.deepEqual((await lit()).sort(),['Eun','June','Lea']);
  assert.equal(await page.locator('g[data-tie]:not(.dim)').count(),4,'The marriage, the shared trunk and two branches are lit');
  await set('trace','up');await page.locator('[data-person="8"]').click();assert.ok((await reading()).includes('disputed'));
  await page.locator('[data-person="2"]').click();assert.deepEqual(await lit(),['Chidi'],'A ward has no line of descent');
  await set('trace','pair');assert.match(await reading(),/Hana and June are cousins/);
  for(const [a,b,text] of [[3,9,/Dalia is a sibling of one of June’s parents/],[8,11,/cousins.*disputed/],[5,2,/ward/],[6,10,/only by marriage/],[6,9,/through marriage to Dalia/],[0,5,/adoptive parent/],[1,11,/Bo is Lea’s grandparent/],[4,10,/married/]]){await page.locator(`[data-person="${a}"]`).click();await page.locator(`[data-person="${b}"]`).click();assert.match(await reading(),text,a+'-'+b);}
  await visit('provenance-chain');
  for(const [step,main,needle] of [[0,'Ada','Ada'],[2,'Chidi','Chidi'],[3,'Chidi','Dalia'],[4,'Eun','Dalia'],[5,'Bo','Dalia'],[6,'Bo','unknown, lost at sea']]){await slide('step',step);assert.equal(await page.locator('[data-now="main"]').textContent(),main);assert.equal(await page.locator('[data-now="needle"]').textContent(),needle);assert.equal(await page.locator('.prov-move:not(.future)').count(),step);}
  await visit('interactive-map');
  await slide('chapter',2);assert.equal(await page.locator('[data-visit]:visible').count(),2);assert.equal(await page.locator('[data-ahead]').textContent(),'6 still in the fog');assert.equal(await page.locator('[data-map-name]').textContent(),'Saltmarket');
  await set('view','missing');assert.deepEqual(await page.locator('[data-visit]:visible').allTextContents(),['Upper Fen','Far Beacon']);assert.equal(await page.locator('[data-map-status]').textContent(),'No page yet');
  await set('view','all');assert.equal(await page.locator('[data-visit]:visible').count(),8);await page.locator('[data-place="4"] .map-art').click();assert.equal(await page.locator('[data-map-name]').textContent(),'Star Stair');
  await set('zoom','near');for(const i of [0,3,7]){await page.locator(`[data-visit="${i}"]`).click();const inside=await page.locator(`[data-place="${i}"] .map-halo`).evaluate(el=>{const a=el.getBoundingClientRect(),b=el.closest('.map-window').getBoundingClientRect();const x=(a.left+a.right)/2,y=(a.top+a.bottom)/2;return x>b.left&&x<b.right&&y>b.top&&y<b.bottom;});assert.ok(inside,'The chosen place is in view');}
  await page.locator('[data-visit="4"]').click();const before=await page.locator('.map-camera').getAttribute('style'),box=await page.locator('.map-window').boundingBox();await page.mouse.move(box.x+300,box.y+200);await page.mouse.down();await page.mouse.move(box.x+180,box.y+150,{steps:4});await page.mouse.up();assert.notEqual(await page.locator('.map-camera').getAttribute('style'),before,'Dragging moves the close view');assert.equal(await page.locator('[data-map-name]').textContent(),'Star Stair');
  await visit('appearances-grid');assert.equal(await page.locator('[data-cell]').count(),24);await page.locator('[data-cell="0-8"]').focus();await page.keyboard.press('ArrowRight');assert.equal(await page.locator(':focus').getAttribute('data-cell'),'0-9');
  await set('who','all');assert.equal(await page.locator('[data-cell]').count(),96);assert.equal(await page.locator('[data-cell][tabindex="0"]').count(),1);await set('who',3);assert.match(await reading(),/Chidi appears in 6 of 24/);await page.locator('[data-cell="3-8"]').focus();await page.keyboard.press('ArrowDown');assert.equal(await page.locator(':focus').getAttribute('data-cell'),'3-8');
  await visit('coverage-bar');for(const [episode,share] of [[1,'52 of 280 pages, 19%'],[2,'74 of 280 pages, 26%'],[3,'38 of 280 pages, 14%'],[4,'44 of 280 pages, 16%'],['all','208 of 280 pages, 74%']]){await set('episode',episode);assert.ok((await reading()).includes(share),episode+': '+await reading());}
  await visit('script-swap');await page.locator('[data-flip="0"]').focus();await page.keyboard.press('Enter');assert.equal(await page.locator('[data-flip="0"]').getAttribute('aria-pressed'),'true');await page.locator('[data-flip-all]').click();assert.equal(await page.locator('[data-flip][aria-pressed="true"]').count(),6);await page.locator('[data-flip-all]').click();assert.equal(await page.locator('[data-flip][aria-pressed="true"]').count(),0);
  await visit('derivation-chain');for(const word of ['window','penguin','muscle']){await set('word',word);assert.equal(await page.locator('.derive-stage .future').count(),0);await slide('step',0);assert.ok(await page.locator('.derive-stage .future').count()>0);assert.equal(await page.locator('.text-version li').count(),Number(await page.locator('[data-range="step"]').getAttribute('max'))+1);}
  await visit('inline-spoiler');await slide('read',0);assert.equal(await page.locator('.spoiler.open').count(),0);assert.ok(!(await page.locator('[data-secret="2"]').getAttribute('aria-label')).includes('warning'),'The accessible name does not leak the secret');
  await page.locator('[data-secret="1"]').focus();await page.keyboard.press('Space');assert.equal(await page.locator('[data-secret="1"]').getAttribute('aria-expanded'),'true');await slide('read',8);assert.equal(await page.locator('.spoiler.open').count(),4);
  await visit('sparse-timeline');const gap=()=>page.locator('[data-date]').evaluateAll(es=>es.map(e=>parseFloat(e.style.left)));const near=await gap();assert.ok(near[3]-near[2]>7*(near[1]-near[0]));await set('scale','even');assert.deepEqual(await gap(),[0,25,50,75,100]);
  for(const name of ['Later','Later'])if(await page.getByRole('button',{name,exact:true}).isEnabled())await page.getByRole('button',{name,exact:true}).click();assert.ok((await page.locator('.sparse-card h3').textContent()).startsWith('2019'));
  await visit('citation-pills');assert.ok((await page.locator('#typed-preview').textContent()).includes('The Salt Road'));await page.locator('.typed-cite[data-type="episode"]').click();assert.ok((await page.locator('#typed-preview').textContent()).includes('14:20'));await page.keyboard.press('Escape');assert.equal(await page.locator('.typed-cite[aria-expanded="true"]').count(),0);
  assert.deepEqual(errors,[]);console.log('PASS: nine wiki-inspired patterns and typed citation pills on desktop and phone.');
}finally{await browser.close();}
