import assert from 'node:assert/strict';
import { test } from 'node:test';
import { html, read, setupCursorGlow } from './helpers.mjs';

function fakeDocument() {
  const listeners = {};
  return {
    addEventListener: (type, fn) => { listeners[type] = fn; },
    documentElement: { addEventListener: (type, fn) => { listeners['root-' + type] = fn; } },
    fire: (type, event = {}) => listeners[type]?.(event),
  };
}

test('luce del cursore (TL-18): segue il mouse con un aggiornamento per fotogramma', () => {
  const glow = { style: {} };
  const target = fakeDocument();
  const frames = [];
  setupCursorGlow(glow, { fine: () => true, frame: fn => frames.push(fn), target });
  target.fire('pointermove', { pointerType: 'mouse', clientX: 100, clientY: 50 });
  target.fire('pointermove', { pointerType: 'mouse', clientX: 120, clientY: 60 });
  assert.equal(frames.length, 1, 'un solo fotogramma per più movimenti');
  frames[0]();
  assert.equal(glow.style.transform, 'translate3d(120px, 60px, 0)');
  assert.equal(glow.style.opacity, '1');
  target.fire('pointerleave');
  assert.equal(glow.style.opacity, '0');
});

test('luce del cursore: niente su tocco, su schermi senza puntatore preciso e con l\'interruttore spento', () => {
  const glow = { style: {} };
  const target = fakeDocument();
  const frames = [];
  let fine = false;
  const light = setupCursorGlow(glow, { fine: () => fine, frame: fn => frames.push(fn), target });
  target.fire('pointermove', { pointerType: 'mouse', clientX: 1, clientY: 1 });
  assert.equal(frames.length, 0);
  fine = true;
  target.fire('pointermove', { pointerType: 'touch', clientX: 1, clientY: 1 });
  assert.equal(frames.length, 0);
  light.setReduced(true);
  assert.equal(light.enabled, false);
  target.fire('pointermove', { pointerType: 'mouse', clientX: 1, clientY: 1 });
  assert.equal(frames.length, 0);
  light.setReduced(false);
  assert.equal(light.enabled, true);
});

test('luce del cursore: elemento decorativo in IT/EN, senza clic, nascosto su telefono, senza JS e a interruttore spento', () => {
  for (const page of Object.values(html)) {
    assert.match(page, /<body>\s*<div class="cursor-glow" aria-hidden="true"><\/div>/);
  }
  const css = read('style.css');
  assert.match(css, /\.cursor-glow \{[^}]*pointer-events: none;/);
  assert.match(css, /@media not \(\(hover: hover\) and \(pointer: fine\)\) \{ \.cursor-glow \{ display: none; \} \}/);
  assert.match(css, /:root\[data-motion="reduce"\] \.cursor-glow, :root:not\(\.js\) \.cursor-glow \{ display: none; \}/);
  assert.match(read('site.js'), /cursorGlow\.setReduced\(reduce\);/);
});
