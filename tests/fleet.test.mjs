import assert from 'node:assert/strict';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { exists, fleet, read } from './helpers.mjs';

// Elenco dei modelli concordati con il referente (nomi del catalogo italiano). TL-34: tolti Captiva e Impala,
// aggiunta BMW 7 Series, «Ford Fusion» senza «(Nord America)».
const MODELS = [
  'Mercedes-Benz Sprinter', 'Mercedes-Benz Classe S', 'Mercedes-Benz Classe V', 'Hongqi H5', 'Li Auto L7',
  'Audi A7', 'BYD Han', 'Li Auto L9', 'Hongqi H9', 'Audi Q7', 'Audi S8', 'Bentley Flying Spur',
  'Bentley Mulsanne', 'Cadillac CTS', 'Cadillac Escalade',
  'BMW 7 Series', 'Chevrolet Traverse', 'Chrysler 300C', 'EXEED VX',
  'FAW Bestune T99', 'Ford Fusion', 'Chevrolet Express Explorer Limited SE', 'Zeekr 009',
  'Volkswagen Crafter', 'Ford Econoline Conversion Van',
  // TL-52
  'Mercedes-Benz Classe E', 'Lexus ES', 'Genesis G80', 'Range Rover Sport', 'Tesla Model X',
  'Mercedes-Benz Classe C', 'Škoda Superb', 'Tesla Model 3', 'BYD Seal',
];
// Modelli la cui capienza dipende dall'allestimento e va confermata dall'operatore.
const SEATS_TO_CONFIRM = ['Mercedes-Benz Sprinter', 'Volkswagen Crafter', 'Ford Econoline Conversion Van'];
const ACCESSIBLE = ['Mercedes-Benz Sprinter', 'Volkswagen Crafter'];

test('flotta: i 34 modelli concordati, senza doppioni', () => {
  assert.equal(fleet.length, 34);
  assert.equal(new Set(fleet.map(car => car.name)).size, 34);
  assert.deepEqual(fleet.map(car => car.name).sort(), [...MODELS].sort());
});

test('flotta: classi del PM 6 First, 9 Business, 11 Comfort, 6 Lounge, 2 Special One (TL-24, TL-34, TL-51, TL-52, TL-53)', () => {
  const counts = {};
  for (const car of fleet) counts[car.category] = (counts[car.category] ?? 0) + 1;
  assert.deepEqual(counts, { first: 6, business: 9, comfort: 11, lounge: 6, special: 2 });
  const byClass = category => fleet.filter(car => car.category === category).map(car => car.name).sort();
  assert.deepEqual(byClass('business'), ['Audi A7', 'Audi Q7', 'BYD Han', 'Genesis G80', 'Lexus ES', 'Li Auto L7', 'Mercedes-Benz Classe E', 'Range Rover Sport', 'Tesla Model X']);
  assert.deepEqual(byClass('comfort'), ['BYD Seal', 'Cadillac CTS', 'Chevrolet Traverse', 'Chrysler 300C', 'EXEED VX', 'FAW Bestune T99', 'Ford Fusion', 'Hongqi H5', 'Mercedes-Benz Classe C', 'Tesla Model 3', 'Škoda Superb']);
  const classes = runInNewContext(`${read('fleet.js')}\nJSON.stringify(vehicleClasses)`);
  const byId = Object.fromEntries(JSON.parse(classes).map(item => [item.id, item]));
  assert.deepEqual(Object.values(byId).map(item => item.it), ['First Class', 'Business Class', 'Comfort Class', 'Lounge Class', 'Special One']);
  for (const car of fleet) {
    const [min, max] = car.passengers;
    const rule = byId[car.category];
    assert.ok(Number.isInteger(min) && Number.isInteger(max) && min >= 1 && min <= max, `${car.name}: ${min}–${max}`);
    assert.ok(min >= rule.min, `${car.name}: sotto il minimo della classe`);
    // TL-53: per decisione del PM il Traverse porta 6 passeggeri pur restando in Comfort Class.
    if (rule.max !== null && car.name !== 'Chevrolet Traverse') assert.ok(max <= rule.max, `${car.name}: oltre il massimo della classe`);
    if (car.referenceSeats && car.category !== 'special') assert.ok(max <= car.referenceSeats - 1, `${car.name}: oltre i posti del veicolo`);
  }
  assert.deepEqual(fleet.find(car => car.name === 'Chevrolet Traverse').passengers, [1, 6]);
  assert.match(read('site.js'), /classMax\(state\.model \? "" : state\.vehicleClass, cars\)/);
  const fixed = Object.fromEntries(fleet.filter(car => ['Chevrolet Express Explorer Limited SE', 'Ford Econoline Conversion Van', 'Mercedes-Benz Sprinter', 'Volkswagen Crafter'].includes(car.name)).map(car => [car.name, car.passengers.join('–')]));
  assert.deepEqual(fixed, { 'Mercedes-Benz Sprinter': '6–12', 'Chevrolet Express Explorer Limited SE': '3–6', 'Volkswagen Crafter': '6–12', 'Ford Econoline Conversion Van': '3–6' });
});

// TL-39: quattro foto fornite dal PM stanno nel repository (assets/fleet/, fonte «PM»), con la foto di prima come riserva.
const PM_PHOTOS = { 'BYD Han': 'byd-han', 'Chevrolet Traverse': 'chevrolet-traverse', 'Mercedes-Benz Sprinter': 'mercedes-sprinter', 'Volkswagen Crafter': 'volkswagen-crafter' };

test('flotta: ogni modello ha foto e pagina fonte su https, o una foto del PM nel repository', () => {
  for (const car of fleet) {
    if (Object.hasOwn(PM_PHOTOS, car.name)) {
      assert.equal(car.image, `assets/fleet/${PM_PHOTOS[car.name]}.jpg`);
      assert.equal(car.page, 'PM');
      assert.ok(exists(car.image), `${car.name}: file mancante`);
      assert.equal(new URL(car.alternate.image).protocol, 'https:', `${car.name}: riserva`);
      continue;
    }
    assert.equal(new URL(car.image).protocol, 'https:', `${car.name}: foto`);
    assert.equal(new URL(car.page).protocol, 'https:', `${car.name}: pagina fonte`);
  }
  assert.match(read('site.js'), /image: \(english \? "\.\.\/" : ""\) \+ source\.image/, 'dalla pagina inglese il percorso parte da ../');
  const packaged = read('scripts/package-site.mjs');
  for (const file of Object.values(PM_PHOTOS)) assert.ok(packaged.includes(`'assets/fleet/${file}.jpg'`), `${file} nel pacchetto`);
});

// TL-40: foto scelte dal PM su Wikimedia Commons (licenze in DECISIONI.md); la foto di prima resta come riserva.
const COMMONS_PHOTOS = ['Mercedes-Benz Classe S', 'Bentley Flying Spur', 'Bentley Mulsanne', 'Hongqi H9', 'Audi S8', 'BMW 7 Series', 'Hongqi H5', 'Audi Q7', 'Li Auto L7', 'EXEED VX', 'Audi A7', 'Cadillac CTS', 'Chrysler 300C', 'Ford Fusion', 'Mercedes-Benz Classe V', 'Zeekr 009', 'Li Auto L9', 'Cadillac Escalade', 'Chevrolet Express Explorer Limited SE'];

test('TL-40: diciannove modelli con foto da Wikimedia Commons e licenza registrata', () => {
  const commons = source => {
    assert.match(source.image, /^https:\/\/upload\.wikimedia\.org\/wikipedia\/commons\/thumb\/[0-9a-f]\/[0-9a-f]{2}\/[^/]+\/960px-[^/?]+$/, source.image);
    assert.match(source.page, /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/, source.page);
  };
  for (const name of COMMONS_PHOTOS) {
    const car = fleet.find(item => item.name === name);
    assert.ok(car, name);
    commons(car);
    assert.ok(car.alternate && car.alternate.image !== car.image, `${name}: riserva diversa`);
  }
  const decisions = read('docs/DECISIONI.md');
  for (const car of fleet.filter(item => COMMONS_PHOTOS.includes(item.name))) {
    assert.ok(decisions.includes(car.page), `${car.name}: licenza registrata`);
  }
});

// TL-47: solo auto nere (decisione del PM). Questi modelli hanno una sola foto nera.
const SINGLE_PHOTO = ['Volkswagen Crafter'];
// TL-51: tolta la foto di un Econoline di vecchia generazione. TL-52: due foto nere trovate per Škoda Superb.
const TWO_PHOTOS = ['Ford Econoline Conversion Van', 'Škoda Superb'];
const NOT_BLACK = /IMG_981[24]|Meteor|CS95_0|Destroyer_05_|2018_Chevrolet_Traverse|1997_Ford|CR35|frontview_of_Mercedes/;

test('TL-47: tre foto diverse per modello, una per i modelli senza altre foto nere; fonte registrata e inquadratura valida (TC-TL-43)', () => {
  const decisions = read('docs/DECISIONI.md');
  const all = fleet.flatMap(car => [car.image, ...car.photos.map(source => source.image)]);
  assert.equal(all.length, 31 * 3 + 2 * 2 + 1);
  assert.equal(new Set(all).size, all.length, 'nessuna foto usata due volte');
  // TL-48: auto tutte bianche solo in First e Business Class, con un solo colore per scheda.
  const WHITE = /Mk_III|Glacier_White/;
  for (const car of fleet) {
    const white = [car, ...car.photos].filter(source => WHITE.test(source.image)).length;
    assert.ok(white === 0 || white === 1 + car.photos.length, `${car.name}: un solo colore per scheda`);
    if (white) assert.ok(['first', 'business'].includes(car.category), `${car.name}: bianca solo in First e Business`);
    assert.equal(white > 0, car.name === 'Bentley Flying Spur', `${car.name}: colore`);
    assert.equal(car.photos.length, SINGLE_PHOTO.includes(car.name) ? 0 : TWO_PHOTOS.includes(car.name) ? 1 : 2, `${car.name}: foto aggiunte`);
    for (const source of [car, ...car.photos, car.alternate ?? car]) assert.doesNotMatch(source.image, NOT_BLACK, `${car.name}: auto non nera`);
    for (const source of car.photos) {
      assert.match(source.image, /^https:\/\/upload\.wikimedia\.org\/wikipedia\/commons\/thumb\/[0-9a-f]\/[0-9a-f]{2}\/([^/]+)\/960px-\1$/, source.image);
      assert.ok(decisions.includes(source.page), `${car.name}: licenza registrata`);
    }
    for (const { focus, zoom } of [car, ...car.photos]) {
      if (focus !== undefined) assert.match(focus, /^(100|\d{1,2})% (100|\d{1,2})%$/, car.name);
      if (zoom !== undefined) assert.ok(zoom > 1 && zoom <= 1.7, `${car.name}: zoom ${zoom}`);
    }
  }
});

test('capienza: 31 valori di riferimento e 3 da confermare con l\'operatore', () => {
  const missing = fleet.filter(car => !car.referenceSeats).map(car => car.name).sort();
  assert.deepEqual(missing, [...SEATS_TO_CONFIRM].sort());
  const known = fleet.filter(car => car.referenceSeats);
  assert.equal(known.length, 31);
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
  assert.equal(documented.size, 31, 'righe con posti numerici in FLOTTA.md');
  for (const [name, { seats, passengers }] of documented) {
    const car = fleet.find(item => item.name === name);
    assert.ok(car, `${name}: assente dal catalogo`);
    assert.equal(car.referenceSeats, seats, `${name}: posti`);
    assert.equal(passengers, seats - 1, `${name}: passeggeri = posti − conducente`);
  }
});

test('TL-34: in «Tutti» le classi sono mescolate e ogni modello compare una volta', () => {
  const mixed = runInNewContext(`${read('fleet.js')}\nJSON.stringify([0, 1, 2, 3, 4].map(seed => { let x = seed + 1; return mixedOrder(fleet, () => ((x = (x * 9301 + 49297) % 233280) / 233280)); }))`);
  for (const order of JSON.parse(mixed)) {
    assert.deepEqual([...order].sort((a, b) => a - b), fleet.map((_, index) => index));
    const classes = order.map(index => fleet[index].category);
    // TL-47: prima First e Business, poi le altre classi (TC-TL-43).
    assert.ok(classes.slice(0, 15).every(category => ['first', 'business'].includes(category)), classes.join(','));
    assert.ok(classes.slice(15).every(category => !['first', 'business'].includes(category)), classes.join(','));
    // TL-52: con 9 Business e 6 First, e con 11 Comfort contro 8 Lounge e Special One, due schede Business o
    // Comfort possono stare vicine, mai tre; le altre classi mai.
    const repeats = classes.filter((category, i) => i > 0 && category === classes[i - 1]);
    assert.ok(repeats.every(category => ['business', 'comfort'].includes(category)), `classi uguali vicine: ${classes.join(',')}`);
    assert.ok(classes.every((category, i) => i < 2 || category !== classes[i - 1] || category !== classes[i - 2]), `tre di fila: ${classes.join(',')}`);
  }
  assert.match(read('site.js'), /grid\.append\(\.\.\.mixedOrder\(fleet\)\.map\(index => createCar\(fleet\[index\], index\)\)\);/);
});

// TL-55: bagagli e contrassegni di ogni modello, con le fonti in docs/FLOTTA.md.
test('TL-55: ogni modello ha bagagli, uso consigliato e solo contrassegni verificati', () => {
  const uses = JSON.parse(runInNewContext(`${read('fleet.js')}\nJSON.stringify(vehicleUses)`));
  for (const car of fleet) {
    assert.equal(car.luggage.length, 2, car.name);
    assert.ok(car.luggage.every(count => Number.isInteger(count) && count >= 1), car.name);
    // TL-59: al massimo una valigia e un bagaglio a mano per passeggero.
    assert.ok(car.luggage.every(count => count <= car.passengers[1]), `${car.name}: ${car.luggage} per ${car.passengers[1]}`);
    assert.ok(uses[car.use]?.it && uses[car.use]?.en, `${car.name}: ${car.use}`);
  }
  const marked = key => fleet.filter(car => car[key]).map(car => car.name).sort();
  assert.deepEqual(marked('electric'), ['BYD Seal', 'Tesla Model 3', 'Tesla Model X', 'Zeekr 009']);
  assert.deepEqual(marked('awd'), ['Audi Q7', 'Audi S8', 'Bentley Flying Spur', 'Li Auto L7', 'Li Auto L9', 'Range Rover Sport', 'Tesla Model X']);
  assert.deepEqual(marked('wheelchairAvailable'), [...ACCESSIBLE].sort());
  const table = read('docs/FLOTTA.md');
  for (const car of fleet) assert.ok(table.includes(`| ${car.name} | ${car.luggage.join(' + ')} |`), `${car.name} in FLOTTA.md`);
});
