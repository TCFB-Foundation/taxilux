import assert from 'node:assert/strict';
import { test } from 'node:test';
import { html, read, setupSky, SKY, SKY_GLSL_FRAGMENT, SKY_WGSL } from './helpers.mjs';

function fakeCanvas(context = null) {
  const canvas = {
    width: 0, height: 0, clientWidth: 1440, clientHeight: 750, dataset: {},
    classList: { added: [], add(name) { this.added.push(name); } },
    getContext: () => context,
    cloneNode: () => fakeCanvas(context),
    replaceWith(next) { canvas.replacedBy = next; },
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 1440, height: 750 }),
  };
  return canvas;
}

test('cielo (TL-21): senza tela, senza WebGPU e senza WebGL2 resta lo sfondo CSS', async () => {
  assert.equal(await setupSky(null, { gpu: null }).ready, 'none');
  const canvas = fakeCanvas(null);
  const sky = setupSky(canvas, { gpu: null, observe() {}, doc: null });
  assert.equal(await sky.ready, 'none');
  assert.equal(sky.moving, false);
  assert.equal(canvas.replacedBy.dataset.renderer, 'none');
  assert.deepEqual(canvas.replacedBy.classList.added, [], 'tela invisibile senza disegno');
});

test('cielo: WebGPU che rifiuta l\'adattatore passa a WebGL2 su una tela nuova', async () => {
  const canvas = fakeCanvas(null);
  const gpu = { requestAdapter: async () => null };
  const sky = setupSky(canvas, { gpu, observe() {}, doc: null });
  assert.equal(await sky.ready, 'none');
  assert.ok(canvas.replacedBy, 'una tela non può cambiare contesto: si sostituisce');
});

test('cielo: stesse costanti in WGSL e in GLSL, luminosità limitata per il contrasto', () => {
  const constants = ['0.58', '0.62', '0.06', '0.03', '0.22', '0.004', '0.0008', '0.012', '0.016', '0.018', '0.007', '9000.0', '600.0', '0.25', '0.35', '0.4', '0.55', '127.1', '43758.5453', '0.059, 0.067, 0.082', '0.085, 0.09, 0.105', '0.035, 0.032, 0.02', '1.0, 0.25, 0.2', '1.0, 0.8, 0.0', '0.06, 0.048, 0.0'];
  for (const value of constants) {
    assert.ok(SKY_WGSL.includes(value), `WGSL: ${value}`);
    assert.ok(SKY_GLSL_FRAGMENT.includes(value), `GLSL: ${value}`);
  }
  assert.equal(SKY.ceiling, 0.16);
  assert.equal(SKY.fps, 30);
  assert.equal(SKY.maxDpr, 1.5);
});

test('cielo: tela decorativa dietro la prima schermata, IT/EN, spenta dall\'interruttore', () => {
  for (const page of Object.values(html)) {
    assert.match(page, /class="hero" aria-labelledby="heading">\s*<canvas class="hero-sky" aria-hidden="true"><\/canvas>/);
  }
  const css = read('style.css');
  assert.match(css, /\.hero-sky \{[^}]*z-index: -1;[^}]*opacity: 0;[^}]*pointer-events: none;/);
  assert.match(css, /:root:not\(\.js\) \.hero-sky \{ display: none; \}/);
  assert.match(read('site.js'), /sky\.setReduced\(reduce\);/);
});
