import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildLink, pricing, requestFlow } from './helpers.mjs';

const { initial, next } = requestFlow;
const empty = { open: false, step: 'meta', route: '', vehicleClass: '', model: '', date: '', time: '', passengers: '' };
// TL-35: la meta si sceglie con l'id stabile; il prezzo non sta nello stato, si ricalcola da pricing.js.
const choose = (state = initial) => next(state, { type: 'chooseDestination', route: 'sestriere' });

test('stato iniziale: passo Meta, nessuna scelta, immutabile', () => {
  assert.deepEqual({ ...initial }, { ...empty });
  assert.ok(Object.isFrozen(initial));
  assert.deepEqual([...requestFlow.steps], ['meta', 'auto', 'invio']);
});

test('Meta → Auto: la meta passa nello stato con il suo id, senza prezzo', () => {
  const state = choose();
  assert.deepEqual({ ...state }, { ...empty, open: true, step: 'auto', route: 'sestriere' });
  assert.ok(Object.isFrozen(state));
  assert.equal(initial.step, 'meta', 'lo stato precedente non cambia');
});

test('Meta: meta sconosciuta, nome tradotto o valore non valido non cambiano lo stato', () => {
  for (const action of [
    { type: 'chooseDestination', route: '   ' },
    { type: 'chooseDestination', route: 'Sestriere' },
    { type: 'chooseDestination', route: 'milano' },
    { type: 'chooseDestination', route: 42 },
    { type: 'chooseDestination', destination: 'Sestriere', price: '€335' },
  ]) assert.equal(next(initial, action), initial, JSON.stringify(action));
});

test('Auto → Invio: solo le classi del sistema tariffario o «any», e mai prima della meta', () => {
  const auto = choose();
  assert.deepEqual([...requestFlow.classes], ['comfort', 'business', 'first', 'signature', 'lounge', 'special', 'any']);
  for (const vehicleClass of ['first', 'business', 'comfort', 'lounge', 'special', 'any']) {
    const state = next(auto, { type: 'chooseClass', vehicleClass });
    assert.equal(state.step, 'invio');
    assert.equal(state.vehicleClass, vehicleClass);
  }
  assert.equal(next(auto, { type: 'chooseClass', vehicleClass: 'limousine' }), auto);
  assert.equal(next(initial, { type: 'chooseClass', vehicleClass: 'special' }), initial);
});

test('Indietro: Invio → Auto → Meta conservando le scelte; da Meta non cambia nulla', () => {
  const invio = next(choose(), { type: 'chooseClass', vehicleClass: 'comfort' });
  const auto = next(invio, { type: 'back' });
  assert.deepEqual({ ...auto }, { ...empty, open: true, step: 'auto', route: 'sestriere', vehicleClass: 'comfort' });
  const meta = next(auto, { type: 'back' });
  assert.equal(meta.step, 'meta');
  assert.equal(next(meta, { type: 'back' }), meta);
});

test('Annulla: torna allo stato iniziale da ogni passo', () => {
  const invio = next(choose(), { type: 'chooseClass', vehicleClass: 'special' });
  assert.equal(next(invio, { type: 'reset' }), initial);
  assert.equal(next(initial, { type: 'reset' }), initial);
});

test('nuova meta dal passo Invio: si torna ad Auto con la nuova meta', () => {
  const invio = next(choose(), { type: 'chooseClass', vehicleClass: 'business' });
  const state = next(invio, { type: 'chooseDestination', route: 'torino' });
  assert.equal(state.step, 'auto');
  assert.equal(state.route, 'torino');
  // La classe resta, il prezzo segue la nuova meta: nessun importo vecchio nello stato.
  assert.equal(state.vehicleClass, 'business');
  assert.equal(pricing.getRouteFare(state.route, state.vehicleClass), 10000);
});

test('azioni sconosciute o malformate: stesso stato', () => {
  for (const action of [undefined, null, {}, { type: 'send' }, { type: 42 }]) assert.equal(next(initial, action), initial);
});

test('Facade: la richiesta porta meta, prezzo, partenza e classe nel messaggio, senza parametri extra', () => {
  for (const [locale, field, pickup] of [['it', 'Destinazione: Sestriere — €335', 'Partenza: Aeroporto di Torino'], ['en', 'Destination: Sestriere — €335', 'Pickup: Turin Airport']]) {
    const options = { locale, destination: 'Sestriere', price: '€335', pickup: locale === 'it' ? 'Aeroporto di Torino' : 'Turin Airport', model: locale === 'it' ? 'Classe SUV' : 'SUV class' };
    const whatsapp = new URL(buildLink('whatsapp', options));
    assert.deepEqual([...whatsapp.searchParams.keys()], ['text']);
    const text = whatsapp.searchParams.get('text');
    assert.ok(text.includes(field), `${locale}: ${field}`);
    assert.ok(text.includes(pickup), `${locale}: ${pickup}`);
    const email = new URL(buildLink('email', options));
    assert.match(email.searchParams.get('subject'), /— Sestriere, (Classe SUV|SUV class)$/);
  }
});

test('Facade: un prezzo non pubblicato non entra nel messaggio', () => {
  const text = new URL(buildLink('whatsapp', { destination: 'Sestriere', price: '€9 & x' })).searchParams.get('text');
  assert.match(text, /Destinazione: Sestriere\n/);
  assert.doesNotMatch(text, /€9/);
});

// TL-35: messaggio con classe e prezzo calcolato, mai la tariffa base Business Class.
const SESTRIERE_FIRST = { total: 46900, deposit: 6548, balance: 40352 };

test('Facade TL-35: WhatsApp ed email con meta, classe, prezzo, acconto e saldo (IT)', () => {
  const options = { locale: 'it', pickup: 'Aeroporto di Torino', destination: 'Sestriere', vehicleClass: 'First Class', fare: SESTRIERE_FIRST };
  const text = new URL(buildLink('whatsapp', options)).searchParams.get('text');
  assert.equal(text, 'Buongiorno,\n\nvorrei richiedere un transfer.\n\nPartenza: Aeroporto di Torino\nDestinazione: Sestriere\nClasse: First Class\n\nPrezzo del transfer: €469\nAcconto: €65,48\nSaldo: €403,52\n\nData e orario:\nNumero di passeggeri:\n\nGrazie.');
  const email = new URL(buildLink('email', options));
  assert.equal(email.searchParams.get('subject'), 'Richiesta transfer TaxiLux — Sestriere, First Class');
  assert.equal(email.searchParams.get('body'), text);
  assert.doesNotMatch(text, /€335/, 'mai la tariffa base Business Class');
});

test('Facade TL-35: messaggio inglese con importi in formato inglese', () => {
  const options = { locale: 'en', pickup: 'Turin Airport', destination: 'Sestriere', vehicleClass: 'First Class', fare: SESTRIERE_FIRST };
  const text = new URL(buildLink('whatsapp', options)).searchParams.get('text');
  assert.equal(text, 'Hello,\n\nI would like to request a transfer.\n\nPickup: Turin Airport\nDestination: Sestriere\nClass: First Class\n\nTransfer price: €469\nDeposit: €65.48\nRemaining balance: €403.52\n\nDate and time:\nNumber of passengers:\n\nThank you.');
});

test('Facade TL-35: classe indifferente → prezzo «da», indicativo, senza saldo', () => {
  const text = new URL(buildLink('whatsapp', { locale: 'it', pickup: 'Aeroporto di Torino', destination: 'Sestriere', vehicleClass: 'Indifferente (da confermare)', fare: { total: 30200, deposit: 6548, balance: 23652 }, estimate: true })).searchParams.get('text');
  assert.match(text, /Prezzo del transfer: da €302 \(indicativo, classe, auto e prezzo confermati dall’operatore\)/);
  assert.match(text, /Acconto: €65,48/);
  assert.doesNotMatch(text, /Saldo/);
});

test('Facade TL-35: caratteri speciali codificati; telefono invariato', () => {
  const link = buildLink('whatsapp', { locale: 'it', pickup: 'A & B', destination: 'Sauze d’Oulx #1', vehicleClass: 'Comfort Class', fare: { total: 24900, deposit: 6548, balance: 18352 } });
  const url = new URL(link);
  assert.deepEqual([...url.searchParams.keys()], ['text']);
  assert.match(url.searchParams.get('text'), /Destinazione: Sauze d’Oulx #1\nClasse: Comfort Class/);
  assert.equal(buildLink('phone', { locale: 'it', fare: SESTRIERE_FIRST, destination: 'Sestriere' }), 'tel:+393509234138');
});

// TL-49 (TC-TL-44): apertura guidata, modello dalla scheda, data, orario e passeggeri.
const S_CLASS = { type: 'start', model: 'Mercedes-Benz Classe S', vehicleClass: 'first' };

test('TL-49: apertura al passo Meta; aprire di nuovo non cambia nulla', () => {
  const open = next(initial, { type: 'start' });
  assert.deepEqual({ ...open }, { ...empty, open: true });
  assert.equal(next(open, { type: 'start' }), open);
});

test('TL-49: con un modello la meta porta a Invio; un\'altra classe toglie modello e passeggeri', () => {
  const open = next(initial, S_CLASS);
  assert.deepEqual({ ...open }, { ...empty, open: true, model: 'Mercedes-Benz Classe S', vehicleClass: 'first' });
  const send = next(choose(open), { type: 'setDetails', passengers: '2' });
  assert.equal(send.step, 'invio');
  const auto = next(send, { type: 'back' });
  const same = next(auto, { type: 'chooseClass', vehicleClass: 'first' });
  assert.deepEqual([same.model, same.passengers], ['Mercedes-Benz Classe S', '2']);
  const other = next(auto, { type: 'chooseClass', vehicleClass: 'comfort' });
  assert.deepEqual([other.model, other.passengers], ['', '']);
});

test('TL-49: modello senza classe valida: stesso stato', () => {
  for (const action of [{ model: 'X' }, { model: 'X', vehicleClass: 'any' }, { model: '  ', vehicleClass: 'first' }, { model: 42, vehicleClass: 'first' }]) {
    assert.equal(next(initial, { type: 'start', ...action }), initial, JSON.stringify(action));
  }
});

test('TL-49: dettagli validi o vuoti solo al passo Invio, gli altri non cambiano lo stato', () => {
  const send = next(choose(), { type: 'chooseClass', vehicleClass: 'first' });
  const full = next(send, { type: 'setDetails', date: '2026-12-24', time: '14:30', passengers: '2' });
  assert.deepEqual([full.date, full.time, full.passengers], ['2026-12-24', '14:30', '2']);
  assert.equal(next(full, { type: 'setDetails', date: '' }).date, '');
  for (const bad of [{ date: '2026-02-30' }, { date: '24/12/2026' }, { time: '24:00' }, { time: '9:5' }, { passengers: '0' }, { passengers: '13' }, { passengers: 2 }]) {
    assert.equal(next(full, { type: 'setDetails', ...bad }), full, JSON.stringify(bad));
  }
  assert.equal(next(choose(), { type: 'setDetails', time: '14:30' }).time, '');
  assert.equal(next(full, { type: 'reset' }), initial);
});

test('TL-49: messaggio con modello, data, orario e passeggeri in IT ed EN; le voci vuote restano', () => {
  const base = { destination: 'Sestriere', vehicleClass: 'First Class', fare: SESTRIERE_FIRST, model: 'Mercedes-Benz Classe S', time: '14:30' };
  const text = options => new URL(buildLink('whatsapp', { ...base, ...options })).searchParams.get('text');
  const it = text({ locale: 'it', date: '2026-12-24', passengers: '2' });
  assert.match(it, /Classe: First Class\nModello preferito: Mercedes-Benz Classe S\n/);
  assert.match(it, /Data e orario: 24 dicembre 2026, 14:30\nNumero di passeggeri: 2\n/);
  assert.match(text({ locale: 'en', date: '2026-12-24', passengers: '2' }), /Date and time: 24 December 2026, 14:30\nNumber of passengers: 2\n/);
  assert.match(text({ locale: 'it' }), /Data e orario: 14:30\nNumero di passeggeri:\n/);
});

test('TL-54: dal calcolo del prezzo si parte da Invio con meta e classe; valori non validi ignorati', () => {
  const state = next(next(initial, S_CLASS), { type: 'start', route: 'sestriere', vehicleClass: 'business' });
  assert.deepEqual([state.open, state.step, state.route, state.vehicleClass, state.model, state.passengers], [true, 'invio', 'sestriere', 'business', '', '']);
  assert.equal(next(initial, { type: 'start', route: 'roma', vehicleClass: 'business' }), initial);
  assert.equal(next(initial, { type: 'start', route: 'sestriere', vehicleClass: 'any' }), initial);
  assert.equal(next(state, { type: 'back' }).step, 'auto');
});
