import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildLink, requestFlow } from './helpers.mjs';

const { initial, next } = requestFlow;
const choose = (state = initial) => next(state, { type: 'chooseDestination', destination: 'Sestriere', price: '€335' });

test('stato iniziale: passo Meta, nessuna scelta, immutabile', () => {
  assert.deepEqual({ ...initial }, { step: 'meta', destination: '', price: '', vehicleClass: '' });
  assert.ok(Object.isFrozen(initial));
  assert.deepEqual([...requestFlow.steps], ['meta', 'auto', 'invio']);
});

test('Meta → Auto: la meta e il prezzo pubblicato passano nello stato', () => {
  const state = choose();
  assert.deepEqual({ ...state }, { step: 'auto', destination: 'Sestriere', price: '€335', vehicleClass: '' });
  assert.ok(Object.isFrozen(state));
  assert.equal(initial.step, 'meta', 'lo stato precedente non cambia');
});

test('Meta: meta vuota, troppo lunga o prezzo non pubblicato non cambiano lo stato', () => {
  for (const action of [
    { type: 'chooseDestination', destination: '   ', price: '€335' },
    { type: 'chooseDestination', destination: 'x'.repeat(81), price: '€335' },
    { type: 'chooseDestination', destination: 'Sestriere', price: '335' },
    { type: 'chooseDestination', destination: 'Sestriere', price: '€33,5' },
    { type: 'chooseDestination', destination: 42, price: '€335' },
  ]) assert.equal(next(initial, action), initial, JSON.stringify(action));
});

test('Auto → Invio: solo le cinque classi previste, e mai prima della meta', () => {
  const auto = choose();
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
  assert.deepEqual({ ...auto }, { step: 'auto', destination: 'Sestriere', price: '€335', vehicleClass: 'comfort' });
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
  const state = next(invio, { type: 'chooseDestination', destination: 'Torino', price: '€100' });
  assert.equal(state.step, 'auto');
  assert.equal(state.destination, 'Torino');
  assert.equal(state.price, '€100');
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
