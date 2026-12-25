'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const recovery = fs.readFileSync(path.join(root, 'zuno-recovery.js'), 'utf8');
const worker = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');

const inlineScripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
  .filter(match => !/\bsrc\s*=/.test(match[1]))
  .map(match => match[2])
  .filter(source => source.trim());

assert.ok(inlineScripts.length >= 2, 'The main app and startup script must be present');
const printableExport = inlineScripts.find(source => source.includes('const html=\'<!doctype html>'));
assert.ok(printableExport && !/<script\\b/i.test(printableExport.slice(printableExport.indexOf("const html="), printableExport.indexOf("const blob="))), 'Printable flashcard export must not embed unrelated application scripts');
for (const [index, source] of inlineScripts.entries()) {
  new vm.Script(source, { filename: 'index.html:inline-script-' + (index + 1) });
}

const localScripts = fs.readdirSync(root).filter(name => name.endsWith('.js'));
for (const name of localScripts) {
  const source = fs.readFileSync(path.join(root, name), 'utf8');
  new vm.Script(source, { filename: name });
}

const main = inlineScripts.find(source => source.includes('const base=['));
assert.ok(main, 'Main application script must exist');
const readyAt = main.indexOf('window.__zunoMainHandlersReady=true;');
assert.ok(readyAt > main.indexOf('applyInterfaceLanguage();'), 'Main-ready flag must be set only after core initialisation');
assert.ok(main.includes("closest('script,style,noscript,template')"), 'Localization must not rewrite executable or template source text');
const workerCacheVersion = worker.match(/const CACHE=['"]zuno-v(\d+)['"];/);
assert.ok(workerCacheVersion, 'Service worker cache version must be declared');
assert.ok(main.includes("register('./sw.js?v=" + workerCacheVersion[1] + "')"), 'HTML must register the current service-worker version');

const scriptSources = [...html.matchAll(/<script\b[^>]*src=["']([^"']+)["'][^>]*>/gi)].map(match => match[1]);
const precacheMatch = worker.match(/const FILES=(\[[\s\S]*?\]);/);
assert.ok(precacheMatch, 'Service worker precache list must exist');
const precache = vm.runInNewContext(precacheMatch[1]);
for (const src of scriptSources) {
  const localPath = src.split(/[?#]/)[0].replace(/^\.\//, '');
  assert.ok(fs.existsSync(path.join(root, localPath)), 'Script asset is missing: ' + src);
  assert.ok(precache.includes(src), 'Script asset must be precached with its exact URL: ' + src);
}
assert.ok(worker.includes("const CACHE='zuno-v" + workerCacheVersion[1] + "'"), 'Service worker cache version must match');
assert.ok(worker.includes("'./zuno-recovery.js?v=3'"), 'Updated recovery script must be precached');

assert.ok(recovery.includes('function setRecoveryLanguage(value)'), 'Recovery mode must restore the language selector');
assert.ok(recovery.includes("closest('.language-flag')"), 'Recovery mode must restore top language buttons');
assert.ok(recovery.includes("closest('#topLanguageTrigger')"), 'Recovery mode must restore the top language menu');
assert.ok(recovery.includes("closest('#conjugate')"), 'Recovery mode must restore verb conjugation');
assert.ok(!html.includes('zuno-past-tense.js') && !worker.includes('zuno-past-tense.js'), 'Unrequested step-by-step past-tense module must be removed');
assert.ok(!html.includes('کتابخانه فعل‌ها') && !html.includes('verbLibrarySearch'), 'Verb library must not appear in the app');
assert.ok(!html.includes('بانک تکمیلی افعال A1') && !html.includes('آموزش مرحله‌ای زمان گذشته فعل‌ها') && !html.includes('سطح و درس صرف گذشته:'), 'Unrequested verb bank, staged past lesson and level metadata must be absent');
assert.ok(!html.includes('بانک تکمیلی افعال A1') && !html.includes('conjugationHtml'), 'Extra verb bank and dictionary conjugation must be removed');
assert.ok(!recovery.includes('verbLibrary') && !recovery.includes("[data-verb]"), 'Recovery must not recreate removed verb library controls');
assert.ok(!html.includes('verb-level-note') && !html.includes('verb-suggest-level') && !html.includes('levelOfVerb') && !html.includes('verbLevels'), 'Verb level labels and grouping must not appear');
assert.ok(recovery.includes("e.target.id==='dictSearch'"), 'Recovery mode must restore dictionary search');
assert.ok(!recovery.includes('برخی قابلیت‌های جانبی بارگذاری نشدند'), 'Obsolete recovery warning must not return');

const dictionaryData = fs.readFileSync(path.join(root, 'zuno-starten-wir-data.js'), 'utf8');
const expandedData = fs.readFileSync(path.join(root, 'zuno-expanded-vocabulary.js'), 'utf8');
const dictionaryContext = {};
vm.runInNewContext(dictionaryData + '\nglobalThis.__data = zunoTriLexData;', dictionaryContext);
const expandedContext = {};
vm.runInNewContext(expandedData + '\nglobalThis.__data = zunoExpandedVocabulary;', expandedContext);
assert.ok(Array.isArray(dictionaryContext.__data) && dictionaryContext.__data.length > 100, 'Starten wir vocabulary data must load');
assert.ok(Array.isArray(expandedContext.__data) && expandedContext.__data.length > 100, 'Expanded vocabulary data must load');
for (const [index, word] of expandedContext.__data.entries()) assert.ok(Array.isArray(word) && word.length >= 9 && word[0], 'Expanded vocabulary row ' + index + ' is malformed');
assert.ok(main.includes('const grammarLessons=[') && main.includes('function renderGrammar()'), 'Core grammar lessons and renderer must exist');
assert.ok(/function searchDict\(/.test(main) && main.includes('function conj()'), 'Dictionary and conjugation engines must exist');
assert.ok(main.includes("searchDict(searchMode==='full')"), 'Dictionary full-search mode must remain available');
const selectedSearchHandler = main.slice(main.indexOf('function runGlobalSearchNow('), main.indexOf('function renderGlobalSuggestions()'));
assert.ok(selectedSearchHandler.includes("selectedWord") && selectedSearchHandler.includes("dictEntry(selectedWord)") && selectedSearchHandler.includes("page('dictionary',selectedWord?'skip-search':'full')"), 'Selected global suggestions must render their exact dictionary record without a second full-index search');
assert.ok(main.includes("globalSuggestions._matches?.[Number(btn.dataset.globalIndex)]") && main.includes("runGlobalSearchNow(w[0],false,w)"), 'Global suggestion selection must pass the selected record to the direct renderer');
assert.ok(main.includes("globalButton?.addEventListener('click',()=>runGlobalSearchNow(globalInput?.value))"), 'Toolbar search must use the internal dictionary path');
const globalSearchHandler = main.slice(main.indexOf('function runGlobalSearchNow('), main.indexOf('function renderGlobalSuggestions()'));
assert.ok(globalSearchHandler.includes("page('dictionary','skip-search')") && globalSearchHandler.includes("const found=exact.length?exact:partial"), 'Toolbar typed search must render bounded internal dictionary matches');
assert.ok(!globalSearchHandler.includes('openGoogleTranslate') && !globalSearchHandler.includes('window.location'), 'Toolbar dictionary search must never navigate away from Zuno');
assert.ok(main.includes('const dictionaryWord=words.find(w=>normalizeWord(w[0])===normalizeWord(v));'), 'Verb search must resolve dictionary meaning and pronunciation');
assert.ok(main.includes('const examples=dictionaryWord?dictionaryExamples(dictionaryWord):['), 'Verb search must show examples');
assert.ok(main.includes('Präteritum / گذشته ساده') && main.includes('Futur I / آینده نوع ۱'), 'Verb search must show multiple tenses');
assert.ok(main.includes('try{if(Array.isArray(zunoTriLexData))base.push(...zunoTriLexData);}catch(error)'), 'Starten wir data import must be isolated from core startup');
assert.ok(main.includes('try{if(Array.isArray(zunoExpandedVocabulary))base.push(...zunoExpandedVocabulary);}catch(error)'), 'Expanded vocabulary import must be isolated from core startup');

console.log('Zuno runtime wiring, script syntax, language recovery, dictionary, verbs, vocabulary and grammar checks passed.');
