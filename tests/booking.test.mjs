import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildLink } from './helpers.mjs';

const PHONE = '393509234138';
const EMAIL = 'taxilux@gmail.com';
const NASTY = 'Citroën & L’auto + #1 = “x”\nriga 2';

test('telefono: collegamento tel: fisso', () => {
  assert.equal(buildLink('phone'), `tel:+${PHONE}`);
  assert.equal(buildLink('phone', { locale: 'en', model: 'qualsiasi' }), `tel:+${PHONE}`);
});

test('canale sconosciuto: nessun collegamento', () => {
  assert.equal(buildLink('sms'), null);
  assert.equal(buildLink('__proto__'), null);
  assert.equal(buildLink('toString'), null);
  assert.equal(buildLink(undefined), null);
});

for (const locale of ['it', 'en']) {
  const labels = locale === 'it'
    ? ['Modello preferito:', 'Data e orario:', 'Partenza:', 'Destinazione:', 'Numero di passeggeri:', 'Esigenze particolari:']
    : ['Preferred vehicle:', 'Date and time:', 'Pickup:', 'Destination:', 'Number of passengers:', 'Special requirements:'];

  test(`email ${locale}: destinatario fisso, due soli parametri, dati conservati dopo la decodifica`, () => {
    const url = new URL(buildLink('email', { locale, model: NASTY, pickup: 'A & B' }));
    assert.equal(url.protocol, 'mailto:');
    assert.equal(url.pathname, EMAIL);
    assert.deepEqual([...url.searchParams.keys()].sort(), ['body', 'subject']);
    assert.ok(url.searchParams.get('subject').includes(NASTY));
    const body = url.searchParams.get('body');
    assert.ok(body.includes(NASTY));
    assert.ok(body.includes('A & B'));
    for (const label of labels) assert.ok(body.includes(label), `${locale}: manca «${label}»`);
  });

  test(`WhatsApp ${locale}: numero fisso, un solo parametro text, nessun invio automatico`, () => {
    const url = new URL(buildLink('whatsapp', { locale, model: NASTY }));
    assert.equal(url.origin, 'https://wa.me');
    assert.equal(url.pathname, `/${PHONE}`);
    assert.deepEqual([...url.searchParams.keys()], ['text']);
    assert.ok(url.searchParams.get('text').includes(NASTY));
  });
}

test('messaggio: oggetto con il modello solo se scelto, spazi eliminati', () => {
  const withModel = new URL(buildLink('email', { locale: 'it', model: '  Audi A7  ' }));
  assert.equal(withModel.searchParams.get('subject'), 'Richiesta transfer TaxiLux — Audi A7');
  const without = new URL(buildLink('email', { locale: 'it' }));
  assert.equal(without.searchParams.get('subject'), 'Richiesta transfer TaxiLux');
  assert.match(without.searchParams.get('body'), /Modello preferito:\n/);
  const english = new URL(buildLink('email', { locale: 'en' }));
  assert.equal(english.searchParams.get('subject'), 'TaxiLux transfer request');
});

test('lingua non riconosciuta: si usa l\'italiano', () => {
  const url = new URL(buildLink('email', { locale: 'fr' }));
  assert.equal(url.searchParams.get('subject'), 'Richiesta transfer TaxiLux');
});

test('il modello non crea parametri aggiuntivi nemmeno con separatori e iniezioni', () => {
  const hostile = 'X&bcc=evil@example.test&cc=evil@example.test';
  const url = new URL(buildLink('email', { locale: 'en', model: hostile }));
  assert.deepEqual([...url.searchParams.keys()].sort(), ['body', 'subject']);
  assert.equal(url.pathname, EMAIL);
  assert.equal(url.searchParams.get('bcc'), null);
});
