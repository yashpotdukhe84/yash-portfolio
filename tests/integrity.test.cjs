const { readFileSync, existsSync } = require('node:fs');
const { join } = require('node:path');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const root = join(__dirname, '..');
const html = readFileSync(join(root, 'index.html'), 'utf8');
test('local assets and anchor links resolve', () => {
  for (const [, path] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (path.startsWith('#')) assert.ok(html.includes('id="' + path.slice(1) + '"'), path);
    else if (!path.startsWith('https:')) assert.ok(existsSync(join(root, path)), path);
  }
});
test('project categories align with filters and all project cards have a source link', () => {
  const categories = new Set([...html.matchAll(/data-filter="([^"]+)"/g)].map(m => m[1]));
  const cards = [...html.matchAll(/<article[^>]+data-categories="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)];
  assert.equal(cards.length, 4);
  for (const [, tags, card] of cards) {
    for (const tag of tags.split(' ')) assert.ok(categories.has(tag), tag);
    assert.match(card, /href="https:\/\/github\.com\/yashpotdukhe84\//);
  }
});
test('all external new tabs are isolated', () => {
  for (const [link] of html.matchAll(/<a[^>]+target="_blank"[^>]*>/g)) assert.match(link, /rel="noopener noreferrer"/);
});
