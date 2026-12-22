import assert from 'node:assert/strict';
import { test } from 'node:test';
import { read, setupMarquee } from './helpers.mjs';

// DOM minimo: un nastro orizzontale con schede larghe 320 px (300 + 20 di spazio).
function fakeTrack({ cards = 6, width = 1200 } = {}) {
  const listeners = {};
  const makeCard = () => {
    const card = {
      attrs: {}, hidden: false, inert: false,
      hasAttribute: name => name in card.attrs,
      setAttribute: (name, value) => { card.attrs[name] = value; },
      removeAttribute: name => { delete card.attrs[name]; },
      cloneNode: () => Object.assign(makeCard(), { attrs: {} }),
      remove: () => { track.children.splice(track.children.indexOf(card), 1); },
      get offsetLeft() { return track.children.filter(c => !c.hidden).indexOf(card) * 320; },
      offsetWidth: 300,
    };
    return card;
  };
  const track = {
    children: Array.from({ length: cards }, makeCard),
    scrollLeft: 0, clientWidth: width,
    get scrollWidth() { return track.children.filter(c => !c.hidden).length * 320 - 20; },
    querySelector: () => track.children.find(c => c.hasAttribute('data-copy')) ?? null,
    querySelectorAll: () => track.children.filter(c => c.hasAttribute('data-copy')),
    append: card => track.children.push(card),
    addEventListener: (type, fn) => { listeners[type] = fn; },
    contains: node => track.children.includes(node),
    scrollTo: ({ left }) => { track.scrollLeft = left; },
    fire: (type, event = {}) => listeners[type]?.(event),
  };
  return track;
}

function clock() {
  let queued = null;
  const timers = [];
  return {
    frame: fn => { queued = fn; return 1; },
    cancelFrame: () => { queued = null; },
    setTimer: (fn, ms) => { timers.push(fn); return timers.length; },
    clearTimer: () => {},
    observe: (el, cb) => { clock.visible = cb; },
    run(ms) { const fn = queued; queued = null; fn?.(ms); },
    get pending() { return queued !== null; },
    timers,
  };
}

test('nastro (TL-17): copie aria-hidden in coda, anello pari a una serie di schede', () => {
  const track = fakeTrack();
  const c = clock();
  const marquee = setupMarquee(track, c);
  const copies = track.children.filter(card => card.hasAttribute('data-copy'));
  assert.equal(copies.length, 6);
  assert.ok(copies.every(copy => !copy.inert && copy.attrs['aria-hidden'] === 'true'));
  assert.equal(marquee.loop, 6 * 320);
  assert.ok(marquee.running);
});

test('nastro: avanza a 70 px/s e ricomincia senza stacco alla fine dell\'anello', () => {
  const track = fakeTrack();
  const c = clock();
  const marquee = setupMarquee(track, c);
  c.run(0); c.run(1000 / 60);
  for (let t = 2; t <= 60; t++) c.run((t * 1000) / 60);
  assert.ok(Math.abs(track.scrollLeft - 70) < 0.01, String(track.scrollLeft));
  track.scrollLeft = marquee.loop - 1;
  c.run(1000 + 50);
  assert.ok(track.scrollLeft < 5, 'torna all\'inizio dell\'anello');
});

test('nastro: si ferma con mouse, fuoco, tocco, fuori schermo e interruttore spento', () => {
  const track = fakeTrack();
  const c = clock();
  const marquee = setupMarquee(track, c);
  track.fire('pointerenter', { pointerType: 'mouse' });
  assert.equal(marquee.running, false);
  assert.equal(c.pending, false, 'nessun fotogramma in coda');
  track.fire('pointerleave', { pointerType: 'mouse' });
  assert.equal(marquee.running, true);
  track.fire('focusin');
  assert.deepEqual([...marquee.holds], ['focus']);
  track.fire('focusout', { relatedTarget: track.children[1] });
  assert.deepEqual([...marquee.holds], ['focus'], 'il fuoco resta nel nastro');
  track.fire('focusout', { relatedTarget: null });
  track.fire('pointerdown', { pointerType: 'touch' });
  track.fire('pointerup', { pointerType: 'touch' });
  assert.deepEqual([...marquee.holds], ['touch']);
  c.timers.at(-1)();
  assert.equal(marquee.running, true, 'riparte dopo il tocco');
  clock.visible(false);
  assert.deepEqual([...marquee.holds], ['offscreen']);
  clock.visible(true);
  marquee.setReduced(true);
  assert.equal(marquee.running, false);
  assert.equal(track.children.filter(card => card.hasAttribute('data-copy')).length, 0, 'spento: niente copie');
  marquee.setReduced(false);
  assert.equal(marquee.running, true);
});

test('nastro: fermo se le schede stanno tutte nello schermo; dopo un filtro l\'anello si ricostruisce', () => {
  const track = fakeTrack({ cards: 3, width: 1200 });
  const marquee = setupMarquee(track, clock());
  assert.equal(marquee.loop, 0);
  assert.equal(marquee.running, false);
  const wide = fakeTrack({ cards: 8 });
  const m = setupMarquee(wide, clock());
  for (const card of wide.children.slice(5, 8)) card.hidden = true;
  m.refresh();
  assert.equal(wide.children.filter(card => card.hasAttribute('data-copy')).length, 5, 'copie solo delle 5 schede visibili');
  assert.equal(m.loop, 5 * 320);
});

test('nastro: barra grigia nascosta, niente frecce (TL-39), schede ingrandite al passaggio', () => {
  const css = read('style.css');
  assert.match(css, /\.cars \{[^}]*scrollbar-width: none;/);
  assert.match(css, /\.cars::-webkit-scrollbar \{ display: none; \}/);
  assert.match(css, /@media \(hover: hover\) \{\s*\.car:hover \{[^}]*transform: scale\(1\.06\)/);
  for (const [page, prev, next] of [['index.html', 'Modelli precedenti', 'Modelli successivi'], ['en/index.html', 'Previous models', 'Next models']]) {
    const source = read(page);
    // TL-39: il PM ha tolto le frecce; si scorre con rotella, dito o Tab, e il nastro si ferma.
    assert.doesNotMatch(source, /fleet-arrow/, `${page}: ${prev} / ${next} tolti`);
  }
});

test('TL-36: in rimessa il nastro va da uno stallo al successivo e si ferma, poi riparte', () => {
  const frames = [];
  const children = [0, 1, 2, 3].map(index => ({ offsetLeft: index * 304, offsetWidth: 280, hidden: false, hasAttribute: () => false, setAttribute() {}, removeAttribute() {} }));
  const track = {
    children, scrollLeft: 0, clientWidth: 600, get scrollWidth() { return 2000; },
    querySelectorAll: () => [], querySelector: () => ({ offsetLeft: 1216 }), append() {}, addEventListener() {},
  };
  const marquee = setupMarquee(track, { bays: true, frame: callback => frames.push(callback), cancelFrame() {}, observe() {}, doc: null, copy: card => ({ ...card }) });
  const run = now => frames.shift()(now);
  run(0);
  let now = 0;
  while (track.scrollLeft < 304 && now < 5000) { now += 50; run(now); }
  assert.equal(track.scrollLeft, 304, 'si ferma esattamente sullo stallo successivo');
  const stoppedAt = now;
  for (let t = stoppedAt + 50; t < stoppedAt + 1400; t += 50) run(t);
  assert.equal(track.scrollLeft, 304, 'sosta di 1,4 s');
  run(stoppedAt + 1450); run(stoppedAt + 1500);
  assert.ok(track.scrollLeft > 304, 'poi riparte');
  assert.ok(marquee);
});

test('TL-51: con il mouse il nastro si trascina nei due sensi, gira sull\'anello e poi riparte (TC-TL-46)', () => {
  const track = fakeTrack();
  const c = clock();
  const marquee = setupMarquee(track, c);
  const mouse = (clientX, buttons = 1) => ({ pointerType: 'mouse', button: 0, buttons, clientX, pointerId: 1 });
  track.fire('pointerenter', mouse(500, 0));
  track.scrollLeft = 100;
  track.fire('pointerdown', mouse(500));
  track.fire('pointermove', mouse(497));
  assert.equal(track.scrollLeft, 100, 'sotto la soglia è un clic');
  track.fire('pointermove', mouse(450));
  assert.equal(track.scrollLeft, 150);
  assert.ok([...marquee.holds].includes('drag'));
  track.fire('pointermove', mouse(700));
  assert.equal(track.scrollLeft, marquee.loop - 100, 'indietro oltre l\'inizio continua dalla fine');
  track.fire('pointerup', mouse(700, 0));
  let stopped = false;
  track.fire('click', { preventDefault: () => { stopped = true; }, stopPropagation() {} });
  assert.ok(stopped, 'il rilascio non preme pulsanti');
  assert.deepEqual([...marquee.holds], ['hover']);
  track.fire('pointerleave', mouse(700, 0));
  assert.equal(marquee.running, true);
});

test('TL-51: le schede hanno fasi diverse per la dissolvenza, copie comprese', () => {
  assert.match(read('site.js'), /setProperty\("--photo-delay", `-\$\{\(\(position \* 0\.7\) % 9 \+ 0\.8\)/);
  assert.match(read('site.js'), /copy\.style\.setProperty\("--photo-delay"/);
  assert.equal(read('style.css').match(/ease-in-out var\(--photo-delay, -\.8s\) infinite/g).length, 2);
});

test('TL-51: i pulsanti delle copie funzionano con il puntatore e restano fuori dal giro di Tab', () => {
  const track = fakeTrack();
  const controls = [];
  setupMarquee(track, { ...clock(), copy: card => {
    const copy = card.cloneNode();
    const control = { tabIndex: 0 };
    controls.push(control);
    copy.querySelectorAll = () => [control];
    return copy;
  } });
  assert.equal(controls.length, 6);
  assert.ok(controls.every(control => control.tabIndex === -1));
});
