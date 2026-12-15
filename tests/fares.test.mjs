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

test('acconto: minimo e acconto €65,48, saldo €34,52 su €100, in entrambe le lingue', () => {
  const italian = html.it.match(/<summary>Acconto e saldo<\/summary><p>([\s\S]*?)<\/p>/)?.[1];
  const english = html.en.match(/<summary>Deposit and balance<\/summary><p>([\s\S]*?)<\/p>/)?.[1];
  assert.ok(italian, 'sezione acconto IT mancante');
  assert.ok(english, 'sezione acconto EN mancante');
  assert.match(italian, /prezzo minimo è €65,48/);
  assert.match(italian, /acconto di €65,48/);
  assert.match(italian, /€100 restano €34,52/);
  assert.match(english, /minimum fare is €65\.48/);
  assert.match(english, /€65\.48 deposit/);
  assert.match(english, /€100 transfer, the remaining €34\.52/);
});

test('acconto: il saldo su €100 è la differenza tra prezzo e acconto (in centesimi)', () => {
  const price = 10000;
  const deposit = 6548;
  assert.equal(price - deposit, 3452);
});

test('condizioni: pedaggi e parcheggi esclusi, attesa di due ore, cancellazione un\'ora prima', () => {
  assert.match(html.it, /Pedaggi e parcheggi non sono inclusi/);
  assert.match(html.en, /Tolls and parking are excluded/);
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
