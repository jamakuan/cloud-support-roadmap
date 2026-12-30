// Run against a local copy only. See README for setup.
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const {chromium} = require('playwright-core');

const origin = 'http://127.0.0.1:' + (process.env.CLOUDPATH_PORT || '8192');
const cloudKey = 'cloud-support-roadmap-v1';
const careerKey = 'cloudpath-career-v1';

async function exercise(browser, width, height, mobile) {
  const page = await browser.newPage({viewport: {width, height}, isMobile: mobile, hasTouch: mobile});
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const text = selector => page.locator(selector).textContent();
  const read = key => page.evaluate(k => localStorage.getItem(k), key);
  async function layout() {
    const overflow = await page.evaluate(() => {
      const nodes = document.querySelectorAll('html, .wrap, .hero, #projectPanel, #choices, #brief, .listing, #drawer, #editor');
      return [...nodes].filter(el => el.scrollWidth > el.clientWidth + 1)
        .map(el => [el.id || el.className || el.tagName, el.scrollWidth, el.clientWidth]);
    });
    assert.deepEqual(overflow, [], 'Horizontal overflow at ' + width + ': ' + JSON.stringify(overflow));
  }
  async function exportFile() {
    await page.click('#backup summary');
    const download = page.waitForEvent('download');
    await page.click('#saveFile');
    return (await download).path();
  }
  async function importFile(file, expected) {
    await page.click('#backup summary');
    const chooser = page.waitForEvent('filechooser');
    await page.click('#loadFile');
    if (expected === '已儲存進度') page.once('dialog', dialog => dialog.accept());
    await (await chooser).setFiles(file);
    await page.waitForFunction(message => {
      const toast = document.querySelector('#toast');
      return !document.querySelector('#file').value && !toast.hidden && toast.textContent === message;
    }, expected);
  }
  await page.goto(origin + '/#roadmap');
  await page.click('[data-id="L01"] button');
  await page.selectOption('#state', '進行中');
  await page.fill('#minutes', '15');
  await page.fill('#note', 'QA cloud');
  await page.click('#editor .primary');
  const originalCloud = await read(cloudKey);
  const cloudFile = await exportFile();
  assert.equal(JSON.parse(await fs.readFile(cloudFile, 'utf8')).progress.L01.minutes, 15);

  await page.click('nav a[href="#career"]');
  await page.waitForSelector('#projectPanel');
  assert.equal(await text('#count'), '0');
  assert.equal(await text('#spent'), '0');
  assert.equal(await page.locator('#choices button').count(), 6);
  const briefs = new Set(), exercises = new Set();
  for (const id of 'ABCDEF') {
    const choice = page.locator('#choices button').filter({hasText: id + ' · '});
    await choice.click();
    assert.equal(await choice.getAttribute('aria-pressed'), 'true');
    briefs.add(await text('#brief'));
    await layout();
    await page.click('[data-id="AI01"] button');
    const name = (await choice.locator('strong').textContent()).slice(4);
    const heading = page.locator('#detail h3').filter({hasText: name + ' · 階段練習'});
    exercises.add(await heading.evaluate(el => el.nextSibling.textContent));
    await layout();
    await page.click('#closeDrawer');
  }
  assert.equal(briefs.size, 6);
  assert.equal(exercises.size, 6);
  await page.click('[data-id="AI01"] button');
  await page.selectOption('#state', '通過');
  await page.fill('#estimate', '1.25');
  await page.fill('#minutes', '90');
  await page.fill('#note', '   ');
  await page.click('#editor .primary');
  assert.ok(await page.locator('#note').evaluate(el => el.validity.customError));
  assert.equal(await text('#count'), '0');
  await page.fill('#note', 'QA evidence');
  await page.click('#editor .primary');
  await page.reload();
  assert.equal(await text('#count'), '1');
  assert.equal(await text('#spent'), '1.5');
  assert.match(await text('#choices [aria-pressed=true]'), /^F · /);
  await page.click('[data-id="AI01"] button');
  for (const [id, value] of Object.entries({estimate:'1.25', minutes:'90', state:'通過', note:'QA evidence'}))
    assert.equal(await page.inputValue('#' + id), value);
  await page.click('#closeDrawer');
  const guides = await page.evaluate(() => window.DATA.career.tasks);
  assert.equal(guides.length, 35);
  for (const task of guides) {
    await page.fill('#query', task.id);
    await page.click('[data-id="' + task.id + '"] button');
    assert.deepEqual(await page.locator('#detail li').allTextContents(), task.steps);
    assert.ok((await text('#detail')).includes(task.question));
    assert.equal(await page.locator('#detail a').count(), task.refs.length);
    await layout();
    await page.click('#closeDrawer');
  }
  for (const term of [guides[0].steps[0], guides[0].question]) {
    await page.fill('#query', term);
    assert.equal(await text('#results'), '1');
  }
  await page.fill('#query', '');
  const originalCareer = await read(careerKey);
  const careerFile = await exportFile();
  const wrongPath = '請切換到備份所屬路線再匯入';
  await importFile(cloudFile, wrongPath);
  assert.equal(await read(careerKey), originalCareer);
  await page.click('#choices button:first-child');
  assert.equal(await text('#count'), '1');
  await page.click('[data-id="AI01"] button');
  await page.fill('#minutes', '120');
  await page.click('#editor .primary');
  assert.notEqual(await read(careerKey), originalCareer);
  await importFile(careerFile, '已儲存進度');
  assert.equal(await read(careerKey), originalCareer);
  assert.equal(await text('#spent'), '1.5');
  assert.match(await text('#choices [aria-pressed=true]'), /^F · /);
  await page.click('nav a[href="#roadmap"]');
  await page.waitForSelector('[data-id="L01"]');
  assert.equal(await text('#total'), '540');
  assert.equal(await text('#spent'), '0.25');
  await importFile(careerFile, wrongPath);
  assert.equal(await read(cloudKey), originalCloud);
  assert.equal(await read(careerKey), originalCareer);
  await page.click('[data-id="L01"] button');
  await page.fill('#minutes', '45');
  await page.click('#editor .primary');
  assert.notEqual(await read(cloudKey), originalCloud);
  await importFile(cloudFile, '已儲存進度');
  assert.equal(await read(cloudKey), originalCloud);
  assert.equal(await read(careerKey), originalCareer);
  await layout();
  assert.deepEqual(errors, []);
  await page.close();
  console.log('PASS', width, height);
}

(async () => {
  const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH});
  try {
    console.log('Chromium', browser.version());
    await exercise(browser, 1440, 900, false);
    await exercise(browser, 390, 844, true);
  } finally {
    await browser.close();
  }
})().catch(error => {console.error(error); process.exitCode = 1;});
