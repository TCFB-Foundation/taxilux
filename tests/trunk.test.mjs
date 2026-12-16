import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { html, read, setupTrunk, TRUNK_ITEMS } from './helpers.mjs';

// Finto Rapier: abbastanza per costruire il mondo e contare corpi, impulsi e passi.
function fakeRapier() {
  const log = { bodies: 0, colliders: 0, steps: 0, impulses: 0, freed: 0, init: 0 };
  const chain = () => new Proxy({}, { get: (target, key) => (key === 'then' ? undefined : () => chain()) });
  const World = class {
    constructor() { this.timestep = 0; }
    createRigidBody() { log.bodies++; return { translation: () => ({ x: 1, y: 1 }), rotation: () => 0, isSleeping: () => log.steps > 3, mass: () => 1, applyImpulse() { log.impulses++; }, setLinvel() {} }; }
    createCollider() { log.colliders++; return {}; }
    step() { log.steps++; }
    free() { log.freed++; }
  };
  return { log, module: { init: async () => { log.init++; }, World, ColliderDesc: { cuboid: chain, ball: chain, roundCuboid: chain }, RigidBodyDesc: { dynamic: chain } } };
}

function harness(options = {}) {
  const frames = [];
  let near = null;
  const canvas = { width: 600, height: 300, clientWidth: 600, clientHeight: 300, dataset: {}, getContext: () => null, addEventListener() {}, classList: { add() {}, remove() {} }, closest: () => ({ classList: { add() {}, remove() {} }, setAttribute() {} }) };
  const trunk = setupTrunk(canvas, { frame: fn => frames.push(fn), observe: (el, cb) => { near = cb; }, ...options });
  return { trunk, frames, enter: () => near(true), run: () => { while (frames.length) frames.shift()(); } };
}

test('bagagliaio (TL-22): Rapier si carica solo quando la sezione è vicina', async () => {
  const rapier = fakeRapier();
  let loads = 0;
  const { trunk, enter } = harness({ load: async () => { loads++; return rapier.module; } });
  assert.equal(loads, 0, 'niente all\'apertura');
  assert.equal(trunk.state, 'idle');
  enter();
  await trunk.ready;
  assert.equal(loads, 1);
  assert.equal(rapier.log.init, 1);
  assert.equal(rapier.log.bodies, TRUNK_ITEMS.length);
  assert.equal(rapier.log.colliders, TRUNK_ITEMS.length + 3, 'oggetti più fondo e due lati');
});

test('bagagliaio: gli oggetti cadono, si fermano, e si muovono di nuovo solo su richiesta', async () => {
  const rapier = fakeRapier();
  const { trunk, enter, run } = harness({ load: async () => rapier.module });
  enter();
  await trunk.ready;
  run();
  assert.equal(trunk.state, 'resting');
  trunk.shake();
  assert.equal(rapier.log.impulses, TRUNK_ITEMS.length);
  assert.equal(trunk.state, 'moving');
});

test('bagagliaio: con l\'interruttore spento non carica nulla; spento dopo, libera il mondo', async () => {
  const rapier = fakeRapier();
  let loads = 0;
  const off = harness({ reduced: true, load: async () => { loads++; return rapier.module; } });
  off.enter();
  assert.equal(loads, 0);
  off.trunk.shake();
  assert.equal(rapier.log.impulses, 0);
  const on = harness({ load: async () => rapier.module });
  on.enter();
  await on.trunk.ready;
  on.trunk.setReduced(true);
  assert.equal(rapier.log.freed, 1);
  assert.equal(on.trunk.state, 'idle');
});

test('bagagliaio: se Rapier non arriva il riquadro sparisce', async () => {
  const { trunk, enter } = harness({ load: async () => { throw new Error('offline'); } });
  enter();
  assert.equal(await trunk.ready, 'unavailable');
});

test('Rapier 2D 0.21.0 locale con licenza Apache 2.0; bagagliaio decorativo in IT/EN con comandi da tastiera', () => {
  const bundle = readFileSync(new URL('../vendor/rapier/rapier2d-compat.mjs', import.meta.url));
  assert.equal(createHash('sha256').update(bundle).digest('hex'), 'ee54305ce57d5e5131b9dd4672c42ce50fea2baf245ad6efe731703c5cc05c14');
  assert.match(read('vendor/rapier/LICENSE'), /Apache License\s+Version 2\.0/);
  assert.match(read('vendor/rapier/README.md'), /0\.21\.0/);
  for (const [language, engine, shake, reset] of [['it', 'vendor/rapier/rapier2d-compat.mjs', 'Scuoti', 'Ricomincia'], ['en', '../vendor/rapier/rapier2d-compat.mjs', 'Shake', 'Start again']]) {
    const page = html[language];
    assert.match(page, new RegExp(`<canvas class="trunk-canvas" aria-hidden="true" data-engine="${engine.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"></canvas>`));
    assert.match(page, new RegExp(`<button type="button" class="button button-dark trunk-shake">${shake}</button>`));
    assert.match(page, new RegExp(`<button type="button" class="button button-dark-outline trunk-reset">${reset}</button>`));
    assert.doesNotMatch(page, /<script[^>]*rapier/, `${language}: Rapier non è tra gli script iniziali`);
  }
  const css = read('style.css');
  assert.match(css, /:root:not\(\.js\) \.trunk, :root\[data-motion="reduce"\] \.trunk \{ display: none; \}/);
  assert.match(css, /\.trunk-canvas \{[^}]*touch-action: pan-y;/);
  assert.match(read('site.js'), /trunk\.setReduced\(reduce\);/);
});
