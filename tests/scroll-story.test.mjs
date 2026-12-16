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

test('ingressi di sezione (TL-26): timbro per gli autisti, caduta con rimbalzo per i servizi, accensione in sequenza per gli inclusi', () => {
  const motion = read('motion.js');
  assert.match(motion, /stamp: Object\.freeze\(\{ from: 1\.35, duration: 0\.45, stagger: 0\.22 \}\)/);
  assert.match(motion, /drop: Object\.freeze\(\{ from: -140, duration: 0\.9, stagger: 0\.14 \}\)/);
  assert.match(motion, /light: Object\.freeze\(\{ dim: 0\.35, step: 0\.18, glow: 0\.45 \}\)/);
  assert.match(motion, /ease: "back\.out\(2\.2\)"/);
  assert.match(motion, /ease: "bounce\.out"/);
  for (const selector of ['.drivers .driver', '.services .need', '.included .need']) assert.ok(motion.includes(`doc.querySelectorAll("${selector}")`), selector);
  // Ogni ingresso finisce entro 2 s (WCAG 2.2.2): durata + ritardo dell'ultima scheda.
  assert.ok(0.45 + 0.22 * 3 < 2 && 0.9 + 0.14 * 3 < 2 && 0.18 * 5 + 0.45 < 2);
  assert.match(read('style.css'), /\.included \.need\.is-lit \{/);
});

test('TL-27: il timbro ingrandito non fa scorrere la pagina di lato; le cifre di «In numeri» non vanno a capo', () => {
  const css = read('style.css');
  assert.match(css, /\.drivers \{ overflow-x: clip; \}/);
  assert.match(css, /\.figure dt \{[^}]*flex-wrap: nowrap;[^}]*white-space: nowrap;/);
});

test('TL-32: lo schema delle città si compone in sequenza ed entro 2,6 s', () => {
  const motion = read('motion.js');
  assert.match(motion, /const COVERAGE = Object\.freeze\(\{ line: 1\.1, air: 0\.7, airStagger: 0\.12, branchAt: 0\.35, branch: 0\.9, label: 0\.45 \}\);/);
  assert.match(motion, /function buildCoverage\(map\)/);
  // Ultima scritta: fine dell'ultimo ramo verso gli aeroporti + 0,05 s + dissolvenza.
  assert.ok(1.1 + 2 * 0.12 + 0.7 + 0.05 + 0.45 <= 2.6 && 0.35 + 0.9 + 0.05 + 0.45 <= 2.6);
  for (const page of Object.values(html)) {
    assert.match(page, /<mask id="coverage-branch-mask"[^>]*><path class="coverage-branch-mask" pathLength="1" d="M210 150 C 280 150 300 250 380 250"\/><\/mask>/);
    assert.match(page, /<path class="coverage-branch" mask="url\(#coverage-branch-mask\)"/);
  }
  // Senza JavaScript la maschera lascia vedere tutto il ramo.
  assert.match(read('style.css'), /\.coverage-branch-mask \{ fill: none; stroke: #fff; stroke-width: 14; stroke-linecap: round; stroke-dasharray: 1; \}/);
});

test('TL-32: i tratti disegnati non vengono arrotondati al pixel (altrimenti saltano da 1 a 0)', () => {
  const motion = read('motion.js');
  const draws = motion.match(/\{ strokeDashoffset: 0,[^}]*\}/g) ?? [];
  assert.equal(draws.length, 4);
  for (const draw of draws) assert.match(draw, /autoRound: false/);
});

test('TL-33: nessuna barra di scorrimento orizzontale della pagina', () => {
  const css = read('style.css');
  assert.match(css, /html \{ scroll-behavior: smooth; overflow-x: hidden; \}/);
  assert.match(css, /@supports not \(overflow: clip\) \{ \.drivers \{ overflow: hidden; \} \}/);
  assert.doesNotMatch(css, /body \{[^}]*overflow-x/, 'body resta senza overflow: la finestra resta l\'unico contenitore che scorre');
});
