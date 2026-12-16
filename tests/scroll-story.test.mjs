import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { html, read, setupScrollStory } from './helpers.mjs';

test('racconto a scorrimento (TL-20): senza GSAP, senza ScrollTrigger o con l\'interruttore spento non parte nulla', () => {
  const doc = { querySelector: () => null, querySelectorAll: () => [] };
  assert.equal(setupScrollStory(doc, { gsap: null, ScrollTrigger: null }).active, false);
  assert.equal(setupScrollStory(doc, { gsap: {}, ScrollTrigger: null }).active, false);
  let registered = false;
  const gsap = { registerPlugin: () => { registered = true; }, context: fn => { fn(); return { revert() {} }; } };
  const story = setupScrollStory(doc, { gsap, ScrollTrigger: {}, reduced: true });
  assert.equal(story.active, false);
  assert.equal(registered, false);
  story.setReduced(false);
  assert.equal(story.active, true);
  story.setReduced(true);
  assert.equal(story.active, false);
});

test('racconto a scorrimento: lo spegnimento rimette le cifre finali e toglie lo stato «fissato»', () => {
  const classes = new Set(['is-story', 'is-pinned']);
  const node = { classList: { remove: name => classes.delete(name), add: name => classes.add(name) } };
  const values = [{ dataset: { count: '30' }, textContent: '7' }];
  const doc = { querySelector: () => node, querySelectorAll: selector => (selector.includes('data-count') ? values : []) };
  const gsap = { registerPlugin() {}, context: () => ({ revert() {} }) };
  const story = setupScrollStory(doc, { gsap, ScrollTrigger: {}, wide: () => false });
  story.setReduced(true);
  assert.equal(values[0].textContent, '30');
  assert.equal(classes.size, 0);
});

test('ScrollTrigger 3.15.1 locale, stessa versione del nucleo, caricato dopo GSAP; cifre lette dagli screen reader senza conteggio', () => {
  const bundle = readFileSync(new URL('../vendor/gsap/ScrollTrigger.min.js', import.meta.url));
  assert.equal(createHash('sha256').update(bundle).digest('hex'), 'b5bb360661f478f0ff6ffa11500d8ce5e2b6aaf6f7288237cdca3aac9548035a');
  assert.match(bundle.toString('utf8', 0, 200), /ScrollTrigger 3\.15\.1/);
  assert.match(read('vendor/gsap/README.md'), /ScrollTrigger\.min\.js/);
  for (const page of Object.values(html)) {
    for (const match of page.matchAll(/<span class="figure-value" data-count="(\d+)" aria-hidden="true">(\d+)<\/span><span class="visually-hidden">(\d+)<\/span>/g)) {
      assert.equal(match[1], match[2]);
      assert.equal(match[1], match[3]);
    }
    assert.equal((page.match(/class="figure-value" data-count/g) ?? []).length, 3);
    assert.equal((page.match(/class="coverage-(line|air)" pathLength="1"/g) ?? []).length, 4);
  }
  assert.match(read('site.js'), /scrollStory\.setReduced\(reduce\);/);
});
