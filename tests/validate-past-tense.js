'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const { PRONOUNS, AUXILIARIES, VERBS, QUESTIONS, SENTENCE_RULES, WORD_ORDER_TASKS, evaluateChoice, evaluateSentence, evaluateWordOrder, getQuestionMetadata, TRANSFORM_TASKS, evaluateTransform } = require(path.join(root, 'zuno-past-tense.js'));
assert.equal(PRONOUNS.length, 6);
assert.equal(VERBS.length, 60);
assert.equal(QUESTIONS.length, 88);
assert.equal(SENTENCE_RULES.length, 30);
assert.equal(evaluateChoice('', 0), null);
assert.equal(evaluateChoice('0', 0), true);
assert.equal(evaluateChoice('1', 0), false);
for (const item of QUESTIONS) {
  const meta = getQuestionMetadata(item);
  assert.ok(meta.level && meta.lesson, 'Every question must display a level and lesson');
  if (item.q.startsWith('A1 ·')) assert.equal(meta.level, 'A1');
  if (item.q.startsWith('A2 ·')) assert.equal(meta.level, 'A2');
}
for (const rule of SENTENCE_RULES) {
  assert.ok(rule.id && rule.expected && rule.level && rule.lesson);
  assert.ok(rule.accepted.length > 0);
  for (const accepted of rule.accepted) assert.equal(evaluateSentence(accepted, rule.accepted), true);
  assert.equal(evaluateSentence('Das ist ein falscher Satz.', rule.accepted), false);
}
for (const auxiliary of ['haben', 'sein']) assert.equal(AUXILIARIES[auxiliary].length, 6);
assert.equal(WORD_ORDER_TASKS.length, 8);
assert.equal(TRANSFORM_TASKS.length, 20);
for (const task of WORD_ORDER_TASKS) {
  assert.ok(task.id && task.translation && task.explanation && task.level && task.lesson);
  assert.ok(task.answer[0][0] === task.answer[0][0].toLocaleUpperCase('de-DE'), task.id + ' sentence must start with an uppercase word');
  assert.ok(['A1', 'A2'].includes(task.level));
  assert.equal(task.tokens.length, task.answer.length);
  assert.equal(new Set(task.tokens).size, task.tokens.length, task.id + ' tokens must be unique');
  assert.notDeepEqual(task.tokens, task.answer, task.id + ' must start scrambled');
  const correctIndexes = task.answer.map(word => task.tokens.indexOf(word));
  assert.ok(correctIndexes.every(index => index >= 0));
  assert.equal(new Set(correctIndexes).size, task.answer.length);
  assert.equal(evaluateWordOrder(task, correctIndexes), true, task.id + ' correct order');
  assert.equal(evaluateWordOrder(task, correctIndexes.slice(0, -1)), false, task.id + ' incomplete order');
  assert.equal(evaluateWordOrder(task, correctIndexes.slice().reverse()), false, task.id + ' reversed order');
  assert.equal(evaluateWordOrder(task, correctIndexes.map((index, i) => i === 1 ? correctIndexes[0] : index)), false, task.id + ' duplicate token');
}
const transformIds = new Set();
const requiredSubjects = ['ich', 'du', 'er', 'wir', 'ihr', 'sie'];
for (const task of TRANSFORM_TASKS) {
  assert.ok(task.id && task.subject && task.targetTense && task.verb && task.present && task.translation && task.expected);
  assert.ok(['A1', 'A2'].includes(task.level));
  assert.ok(task.lesson && task.source && task.source.startsWith('https://www.duden.de/konjugation/'));
  assert.ok(Array.isArray(task.accepted) && task.accepted.length > 0);
  assert.ok(!transformIds.has(task.id), 'Duplicate transform task: ' + task.id);
  transformIds.add(task.id);
  assert.equal(evaluateTransform(task.expected, task), true, task.id + ' expected sentence');
  assert.equal(evaluateTransform('Das ist ein falscher Satz.', task), false, task.id + ' rejects wrong sentence');
}
for (const tense of ['Perfekt', 'Präteritum']) {
  const covered = new Set(TRANSFORM_TASKS.filter(task => task.level === 'A1' && task.targetTense === tense).map(task => task.subject));
  for (const subject of requiredSubjects) assert.ok(covered.has(subject), tense + ' must cover ' + subject);
}
const names = new Set();
for (const item of VERBS) {
  assert.ok(item.verb && item.meaning && item.level && item.lesson && item.part);
  assert.ok(['A1', 'A2'].includes(item.level));
  assert.equal(item.past.length, 6, item.verb + ' must have six Präteritum forms');
  assert.ok(AUXILIARIES[item.aux], item.verb + ' has invalid auxiliary');
  if (item.altAux) assert.ok(AUXILIARIES[item.altAux]);
  assert.ok(!names.has(item.verb), 'Duplicate verb: ' + item.verb);
  names.add(item.verb);
}
for (const item of QUESTIONS) {
  assert.ok(Array.isArray(item.options) && item.options.length >= 2);
  assert.ok(Number.isInteger(item.answer) && item.answer >= 0 && item.answer < item.options.length);
  assert.ok(item.why);
}
const expected = {
  vergessen: { past: ['vergaß','vergaßest','vergaß','vergaßen','vergaßt','vergaßen'], part: 'vergessen', aux: 'haben' },
  einladen: { past: ['lud ein','ludest ein','lud ein','luden ein','ludet ein','luden ein'], part: 'eingeladen', aux: 'haben' },
  mitbringen: { past: ['brachte mit','brachtest mit','brachte mit','brachten mit','brachtet mit','brachten mit'], part: 'mitgebracht', aux: 'haben' },
  zurückkommen: { past: ['kam zurück','kamst zurück','kam zurück','kamen zurück','kamt zurück','kamen zurück'], part: 'zurückgekommen', aux: 'sein' },
  wohnen: { past: ['wohnte','wohntest','wohnte','wohnten','wohntet','wohnten'], part: 'gewohnt', aux: 'haben' },
  spielen: { past: ['spielte','spieltest','spielte','spielten','spieltet','spielten'], part: 'gespielt', aux: 'haben' },
  kaufen: { past: ['kaufte','kauftest','kaufte','kauften','kauftet','kauften'], part: 'gekauft', aux: 'haben' },
  fragen: { past: ['fragte','fragtest','fragte','fragten','fragtet','fragten'], part: 'gefragt', aux: 'haben' },
  sagen: { past: ['sagte','sagtest','sagte','sagten','sagtet','sagten'], part: 'gesagt', aux: 'haben' },
  hören: { past: ['hörte','hörtest','hörte','hörten','hörtet','hörten'], part: 'gehört', aux: 'haben' },
  kochen: { past: ['kochte','kochtest','kochte','kochten','kochtet','kochten'], part: 'gekocht', aux: 'haben' },
  suchen: { past: ['suchte','suchtest','suchte','suchten','suchtet','suchten'], part: 'gesucht', aux: 'haben' },
  öffnen: { past: ['öffnete','öffnetest','öffnete','öffneten','öffnetet','öffneten'], part: 'geöffnet', aux: 'haben' },
  erzählen: { past: ['erzählte','erzähltest','erzählte','erzählten','erzähltet','erzählten'], part: 'erzählt', aux: 'haben' },
  tanzen: { past: ['tanzte','tanztest','tanzte','tanzten','tanztet','tanzten'], part: 'getanzt', aux: 'haben' },
  reisen: { past: ['reiste','reistest','reiste','reisten','reistet','reisten'], part: 'gereist', aux: 'sein' },
  telefonieren: { past: ['telefonierte','telefoniertest','telefonierte','telefonierten','telefoniertet','telefonierten'], part: 'telefoniert', aux: 'haben' },
  antworten: { past: ['antwortete','antwortetest','antwortete','antworteten','antwortetet','antworteten'], part: 'geantwortet', aux: 'haben' },
  feiern: { past: ['feierte','feiertest','feierte','feierten','feiertet','feierten'], part: 'gefeiert', aux: 'haben' }
};
for (const [name, value] of Object.entries(expected)) {
  const actual = VERBS.find(item => item.verb === name);
  assert.ok(actual, 'Missing verb ' + name);
  assert.deepEqual(actual.past, value.past);
  assert.equal(actual.part, value.part);
  assert.equal(actual.aux, value.aux);
}
const auxExpected = {
  fahren: { aux: 'sein', past: ['fuhr','fuhrst','fuhr','fuhren','fuhrt','fuhren'], part: 'gefahren', alt: 'haben' },
  aufstehen: { aux: 'sein', past: ['stand auf','standest auf','stand auf','standen auf','standet auf','standen auf'], part: 'aufgestanden' },
  laufen: { aux: 'sein', past: ['lief','liefst','lief','liefen','lieft','liefen'], part: 'gelaufen', alt: 'haben' },
  treffen: { aux: 'haben', past: ['traf','trafst','traf','trafen','traft','trafen'], part: 'getroffen', alt: 'sein' },
  bekommen: { aux: 'haben', past: ['bekam','bekamst','bekam','bekamen','bekamt','bekamen'], part: 'bekommen', alt: 'sein' }
};
for (const [name, expected] of Object.entries(auxExpected)) {
  const actual = VERBS.find(item => item.verb === name);
  assert.ok(actual, 'Missing contextual auxiliary verb ' + name);
  assert.equal(actual.aux, expected.aux, name + ' primary auxiliary');
  assert.deepEqual(actual.past, expected.past, name + ' Präteritum');
  assert.equal(actual.part, expected.part, name + ' Partizip II');
  if (expected.alt) assert.ok(Array.isArray(actual.auxCases) && actual.auxCases.some(item => item.aux === expected.alt), name + ' must document its distinct auxiliary usage');
}
for (const item of VERBS) for (const usage of item.auxCases || []) {
  assert.ok(AUXILIARIES[usage.aux], item.verb + ' has invalid contextual auxiliary');
  assert.ok(usage.label && usage.lesson && usage.source, item.verb + ' contextual usage must include label, lesson and source');
}
const pastSourceForAux = fs.readFileSync(path.join(root, 'zuno-past-tense.js'), 'utf8');
assert.ok(pastSourceForAux.includes('data-zpt-tab="auxiliary"'));
assert.ok(pastSourceForAux.includes('data-zpt-tab="tense-guide"'));
assert.ok(pastSourceForAux.includes('data-zpt-pane="tense-guide"'));
assert.ok(pastSourceForAux.includes('grammis.ids-mannheim.de/kontrastive-grammatik/4180'));
assert.ok(pastSourceForAux.includes('قید زمان، زمان دستوری را به‌تنهایی تعیین نمی‌کند'));
for (const id of ['zptSentence27','zptSentence28','zptSentence29','zptSentence30']) assert.ok(pastSourceForAux.includes(id));
assert.ok(QUESTIONS.some(item => item.q.includes('gestern به‌تنهایی') && item.answer === 2));
assert.ok(QUESTIONS.some(item => item.q.includes('در روایت نوشتاری') && item.answer === 1));
assert.ok(!pastSourceForAux.includes("perfect += ' / '"), 'Primary Perfekt table must not show context-dependent auxiliaries as interchangeable');
for (const id of ['zptSentence6','zptSentence7','zptSentence8','zptSentence9','zptSentence10','zptSentence11','zptSentence12','zptSentence13','zptSentence14','zptSentence15','zptSentence16']) assert.ok(pastSourceForAux.includes(id));
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const pattern = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
let inlineCount = 0;
for (const match of html.matchAll(pattern)) {
  const attrs = match[1];
  const type = (attrs.match(/\btype\s*=\s*["']([^"']+)["']/i) || [])[1] || 'text/javascript';
  if (/\bsrc\s*=/i.test(attrs) || !/javascript|module/i.test(type) || !match[2].trim()) continue;
  new vm.Script(match[2], { filename: 'index-inline-' + (++inlineCount) + '.js' });
}
for (const file of ['zuno-past-tense.js','enhancements.js','zuno-a1-completion.js','zuno-question-practice.js','zuno-starten-wir-data.js']) {
  new vm.Script(fs.readFileSync(path.join(root, file), 'utf8'), { filename: file });
}
const pastSource = fs.readFileSync(path.join(root, 'zuno-past-tense.js'), 'utf8');
for (let number = 3; number <= 30; number += 1) assert.ok(pastSource.includes('zptSentence' + number), 'Missing sentence builder zptSentence' + number);
for (const slug of ['erzaehlen','tanzen','reisen','telefonieren','antworten','feiern']) assert.ok(pastSource.includes('https://www.duden.de/konjugation/' + slug));
assert.ok(pastSource.includes("addEventListener('input'"));
assert.ok(pastSource.includes("addEventListener('change'"));
assert.ok(pastSource.includes('aria-live'));
assert.ok(pastSource.includes('data-zpt-tab="word-order"'));
assert.ok(pastSource.includes('data-zpt-tab="transform"'));
assert.ok(pastSource.includes('data-zpt-pane="transform"'));
assert.ok(pastSource.includes('zptTransformTasks'));
assert.ok(pastSource.includes('renderTransformTasks'));
assert.ok(pastSource.includes('zptTransformCheck'));
assert.ok(pastSource.includes('zptTransformReset'));
assert.ok(pastSource.includes('data-zpt-pane="word-order"'));
assert.ok(pastSource.includes('zptWordOrderTasks'));
assert.ok(pastSource.includes('data-zwo-token'));
assert.ok(pastSource.includes('data-zwo-action="undo"'));
assert.ok(pastSource.includes('renderWordOrderTasks'));
assert.ok(pastSource.includes('evaluateWordOrder'));
assert.ok(pastSource.includes('übergesetzt'));
assert.ok(pastSource.includes('übersetzt'));
assert.ok(pastSource.includes('grammis.ids-mannheim.de/kontrastive-grammatik/3769'));
assert.ok(QUESTIONS.some(item => item.q.includes('übersetzen') && item.options.includes('übersetzt')));
assert.ok(QUESTIONS.some(item => item.q.includes('über|setzen') && item.options.includes('übergesetzt')));
assert.ok(!pastSource.includes('هشت جمله را بساز'));
console.log('PASS: ' + VERBS.length + ' unique A1/A2 verbs, ' + QUESTIONS.length + ' validated questions, six pronoun forms, ' + SENTENCE_RULES.length + ' sentence builders, ' + WORD_ORDER_TASKS.length + ' interactive word-order tasks, live feedback helpers, ' + inlineCount + ' inline script(s), and all external JavaScript files compile.');
