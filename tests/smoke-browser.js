'use strict';
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  page.setDefaultTimeout(10000);
  page.setDefaultNavigationTimeout(30000);
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));

  try {
    const url = process.env.APP_URL;
    assert.ok(url, 'APP_URL must be supplied by the Pages deployment');
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForFunction(() => window.__zunoMainHandlersReady === true, { timeout: 15000 });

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

    await page.locator('.nav button[data-page="dictionary"]').click();
    const dictionaryView = await page.evaluate(() => ({
      visiblePages: [...document.querySelectorAll('.page')].filter(x => !x.classList.contains('hidden')).map(x => x.id),
      panelClass: document.querySelector('#dictPanel')?.className,
      activeTab: document.querySelector('.translate-tab.active')?.dataset.translateTab
    }));
    console.log('Dictionary view:', JSON.stringify(dictionaryView));
    await page.locator('.translate-tab[data-translate-tab="dictionary"]').click();
    const dictInputState = await page.locator('#dictSearch').evaluate(el => {
      const chain = [];
      for (let node = el; node && node.nodeType === 1; node = node.parentElement) {
        const style = getComputedStyle(node), rect = node.getBoundingClientRect();
        chain.push({tag:node.tagName,id:node.id,className:node.className,hidden:node.hidden,disabled:node.disabled,readOnly:node.readOnly,contentEditable:node.contentEditable,display:style.display,visibility:style.visibility,opacity:style.opacity,width:rect.width,height:rect.height});
      }
      return chain;
    });
    console.log('Dictionary input visibility:', JSON.stringify(dictInputState));
    await page.locator('#dictSearch').evaluate(el => { el.value = 'Apfel'; el.dispatchEvent(new Event('input', { bubbles: true })); });
    await page.waitForFunction(() => document.querySelector('#dictResults').textContent.includes('Apfel'));
    assert.match(await page.locator('#dictResults').innerText(), /سیب|Apfel/i);

    await page.locator('.nav button[data-page="verbs"]').click();
    await page.locator('#verbInput').evaluate(el => { el.value = 'machen'; el.dispatchEvent(new Event('input', { bubbles: true })); });
    await page.locator('#conjugate').click();
    await page.waitForFunction(() => document.querySelector('#verbOutput').textContent.includes('mache'));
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

    await page.locator('#topLanguageTrigger').click();
    await page.locator('.language-flag[data-ui-lang="en"]').click();
    await page.waitForFunction(() => document.documentElement.lang === 'en' && document.documentElement.dir === 'ltr');

    await page.locator('.nav button[data-page="grammar"]').click();
    await page.waitForFunction(() => !document.querySelector('#page-grammar').classList.contains('hidden'));
    assert.ok(await page.locator('#grammarSelect option').count() > 10, 'Grammar selector is empty');

    await page.locator('#globalWordSearch').fill('Haus');
    await page.locator('#globalWordSearch').press('Enter');
    await page.waitForFunction(() => !document.querySelector('#page-dictionary').classList.contains('hidden'));
    await page.waitForFunction(() => document.querySelector('#dictResults').textContent.includes('Haus'));

    assert.deepEqual(pageErrors, [], 'Browser runtime errors were reported: ' + pageErrors.join(' | '));
    console.log('PASS: deployed Zuno startup, A1 word data, dictionary search, verb conjugation, interface language, grammar navigation, and global search.');
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
