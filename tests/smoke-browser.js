'use strict';
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.addInitScript(() => {
    localStorage.setItem('md_ui_language_chosen', '1');
    localStorage.setItem('md_prefs', JSON.stringify({ uiLang: 'fa' }));
  });
  page.setDefaultTimeout(8000);
  page.setDefaultNavigationTimeout(20000);
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  const step = name => console.log('[smoke] ' + name);

  try {
    const url = process.env.APP_URL;
    assert.ok(url, 'APP_URL must be supplied by the Pages deployment');
    step('open deployed app');
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 20000 });
    await page.waitForFunction(() => window.__zunoMainHandlersReady === true, { timeout: 12000 });
    await page.waitForFunction(() => !document.getElementById('meinSplash'), { timeout: 8000 });

    step('verify core startup');
    const startup = await page.evaluate(() => ({
      words: words.length,
      expanded: zunoExpandedVocabulary.length,
      dictionary: typeof searchDict === 'function',
      conjugation: typeof conj === 'function',
      grammar: Array.isArray(grammarLessons) && grammarLessons.length
    }));
    assert.ok(startup.words > 1000, 'Main A1 dictionary did not initialise');
    assert.ok(startup.expanded > 100, 'Expanded vocabulary did not initialise');
    assert.equal(startup.dictionary, true, 'Dictionary engine did not initialise');
    assert.equal(startup.conjugation, true, 'Conjugation engine did not initialise');
    assert.ok(startup.grammar > 10, 'Grammar lessons did not initialise');

    step('verify verb conjugation');
    await page.locator('.nav button[data-page="verbs"]').click();
    await page.locator('#verbInput').fill('machen');
    await page.locator('#conjugate').click();
    await page.waitForFunction(() => document.querySelector('#verbOutput').textContent.includes('mache'), { timeout: 8000 });
    const verbResult = await page.locator('#verbOutput').innerText();
    assert.match(verbResult, /mache/);
    assert.match(verbResult, /انجام دادن/);
    assert.match(verbResult, /ماشِن/);
    assert.match(verbResult, /مثال‌ها/);
    assert.match(verbResult, /Präteritum/);
    assert.match(verbResult, /Futur I/);
    assert.equal(await page.locator('#page-verbs .verb-library').count(), 0, 'Verb library must not be visible');
    assert.equal(await page.locator('#page-verbs #zunoA1VerbBank').count(), 0, 'Supplementary A1 verb bank must not be visible');
    assert.equal(await page.locator('#page-verbs #zunoPastLesson').count(), 0, 'Step-by-step past-tense lesson must not be visible');
    assert.equal(await page.locator('#page-verbs .verb-level-note').count(), 0, 'Verb level classification must not be visible');

    step('verify interface language and direction');
    await page.locator('#topLanguageTrigger').click();
    await page.locator('.language-flag[data-ui-lang="en"]').click();
    await page.waitForFunction(() => document.documentElement.lang === 'en' && document.documentElement.dir === 'ltr', { timeout: 8000 });

    step('verify grammar navigation');
    await page.locator('.nav button[data-page="grammar"]').click();
    await page.waitForFunction(() => !document.querySelector('#page-grammar').classList.contains('hidden'), { timeout: 8000 });
    assert.ok(await page.locator('#grammarSelect option').count() > 10, 'Grammar selector is empty');

    step('verify dictionary tab exact and partial search');
    await page.locator('.nav button[data-page="dictionary"]').click();
    await page.locator('#dictSearch').fill('Haus');
    await page.waitForFunction(() => document.querySelector('#dictResults').textContent.includes('Haus'), { timeout: 8000 });
    assert.ok(await page.locator('#dictResults .dict-examples').count() > 0, 'Dictionary exact search must render the full dictionary record');
    await page.locator('#dictSearch').fill('Wohn');
    await page.locator('#dictResults [data-dict-suggestion]').first().waitFor({ state: 'visible', timeout: 8000 });
    await page.locator('#dictResults [data-dict-suggestion]').first().click();
    await page.waitForFunction(() => document.querySelector('#dictResults').textContent.includes('Wohnung'), { timeout: 8000 });
    assert.ok(await page.locator('#dictResults .dict-examples').count() > 0, 'Selecting a partial dictionary result must render examples and full details');

    step('verify global word search button and full results');
    await page.locator('#globalWordSearch').fill('Haus');
    await page.locator('#globalSearchButton').click();
    await page.waitForFunction(() => !document.querySelector('#page-dictionary').classList.contains('hidden'), { timeout: 8000 });
    await page.waitForFunction(() => document.querySelector('#dictResults').textContent.includes('Haus'), { timeout: 8000 });
    assert.ok(await page.locator('#dictResults .result').count() > 0, 'Global search button must render a result card, not only a preview');
    await page.locator('#globalWordSearch').fill('Wohn');
    await page.locator('#globalSearchButton').click();
    await page.waitForFunction(() => document.querySelector('#dictResults').textContent.includes('Wohnung'), { timeout: 8000 });
    assert.ok(await page.locator('#dictResults .result').count() > 0, 'Partial global search must render matching result cards');

    step('verify selecting a global dictionary suggestion renders its exact record');
    await page.locator('#globalWordSearch').fill('Apf');
    await page.locator('.global-suggestion[data-global-index="0"]').waitFor({ state: 'visible', timeout: 8000 });
    await page.locator('.global-suggestion[data-global-index="0"]').click();
    await page.waitForFunction(() => document.querySelector('#dictResults').textContent.includes('Apfel'), { timeout: 8000 });
    assert.ok(await page.locator('#dictResults .result').count() > 0, 'Selecting a global suggestion must render the full dictionary record');
    assert.match(await page.locator('#dictResults').innerText(), /سیب|Apfel/i);

    assert.deepEqual(pageErrors, [], 'Browser runtime errors were reported: ' + pageErrors.join(' | '));
    step('PASS: startup, dictionary, conjugation, language direction, grammar navigation, and global search');
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
