import assert from 'node:assert/strict';
import { test } from 'node:test';
import { html, readFares, read } from './helpers.mjs';

// Prezzi «da» pubblicati sulla mappa (TL-35: classe prenotabile più economica, Comfort Class). Elenco fisso:
// non si deriva dal sito né da pricing.js, così un errore uguale in IT ed EN fa fallire il test.
const PUBLISHED = [
  { route: 'torino', it: 'Torino', en: 'Turin', amount: '€90' },
  { route: 'sauze', it: 'Sauze d’Oulx', en: 'Sauze d’Oulx', amount: '€249' },
  { route: 'sestriere', it: 'Sestriere', en: 'Sestriere', amount: '€302' },
  { route: 'cervinia', it: 'Breuil-Cervinia', en: 'Breuil-Cervinia', amount: '€302' },
  { route: 'montgenevre', it: 'Montgenèvre', en: 'Montgenèvre', amount: '€317' },
  { route: 'serre', it: 'Serre Chevalier La Salle-les-Alpes', en: 'Serre Chevalier La Salle-les-Alpes', amount: '€433' },
];
// Tariffe base Business Class (RAD TL-R03): restano gli importi confermati dal referente.
const BASE = { torino: 100, sauze: 277, sestriere: 335, cervinia: 335, montgenevre: 352, serre: 481 };

for (const language of ['it', 'en']) {
  test(`tariffe ${language.toUpperCase()}: sei prezzi «da» pubblicati, nell'ordine e sui percorsi del RAD`, () => {
    const fares = readFares(html[language]);
    assert.deepEqual(fares, PUBLISHED.map(fare => ({ route: fare.route, place: fare[language], amount: fare.amount })));
    const word = language === 'it' ? 'da' : 'from';
    assert.equal((html[language].match(new RegExp(`<p>${word} €\\d+</p></article>`, 'g')) ?? []).length, 6, `${language}: «${word}» davanti al prezzo`);
  });
}

test('tariffe: IT ed EN hanno gli stessi importi', () => {
  assert.deepEqual(readFares(html.it).map(f => f.amount), readFares(html.en).map(f => f.amount));
});

test('acconto: minimo e acconto €65,48, saldo €34,52 su €100 con Torino e Business Class di serie (TL-25, TL-35)', () => {
  for (const [language, deposit, balance, minimum] of [['it', '€65,48', '€34,52', /prezzo minimo è €65,48 e l’acconto viene detratto dal totale/], ['en', '€65.48', '€34.52', /minimum fare is €65\.48 and the deposit is deducted from the total/]]) {
    const planner = html[language].match(/<div class="planner">[\s\S]*?<a class="button button-yellow tariffs-action planner-request"/)?.[0] ?? '';
    assert.ok(planner, `${language}: «Prima di partire» mancante`);
    assert.match(planner, new RegExp(`<dd data-split="deposit">${deposit}</dd>`));
    assert.match(planner, new RegExp(`<dd data-split="balance">${balance}</dd>`));
    assert.match(planner, /<dd data-split="total">€100<\/dd>/);
    assert.match(planner, minimum);
    const routes = [...planner.matchAll(/name="planner-destination" value="([a-z]+)"/g)].map(match => match[1]);
    assert.deepEqual(routes, Object.keys(BASE), `${language}: mete con id stabili`);
    const routePrices = [...planner.matchAll(/data-route-price="([a-z]+)">€(\d+)</g)].map(match => [match[1], Number(match[2])]);
    assert.deepEqual(Object.fromEntries(routePrices), BASE, `${language}: senza JavaScript le mete mostrano Business Class`);
    const classPrices = Object.fromEntries([...planner.matchAll(/data-class-price="([a-z]+)">€(\d+)</g)].map(match => [match[1], Number(match[2])]));
    assert.deepEqual(classPrices, { comfort: 90, business: 100, first: 140, lounge: 135, special: 170 }, `${language}: classi per Torino`);
    assert.match(planner, /name="planner-destination" value="torino" checked>/);
    assert.match(planner, /name="planner-class" value="business" checked>/);
    assert.equal((planner.match(/ checked>/g) ?? []).length, 2, `${language}: una meta e una classe scelte di serie`);
  }
});

test('acconto: il saldo su €100 è la differenza tra prezzo e acconto (in centesimi)', () => {
  const price = 10000;
  const deposit = 6548;
  assert.equal(price - deposit, 3452);
});

test('condizioni: pedaggi e parcheggi esclusi, attesa di due ore, cancellazione un\'ora prima', () => {
  assert.match(html.it, /<span>Pedaggi e parcheggi<\/span><\/button>\s*<p id="planner-tolls" class="toggle-panel">Non sono inclusi nelle tariffe indicate e si concordano con l’operatore\.<\/p>/);
  assert.match(html.en, /<span>Tolls and parking<\/span><\/button>\s*<p id="planner-tolls" class="toggle-panel">They are not included in the listed fares and are agreed with the operator\.<\/p>/);
  assert.match(html.it, /l’attesa è gratuita per due ore dall’arrivo effettivo del volo\. Dopo questo periodo il conducente lascia l’aeroporto/);
  assert.match(html.en, /waiting is free for two hours from the actual flight arrival\. The driver leaves after this period/);
  assert.match(html.it, /Cancellazione gratuita fino a un’ora prima del viaggio/);
  assert.match(html.en, /Free cancellation up to one hour before the trip/);
});

test('condizioni: nessuna tariffa extra per l\'attesa dopo le due ore', () => {
  for (const language of ['it', 'en']) {
    const note = html[language].match(/<p class="photo-note">([\s\S]*?)<\/p>/)?.[1] ?? '';
    assert.ok(note.length > 0, `${language}: nota aeroporto mancante`);
    assert.doesNotMatch(note, /€\s?\d/, `${language}: importo nelle condizioni di attesa`);
  }
});

test('RAD: TL-R03 riporta tariffe base, coefficienti, minimo e acconto', () => {
  const row = read('docs/RAD.md').split('\n').find(line => line.startsWith('| TL-R03 |')) ?? '';
  assert.ok(row, 'riga TL-R03 mancante nel RAD');
  for (const amount of Object.values(BASE)) assert.ok(row.includes(`€${amount}`), `RAD TL-R03 senza €${amount}`);
  assert.ok(row.includes('€65,48'), 'RAD TL-R03 senza importo minimo');
  for (const factor of ['0,90', '1,00', '1,40', '1,90', '1,35', '1,70']) assert.ok(row.includes(factor), `RAD TL-R03 senza coefficiente ${factor}`);
});
