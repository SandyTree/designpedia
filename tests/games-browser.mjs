import {chromium} from '@playwright/test';import assert from 'node:assert/strict';import {mkdir} from 'node:fs/promises';import {pathToFileURL,fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));const base=process.env.DESIGNPEDIA_TEST_URL||pathToFileURL(root+'index.html').href;
const browser=await chromium.launch({channel:'chrome',headless:true});await mkdir(root+'test-results',{recursive:true});const errors=[];
async function open(slug,width=1440){const page=await browser.newPage({viewport:{width,height:1000}});page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});await page.goto(base+'#/patterns/'+slug);await page.locator('.pattern-demo').waitFor();return page;}
const set=(page,key,option)=>page.locator(`[data-set="${key}"][data-option="${option}"]`).click();
const result=page=>page.locator('.trace-result');
async function layout(width){
  for(const slug of ['trace-and-time','lockpicking','mini-games','gameplay-types']){
    const page=await open(slug,width);
    for(const button of await page.locator('[data-set]').all()){
      if(!await button.isVisible())continue;
      await button.click();assert.equal(await button.getAttribute('aria-pressed'),'true');
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`${slug} ${await button.textContent()} overflows at ${width}`);
    }
    await page.close();
  }
}
/* Presses Space in the page as soon as a ring is within reach. */
const presser=()=>{const stage=document.querySelector('.trace-stage');const watch=()=>{if(stage.querySelector('[data-state="now"]'))stage.dispatchEvent(new KeyboardEvent('keydown',{key:' ',bubbles:true,cancelable:true}));if(stage.isConnected)requestAnimationFrame(watch);};watch();};
async function traceWins(){
  const page=await open('trace-and-time');await set(page,'steer','auto');await set(page,'chaser','fast');await page.evaluate(presser);
  await page.locator('.trace-start').click();await page.locator('.trace-stage[data-state="won"]').waitFor({timeout:15000});
  assert.match(await result(page).textContent(),/^Learned in .* with 4 of 4 prompts\.$/);assert.equal(await page.locator('[data-node][data-state="hit"]').count(),4);await page.close();
}
async function traceLoses(){
  const page=await open('trace-and-time');await page.locator('.trace-start').click();await page.locator('.trace-stage[data-state="lost"]').waitFor({timeout:15000});
  assert.match(await result(page).textContent(),/caught you/);await page.close();
}
async function traceByMouse(){
  const page=await open('trace-and-time');await set(page,'prompts','off');await set(page,'rune','wave');await page.locator('.trace-start').click();
  const points=await page.evaluate(()=>{const path=document.querySelector('[data-line="core"]'),box=document.querySelector('.trace-stage svg').getBoundingClientRect(),n=path.getTotalLength();return Array.from({length:101},(_,i)=>{const p=path.getPointAtLength(n*i/100);return [box.left+p.x*box.width/400,box.top+p.y*box.height/400];});});
  for(const [x,y] of points){await page.mouse.move(x,y);await page.waitForTimeout(85);if(await page.locator('.trace-stage').getAttribute('data-state')!=='playing')break;}
  await page.locator('.trace-stage[data-state="won"]').waitFor({timeout:5000});await page.close();
}
async function clip(){
  const page=await open('trace-and-time');const buttons=page.locator('[data-seek]');assert.equal(await buttons.count(),6);await buttons.nth(5).click();
  await page.waitForFunction(()=>{const v=document.querySelector('.clip-parts video');return v.readyState>=2&&!v.seeking&&v.currentTime>12;});assert.ok((await page.locator('.clip-parts figcaption').textContent()).includes('Hogwarts Legacy'));await page.close();
}
async function lock(){
  const page=await open('lockpicking');const stage=page.locator('.lock-stage'),state=name=>stage.getAttribute(name),clue=name=>page.locator(`[data-clue="${name}"]`).textContent();
  await stage.focus();for(let i=Number(await state('data-green'));i>0;i--){assert.equal(await clue('green'),'Still');await page.keyboard.press('e');}
  assert.equal(await clue('green'),'Turning');for(let i=8-Number(await state('data-red'));i>0;i--)await page.keyboard.press('a');assert.equal(await clue('red'),'Turning');assert.equal(await state('data-state'),'playing');
  await page.locator('.lock-stage[data-state="won"]').waitFor({timeout:6000});assert.match(await result(page).textContent(),/^Open, after \d+ turns\.$/);
  await set(page,'clue','warm');await set(page,'steps','24');assert.equal(await state('data-state'),'playing');for(let i=Number(await state('data-green'));i>1;i--)await page.locator('[data-turn="green"][data-by="1"]').click();assert.equal(await clue('green'),'Hot');
  await set(page,'steps','8');const box=await page.locator('.lock-stage svg').boundingBox(),spot=(r,deg)=>[box.x+(194+r*Math.sin(deg*Math.PI/180))*box.width/480,box.y+(180-r*Math.cos(deg*Math.PI/180))*box.height/360];
  await page.mouse.move(...spot(118,0));await page.mouse.down();for(let d=0;d<=90;d+=10)await page.mouse.move(...spot(118,d));await page.mouse.up();assert.equal(await page.locator('[data-dial="green"]').getAttribute('data-at'),'2');assert.equal(await page.locator('[data-dial="red"]').getAttribute('data-at'),'0');
  await page.locator('[data-seek]').nth(3).click();await page.waitForFunction(()=>{const v=document.querySelector('.clip-parts video');return v.readyState>=2&&!v.seeking&&Math.abs(v.currentTime-60)<1;});assert.equal(await page.evaluate(()=>document.querySelector('.clip-parts video').muted),false);await page.close();
}
async function timing(){
  const page=await open('mini-games');await page.locator('.mini-start').click();
  await page.evaluate(()=>{const arena=document.querySelector('[data-arena]'),stage=document.querySelector('.mini-stage');let rest=0;const watch=()=>{const zone=arena.querySelector('[data-zone]'),needle=arena.querySelector('[data-needle]');if(zone&&needle){const x=Number((needle.getAttribute('transform')||'').match(/[\d.]+/)?.[0]),left=Number(zone.getAttribute('x')),wide=Number(zone.getAttribute('width'));if(x>left+4&&x<left+wide-4&&performance.now()>rest){rest=performance.now()+900;stage.dispatchEvent(new KeyboardEvent('keydown',{key:' ',bubbles:true}));}}if(stage.dataset.state!=='done')requestAnimationFrame(watch);};watch();});
  await page.locator('.mini-stage[data-state="done"]').waitFor({timeout:15000});assert.equal(await result(page).textContent(),'3 of 3 stopped in the zone.');await page.close();
}
async function mash(){
  const page=await open('mini-games');await set(page,'game','mash');await page.locator('.mini-start').click();for(let i=0;i<40&&await page.locator('.mini-stage').getAttribute('data-state')==='playing';i++)await page.keyboard.press('Space');
  await page.locator('.mini-stage[data-state="done"]').waitFor();assert.match(await result(page).textContent(),/^Full/);
  await set(page,'input','hold');await page.locator('.mini-start').click();await page.locator('.mini-press').hover();await page.mouse.down();await page.locator('.mini-stage[data-state="done"]').waitFor();await page.mouse.up();assert.match(await result(page).textContent(),/^Full/);await page.close();
}
async function memory(){
  const page=await open('mini-games');await set(page,'game','memory');await page.locator('.mini-start').click();
  for(const size of [3,4,5]){await page.locator(`[data-arena][data-open="${size}"]`).waitFor({timeout:9000});for(const pad of await page.locator('[data-arena]').getAttribute('data-order'))await page.locator(`[data-pad="${pad}"]`).click();}
  assert.equal(await result(page).textContent(),'All five, in order.');await page.close();
}
async function rhythm(){
  const page=await open('mini-games');await set(page,'game','rhythm');await page.locator('.mini-start').click();
  await page.evaluate(()=>{const stage=document.querySelector('.mini-stage');let before=0;const watch=()=>{const r=Number(stage.querySelector('[data-ring]')?.getAttribute('r'));if(r>before+30)stage.dispatchEvent(new KeyboardEvent('keydown',{key:' ',bubbles:true}));before=r;if(stage.dataset.state!=='done')requestAnimationFrame(watch);};watch();});
  await page.locator('.mini-stage[data-state="done"]').waitFor({timeout:12000});assert.match(await result(page).textContent(),/^[78] of 8 on the beat\.$/);await page.close();
}
async function catching(){
  const page=await open('mini-games');await set(page,'game','catch');await page.locator('.mini-start').click();
  await page.evaluate(()=>{const arena=document.querySelector('[data-arena]');const watch=()=>{const pears=[...arena.querySelectorAll('[data-pear][visibility="visible"]')].map(p=>p.getAttribute('transform').match(/-?[\d.]+/g).map(Number)).filter(p=>p[1]<215).sort((a,b)=>b[1]-a[1]);if(pears[0]){const box=arena.getBoundingClientRect();arena.dispatchEvent(new PointerEvent('pointermove',{clientX:box.left+pears[0][0]*box.width/400,bubbles:true}));}if(document.querySelector('.mini-stage').dataset.state!=='done')requestAnimationFrame(watch);};watch();});
  await page.locator('.mini-stage[data-state="done"]').waitFor({timeout:14000});assert.equal(await result(page).textContent(),'8 of 8 pears caught.');await page.close();
}
async function count(){
  const page=await open('mini-games');await set(page,'game','count');await page.locator('.mini-start').click();const n=await page.locator('[data-arena]').getAttribute('data-answer');
  assert.equal(await page.locator('[data-arena] path').count(),Number(n));await page.locator('.count-choice').getByRole('button',{name:n,exact:true}).click();assert.equal(await result(page).textContent(),`Right, there were ${n}.`);await page.close();
}
async function types(){
  const page=await open('gameplay-types');assert.equal(await page.locator('[data-type]:visible').count(),12);await set(page,'group','explore');assert.equal(await page.locator('[data-type]:visible').count(),2);assert.equal(await page.locator('.play-detail h3').textContent(),'Adventure');
  assert.equal(await page.locator('[data-type]:visible button[aria-pressed="true"]').count(),1);await set(page,'aim','Final Fantasy');assert.equal(await page.locator('[data-fun][data-on="true"]').count(),6);
  await page.goto(base+'#/topics/'+encodeURIComponent('Game design'));await page.getByRole('heading',{name:'Game design',exact:true,level:1}).waitFor();assert.equal(await page.locator('.pattern-card').count(),5);await page.close();
}
try{
  await Promise.all([layout(1440),layout(390),layout(320),clip(),types(),count(),lock()]);
  await Promise.all([traceWins(),traceLoses(),traceByMouse()]);
  await Promise.all([timing(),mash(),memory()]);await Promise.all([rhythm(),catching()]);
  assert.deepEqual(errors,[]);console.log('PASS: spell tracing by keyboard and mouse, the lock, six mini games played to the end, gameplay types and the source clip.');
}finally{await browser.close();}
