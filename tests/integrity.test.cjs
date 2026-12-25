const { readFileSync, existsSync } = require('node:fs');
const { join, dirname } = require('node:path');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const root = join(__dirname, '..');
const html = readFileSync(join(root, 'index.html'), 'utf8');
test('local assets and anchor links resolve on both pages', () => {
  for(const page of ['index.html','demos/index.html']){
    const content = readFileSync(join(root,page),'utf8');
    for (const [, path] of content.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (path.startsWith('#')) assert.ok(content.includes('id="' + path.slice(1) + '"'), path);
      else if (!path.startsWith('https:')) {
        const file=path.split(/[?#]/)[0];
        if(file)assert.ok(existsSync(join(root,dirname(page),file)), path);
      }
    }
  }
});
test('exactly the four requested project cards have a source and working demo route', () => {
  const categories = new Set([...html.matchAll(/data-filter="([^"]+)"/g)].map(m => m[1]));
  const cards = [...html.matchAll(/<article[^>]+data-categories="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)];
  assert.equal(cards.length, 4);
  assert.deepEqual(cards.map(([, , card])=>card.match(/<h3>(.*?)<\/h3>/)[1]),['Classic Business Models','Pocket','SAFEVOICE','NeuroMart']);
  for (const [, tags, card] of cards) {
    for (const tag of tags.split(' ')) assert.ok(categories.has(tag), tag);
    assert.match(card, /href="https:\/\/github\.com\/yashpotdukhe84\//);
    assert.match(card, /href="(?:demos\/index\.html\?project=(classic|pocket|safevoice|neuromart)|https:\/\/pocket-yash-expenses\.onrender\.com\/)"[^>]*>Live demo/);
  }
});
test('external new tabs on both pages are isolated', () => {
  for(const page of ['index.html','demos/index.html']){
    const content=readFileSync(join(root,page),'utf8');
    for (const [link] of content.matchAll(/<a[^>]+target="_blank"[^>]*>/g)) assert.match(link, /rel="noopener noreferrer"/);
  }
});
