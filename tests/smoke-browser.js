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

    step('verify dictionary search');
    await page.locator('.nav button[data-page="dictionary"]').click();
    const dictionaryTab = page.locator('.translate-tab[data-translate-tab="dictionary"]');
    // Re-select the tab even when its active marker is already set: the
    // selected marker and the panel visibility can briefly drift during
    // page navigation or startup hydration.
    await dictionaryTab.click();
    try {
      await page.locator('#dictPanel').waitFor({ state: 'visible', timeout: 8000 });
      await page.locator('#dictSearch').waitFor({ state: 'visible', timeout: 8000 });
    } catch (error) {
      const visibility = await page.evaluate(() => {
        const ids = ['page-dictionary', 'dictPanel', 'dictSearch'];
        return Object.fromEntries(ids.map(id => {
          const el = document.getElementById(id);
          if (!el) return [id, { missing: true }];
          const style = getComputedStyle(el);
          const ancestors = [];
          for (let node = el; node; node = node.parentElement) {
            if (node.classList?.contains('hidden') || node.hasAttribute?.('hidden')) {
              ancestors.push({ tag: node.tagName, id: node.id, classes: node.className, hiddenAttribute: node.hasAttribute('hidden') });
            }
          }
          return [id, {
            classes: el.className,
            hiddenAttribute: el.hasAttribute('hidden'),
            display: style.display,
            visibility: style.visibility,
            opacity: style.opacity,
            rect: (() => { const r = el.getBoundingClientRect(); return { width: r.width, height: r.height, top: r.top, left: r.left }; })(),
            hiddenAncestors: ancestors
          }];
        }));
      });
      console.error('[smoke] dictionary visibility diagnostics: ' + JSON.stringify(visibility));
      throw error;
    }
    const dictionaryState = await page.evaluate(() => {
      const input = document.querySelector('#dictSearch');
      const panel = document.querySelector('#dictPanel');
      const style = input ? getComputedStyle(input) : null;
      return { panelClass: panel?.className, inputClass: input?.className, disabled: input?.disabled, readOnly: input?.readOnly, display: style?.display, visibility: style?.visibility, rect: input ? (() => { const r = input.getBoundingClientRect(); return { width: r.width, height: r.height }; })() : null, activePage: [...document.querySelectorAll('.page')].find(x => !x.classList.contains('hidden'))?.id };
    });
    console.log('[smoke] dictionary state: ' + JSON.stringify(dictionaryState));
    await page.locator('#dictSearch').fill('Apfel');
    await page.waitForFunction(() => document.querySelector('#dictResults').textContent.includes('Apfel'), { timeout: 8000 });
    assert.match(await page.locator('#dictResults').innerText(), /سیب|Apfel/i);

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
