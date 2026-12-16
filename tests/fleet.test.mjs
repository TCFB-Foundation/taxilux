import assert from 'node:assert/strict';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { fleet, read } from './helpers.mjs';

// Elenco dei 29 modelli concordati con il referente (nomi del catalogo italiano).
const MODELS = [
  'Mercedes-Benz Sprinter', 'Mercedes-Benz Classe S', 'Mercedes-Benz Classe V', 'Hongqi H5', 'Li Auto L7',
  'BMW iX', 'Audi A7', 'BYD Han', 'Li Auto L9', 'Hongqi H9', 'Audi Q7', 'Audi S8', 'Bentley Flying Spur',
  'Bentley Mulsanne', 'BYD Destroyer 05', 'Cadillac CTS', 'Cadillac Escalade', 'Changan CS95',
  'Chevrolet Captiva', 'Chevrolet Impala', 'Chevrolet Traverse', 'Chrysler 300C', 'EXEED VX',
  'FAW Bestune T99', 'Ford Fusion (Nord America)', 'Chevrolet Express Explorer Limited SE', 'Zeekr 009',
  'Volkswagen Crafter', 'Ford Econoline Conversion Van',
];
// Modelli la cui capienza dipende dall'allestimento e va confermata dall'operatore.
const SEATS_TO_CONFIRM = ['Mercedes-Benz Sprinter', 'Volkswagen Crafter', 'Ford Econoline Conversion Van'];
const ACCESSIBLE = ['Mercedes-Benz Sprinter', 'Volkswagen Crafter'];

test('flotta: i 29 modelli concordati, senza doppioni', () => {
  assert.equal(fleet.length, 29);
  assert.equal(new Set(fleet.map(car => car.name)).size, 29);
  assert.deepEqual(fleet.map(car => car.name).sort(), [...MODELS].sort());
});

test('flotta: classi del PM 5 First, 6 Business, 10 Comfort, 6 Lounge, 2 Special One (TL-24)', () => {
  const counts = {};
  for (const car of fleet) counts[car.category] = (counts[car.category] ?? 0) + 1;
  assert.deepEqual(counts, { first: 5, business: 6, comfort: 10, lounge: 6, special: 2 });
  const classes = runInNewContext(`${read('fleet.js')}\nJSON.stringify(vehicleClasses)`);
  const byId = Object.fromEntries(JSON.parse(classes).map(item => [item.id, item]));
  assert.deepEqual(Object.values(byId).map(item => item.it), ['First Class', 'Business Class', 'Comfort Class', 'Lounge Class', 'Special One']);
  for (const car of fleet) {
    const [min, max] = car.passengers;
    const rule = byId[car.category];
    assert.ok(Number.isInteger(min) && Number.isInteger(max) && min >= 1 && min <= max, `${car.name}: ${min}–${max}`);
    assert.ok(min >= rule.min, `${car.name}: sotto il minimo della classe`);
    if (rule.max !== null) assert.ok(max <= rule.max, `${car.name}: oltre il massimo della classe`);
    if (car.referenceSeats && car.category !== 'special') assert.ok(max <= car.referenceSeats - 1, `${car.name}: oltre i posti del veicolo`);
  }
  const fixed = Object.fromEntries(fleet.filter(car => ['Chevrolet Express Explorer Limited SE', 'Ford Econoline Conversion Van', 'Mercedes-Benz Sprinter', 'Volkswagen Crafter'].includes(car.name)).map(car => [car.name, car.passengers.join('–')]));
  assert.deepEqual(fixed, { 'Mercedes-Benz Sprinter': '6–12', 'Chevrolet Express Explorer Limited SE': '3–6', 'Volkswagen Crafter': '6–12', 'Ford Econoline Conversion Van': '3–6' });
});

test('flotta: ogni modello ha foto e pagina fonte su https', () => {
  for (const car of fleet) {
    assert.equal(new URL(car.image).protocol, 'https:', `${car.name}: foto`);
    assert.equal(new URL(car.page).protocol, 'https:', `${car.name}: pagina fonte`);
  }
});

test('capienza: 26 valori di riferimento e 3 da confermare con l\'operatore', () => {
  const missing = fleet.filter(car => !car.referenceSeats).map(car => car.name).sort();
  assert.deepEqual(missing, [...SEATS_TO_CONFIRM].sort());
  const known = fleet.filter(car => car.referenceSeats);
  assert.equal(known.length, 26);
  for (const car of known) {
    assert.ok(Number.isInteger(car.referenceSeats), `${car.name}: posti non interi`);
    assert.ok(car.referenceSeats >= 2 && car.referenceSeats <= 9, `${car.name}: posti ${car.referenceSeats}`);
  }
});

test('accessibilità: solo Crafter e Sprinter sono segnati per sedia a rotelle', () => {
  const accessible = fleet.filter(car => car.wheelchairAvailable === true).map(car => car.name).sort();
  assert.deepEqual(accessible, [...ACCESSIBLE].sort());
});

test('FLOTTA.md: i posti documentati coincidono con i dati e il conducente non è un passeggero', () => {
  const rows = read('docs/FLOTTA.md').split('\n').map(line => line.split('|').map(cell => cell.trim()))
    .filter(cells => cells.length > 4 && /^\d+$/.test(cells[2]) && /^\d+$/.test(cells[3]));
  const documented = new Map(rows.map(cells => [cells[1], { seats: Number(cells[2]), passengers: Number(cells[3]) }]));
  assert.equal(documented.size, 26, 'righe con posti numerici in FLOTTA.md');
  for (const [name, { seats, passengers }] of documented) {
    const car = fleet.find(item => item.name === name);
    assert.ok(car, `${name}: assente dal catalogo`);
    assert.equal(car.referenceSeats, seats, `${name}: posti`);
    assert.equal(passengers, seats - 1, `${name}: passeggeri = posti − conducente`);
  }
});
