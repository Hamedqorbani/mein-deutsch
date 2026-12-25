const fs=require('node:fs');
const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const html=fs.readFileSync('index.html','utf8');
const sw=fs.readFileSync('sw.js','utf8');
const stories=fs.readFileSync('zuno-kursbuch-stories.js','utf8');
assert.match(html,/<script src="\.\/zuno-kursbuch-stories\.js\?v=1"><\/script>/,'coursebook readings script must be loaded by the app');
assert.match(html,/sw\.js\?v=209/,'app must request the current service worker');
assert.match(sw,/zuno-v209/,'service worker cache version must be refreshed');
assert.match(sw,/\.\/zuno-kursbuch-stories\.js\?v=1/,'coursebook readings script must be precached');
assert.match(stories,/#page-stories \.panel/,'reading companions must render inside the Stories tab');
execFileSync(process.execPath,['--check','zuno-kursbuch-stories.js']);
for(const title of ['Valentina und ihre Freunde','Frühstück international','Couchsurfing in Berlin','Rund um die Uhr','Ein Wochenende in Berlin','Menschen unter Freunden','Deutsch ist cool']){
  assert.ok(stories.includes(title),`missing coursebook reading: ${title}`);
}
assert.match(stories,/بازنویسی آموزشی/,'coursebook readings must be clearly labelled as educational paraphrases');
console.log('PASS: coursebook reading companions are loaded, precached, and linked to the Stories tab.');
