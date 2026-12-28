const fs=require('node:fs');
const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const html=fs.readFileSync('index.html','utf8');
const sw=fs.readFileSync('sw.js','utf8');
const stories=fs.readFileSync('zuno-kursbuch-stories.js','utf8');
assert.match(html,/<div id="kursbuch-story-library"><\/div>/,'dedicated coursebook library mount must exist');
assert.doesNotMatch(html,/Der kleine Regenschirm|Der rote Apfel|Ein neuer Freund/,'fictional sample stories must be removed');
assert.doesNotMatch(stories,/Straßenbahnen und U-Bahnen: In der Stadt: billig von A nach B/,'non-verbatim transport summary must be removed');
assert.match(html,/<script src="\.\/zuno-kursbuch-stories\\.js\\?v=5"><\/script>/,'updated original coursebook readings script must be loaded');
assert.match(html,/sw\\.js\\?v=214/,'app must request the current service worker');
assert.match(sw,/zuno-v214/,'service worker cache version must be refreshed');
assert.match(sw,/\.\/zuno-kursbuch-stories\\.js\\?v=5/,'updated coursebook readings script must be precached');
assert.match(stories,/#kursbuch-story-library/,'reading texts must render inside the dedicated library mount');
assert.match(html,/Original reading texts from Starten Wir! A1/,'reading library headings must have English UI localization');
assert.match(html,/Deutscher Originaltext/,'reading details labels must have German UI localization');
assert.match(html,/Persian translation/,'reading translation labels must have English UI localization');
assert.match(html,/Page /,'dynamic page labels must be localized');
execFileSync(process.execPath,['--check','zuno-kursbuch-stories.js']);
for(const title of ['Stylebook','Super! Das bin ich.','Wie geht\'s denn so?','Nur eine Frage: Wer ist dein Freund / deine Freundin?','Ein Star und seine Familie','Nur eine Frage: Was machst du so?','Freizeit? Hobbys? Für viele ein Problem','Die Cowboys von Berlin','GermanAir macht ein Telefoninterview mit Emma','Rose','Die Insel','Kempinski Hotels','Erkältet? Tipps aus aller Welt']){
  assert.ok(stories.includes(title),`missing source-based reading: ${title}`);
}
assert.match(stories,/متن اصلی آلمانی/,'the German source text must be displayed');
assert.doesNotMatch(stories,/بازنویسی آموزشی|original paraphrases|نه رونویسی کلمه‌به‌کلمه/,'paraphrase labels and old summaries must be removed');
assert.match(stories,/Hallo, ich heiße Emma\./,'original Emma reading must be present');
assert.match(stories,/Berthold Kempinski, 1843 in Raschkow/,'original Kempinski reading must be present');
console.log('PASS: original Starten Wir reading texts are loaded, precached, and syntax-checked.');
