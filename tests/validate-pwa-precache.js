'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const serviceWorker = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'), 'utf8'));

const filesMatch = serviceWorker.match(/const FILES=(\[[\s\S]*?\]);/);
assert.ok(filesMatch, 'Service worker must declare a static precache list');
const precache = vm.runInNewContext(filesMatch[1]);
assert.ok(Array.isArray(precache), 'Precache declaration must be an array');
assert.equal(new Set(precache).size, precache.length, 'Precache URLs must be unique because Cache.addAll rejects duplicate request keys');
assert.ok(precache.includes('./index.html'), 'Offline fallback page must be precached');
assert.match(html, /id="dictResults"[^>]*aria-live="polite"/, 'Dictionary results must announce updates to assistive technology');
assert.ok(precache.includes('./manifest.json'), 'Web app manifest must be precached');

const manifestHrefMatch = html.match(/<link rel="manifest" href=["']([^"']+)["']/i);
assert.ok(manifestHrefMatch, 'HTML must declare its web app manifest URL');
assert.ok(precache.includes(manifestHrefMatch[1]), 'HTML manifest URL must be precached exactly: ' + manifestHrefMatch[1]);
const serviceWorkerRegistration = html.match(/navigator\.serviceWorker\.register\(['"]([^'"]+)['"]/);
assert.ok(serviceWorkerRegistration, 'HTML must register the service worker');
assert.ok(html.includes('uiObserver.takeRecords()'), 'Localization observer must discard self-generated mutation records to prevent recursive reprocessing');
const cacheVersion = serviceWorker.match(/const CACHE=['"]zuno-v(\d+)['"];/);
assert.ok(cacheVersion, 'Service worker cache must have a numeric version');
assert.ok(serviceWorkerRegistration[1].endsWith('?v=' + cacheVersion[1]), 'Service worker registration URL must match the current cache version');

for (const icon of manifest.icons || []) {
  assert.ok(icon.src.startsWith('./'), 'Manifest icons must use app-local paths: ' + icon.src);
  assert.ok(precache.includes(icon.src), 'Manifest icon URL must be precached exactly, including its query string: ' + icon.src);
  const localPath = icon.src.split(/[?#]/)[0];
  assert.ok(fs.existsSync(path.join(root, localPath)), 'Manifest icon file must exist: ' + localPath);
}

const localAssets = [...html.matchAll(/(?:src|href)=[\"'](\.\/assets\/[^\"']+)[\"']/g)].map(match => match[1]);
for (const asset of new Set(localAssets)) {
  assert.ok(precache.includes(asset), 'HTML asset URL must be precached exactly: ' + asset);
  const localPath = asset.split(/[?#]/)[0];
  assert.ok(fs.existsSync(path.join(root, localPath)), 'HTML asset file must exist: ' + localPath);
}

const localScripts = [...html.matchAll(/<script\b[^>]*\bsrc=[\"'](\.\/[^\"']+)[\"']/g)]
  .map(match => match[1])
  .filter(src => !src.startsWith('./assets/'));
for (const script of new Set(localScripts)) {
  assert.ok(precache.includes(script), 'Local app script must be precached: ' + script);
  const localPath = script.split(/[?#]/)[0];
  assert.ok(fs.existsSync(path.join(root, localPath)), 'Local app script must exist: ' + localPath);
}

assert.match(serviceWorker, /const CACHE=['\"]zuno-v\d+['\"];/, 'Service worker cache must be versioned');
console.log('PWA precache validation passed: manifest icons, HTML assets, local scripts, and offline entry points are present.');
