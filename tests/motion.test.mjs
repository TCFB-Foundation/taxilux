import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { exists, html, read, setupMotion } from './helpers.mjs';

// GSAP finto: registra le chiamate e calcola la durata come la timeline reale (durata + sfalsamento).
function fakeGsap() {
  const calls = [];
  const timeline = () => {
    let end = 0;
    const api = {
      killed: false,
      progressValue: 0,
      fromTo(targets, from, to, position) {
        const count = Array.isArray(targets) ? targets.length : 1;
        const start = typeof position === 'number' ? position : end;
        end = Math.max(end, start + to.duration + (to.stagger ?? 0) * (count - 1));
        calls.push({ kind: 'timeline', targets, from, to });
        return api;
      },
      duration: () => end,
      progress(value) { api.progressValue = value; return api; },
      kill() { api.killed = true; },
    };
    calls.push({ kind: 'create', api });
    return api;
  };
  return { calls, timeline, fromTo: (targets, from, to) => calls.push({ kind: 'tween', targets, from, to }) };
}

const fakeRoot = (paths = 3, hub = true) => ({
  querySelectorAll: selector => (selector === '.route-lines path' ? Array.from({ length: paths }, (_, i) => ({ id: `p${i}` })) : []),
  querySelector: selector => (selector === '.route-hub' && hub ? { id: 'hub' } : null),
});

test('apertura: un solo momento, linee da 1 a 0 (pathLength) in meno di 3 s', () => {
  const gsap = fakeGsap();
  const motion = setupMotion(fakeRoot(), { gsap });
  assert.equal(motion.animated, true);
  assert.equal(gsap.calls.filter(call => call.kind === 'create').length, 1, 'una sola timeline');
  const lines = gsap.calls.find(call => call.kind === 'timeline' && Array.isArray(call.targets));
  assert.equal(lines.targets.length, 3);
  assert.equal(lines.from.strokeDashoffset, 1);
  assert.equal(lines.to.strokeDashoffset, 0);
  assert.ok(motion.duration > 0 && motion.duration <= 3, `durata ${motion.duration} s`);
  for (const call of gsap.calls) assert.ok(!call.to?.repeat, 'nessuna ripetizione');
});

test('stop: porta l\'animazione alla fine e la chiude', () => {
  const gsap = fakeGsap();
  const motion = setupMotion(fakeRoot(), { gsap });
  motion.stop();
  const { api } = gsap.calls.find(call => call.kind === 'create');
  assert.equal(api.progressValue, 1);
  assert.equal(api.killed, true);
});

test('adattatore nullo: senza GSAP, con «riduci movimento» o senza radice non si anima nulla', () => {
  for (const [root, options] of [[fakeRoot(), {}], [fakeRoot(), { gsap: fakeGsap(), reducedMotion: true }], [null, { gsap: fakeGsap() }]]) {
    const motion = setupMotion(root, options);
    assert.equal(motion.animated, false);
    assert.doesNotThrow(() => { motion.reveal([{}]); motion.stop(); });
    if (options.gsap) assert.equal(options.gsap.calls.length, 0);
  }
});

test('tabellone su telefono: niente disegno delle linee, ma risposta al filtro breve', () => {
  const gsap = fakeGsap();
  const motion = setupMotion(fakeRoot(), { gsap, mapVisible: false });
  assert.equal(motion.animated, false);
  assert.equal(gsap.calls.length, 0);
  motion.reveal([{ id: 'car' }, { id: 'car2' }]);
  const tween = gsap.calls.find(call => call.kind === 'tween');
  assert.ok(tween.to.duration <= 0.3);
  assert.match(tween.to.clearProps, /opacity/);
  motion.reveal([]);
  assert.equal(gsap.calls.length, 1, 'nessuna animazione senza schede');
});

test('pagine: linee con pathLength, classe .motion solo con schermo largo e movimento consentito, riserva CSS', () => {
  for (const language of ['it', 'en']) {
    assert.equal((html[language].match(/<path class="line-[a-z]+" pathLength="1"/g) ?? []).length, 3);
    assert.match(html[language], /matchMedia\("\(min-width: 900px\) and \(prefers-reduced-motion: no-preference\)"\)/);
  }
  const css = read('style.css');
  assert.match(css, /\.motion \.route-lines path\s*\{[^}]*stroke-dashoffset:\s*1;[^}]*animation:\s*linee-riserva 0s 3\.5s forwards/);
  assert.match(css, /@keyframes linee-riserva\s*\{\s*to\s*\{\s*stroke-dashoffset:\s*0;/);
});

test('GSAP locale: 3.15.1, solo nucleo, licenza indicata e file integro', () => {
  assert.ok(exists('vendor/gsap/gsap.min.js') && exists('vendor/gsap/README.md'));
  const bundle = readFileSync(new URL('../vendor/gsap/gsap.min.js', import.meta.url));
  assert.match(bundle.subarray(0, 300).toString(), /GSAP 3\.15\.1[\s\S]*gsap\.com\/standard-license/);
  const digest = createHash('sha256').update(bundle).digest('hex');
  assert.equal(digest, '3d1bea374ab1b703cc5c4105358eec63c4465efdc573931dc116e34a0a190c1b');
  assert.ok(read('vendor/gsap/README.md').includes(digest));
});
