import {chromium} from '@playwright/test';import assert from 'node:assert/strict';import {mkdir} from 'node:fs/promises';import {pathToFileURL,fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));const base=process.env.DESIGNPEDIA_TEST_URL||pathToFileURL(root+'index.html').href;
const browser=await chromium.launch({channel:'chrome',headless:true});const page=await browser.newPage({viewport:{width:1440,height:1000}});const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
await mkdir(root+'test-results',{recursive:true});
const playbook=['design-thinking-cycle','groan-zone','prototype-path','why-how-ladder','empathy-map','aeiou','jobs-to-be-done','hook-canvas','lead-users','future-user','stakeholder-map','point-of-view','nine-windows','brainstorming','scamper','sorting-ideas','thinking-maps','bodystorming','feedback-capture-grid'];
const more=['service-blueprint','value-exchange-map','feedback-loops','backcasting','world-cafe','workshop-room','story-arc','object-story','graphic-recording','t-shaped-skills','impairment-simulation'];
const reflective=['reflective-conversation','reflection-in-action','reframing','judging-a-move','design-domains','start-with-a-discipline','seeing-as','virtual-worlds'];
async function visit(slug){await page.goto(base+'#/patterns/'+slug);await page.locator('.pattern-demo').waitFor();}
async function sound(label){
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),label+' overflows');
  assert.ok(!/undefined|NaN|\[object/.test(await page.locator('.pattern-demo').innerHTML()),label+' has a broken drawing or text');
}
const set=(key,option)=>page.locator(`[data-set="${key}"][data-option="${option}"]`).click();
const slide=(key,value)=>page.locator(`[data-range="${key}"]`).evaluate((el,v)=>{el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));},String(value));
const side=()=>page.locator('[data-side]').innerText();
try{
  for(const width of [1440,390,320]){
    await page.setViewportSize({width,height:1000});
    for(const slug of [...playbook,...more,...reflective]){
      await visit(slug);await sound(slug+'/'+width);
      for(const button of await page.locator('[data-set]').all()){
        if(!await button.isVisible())continue;
        await button.click();const key=await button.getAttribute('data-set');
        assert.equal(await page.locator(`[data-set="${key}"][aria-pressed="true"]`).count(),1,slug+' '+key);
        await sound(slug+'/'+await button.textContent()+'/'+width);
      }
      for(const input of await page.locator('[data-range]').all()){const [key,min,max]=[await input.getAttribute('data-range'),await input.getAttribute('min'),await input.getAttribute('max')];for(const v of [min,Math.round((Number(min)+Number(max))/2),max]){await slide(key,v);await sound(slug+'/'+key+v+'/'+width);}}
    }
    for(const slug of ['reading-design-thinking-playbook','reading-reflective-practitioner']){await page.goto(base+'#/patterns/'+slug);await page.locator('.reading-coverage').waitFor();assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),slug+width);}
  }
  await page.setViewportSize({width:1440,height:1000});
  await page.goto(base+'#/patterns/reading-design-thinking-playbook');await page.locator('.reading-coverage').waitFor();assert.equal(await page.locator('.reading-coverage li').count(),30);
  await page.goto(base+'#/patterns/reading-reflective-practitioner');await page.getByRole('heading',{name:'The Reflective Practitioner',level:1}).waitFor();assert.equal(await page.locator('.reading-coverage li').count(),8);
  await visit('design-thinking-cycle');for(const link of await page.locator('.scene-links a').all())assert.notEqual(await link.textContent(),'undefined');
  await visit('why-how-ladder');const up=page.locator('[data-ladder="1"]'),down=page.locator('[data-ladder="-1"]');assert.ok(await down.isDisabled());for(let i=0;i<4;i++)await up.click();assert.ok(await up.isDisabled());await down.click();assert.ok(await up.isEnabled());
  await visit('empathy-map');assert.equal(await page.locator('[data-guess]').count(),4);assert.equal(await page.locator('.empathy-grid li').count(),11);await set('notes','seen');assert.equal(await page.locator('[data-guess]').count(),0);assert.equal(await page.locator('.empathy-grid .empty').count(),3);
  await visit('hook-canvas');for(const key of ['trigger','action','reward','investment'])await set(key,'trap');assert.match(await side(),/A trap/);
  await visit('bodystorming');await slide('way',100);assert.match(await side(),/No problems found/);await set('how','body');assert.match(await side(),/Four problems/);
  await visit('nine-windows');await page.locator('[data-window="8"]').click();assert.equal(await page.locator('[data-window][aria-pressed="true"]').count(),1);assert.match(await page.locator('[data-reading]').textContent(),/^Sensor/);
  await visit('sorting-ideas');await set('step','votes');assert.match(await side(),/lamp wins/i);await set('vote','fun');assert.match(await side(),/disco ball wins/i);
  await visit('thinking-maps');await set('act','yes');assert.equal(await page.locator('[data-option="system"]').getAttribute('aria-pressed'),'true');
  await visit('feedback-capture-grid');for(const corner of ['keep','ask','idea','change','ask','keep'])await page.locator(`[data-corner="${corner}"]`).click();assert.equal(await page.locator('.feedback-corner li').count(),6);assert.match(await page.locator('[data-reading]').textContent(),/All six/);
  await page.locator('[data-quote="0"]').click();await page.locator('[data-corner="idea"]').click();assert.equal(await page.locator('.feedback-corner li').count(),6);
  await visit('service-blueprint');await set('fault','contract');assert.equal(await page.locator('[data-option="4"][data-set="depth"]').getAttribute('aria-pressed'),'true');assert.match(await side(),/broken machine/);await set('depth','1');await set('fault','none');
  await visit('value-exchange-map');assert.match(await side(),/gives 4 things and gets 1/);await set('version','paid');assert.match(await side(),/one hour a week, thanks/);
  await visit('feedback-loops');await set('hand','slow');assert.match(await side(),/never/);await set('hand','wild');assert.match(await side(),/not within a minute/);await slide('delay',0);assert.match(await side(),/A comfortable shower/);
  await visit('backcasting');await slide('step',4);assert.match(await side(),/phone call/);assert.equal(await page.locator('.road-empty').count(),0);await set('way','forward');assert.match(await side(),/basement/);
  await visit('world-cafe');await set('round',2);assert.match(await side(),/3 of 4/);assert.match(await side(),/9 others/);
  await visit('workshop-room');await slide('people',20);assert.match(await side(),/3\.3 m²/);
  await visit('story-arc');await set('keep','no');await set('beat','2');assert.match(await side(),/Without the obstacle/);assert.equal(await page.locator('.road-empty').count(),1);
  await visit('t-shaped-skills');assert.match(await side(),/no pair/);await set('shape','pi');assert.match(await side(),/5 of 5/);
  await visit('reflective-conversation');assert.match(await side(),/2\.6 m/);await set('levels',4);assert.match(await side(),/1\.3 m/);assert.match(await side(),/child/);await slide('slope',0);assert.match(await side(),/hardly there/);assert.equal(await page.locator('.scene-log .you').count(),2);
  await visit('reflection-in-action');assert.ok(!await page.locator('[data-option="heat"]').isVisible());await set('stage','act');await set('move','heat');assert.match(await side(),/pan was getting hotter/);
  await visit('judging-a-move');await set('move','turn');assert.equal(await page.getByRole('img',{name:'Did what you meant: no. Liked the result: yes.'}).count(),1);
  await visit('design-domains');assert.equal(await page.locator('[data-set="lens"]').count(),12);
  assert.deepEqual(errors,[]);console.log('PASS: 38 design thinking and reflective practice demos and two reading pages, on desktop and phone.');
}finally{await browser.close();}
