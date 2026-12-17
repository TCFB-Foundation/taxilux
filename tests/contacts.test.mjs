import assert from 'node:assert/strict';
import { test } from 'node:test';
import { attributeValues, decodeEntities, html } from './helpers.mjs';

const PHONE = '393509234138';
const EMAIL = 'taxilux@gmail.com';

for (const language of ['it', 'en']) {
  const links = attributeValues(html[language], 'href').map(decodeEntities);

  test(`contatti ${language.toUpperCase()}: telefono, WhatsApp ed email sono solo quelli di TaxiLux`, () => {
    const phones = links.filter(link => link.startsWith('tel:'));
    const whatsapp = links.filter(link => link.startsWith('https://wa.me/'));
    const mails = links.filter(link => link.startsWith('mailto:'));
    assert.ok(phones.length >= 2 && whatsapp.length >= 1 && mails.length >= 2);
    for (const link of phones) assert.equal(link, `tel:+${PHONE}`);
    for (const link of whatsapp) assert.equal(new URL(link).pathname, `/${PHONE}`);
    for (const link of mails) assert.equal(new URL(link).pathname, EMAIL);
  });

  test(`contatti ${language.toUpperCase()}: il numero mostrato è +39 350 923 41 38`, () => {
    assert.ok(html[language].includes('+39 350 923 41 38'));
  });

  test(`contatti ${language.toUpperCase()}: i messaggi preparati sono nella lingua della pagina`, () => {
    const subjects = links
      .filter(link => link.startsWith('mailto:'))
      .map(link => new URL(link).searchParams.get('subject'));
    for (const subject of subjects) {
      assert.match(subject, language === 'it' ? /^(Richiesta transfer|Politica aziendale TaxiLux$)/ : /^(TaxiLux transfer request|Turin Airport transfer request|TaxiLux company policy$)/);
    }
  });
}

test('contatti: nessun invio automatico né modulo che raccolga dati', () => {
  for (const language of ['it', 'en']) {
    assert.doesNotMatch(html[language], /<form\b/i, `${language}: modulo inatteso`);
    assert.doesNotMatch(html[language], /\bmethod="post"/i, `${language}: POST inatteso`);
  }
});

test('nessun tracker né script esterno nelle pagine', () => {
  for (const language of ['it', 'en']) {
    for (const [, source] of html[language].matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)) {
      assert.ok(!/^([a-z][a-z\d+.-]*:)?\/\//i.test(source), `${language}: script esterno ${source}`);
    }
    assert.doesNotMatch(html[language], /googletagmanager|google-analytics|gtag\(|fbq\(|hotjar|plausible|matomo/i);
  }
});
