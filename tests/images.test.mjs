import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mountFleetImage } from './helpers.mjs';

const primary = { image: 'https://example.test/primary.jpg', page: 'https://example.test/primary' };
const fallback = { image: 'https://example.test/fallback.jpg', page: 'https://example.test/fallback' };

class ImageFixture extends EventTarget {
  complete = false;
  naturalWidth = 0;
  src = null;
  hidden = false;
  getAttribute() { return this.src; }
}
const fail = image => image.dispatchEvent(new Event('error'));

test('foto: parte dalla primaria e collega il credito alla sua pagina', () => {
  const image = new ImageFixture();
  const credit = {};
  mountFleetImage(image, primary, fallback, credit);
  assert.equal(image.src, primary.image);
  assert.equal(credit.href, primary.page);
  assert.equal(image.hidden, false);
});

test('foto: la primaria fallisce, si prova la riserva una sola volta', () => {
  const image = new ImageFixture();
  const credit = {};
  mountFleetImage(image, primary, fallback, credit);
  fail(image);
  assert.equal(image.src, fallback.image);
  assert.equal(credit.href, fallback.page);
  assert.equal(image.hidden, false);
});

test('foto: falliscono primaria e riserva, la scheda nasconde foto e credito senza altri tentativi', () => {
  const image = new ImageFixture();
  const credit = {};
  mountFleetImage(image, primary, fallback, credit);
  fail(image);
  fail(image);
  assert.equal(image.hidden, true);
  assert.equal(credit.hidden, true);
  fail(image);
  assert.equal(image.src, fallback.image, 'nessun loop dopo l\'esaurimento delle fonti');
});

test('foto: senza riserva, o con riserva uguale alla primaria, nessun secondo tentativo', () => {
  for (const alternate of [undefined, null, { ...primary }]) {
    const image = new ImageFixture();
    mountFleetImage(image, primary, alternate);
    fail(image);
    assert.equal(image.src, primary.image);
    assert.equal(image.hidden, true);
  }
});

test('foto: la hero già fallita prima dei listener passa subito alla riserva', () => {
  const image = new ImageFixture();
  image.src = primary.image;
  image.complete = true;
  image.naturalWidth = 0;
  mountFleetImage(image, primary, fallback);
  assert.equal(image.src, fallback.image);
});

test('foto: la hero già caricata non viene toccata', () => {
  const image = new ImageFixture();
  image.src = primary.image;
  image.complete = true;
  image.naturalWidth = 1680;
  mountFleetImage(image, primary, fallback);
  assert.equal(image.src, primary.image);
  assert.equal(image.hidden, false);
});

test('foto: il credito assente non causa errori', () => {
  const image = new ImageFixture();
  mountFleetImage(image, primary, fallback);
  fail(image);
  fail(image);
  assert.equal(image.hidden, true);
});
