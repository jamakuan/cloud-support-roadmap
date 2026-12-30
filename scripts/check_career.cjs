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
  // Simulate a returning visitor whose unversioned scripts predate the AI route.
  await page.route(/\/(app|data)\.js$/, route => route.fulfill({
    contentType: 'application/javascript',
    body: route.request().url().endsWith('/data.js') ? 'window.DATA = {tasks: [], stages: []};'
      : 'window.onhashchange = () => { location.hash = "roadmap"; };'
  }));
  const assets = new Set(['app.js', 'data.js', 'market.js', 'projects.js', 'style.css', 'market.css', 'activity.css', 'activity.js']);
  page.on('response', response => {
    const url = new URL(response.url());
    if (response.ok() && url.origin === origin && /^\?v=[a-f0-9]{16}$/.test(url.search))
      assets.delete(url.pathname.slice(1));
  });
  await page.goto(origin + '/#roadmap');
  assert.deepEqual([...assets], [], 'Missing versioned assets: ' + [...assets].join(', '));
  assert.ok(await page.isHidden('#projectPanel'));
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
  assert.equal(new URL(page.url()).hash, '#career');
  assert.equal(await text('#total'), '35');
  assert.equal(await text('#count'), '0');
  assert.equal(await text('#spent'), '0');
  assert.equal(await page.locator('#choices button').count(), 6);
  const briefs = new Set(), exercises = new Set();
  for (const id of 'ABCDEF') {
    const choice = page.locator('#choices button').filter({hasText: id + ' · '});
    await choice.click();
    assert.equal(await choice.getAttribute('aria-pressed'), 'true');
    briefs.add(await text('#brief'));
    const lessons = await page.evaluate(() => DATA.career.tasks.filter(t=>t.lesson));
    for (const task of lessons) {
      await page.fill('#query',task.id);
      await page.click('[data-id="' + task.id + '"] button');
      assert.ok((await text('.lesson')).includes(task.lesson.cases[id]));
      await page.click('#closeDrawer');
    }
    await page.fill('#query','');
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
  const ids = guides.flatMap(t => t.stepIds);
  assert.equal(new Set(ids).size, ids.length);
  const oldIds = (await fs.readFile(__dirname + '/../tasks/career-steps.txt', 'utf8')).match(/AI[0-9]+-[0-9]+/g);
  assert.equal(oldIds.length, 144);
  for (const id of oldIds) assert.ok(ids.includes(id), id);
  assert.equal(guides.filter(t => t.lesson).length, 35);
  assert.equal(await text('#stepTotal'), String(ids.length));
  for (const task of guides) {
    await page.fill('#query', task.id);
    await page.click('[data-id="' + task.id + '"] button');
    assert.deepEqual(await page.locator('#detail li .stepText').allTextContents(), task.steps);
    assert.deepEqual(await page.locator('#detail [data-step-id]').evaluateAll(
      rows => rows.map(el => el.dataset.stepId)), task.stepIds);
    assert.equal(await page.locator('#detail .stepDone').count(), task.steps.length);
    assert.equal(await page.locator('#detail .stepMinutes').count(), task.steps.length);
    assert.ok((await text('#detail')).includes(task.question));
    if (task.lesson) {
      assert.equal(await text('.lesson code'), task.lesson.code);
      assert.deepEqual(await page.locator('.stepTag').allTextContents(),task.tags.map(tag => tag.label));
      assert.equal(await page.isVisible('.lesson code'),task.id !== 'AI35');
      await page.click('.lesson summary');
      assert.ok(await page.isVisible('.lesson code'));
      assert.ok(await page.isVisible('.lesson details[open]'));
      await page.click('.phaseExam summary');
      assert.ok((await text('.phaseExam')).includes(task.lesson.final));
    } else assert.equal(await page.locator('.lesson').count(),0);
    assert.equal(await page.locator('#detail a').count(), task.refs.length);
    await layout();
    await page.click('#closeDrawer');
  }
  for (const term of [guides[0].steps[0], guides[0].question]) {
    await page.fill('#query', term);
    assert.equal(await text('#results'), '1');
  }
  await page.fill('#query', '');
  const legacy = JSON.parse(await read(careerKey));
  delete legacy.progress.AI01.stepProgress;
  delete legacy.progress.AI01.daily;
  const backup = data => ({name:'career.json', mimeType:'application/json',
    buffer:Buffer.from(JSON.stringify({version:1, path:'career', ...data}))});
  // A v1 backup from before lesson expansion contains only the original step IDs.
  const prior = {project:'F', progress:{}};
  for (const t of guides) {
    const original = oldIds.filter(id => id.startsWith(t.id + '-'));
    prior.progress[t.id] = {state:'進行中', minutes:original.length, note:t.id,
      stepProgress:Object.fromEntries(original.map(id=>[id,{done:true,minutes:1}]))};
  }
  await importFile(backup(prior), '已儲存進度');
  await page.reload();
  assert.equal(await text('#stepCount'), '144');
  assert.deepEqual(JSON.parse(await read(careerKey)),prior);
  await importFile(backup(legacy), '已儲存進度');
  const today = await page.inputValue('#activityDate');
  const day = offset => new Date(Date.parse(today) + offset * 86400000).toISOString().slice(0,10);
  assert.equal(await text('#activityToday'), '0');
  assert.equal(await text('#activityUndated'), '90');
  await page.click('#activityAdd');
  await page.fill('#minutes', '');
  await page.locator('#minutes').pressSequentially('120');
  assert.equal(await page.inputValue('#logMinutes'), '30');
  await page.fill('#logDate',day(1));
  assert.ok(await page.isDisabled('#logMinutes'));
  await page.fill('#logDate',day(-1));
  await page.selectOption('#logMode','assign');
  await page.fill('#logMinutes','45');
  await page.click('#editor .primary');
  await page.reload();
  assert.equal(await text('#activityStreak'),'2');
  assert.equal(await text('#activityToday'),'30');
  assert.equal(await text('#activityWeek'),new Date(today).getUTCDay()===1?'30':'75');
  assert.equal(await text('#activityUndated'),'45');
  await page.click('[data-date="'+day(-1)+'"]');
  await page.click('.activityEntry[data-task-id="AI01"]');
  assert.equal(await page.inputValue('#logMinutes'),'45');
  await page.fill('#logMinutes','35');
  await page.click('#editor .primary');
  assert.equal(JSON.parse(await read(careerKey)).progress.AI01.minutes,110);
  await importFile(backup(legacy), '已儲存進度');
  const first = '[data-step-id="AI01-01"]';
  const second = '[data-step-id="AI01-02"]';
  await page.click('[data-id="AI01"] button');
  assert.equal(await page.inputValue('#minutes'), '90');
  await page.check(first + ' .stepDone');
  await page.fill(second + ' .stepMinutes', '999999');
  assert.ok(await page.locator('#minutes').evaluate(el => el.validity.customError));
  await page.fill(second + ' .stepMinutes', '30');
  assert.ok(await page.locator('#minutes').evaluate(el => el.validity.valid));
  await page.check(second + ' .stepDone');
  await page.uncheck(second + ' .stepDone');
  assert.equal(await text('#taskMinutes'), '120');
  await page.click('#editor .primary');
  await page.reload();
  assert.equal(await text('#spent'), '2');
  assert.equal(await text('#stepCount'), '1');
  await page.click('[data-id="AI01"] button');
  assert.equal(await page.inputValue('#minutes'), '90');
  assert.ok(await page.isChecked(first + ' .stepDone'));
  assert.ok(!await page.isChecked(second + ' .stepDone'));
  assert.equal(await page.inputValue(second + ' .stepMinutes'), '30');
  await page.click('#editor .primary');
  assert.equal(await text('#spent'), '2');
  await page.click('[data-id="AI02"] button');
  for (const step of await page.locator('.stepDone').all()) await step.check();
  await page.click('#editor .primary');
  assert.equal(await text('#count'), '1');
  assert.equal(await text('#stepCount'), String(1 + guides[1].steps.length));
  for (const [id,done,minutes] of [['AI02-01',true,1],['AI01-01','yes',1],
      ['AI01-01',true,-1],['AI01-01',false,1.5],['AI01-01',false,91]]) {
    const before = await read(careerKey);
    const bad = structuredClone(legacy);
    bad.progress.AI01.stepProgress = {[id]:{done,minutes}};
    await importFile(backup(bad), '備份格式錯誤，未變更進度');
    assert.equal(await read(careerKey), before);
  }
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
  assert.equal(await text('#spent'), '2');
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
