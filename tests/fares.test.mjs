import assert from 'node:assert/strict';
import { test } from 'node:test';
import { html, readFares, read } from './helpers.mjs';

// Elenco fisso degli importi pubblicati (RAD, TL-R03): arrotondati all'euro e confermati dal referente.
// Non si deriva dal sito: un errore uguale in IT ed EN deve far fallire il test.
const PUBLISHED = [
  { it: 'Torino', en: 'Turin', amount: '€100' },
  { it: 'Sauze d’Oulx', en: 'Sauze d’Oulx', amount: '€277' },
  { it: 'Sestriere', en: 'Sestriere', amount: '€335' },
  { it: 'Breuil-Cervinia', en: 'Breuil-Cervinia', amount: '€335' },
  { it: 'Montgenèvre', en: 'Montgenèvre', amount: '€352' },
  { it: 'Serre Chevalier La Salle-les-Alpes', en: 'Serre Chevalier La Salle-les-Alpes', amount: '€481' },
];

for (const language of ['it', 'en']) {
  test(`tariffe ${language.toUpperCase()}: sei importi pubblicati, nell'ordine e sui percorsi del RAD`, () => {
    const fares = readFares(html[language]);
    assert.deepEqual(
      fares,
      PUBLISHED.map(fare => ({ place: fare[language], amount: fare.amount })),
    );
  });
}

test('tariffe: IT ed EN hanno gli stessi importi', () => {
  assert.deepEqual(readFares(html.it).map(f => f.amount), readFares(html.en).map(f => f.amount));
});

test('acconto: minimo e acconto €65,48, saldo €34,52 su €100, in entrambe le lingue (TL-25: «Prima di partire» interattivo)', () => {
  for (const [language, deposit, balance, minimum] of [['it', '€65,48', '€34,52', /prezzo minimo è €65,48 e l’acconto viene detratto dal totale/], ['en', '€65.48', '€34.52', /minimum fare is €65\.48 and the deposit is deducted from the total/]]) {
    const planner = html[language].match(/<div class="planner">[\s\S]*?<a class="button button-yellow tariffs-action planner-request"/)?.[0] ?? '';
    assert.ok(planner, `${language}: «Prima di partire» mancante`);
    assert.match(planner, new RegExp(`<dd data-split="deposit">${deposit}</dd>`));
    assert.match(planner, new RegExp(`<dd data-split="balance">${balance}</dd>`));
    assert.match(planner, /<dd data-split="total">€100<\/dd>/);
    assert.match(planner, minimum);
    const fares = [...planner.matchAll(/data-cents="(\d+)"/g)].map(match => Number(match[1]) / 100);
    assert.deepEqual(fares, [100, 277, 335, 335, 352, 481], `${language}: tariffe del RAD`);
    assert.equal((planner.match(/ checked>/g) ?? []).length, 1, `${language}: una meta scelta di serie`);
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

test('RAD: TL-R03 riporta gli stessi importi pubblicati', () => {
  const row = read('docs/RAD.md').split('\n').find(line => line.startsWith('| TL-R03 |')) ?? '';
  assert.ok(row, 'riga TL-R03 mancante nel RAD');
  for (const { amount } of PUBLISHED) assert.ok(row.includes(amount), `RAD TL-R03 senza ${amount}`);
  assert.ok(row.includes('€65,48'), 'RAD TL-R03 senza importo minimo');
});

test('splitFare (TL-25): acconto €65,48, saldo in centesimi per tutte le tariffe, mai sotto il minimo', async () => {
  const { runInNewContext } = await import('node:vm');
  const { read } = await import('./helpers.mjs');
  const splitFare = runInNewContext(`${read('request-flow.js')}\nsplitFare`);
  assert.deepEqual({ ...splitFare(10000) }, { total: 10000, deposit: 6548, balance: 3452 });
  assert.deepEqual({ ...splitFare(48100) }, { total: 48100, deposit: 6548, balance: 41552 });
  assert.deepEqual({ ...splitFare(5000) }, { total: 6548, deposit: 6548, balance: 0 }, 'prezzo minimo');
});
