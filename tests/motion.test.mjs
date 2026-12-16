import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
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
        calls.push({ kind: 'timeline', targets, from, to, start });
        return api;
      },
      to(targets, vars) {
        end += vars.duration ?? 0;
        calls.push({ kind: 'timeline-to', targets, to: vars });
        return api;
      },
      duration: () => end,
      progress(value) { api.progressValue = value; return api; },
      kill() { api.killed = true; },
    };
    calls.push({ kind: 'create', api });
    return api;
  };
  const tween = (kind, targets, from, to) => { calls.push({ kind, targets, from, to }); return { kill() {} }; };
  return {
    calls, timeline,
    fromTo: (targets, from, to) => tween('tween', targets, from, to),
    to: (targets, to) => tween('to', targets, null, to),
    set: (targets, vars) => calls.push({ kind: 'set', targets, vars }),
  };
}

// Elementi finti: tre linee rette che passano dalle coordinate delle fermate (viewBox 820 × 560).
const fakeLine = (points, cls) => {
  const segments = points.slice(1).map((p, i) => ({ a: points[i], b: p, len: Math.hypot(p[0] - points[i][0], p[1] - points[i][1]) }));
  const total = segments.reduce((sum, s) => sum + s.len, 0);
  return {
    cls, style: {}, classList: { toggled: [], toggle(name, on) { this.toggled.push([name, on]); } },
    getTotalLength: () => total,
    getAttribute: () => 'M0 0',
    getPointAtLength(at) {
      for (const s of segments) {
        if (at <= s.len) return { x: s.a[0] + (s.b[0] - s.a[0]) * at / s.len, y: s.a[1] + (s.b[1] - s.a[1]) * at / s.len };
        at -= s.len;
      }
      const last = segments.at(-1).b; return { x: last[0], y: last[1] };
    },
  };
};
const element = (extra = {}) => ({ style: {}, dataset: {}, attrs: {}, setAttribute(k, v) { this.attrs[k] = v; }, toggleAttribute(k, on) { this.attrs[k] = on; }, ...extra });
function fakeRoot({ hub = true } = {}) {
  const lines = [
    fakeLine([[640, 220], [540, 120], [240, 120]], 'line-branch'),
    fakeLine([[640, 220], [640, 340], [740, 440]], 'line-branch'),
    fakeLine([[640, 220], [520, 340], [100, 340], [100, 500]], 'line-main'),
  ];
  const stops = Array.from({ length: 6 }, (_, i) => element({ id: `stop${i}` }));
  const parts = { route: element(), trail: element(), taxi: element(), boardTaxi: element(), plane: element(), hub: element({ id: 'hub' }) };
  return {
    lines, stops, parts,
    querySelectorAll: selector => selector.includes('line-') ? lines : selector === '.route .tariff' ? stops : [],
    querySelector: selector => ({ '.route-hub': hub ? parts.hub : null, '.ride-trail': parts.trail, '.ride-taxi': parts.taxi, '.board-taxi': parts.boardTaxi, '.plane': parts.plane, '.route': parts.route }[selector] ?? null),
  };
}

test('TIMING: tempi in un solo oggetto congelato; azioni ≤ 1,2 s', () => {
  const timing = runInNewContext(`${read('motion.js')}\nTIMING`);
  assert.ok(Object.isFrozen(timing) && Object.isFrozen(timing.intro));
  assert.ok(timing.ride.max <= 1.2 && timing.tear <= 1.2 && timing.ticket <= 1.2 && timing.reveal <= 1.2);
  assert.ok(timing.flap.flip * timing.flap.flips <= 1.2);
});

test('apertura: un solo momento ≤ 3 s; linee da 1 a 0, poi le fermate nell\'istante in cui la linea le raggiunge', () => {
  const gsap = fakeGsap();
  const root = fakeRoot();
  const motion = setupMotion(root, { gsap });
  assert.equal(motion.animated, true);
  assert.equal(gsap.calls.filter(call => call.kind === 'create').length, 1, 'una sola timeline');
  const lines = gsap.calls.filter(call => call.kind === 'timeline' && call.from.strokeDashoffset === 1);
  assert.equal(lines.length, 3);
  for (const line of lines) assert.equal(line.to.strokeDashoffset, 0);
  const stops = gsap.calls.filter(call => call.kind === 'timeline' && call.from.opacity === 0);
  assert.equal(stops.length, 6, 'sei fermate');
  // Sestriere (fermata 3, sulla linea principale) si accende dopo Sauze d'Oulx (fermata 2) e prima di Montgenèvre (5).
  const at = id => stops.find(call => call.targets.id === id).start;
  assert.ok(at('stop1') < at('stop2') && at('stop2') < at('stop4') && at('stop4') < at('stop5'));
  assert.ok(motion.duration > 0 && motion.duration <= 3, `durata ${motion.duration} s`);
  for (const call of gsap.calls) assert.ok(!call.to?.repeat || call.kind === 'timeline-to', 'nessuna ripetizione nell\'apertura');
});

test('stop: porta l\'apertura alla fine e la chiude', () => {
  const gsap = fakeGsap();
  const motion = setupMotion(fakeRoot(), { gsap });
  motion.stop();
  const { api } = gsap.calls.find(call => call.kind === 'create');
  assert.equal(api.progressValue, 1);
  assert.equal(api.killed, true);
});

test('adattatore nullo: senza GSAP, con «riduci movimento» o senza radice ogni metodo funziona senza animare', () => {
  for (const [root, options] of [[fakeRoot(), {}], [fakeRoot(), { gsap: fakeGsap(), reducedMotion: true }], [null, { gsap: fakeGsap() }]]) {
    const motion = setupMotion(root, options);
    assert.equal(motion.animated, false);
    assert.doesNotThrow(() => { motion.reveal([{}]); motion.highlight(1); motion.ride(null); motion.ticket(null); motion.stop(); });
    assert.equal(motion.takeOff(), false);
    if (options.gsap) assert.equal(options.gsap.calls.length, 0);
  }
});

test('taxi: con il movimento parte dall\'aeroporto; senza, mostra subito il tratto completo', () => {
  const gsap = fakeGsap();
  const root = fakeRoot();
  setupMotion(root, { gsap }).ride(2);
  const rideCalls = gsap.calls.filter(call => call.kind === 'timeline-to');
  assert.equal(rideCalls[0].to.progress, 1);
  assert.ok(rideCalls[0].to.duration >= 0.6 && rideCalls[0].to.duration <= 1.2);
  const still = fakeRoot();
  setupMotion(still, { gsap: fakeGsap(), reducedMotion: true }).ride(2);
  assert.match(still.parts.trail.style.strokeDasharray, /^0\.\d+ 2$/, 'tratto fino a Sestriere');
  assert.equal(still.parts.taxi.style.opacity, 0);
  setupMotion(still, { reducedMotion: true }).ride(null);
  assert.equal(still.parts.trail.style.strokeDasharray, '0 2');
});

test('linea evidenziata: solo sulla mappa, la linea della fermata resta accesa', () => {
  const root = fakeRoot();
  const motion = setupMotion(root, { gsap: fakeGsap(), mapMode: () => true });
  motion.highlight(3);
  assert.equal(root.parts.route.attrs['data-hl'], true);
  assert.deepEqual(root.lines.map(line => line.classList.toggled.at(-1)[1]), [true, false, false], 'Breuil-Cervinia è sulla prima linea');
  setupMotion(root, { gsap: fakeGsap(), mapMode: () => false }).highlight(3);
  assert.equal(root.parts.route.attrs['data-hl'], false, 'sul tabellone niente evidenziazione');
});

test('biglietto: la matrice si strappa una sola volta; senza movimento sparisce subito', () => {
  const stub = element({ id: 'stub' });
  const ticketEl = { querySelector: s => (s === '.ticket-stub' ? stub : s === '.ticket-body' ? element() : s === '.stamp' ? element() : null) };
  const gsap = fakeGsap();
  const motion = setupMotion(fakeRoot(), { gsap });
  motion.ticket(ticketEl);
  assert.ok(gsap.calls.some(call => call.kind === 'tween' && call.to.rotate === -8), 'timbro');
  assert.equal(motion.tear(ticketEl), true);
  assert.equal(motion.tear(ticketEl), false, 'una sola volta');
  motion.ticket(ticketEl);
  assert.equal(stub.dataset.torn, undefined, 'nuovo biglietto, matrice intera');
  const still = setupMotion(fakeRoot(), { reducedMotion: true });
  assert.equal(still.tear(ticketEl), true);
  assert.equal(stub.style.visibility, 'hidden');
});

test('aereo: decolla solo con movimento consentito e mappa visibile', () => {
  const gsap = fakeGsap();
  assert.equal(setupMotion(fakeRoot(), { gsap, mapMode: () => true }).takeOff(), true);
  assert.equal(gsap.calls.at(-1).to.duration, 1.6);
  assert.equal(setupMotion(fakeRoot(), { gsap: fakeGsap(), mapMode: () => false }).takeOff(), false);
});

test('tabellone: crea una casella per lettera; senza movimento il testo è subito finale', () => {
  const made = [];
  const doc = { createElement: () => { const el = { className: '', textContent: '', children: [], append(c) { this.children.push(c); } }; made.push(el); return el; } };
  const board = { ownerDocument: doc, rows: [], replaceChildren(...rows) { this.rows = rows; }, querySelectorAll: () => made.filter(el => el.className === 'flap') };
  setupMotion(fakeRoot(), { reducedMotion: true }).flap(board, ['Sestriere', '€335']);
  assert.equal(board.rows.length, 2);
  assert.equal(board.rows[0].children.map(c => c.textContent).join(''), 'SESTRIERE');
  assert.equal(board.rows[1].children.map(c => c.textContent).join(''), '€335');
  assert.equal(board.rows[1].className, 'flap-row flap-price');
});

test('setReduced: il pulsante porta alla fine l\'apertura e spegne le animazioni seguenti; si possono riaccendere', () => {
  const gsap = fakeGsap();
  const root = fakeRoot();
  const motion = setupMotion(root, { gsap });
  motion.setReduced(true);
  const { api } = gsap.calls.find(call => call.kind === 'create');
  assert.equal(api.progressValue, 1, 'apertura portata alla fine');
  assert.equal(api.killed, true);
  const before = gsap.calls.length;
  motion.ride(2);
  assert.equal(gsap.calls.length, before, 'nessuna animazione dopo il pulsante');
  assert.match(root.parts.trail.style.strokeDasharray, /^0\.\d+ 2$/, 'stato finale subito');
  assert.equal(motion.takeOff(), false);
  motion.setReduced(false);
  motion.ride(1);
  assert.ok(gsap.calls.length > before, 'animazioni di nuovo attive');
});

test('tabellone su telefono: niente apertura, ma risposta al filtro breve', () => {
  const gsap = fakeGsap();
  const motion = setupMotion(fakeRoot(), { gsap, mapVisible: false });
  assert.equal(motion.animated, false);
  assert.equal(gsap.calls.length, 0);
  motion.reveal([{ id: 'car' }, { id: 'car2' }]);
  const tween = gsap.calls.find(call => call.kind === 'tween');
  assert.ok(tween.to.duration <= 0.3);
  assert.match(tween.to.clearProps, /opacity/);
});

test('pagine: linee con pathLength, classe .motion solo con schermo largo e senza «Riduci movimento», riserva CSS', () => {
  for (const language of ['it', 'en']) {
    assert.equal((html[language].match(/<path class="line-[a-z]+" pathLength="1"/g) ?? []).length, 3);
    assert.match(html[language], /dataset\.motion !== "reduce" && matchMedia\("\(min-width: 900px\)"\)\.matches\) document\.documentElement\.classList\.add\("motion"\)/);
  }
  const css = read('style.css');
  assert.match(css, /\.motion \.route-lines :is\(\.line-branch, \.line-main\)\s*\{[^}]*stroke-dashoffset:\s*1;[^}]*animation:\s*linee-riserva 0s 3\.5s forwards/);
  assert.match(css, /\.motion \.route \.tariff\s*\{[^}]*opacity:\s*0;[^}]*animation:\s*fermate-riserva 0s 3\.5s forwards/);
  assert.match(css, /@keyframes fermate-riserva\s*\{\s*to\s*\{\s*opacity:\s*1;/);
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
