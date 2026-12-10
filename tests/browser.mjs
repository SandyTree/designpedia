import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const base = process.env.DESIGNPEDIA_TEST_URL || pathToFileURL(root + 'index.html').href;
const browser = await chromium.launch({ channel:'chrome', headless:true });
const context = await browser.newContext({ viewport:{width:1440,height:1000} });
const page = await context.newPage();
const errors=[];
page.on('pageerror',error=>errors.push(error.message));
page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});
await mkdir(new URL('../test-results/',import.meta.url),{recursive:true});
async function route(path='') {
  await page.goto(base+'#/'+path);
  const expected = path===''?'Explore the patterns':path==='saved'?'Your saved patterns':path==='about'?'An encyclopedia':path==='patterns/calendar-heatmap'?'Calendar heatmap':path==='patterns/tabs'?'Tabs':path==='patterns/streaks'?'Streaks':path==='patterns/progressive-disclosure'?'Progressive disclosure':'That entry isn’t here yet.';
  await page.locator('main h1').filter({hasText:expected}).waitFor();
}
async function noOverflow(label) { assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),label+' has page overflow'); }
try {
  await route();
  assert.equal(await page.locator('.pattern-card').count(),4);
  assert.equal(await page.locator('.pattern-card .pattern-glyph svg[data-icon-set="hugeicons"]').count(),4);
  await noOverflow('Desktop home');
  await page.screenshot({path:root+'test-results/home-desktop.png',fullPage:true});
  await page.getByRole('button',{name:'Find a pattern'}).click();
  await page.getByRole('searchbox').fill('contribution');
  assert.equal(await page.locator('.search-result').count(),1);
  await page.getByRole('searchbox').press('Enter');
  await page.waitForURL('**#/patterns/calendar-heatmap');
  await page.locator('.day-cell').first().waitFor();
  assert.equal(await page.locator('.day-cell').count(),365);
  const choose=(setting,option)=>page.locator(`[data-setting="${setting}"][data-option="${option}"]`).click();
  for(const shape of ['squares','dots','rounded']) for(const encoding of ['heatmap','completion','size']) for(const layout of ['year','period','months']) {
    await choose('shape',shape);await choose('encoding',encoding);await choose('layout',layout);
    for(const [setting,value] of Object.entries({shape,encoding,layout})) {
      assert.equal(await page.locator(`[data-setting="${setting}"][data-option="${value}"]`).getAttribute('aria-pressed'),'true');
      assert.equal(await page.locator('.heatmap-demo').getAttribute('data-'+setting),value);
    }
    assert.equal(await page.locator('.day-cell').count(),layout==='year'?365:90);
    assert.equal(await page.locator('.day-cell[tabindex="0"]').count(),1);
    assert.equal(await page.locator('#calendar-data tbody tr').count(),layout==='year'?365:90);
    if(shape==='squares'&&encoding==='heatmap') {
      const box=await page.locator('.day-mark').first().boundingBox();
      assert.ok(Math.abs(box.width-box.height)<1,'Square cells must be square');
      assert.ok(box.width<=12.1,'Default cells must stay compact');
    }
    await noOverflow('Desktop '+[shape,encoding,layout].join('/'));
  }
  await choose('shape','dots');await choose('encoding','heatmap');await choose('layout','period');
  await page.locator('.heatmap-more summary').click();
  await page.getByLabel('Period',{exact:true}).selectOption('1');
  assert.equal(await page.locator('.day-cell').count(),91);
  assert.equal(await page.locator('.day-cell').first().getAttribute('data-date'),'2026-04-01');
  await page.getByLabel('Period',{exact:true}).selectOption('0');
  await page.getByLabel('Colour',{exact:true}).selectOption('green');
  assert.equal(await page.locator('.heatmap-demo').getAttribute('data-palette'),'green');
  await page.getByLabel('Cell size',{exact:true}).selectOption('comfortable');
  assert.equal(Math.round((await page.locator('.day-cell').first().boundingBox()).width),16);
  await page.getByLabel('Cell size',{exact:true}).selectOption('compact');
  await page.getByLabel('Week starts',{exact:true}).selectOption('sunday');
  assert.equal(await page.locator('.day-cell').first().evaluate(el=>el.style.gridRow),'6');
  await page.getByLabel('Week starts',{exact:true}).selectOption('monday');
  await page.getByRole('checkbox',{name:/Highlight streaks/}).check();
  assert.ok(await page.locator('.in-streak').count()>0);
  assert.ok((await page.locator('.streak-readout').textContent()).includes('Longest:'));
  await page.getByRole('checkbox',{name:/Highlight streaks/}).uncheck();
  await page.locator('.heatmap-more summary').click();
  await page.locator('[data-date="2026-01-05"]').click();
  if(await page.getByRole('button',{name:'Clear day',exact:true}).isEnabled()) await page.getByRole('button',{name:'Clear day',exact:true}).click();
  assert.equal(await page.locator('[data-date="2026-01-05"]').getAttribute('data-value'),'0');
  await page.getByRole('button',{name:'Add session',exact:true}).click();
  assert.equal(await page.locator('[data-date="2026-01-05"]').getAttribute('data-value'),'1');
  await choose('layout','months');
  assert.equal(await page.locator('[data-date="2026-01-05"]').getAttribute('data-value'),'1');
  await page.locator('[data-date="2026-01-05"]').focus();
  await page.keyboard.press('ArrowRight');
  assert.equal(await page.locator('.day-cell:focus').getAttribute('data-date'),'2026-01-06');
  await choose('layout','year');
  await page.locator('.day-cell[tabindex="0"]').focus();
  await page.keyboard.press('ArrowRight');
  assert.equal(await page.locator('.day-cell:focus').getAttribute('data-date'),'2026-01-13');
  await choose('shape','squares');
  const gridSize=await page.locator('.calendar-week').boundingBox();
  assert.ok(gridSize.height<140,'Annual overview must have GitHub-like height');
  assert.ok(gridSize.width<880,'Annual overview must stay compact');
  await page.locator('a.source-pill[data-jump]').first().click();
  assert.equal(await page.locator(':focus').getAttribute('id'),'source-1');
  await page.getByRole('button',{name:'Save Calendar heatmap',exact:true}).click();
  await page.reload();
  assert.equal(await page.getByRole('button',{name:'Unsave Calendar heatmap',exact:true}).getAttribute('aria-pressed'),'true');
  await page.screenshot({path:root+'test-results/heatmap-desktop.png',fullPage:true});
  await page.locator('.heatmap-demo').screenshot({path:root+'test-results/heatmap-compact.png'});
  await route('saved');
  assert.equal(await page.locator('.pattern-card').count(),1);
  await route('patterns/streaks');
  assert.equal(await page.locator('#streak-current').textContent(),'2 days');
  assert.equal(await page.locator('#streak-longest').textContent(),'4 days');
  await page.locator('[data-streak-day="13"]').click();
  assert.equal(await page.locator('#streak-current').textContent(),'0 days');
  await page.getByRole('button',{name:'Reset example'}).click();
  await page.locator('[data-streak-day="11"]').click();
  assert.equal(await page.locator('#streak-current').textContent(),'7 days');
  assert.equal(await page.locator('#streak-longest').textContent(),'7 days');
  await route('patterns/tabs');
  await page.getByRole('tab',{name:'Activity',exact:true}).click();
  assert.equal(await page.locator('[role="tabpanel"]:visible').getAttribute('id'),'reading-panel-1');
  await page.getByRole('tab',{name:'Activity',exact:true}).press('ArrowRight');
  assert.equal(await page.locator('[role="tabpanel"]:visible').getAttribute('id'),'reading-panel-2');
  await page.getByLabel('Require Enter or Space to activate a focused tab').check();
  await page.getByRole('tab',{name:'Details',exact:true}).focus();
  await page.keyboard.press('Home');
  assert.equal(await page.locator('[role="tabpanel"]:visible').getAttribute('id'),'reading-panel-2');
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('[role="tabpanel"]:visible').getAttribute('id'),'reading-panel-0');
  await route('patterns/progressive-disclosure');
  await page.locator('.example-disclosure summary').nth(1).click();
  assert.equal(await page.locator('.example-disclosure[open]').count(),2);
  await page.getByLabel('Keep only one section open at a time').check();
  assert.equal(await page.locator('.example-disclosure[open]').count(),1);
  await page.locator('.example-disclosure summary').nth(2).click();
  assert.equal(await page.locator('.example-disclosure[open]').count(),1);
  await page.setViewportSize({width:390,height:844});
  for(const path of ['', 'saved', 'about', 'patterns/calendar-heatmap', 'patterns/streaks', 'patterns/tabs', 'patterns/progressive-disclosure']) {
    await route(path);
    await noOverflow('Phone '+path);
  }
  await route();
  await page.screenshot({path:root+'test-results/home-phone.png',fullPage:true});
  await route('patterns/calendar-heatmap');
  for(const shape of ['squares','dots','rounded']) for(const encoding of ['heatmap','completion','size']) for(const layout of ['year','period','months']) {
    await choose('shape',shape);await choose('encoding',encoding);await choose('layout',layout);
    await noOverflow('Phone '+[shape,encoding,layout].join('/'));
  }
  await choose('shape','squares');await choose('encoding','heatmap');await choose('layout','period');
  await page.getByRole('checkbox',{name:/Highlight streaks/}).check();
  await page.screenshot({path:root+'test-results/heatmap-phone.png',fullPage:true});
  await page.setViewportSize({width:320,height:740});
  await noOverflow('Small phone heatmap');
  await route('patterns/streaks');await noOverflow('Small phone streaks');
  await route('patterns/missing');
  assert.ok((await page.locator('h1').textContent()).includes('isn’t here yet'));
  assert.deepEqual(errors,[]);
  console.log('PASS: 27 independent heatmap combinations on desktop and phone, compact cell geometry, periods, week starts, palette and density, streak highlights and calculations, Hugeicons glyphs, citation pills, editing, keyboard navigation, bookmarks, search, tabs, disclosure and missing routes. No browser console errors.');
} finally { await browser.close(); }
