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
  const expected = path===''?'Explore the patterns':path==='saved'?'Your saved patterns':path==='about'?'An encyclopedia':path==='patterns/calendar-heatmap'?'Calendar heatmap':path==='patterns/tabs'?'Tabs':path==='patterns/progressive-disclosure'?'Progressive disclosure':'That entry isn’t here yet.';
  await page.locator('main h1').filter({hasText:expected}).waitFor();
}
async function noOverflow(label) { assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),label+' has page overflow'); }
try {
  await route();
  assert.equal(await page.locator('.pattern-card').count(),3);
  await noOverflow('Desktop home');
  await page.screenshot({path:root+'test-results/home-desktop.png',fullPage:true});
  await page.getByRole('button',{name:'Find a pattern'}).click();
  await page.getByRole('searchbox').fill('habit');
  assert.equal(await page.locator('.search-result').count(),1);
  await page.getByRole('searchbox').press('Enter');
  await page.waitForURL('**#/patterns/calendar-heatmap');
  await page.locator('.day-cell').first().waitFor();
  assert.equal(await page.locator('.day-cell').count(),90);
  for(const variant of ['squares','dots','rounded','completion','size','months']) {
    await page.locator(`[data-variant="${variant}"]`).click();
    assert.equal(await page.locator(`[data-variant="${variant}"]`).getAttribute('aria-pressed'),'true');
    assert.equal(await page.locator('.day-cell').count(),90);
    assert.equal(await page.locator('.day-cell[tabindex="0"]').count(),1);
    assert.equal(await page.locator('#calendar-data tbody tr').count(),90);
    if(variant==='squares') {
      const box=await page.locator('.day-mark').first().boundingBox();
      assert.ok(Math.abs(box.width-box.height)<1,'Square cells must be square');
    }
    await noOverflow('Desktop heatmap '+variant);
  }
  await page.locator('[data-variant="dots"]').click();
  await page.locator('[data-date="2026-01-05"]').click();
  if(await page.getByRole('button',{name:'Clear day',exact:true}).isEnabled()) await page.getByRole('button',{name:'Clear day',exact:true}).click();
  assert.equal(await page.locator('[data-date="2026-01-05"]').getAttribute('data-value'),'0');
  await page.getByRole('button',{name:'Add a session',exact:true}).click();
  assert.equal(await page.locator('[data-date="2026-01-05"]').getAttribute('data-value'),'1');
  await page.locator('[data-variant="months"]').click();
  assert.equal(await page.locator('[data-date="2026-01-05"]').getAttribute('data-value'),'1');
  await page.locator('[data-date="2026-01-05"]').focus();
  await page.keyboard.press('ArrowRight');
  assert.equal(await page.locator('.day-cell:focus').getAttribute('data-date'),'2026-01-06');
  await page.locator('[data-variant="squares"]').click();
  await page.locator('.day-cell[tabindex="0"]').focus();
  await page.keyboard.press('ArrowRight');
  assert.equal(await page.locator('.day-cell:focus').getAttribute('data-date'),'2026-01-13');
  await page.getByRole('button',{name:'Save Calendar heatmap',exact:true}).click();
  await page.reload();
  assert.equal(await page.getByRole('button',{name:'Unsave Calendar heatmap',exact:true}).getAttribute('aria-pressed'),'true');
  await page.screenshot({path:root+'test-results/heatmap-desktop.png',fullPage:true});
  await route('saved');
  assert.equal(await page.locator('.pattern-card').count(),1);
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
  for(const path of ['', 'saved', 'about', 'patterns/calendar-heatmap', 'patterns/tabs', 'patterns/progressive-disclosure']) {
    await route(path);
    await noOverflow('Phone '+path);
  }
  await route();
  await page.screenshot({path:root+'test-results/home-phone.png',fullPage:true});
  await route('patterns/calendar-heatmap');
  for(const variant of ['squares','dots','rounded','completion','size','months']) {
    await page.locator(`[data-variant="${variant}"]`).click();
    await noOverflow('Phone heatmap '+variant);
  }
  await page.screenshot({path:root+'test-results/heatmap-phone.png',fullPage:true});
  await page.setViewportSize({width:320,height:740});
  await noOverflow('Small phone heatmap');
  await route('patterns/missing');
  assert.ok((await page.locator('h1').textContent()).includes('isn’t here yet'));
  assert.deepEqual(errors,[]);
  console.log('PASS: desktop + phone layouts, all six heatmaps, date selection, session edits, keyboard navigation, saved-pattern persistence, search, both tab modes, disclosure modes, and missing routes. No browser console errors.');
} finally { await browser.close(); }
