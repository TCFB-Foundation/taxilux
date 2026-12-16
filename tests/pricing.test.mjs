import assert from 'node:assert/strict';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { fleet, pricing, read } from './helpers.mjs';

// Matrice di controllo del PM (TL-35), in euro per veicolo. Scritta a mano: non si calcola con pricing.js.
const MATRIX = {
  torino: { comfort: 90, business: 100, first: 140, signature: 190, lounge: 135, special: 170 },
  sauze: { comfort: 249, business: 277, first: 388, signature: 526, lounge: 374, special: 471 },
  sestriere: { comfort: 302, business: 335, first: 469, signature: 637, lounge: 452, special: 570 },
  cervinia: { comfort: 302, business: 335, first: 469, signature: 637, lounge: 452, special: 570 },
  montgenevre: { comfort: 317, business: 352, first: 493, signature: 669, lounge: 475, special: 598 },
  serre: { comfort: 433, business: 481, first: 673, signature: 914, lounge: 649, special: 818 },
};
const BASE_CENTS = { torino: 10000, sauze: 27700, sestriere: 33500, cervinia: 33500, montgenevre: 35200, serre: 48100 };
const PERCENT = { comfort: 90, business: 100, first: 140, signature: 190, lounge: 135, special: 170 };
const classes = JSON.parse(runInNewContext(`${read('fleet.js')}\nJSON.stringify(vehicleClasses)`));

test('pricing: sei tariffe base Business Class invariate, con id stabili', () => {
  assert.deepEqual(Object.fromEntries(pricing.routes.map(route => [route.id, route.baseCents])), BASE_CENTS);
});

test('pricing: sei coefficienti in percentuale intera, Business Class = 100', () => {
  for (const [classId, percent] of Object.entries(PERCENT)) assert.equal(pricing.getClassMultiplier(classId), percent, classId);
  assert.equal(Object.keys(pricing.multipliers).length, 6);
});

test('pricing: le 36 combinazioni meta × classe coincidono con la matrice del PM', () => {
  let checked = 0;
  for (const [routeId, row] of Object.entries(MATRIX)) {
    for (const [classId, euros] of Object.entries(row)) {
      assert.equal(pricing.getRouteFare(routeId, classId), euros * 100, `${routeId} × ${classId}`);
      checked += 1;
    }
  }
  assert.equal(checked, 36);
});

test('pricing: arrotondamento all\'euro, 0,5 verso l\'alto, in centesimi interi', () => {
  assert.equal(pricing.calculateFare(33500, 'signature'), 63700, '636,50 → 637');
  assert.equal(pricing.calculateFare(27700, 'comfort'), 24900, '249,30 → 249');
  assert.equal(pricing.calculateFare(35200, 'lounge'), 47500, '475,20 → 475');
  assert.equal(pricing.calculateFare(10050, 'business'), 10100, '100,50 → 101');
  assert.equal(pricing.calculateFare(10049, 'business'), 10000, '100,49 → 100');
  assert.equal(pricing.calculateFare(35200, 'first'), 49300, '492,80 → 493');
  for (const row of Object.keys(MATRIX)) for (const classId of Object.keys(PERCENT)) assert.equal(pricing.getRouteFare(row, classId) % 100, 0);
});

test('pricing: mai sotto il minimo di €65,48', () => {
  assert.equal(pricing.calculateFare(5000, 'comfort'), 6548);
  assert.equal(pricing.calculateFare(7000, 'comfort'), 6548, '63 € → minimo');
  assert.equal(pricing.calculateFare(7300, 'comfort'), 6600, '65,70 → 66 €');
  assert.equal(pricing.getMinimumFare(10000), 6548);
});

test('pricing: acconto fisso €65,48 dentro il prezzo, saldo mai negativo', () => {
  assert.deepEqual({ ...pricing.calculatePaymentSplit(46900) }, { total: 46900, deposit: 6548, balance: 40352 }, 'First Class a Sestriere');
  assert.deepEqual({ ...pricing.calculatePaymentSplit(10000) }, { total: 10000, deposit: 6548, balance: 3452 });
  assert.deepEqual({ ...pricing.calculatePaymentSplit(6548) }, { total: 6548, deposit: 6548, balance: 0 });
  for (const row of Object.keys(MATRIX)) for (const classId of Object.keys(PERCENT)) {
    const split = pricing.calculatePaymentSplit(pricing.getRouteFare(row, classId));
    assert.equal(split.deposit, 6548);
    assert.ok(split.balance >= 0);
    assert.equal(split.deposit + split.balance, split.total);
  }
});

test('pricing: classe, meta e importi non validi sono rifiutati', () => {
  for (const bad of ['signature-x', 'Business', '', null, undefined, 1, 'any', '__proto__', 'toString']) {
    assert.throws(() => pricing.getClassMultiplier(bad), { name: 'RangeError' }, String(bad));
  }
  for (const bad of ['Torino', 'milano', '', null, undefined]) assert.throws(() => pricing.getRouteFare(bad, 'business'), { name: 'RangeError' }, String(bad));
  for (const bad of [-100, 0, 100.5, NaN, Infinity, -Infinity, null, undefined, '10000', 2 ** 60]) {
    assert.throws(() => pricing.calculateFare(bad, 'business'), { name: 'RangeError' }, String(bad));
  }
  for (const bad of [-1, 6547, NaN, Infinity, null, undefined, 100.5]) assert.throws(() => pricing.calculatePaymentSplit(bad), { name: 'RangeError' }, String(bad));
  for (const bad of [-1, NaN, Infinity, null, 1.5]) assert.throws(() => pricing.formatFare(bad, 'it'), { name: 'RangeError' }, String(bad));
});

test('pricing: formato degli importi in IT ed EN', () => {
  assert.equal(pricing.formatFare(46900, 'it'), '€469');
  assert.equal(pricing.formatFare(6548, 'it'), '€65,48');
  assert.equal(pricing.formatFare(6548, 'en'), '€65.48');
  assert.equal(pricing.formatFare(40352, 'en'), '€403.52');
  assert.equal(pricing.formatFare(6505, 'it'), '€65,05');
  assert.equal(pricing.formatFare(0, 'it'), '€0');
});

test('pricing: classi prenotabili solo se hanno modelli; Signature Class oggi non si offre', () => {
  assert.deepEqual([...pricing.availableClasses(classes, fleet)], ['comfort', 'business', 'first', 'lounge', 'special']);
  assert.deepEqual([...pricing.availableClasses([...classes, { id: 'signature' }], [...fleet, { category: 'signature' }])], ['comfort', 'business', 'first', 'signature', 'lounge', 'special']);
  assert.equal(pricing.getFromFare('sestriere', ['business', 'first']), 33500);
  assert.equal(pricing.getFromFare('sestriere', ['comfort', 'business']), 30200);
  assert.throws(() => pricing.getFromFare('sestriere', []), { name: 'RangeError' });
});

test('pricing: una sola fonte, nessun coefficiente o tariffa ripetuti negli altri script', () => {
  for (const file of ['site.js', 'booking.js', 'request-flow.js']) {
    const source = read(file);
    assert.doesNotMatch(source, /\b(6548|10000|27700|33500|35200|48100)\b/, `${file}: importo scritto a mano`);
    assert.doesNotMatch(source, /\b(1\.4|1\.9|1\.35|1\.7|0\.9)\b\s*[*×]|[*×]\s*\b(1\.4|1\.9|1\.35|1\.7|0\.9)\b/, `${file}: coefficiente scritto a mano`);
  }
});
