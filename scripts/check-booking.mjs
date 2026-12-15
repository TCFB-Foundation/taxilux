import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../booking.js', import.meta.url), 'utf8');
const build = runInNewContext(source + '\nbookingLinks.build');
const model = "Citroën & L’auto + #1";
for (const locale of ['it', 'en']) {
  const email = new URL(build('email', { locale, model, pickup: 'A & B' }));
  assert.equal(email.protocol, 'mailto:');
  assert.equal(email.pathname, 'taxilux@gmail.com');
  assert.equal(email.searchParams.size, 2);
  assert.ok(email.searchParams.get('subject').includes(model));
  assert.ok(email.searchParams.get('body').includes('A & B'));
  assert.ok(email.searchParams.get('body').includes(locale === 'it' ? 'Modello preferito:' : 'Preferred vehicle:'));
  const whatsapp = new URL(build('whatsapp', { locale, model }));
  assert.equal(whatsapp.origin, 'https://wa.me');
  assert.equal(whatsapp.pathname, '/393509234138');
  assert.equal(whatsapp.searchParams.size, 1);
  assert.ok(whatsapp.searchParams.get('text').includes(model));
}
assert.equal(build('phone'), 'tel:+393509234138');
assert.equal(build('unknown'), null);
console.log('Booking links passed in IT and EN with special characters.');
