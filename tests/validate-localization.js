'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const questionSource = fs.readFileSync(path.join(root, 'zuno-question-practice.js'), 'utf8');
const completionSource = fs.readFileSync(path.join(root, 'zuno-a1-completion.js'), 'utf8');
const corePracticeSource = fs.readFileSync(path.join(root, 'zuno-a1-core-practice.js'), 'utf8');
const pastTenseSource = fs.readFileSync(path.join(root, 'zuno-past-tense.js'), 'utf8');

const dictionaryStart = html.indexOf('const uiText={');
const translatorStart = html.indexOf('function translateUiText(raw,ix){', dictionaryStart);
assert.ok(dictionaryStart >= 0 && translatorStart > dictionaryStart, 'UI translation dictionary must exist');
const context = {};
vm.runInNewContext(
  html.slice(dictionaryStart, translatorStart) + '\n globalThis.__zunoUiText = uiText;',
  context
);
const translatorEnd = html.indexOf('\nfunction applyInterfaceLanguage()', translatorStart);
assert.ok(translatorEnd > translatorStart, 'UI translation function must be bounded');
vm.runInNewContext(
  html.slice(translatorStart, translatorEnd) + '\n globalThis.__zunoTranslate = translateUiText;',
  context
);
const uiText = context.__zunoUiText;
const translate = context.__zunoTranslate;

const completionUiLabels = [
  'بانک تکمیلی افعال A1',
  'همه گروه‌ها',
  'باقاعده',
  'بی‌قاعده',
  'تغییر مصوت',
  'مدال',
  'جداشدنی',
  'فعلی پیدا نشد.',
  'ضمیر',
  'صرف فعل',
  'تکمیل گرامر A1',
  'مکالمه‌های کاربردی A1',
  'آزمون جامع پایان A1',
  'تصحیح آزمون',
  'شروع دوباره',
  'انتخاب پاسخ',
  'تمرین‌های دسته‌بندی‌شده A1',
  'A1 · تمرین تکمیلی زونو',
  'ساعت · رسمی و محاوره‌ای',
  'Nominativ و Akkusativ',
  'فعل‌های جداشدنی',
  'واژگان و جمع اسم‌ها',
  'بررسی تمرین ساعت',
  'بررسی Akkusativ',
  'بررسی فعل‌های جداشدنی',
  'مکمل تألیفی A1 · بدون تطبیق صفحه‌ای با کتاب'
];
for (const label of completionUiLabels) {
  assert.ok(uiText[label], 'Missing A1 add-on translation: ' + label);
  assert.notEqual(translate(label, 0), label, 'German A1 add-on label remains untranslated: ' + label);
  assert.notEqual(translate(label, 1), label, 'English A1 add-on label remains untranslated: ' + label);
}
assert.equal(translate('۴۲ فعل', 0), '42 Verben', 'Persian verb counts must use Latin digits in German UI');
assert.equal(translate('۸ مکالمه', 1), '8 dialogues', 'Persian dialogue counts must use Latin digits in English UI');
assert.equal((completionSource.match(/مکمل تألیفی A1 · بدون تطبیق صفحه‌ای با کتاب/g) || []).length, 4, 'All four supplementary completion panels must show an accurate source note');
assert.ok(corePracticeSource.includes('تمرین‌های مستقل و تألیفی بر پایه مهارت‌های رایج سطح A1؛ منبع دقیق صفحه‌ای ادعا نمی‌شود.'), 'Core practice must retain its honest original-content/source note');

const categories = [...questionSource.matchAll(/\bc:'([^']+)'/g)].map(match => match[1]);
for (const category of new Set(categories)) {
  assert.ok(uiText[category], 'Missing question-practice category translation: ' + category);
  assert.notEqual(translate(category, 0), category, 'German category remains untranslated: ' + category);
  assert.notEqual(translate(category, 1), category, 'English category remains untranslated: ' + category);
}
const labels = [
  'تمرین سؤال پرسیدن',
  'سؤال‌های پرکاربرد آلمانی را با جواب، تلفظ فارسی و ترجمه تمرین کن.',
  'باز کردن تمرین',
  'بستن تمرین',
  'موضوع سؤال',
  'جستجو در سؤال‌ها',
  'مثلاً ساعت کاری، رنگ مورد علاقه، سن…',
  'سؤالی پیدا نشد.',
  'موضوع یا عبارت دیگری را جستجو کن.',
  'سؤال به آلمانی',
  'پنهان کردن جواب',
  'نمایش جواب'
];
for (const label of labels) {
  assert.ok(uiText[label], 'Missing question-practice UI translation: ' + label);
  assert.notEqual(translate(label, 0), label);
  assert.notEqual(translate(label, 1), label);
}
assert.equal(translate('تلفظ فارسی: وی گِیت اِس دیر؟', 0), 'Persische Aussprache: وی گِیت اِس دیر؟');
assert.equal(translate('تلفظ فارسی: وی گِیت اِس دیر؟', 1), 'Persian pronunciation: وی گِیت اِس دیر؟');
assert.equal(translate('ترجمه: حالت چطور است؟', 0), 'Übersetzung: حالت چطور است؟');
assert.equal(translate('ترجمه: حالت چطور است؟', 1), 'Translation: حالت چطور است؟');
assert.equal(translate('سؤال ۱ از ۱', 0), 'Frage 1 von 1');
assert.equal(translate('سؤال 2 از 5', 1), 'Question 2 of 5');
assert.equal(translate('۰ سؤال', 0), '0 Fragen');
assert.equal(translate('۰ سؤال', 1), '0 questions');
assert.equal(translate('نتیجه: ۳ از ۷ پاسخ درست.', 0), 'Ergebnis: 3 von 7 richtige Antworten.');
assert.equal(translate('نتیجه: ۳ از ۷ پاسخ درست.', 1), 'Result: 3 of 7 correct answers.');
assert.equal(
  translate('نتیجه: ۳ از ۵. جمله‌سازی ۱: درست؛ جمله‌سازی ۲: نمونه: Ich habe einen Apfel gegessen. پاسخ‌های نادرست را مرور کن و دوباره تلاش کن.', 1),
  'Result: 3 of 5. Sentence building 1: correct; Sentence building 2: Example: Ich habe einen Apfel gegessen. Review incorrect answers and try again.'
);
assert.equal(
  translate('نتیجه آرتیکل: ۲ از ۵ (۴۰٪). پاسخ خالی: ۱. پاسخ صحیح موارد اشتباه: 1. der Apfel', 1),
  'Result – Articles: 2 of 5 (40%) · Blank answers: 1. Correct answers for incorrect items: 1. der Apfel'
);
assert.equal(
  translate('نتیجه وعده‌های غذایی: ۵ از ۵ (۱۰۰٪). آفرین! همه پاسخ‌ها درست است.', 0),
  'Ergebnis – Mahlzeiten: 5 von 5 (100%) · Sehr gut! Alle Antworten sind richtig.'
);
assert.equal(
  translate('حالت چطور است؟ · سلام و احوال‌پرسی', 1),
  'حالت چطور است؟ · Greetings and small talk'
);

const directionHelperStart = html.indexOf('function applyDynamicTextDirection(){');
const directionHelperEnd = html.indexOf('\nfunction applyInterfaceLanguage()', directionHelperStart);
assert.ok(directionHelperStart >= 0 && directionHelperEnd > directionHelperStart, 'Dynamic mixed-script direction helper must exist');
const directionNodes = [
  {textContent:'پاسخ درست', attrs:{}, hasAttribute(name){return Object.prototype.hasOwnProperty.call(this.attrs,name);}, setAttribute(name,value){this.attrs[name]=value;}},
  {textContent:'German sentence', attrs:{dir:'ltr'}, hasAttribute(name){return Object.prototype.hasOwnProperty.call(this.attrs,name);}, setAttribute(name,value){this.attrs[name]=value;}},
  {textContent:'Heute lerne ich Deutsch.', attrs:{}, hasAttribute(name){return Object.prototype.hasOwnProperty.call(this.attrs,name);}, setAttribute(name,value){this.attrs[name]=value;}}
];
context.document = {querySelectorAll(){return directionNodes;}};
vm.runInNewContext(html.slice(directionHelperStart, directionHelperEnd) + '\n globalThis.__zunoApplyDynamicTextDirection = applyDynamicTextDirection;', context);
context.__zunoApplyDynamicTextDirection();
assert.equal(directionNodes[0].attrs.dir, 'auto', 'Persian dynamic text must receive automatic RTL/LTR direction');
assert.equal(directionNodes[1].attrs.dir, 'ltr', 'Explicit direction must never be overwritten');
assert.equal(directionNodes[2].attrs.dir, undefined, 'German-only dynamic text should keep the surrounding LTR direction');
assert.ok(html.includes('applyDynamicTextDirection();'), 'Interface-language changes must apply mixed-script direction to dynamic content');
const helperStart = html.indexOf('function applyUiTextNode(node,ix){');
const helperEnd = html.indexOf('\nfunction applyInterfaceLanguage()', helperStart);
assert.ok(helperStart >= 0 && helperEnd > helperStart, 'Live text-node localization helper must exist');
vm.runInNewContext(
  html.slice(helperStart, helperEnd) + '\n globalThis.__zunoApplyUiTextNode = applyUiTextNode;',
  context
);
const applyTextNode = context.__zunoApplyUiTextNode;
const dynamicNode = { nodeValue: 'فلش‌کارت‌ها' };
applyTextNode(dynamicNode, 0);
assert.equal(dynamicNode.nodeValue, 'Lernkarten');
applyTextNode(dynamicNode, 1);
assert.equal(dynamicNode.nodeValue, 'Flashcards');
applyTextNode(dynamicNode, -1);
assert.equal(dynamicNode.nodeValue, 'فلش‌کارت‌ها');
dynamicNode.nodeValue = 'دیکشنری و جستجو';
applyTextNode(dynamicNode, 1);
assert.equal(dynamicNode.nodeValue, 'Dictionary & Search', 'Direct dynamic text-node updates must be translated');
applyTextNode(dynamicNode, 1);
assert.equal(dynamicNode.nodeValue, 'Dictionary & Search', 'Observer re-runs must preserve the original source text');
assert.ok(html.includes('characterData:true'), 'Localization observer must watch direct text-node updates');
assert.equal(translate('درس ۳ · Essen und Trinken', 0), 'Lektion 3 · Essen und Trinken', 'Persian lesson digits must translate to German');
assert.equal(translate('درس ۱۲ · Starten wir! A1', 1), 'Lesson 12 · Starten wir! A1', 'Two-digit Persian lesson labels must translate to English');
assert.equal(translate('درس 3 · Starten wir! A1', 1), 'Lesson 3 · Starten wir! A1', 'Latin lesson digits must remain supported');
assert.ok(html.includes(`input:not([dir]):not([type]),input[type="text"]:not([dir]),input[type="search"]:not([dir]),textarea:not([dir])`), 'Unspecified text inputs must use automatic text direction');
const languageHandlerStart = html.indexOf("$('interfaceLanguage').onchange=e=>{");
const languageHandlerEnd = html.indexOf("};syncTopLanguageCode();", languageHandlerStart);
assert.ok(languageHandlerStart >= 0 && languageHandlerEnd > languageHandlerStart, 'Interface language change handler must exist');
const languageHandler = html.slice(languageHandlerStart, languageHandlerEnd);
assert.ok(languageHandler.includes("localStorage.setItem('md_ui_language_chosen','1')"), 'Changing interface language in settings must persist an explicit choice');
assert.ok(html.includes('var selected=prefs.uiLang||initial;'), 'Startup must prefer the saved interface language');
assert.ok(html.includes('if(chosen||hasSavedLanguage){finish();return;}'), 'Startup must not show the language picker again when a preference is already saved');
const pastTenseUiLabels = [
  "آموزش مرحله‌ای زمان گذشته فعل‌ها",
  "از Perfekt شروع کن؛ سپس Präteritum، Partizip II و جمله‌سازی را تمرین کن.",
  "مراحل آموزش زمان گذشته",
  "تفاوت کاربرد",
  "انتخاب haben / sein",
  "کارگاه Partizip II",
  "انتخاب زمان",
  "ترتیب واژه‌ها",
  "تبدیل زمان",
  "تمرین",
  "ضمیر فاعلی",
  "نوع فعل:",
  "سطح و درس صرف گذشته:",
  "فعل کمکی در کاربرد اصلی:",
  "بررسی جدول صرف در",
  "کاربرد دیگر · فعل کمکی",
  "منبع Duden برای این کاربرد",
  "انتخاب پاسخ…",
  "جمله اینجا ساخته می‌شود.",
  "واژه‌ها را به ترتیب درست انتخاب کن.",
  "یک واژه عقب",
  "ادامه بده؛ هنوز همه واژه‌ها انتخاب نشده‌اند.",
  "✓ درست است.",
  "✗ ترتیب جمله درست نیست. از «یک واژه عقب» استفاده کن یا دوباره شروع کن.",
  "✗ ترتیب فعل کمکی و شکل گذشته را دوباره بررسی کن.",
  "جمله را به زمان هدف تبدیل کن:",
  "زمان هدف:",
  "فعل:",
  "بررسی صرف این فعل در Duden",
  "بررسی همه پاسخ‌ها",
  "پاک کردن پاسخ‌های این کارگاه",
  "پاسخ‌ها را انتخاب کن و بررسی را بزن.",
  "تمرین‌ها برای شروع دوباره آماده‌اند.",
  "نمونه با یک معنی:",
  "A1 · واژه‌های زمان",
  "موقعیت",
  "گرایش رایج",
  "نمونه آلمانی",
  "معنی فارسی",
  "سطح / درس",
  "قید زمان، زمان دستوری را به‌تنهایی تعیین نمی‌کند",
  "روایت کوتاه · A1",
  "نمونه جمله",
  "الگوی سادهٔ ساخت Präteritum",
  "فعل ضعیف:",
  "فعل قوی:",
  "فعل مختلط:",
  "انتخاب فعل",
  "جایگاه فعل‌ها را به خاطر بسپار",
  "در جمله خبری، فعل صرف‌شده در جایگاه دوم و Partizip II در پایان می‌آید.",
  "یادآوری کوتاه",
  "جملهٔ حال را بخوان و آن را به زمان خواسته‌شده تبدیل کن. برای هر پاسخ، بازخورد فوری می‌بینی؛ در پایان می‌توانی همه را یک‌جا بررسی کنی.",
  "قوی",
  "ضعیف",
  "مختلط",
  "پرکاربرد · بررسی‌شده در مرحله قبل",
  "فعل‌های روزمره",
  "پسوند -et",
  "روایت ساده",
  "فعالیت‌های روزمره",
  "ارتباط روزمره",
  "مناسبت‌ها",
  "کاربرد زمان گذشته",
  "فعل کمکی sein",
  "فعل کمکی haben",
  "فعل جداشدنی",
  "پیشوند جدانشدنی",
  "فعل ضعیف",
  "فعل قوی",
  "فعل جداشدنی و قوی",
  "فعل‌های -ieren",
  "فعل مختلط",
  "جداشدنی و مختلط",
  "پیشوند وابسته به معنی",
  "فعل پایان‌یافته به -ieren",
  "فعل حرکتی",
  "انتخاب زمان در موقعیت",
  "Präteritum فعل sein",
  "Präteritum فعل haben",
  "Präteritum فعل مُدال",
  "قیدهای زمان",
  "مقایسهٔ دو زمان",
  "زبان نوشتاری",
  "تشخیص Perfekt",
  "تفاوت منطقه‌ای",
  "پرسش در Perfekt",
  "پرسش با واژه پرسشی و فعل جداشدنی",
  "منفی‌سازی",
  "انتخاب فعل کمکی",
  "کاربرد وابسته به معنی",
  "فعل باقاعده",
  "فعل مختلط و جداشدنی",
  "فعل جداشدنی و sein",
  "پیشوند جداشدنی",
  "فعل حرکتی با sein",
  "فعل ضعیف و پسوند -et",
  "Perfekt در روایت",
  "ترتیب جمله خبری در Perfekt",
  "haben / sein و جایگاه Partizip II",
  "پرسش بله/خیر",
  "فعل جداشدنی fernsehen",
  "Präteritum فعل sein",
  "Präteritum فعل haben",
  "فعل جداشدنی aufstehen"
];
pastTenseUiLabels.push('کارگاه ساخت Partizip II','تبدیل Präsens به Perfekt و Präteritum');
for (const label of pastTenseUiLabels) {
  assert.ok(uiText[label], 'Missing past-tense UI translation: ' + label);
  assert.notEqual(translate(label, 0), label, 'German past-tense UI label remains untranslated: ' + label);
  assert.notEqual(translate(label, 1), label, 'English past-tense UI label remains untranslated: ' + label);
}

assert.ok(pastTenseSource.includes('data-zpt-tab="transform"'), 'Past-tense module must keep its transform tab');
assert.equal(translate('A1 · درس تکمیلی ۷–۸ · تبدیل Präsens به Perfekt و Präteritum', 1), 'A1 · Supplementary lesson 7–8 · Change Präsens to Perfekt and Präteritum');
assert.equal(translate('انتخاب aufstehen', 0), 'Wähle aufstehen aus');
assert.equal(translate('انتخاب aufstehen', 1), 'Select aufstehen');
assert.equal(translate('جمله آلمانی را بنویس…', 0), 'Schreibe den deutschen Satz …');
assert.equal(translate('جمله آلمانی را بنویس…', 1), 'Type the German sentence…');
assert.equal(translate('✓ درست است. ادامه بده؛ جمله هنوز کامل نیست.', 0), '✓ ist richtig. Weiter so; der Satz ist noch nicht vollständig.');
assert.equal(translate('✗ نمونه درست: Ich habe Deutsch gelernt. · پاسخ‌های نادرست را مرور کن و دوباره تلاش کن.', 1), '✗ Correct example: Ich habe Deutsch gelernt. · Review incorrect answers and try again.');
assert.equal(translate('✗ نمونه درست: Ich habe Deutsch gelernt. · پاسخ‌های نادرست را مرور کن و دوباره تلاش کن.', 0), '✗ Richtiges Beispiel: Ich habe Deutsch gelernt. · Wiederhole die falschen Antworten und versuche es erneut.');
assert.equal(translate('✗ پاسخ درست: Ich habe gelernt. · جمله را بنوی.', 0), '✗ Richtige Antwort: Ich habe gelernt. · Schreibe den Satz.');
assert.equal(translate('✗ ترتیب جمله درست نیست. از «یک واژه عقب» استفاده کن یا دوباره شروع کن.', 0), '✗ Die Wortstellung ist nicht richtig. Nutze „Ein Wort zurück“ oder starte neu.');
assert.equal(translate('✗ ترتیب فعل کمکی و شکل گذشته را دوباره بررسی کن.', 1), '✗ Check the position of the auxiliary and the past form again.');
assert.equal(translate('A1 · درس تکمیلی ۴ · فعل‌های روزمره', 0), 'A1 · Zusatzlektion 4 · Alltagsverben');
assert.equal(translate('درس تکمیلی ۳ · فعل کمکی sein', 1), 'Supplementary lesson 3 · Auxiliary sein');
assert.equal(translate('A1–A2 · درس تکمیلی ۴–۵ · کارگاه ساخت Partizip II', 0), 'A1–A2 · Zusatzlektion 4–5 · Partizip-II-Werkstatt');

const coreVocabularyMeanings = {
  "سیب": ["Apfel", "apple"],
  "مرد": ["Mann", "man"],
  "سگ": ["Hund", "dog"],
  "میز": ["Tisch", "table"],
  "صندلی": ["Stuhl", "chair"],
  "قهوه": ["Kaffee", "coffee"],
  "چای": ["Tee", "tea"],
  "کلید": ["Schlüssel", "key"],
  "کیف": ["Tasche", "bag"],
  "چراغ": ["Lampe", "lamp"],
  "روزنامه": ["Zeitung", "newspaper"],
  "موز": ["Banane", "banana"],
  "زن": ["Frau", "woman"],
  "شیر": ["Milch", "milk"],
  "ژاکت": ["Jacke", "jacket"],
  "بطری": ["Flasche", "bottle"],
  "کتاب": ["Buch", "book"],
  "کودک": ["Kind", "child"],
  "نان": ["Brot", "bread"],
  "آب": ["Wasser", "water"],
  "تلفن همراه": ["Handy", "mobile phone"],
  "ماشین": ["Auto", "car"],
  "پنجره": ["Fenster", "window"],
  "تخم‌مرغ": ["Ei", "egg"]
};
for (const [persian, expected] of Object.entries(coreVocabularyMeanings)) {
  assert.ok(uiText[persian], 'Missing localized A1 vocabulary meaning: ' + persian);
  assert.equal(translate(persian, 0), expected[0], 'German meaning mismatch: ' + persian);
  assert.equal(translate(persian, 1), expected[1], 'English meaning mismatch: ' + persian);
  assert.ok(corePracticeSource.includes(persian), 'A1 vocabulary meaning is not present in the core practice bank: ' + persian);
}
assert.match(corePracticeSource, /\.zcp-tab[^}]*min-height:44px/, 'Practice tabs must meet the 44px touch-target minimum');
assert.match(corePracticeSource, /\.zcp-btn[^}]*min-height:44px/, 'Practice check buttons must meet the 44px touch-target minimum');
assert.match(corePracticeSource, /\.zcp-row select,\.zcp-row input[^}]*min-height:44px/, 'Practice form controls must meet the 44px touch-target minimum');
assert.ok(corePracticeSource.includes(':focus-visible'), 'Core practice controls must show a visible keyboard focus indicator');
assert.ok(corePracticeSource.includes('@media(max-width:480px)'), 'Core practice layout must include a narrow-phone layout');

console.log('PASS: ' + new Set(categories).size + ' question categories, ' + labels.length + ' UI labels, pronunciation/translation prefixes, counters, dynamic exercise feedback, Persian-digit normalization, dynamic category suffixes, and persistent interface-language selection.');

const resetHandlerStart = html.indexOf("$('resetProgress').onclick=");
const resetHandlerEnd = html.indexOf("\n$('settingsLevel').onchange", resetHandlerStart);
assert.ok(resetHandlerStart >= 0 && resetHandlerEnd > resetHandlerStart, 'Settings reset handler must exist');
const resetHandler = html.slice(resetHandlerStart, resetHandlerEnd);
assert.ok(resetHandler.includes("translateUiText('پیشرفت و تنظیمات ذخیره‌شده این دستگاه پاک شود؟',ix)"), 'Reset confirmation must use the selected interface language');
assert.ok(resetHandler.includes("translateUiText('پیشرفت پاک شد.',ix)"), 'Reset success feedback must use the selected interface language');
