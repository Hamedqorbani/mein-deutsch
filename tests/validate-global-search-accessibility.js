'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const worker = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const enhancement = fs.readFileSync(path.join(root, 'zuno-search-accessibility.js'), 'utf8');

assert.match(html, /id="globalWordSearch"/, 'Global search input must exist');
assert.ok(enhancement.includes("input.setAttribute('role', 'combobox')"), 'Global search input must receive the combobox role');
assert.match(html, /id="globalSearchSuggestions"[^>]*role="listbox"/, 'Suggestion container must expose a listbox');
assert.equal((html.match(/zuno-search-accessibility\.js/g) || []).length, 1, 'Accessibility enhancement must be loaded exactly once');
assert.ok(worker.includes("'./zuno-search-accessibility.js'"), 'Accessibility enhancement must be cached offline');
const version = worker.match(/const CACHE=['"]zuno-v(\d+)['"];/);
assert.ok(version, 'Service worker cache must be versioned');
const registration = html.match(/navigator\.serviceWorker\.register\(['"]\.\/sw\.js\?v=(\d+)['"]/);
assert.ok(registration, 'HTML must register the versioned service worker');
assert.equal(registration[1], version[1], 'Service worker registration and cache versions must match');

for (const required of [
  "input.setAttribute('role', 'combobox')",
  "input.setAttribute('aria-autocomplete', 'list')",
  "event.key === 'ArrowDown' || event.key === 'ArrowUp'",
  "event.key === 'Enter' && activeIndex >= 0",
  "items[activeIndex].click()",
  "event.key === 'Escape'",
  "aria-activedescendant",
  "aria-selected",
  "stopImmediatePropagation()"
]) assert.ok(enhancement.includes(required), 'Missing keyboard/ARIA behavior: ' + required);

console.log('Global search accessibility checks passed.');
