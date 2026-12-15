import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const mount = runInNewContext(readFileSync(new URL('../images.js', import.meta.url), 'utf8') + '\nmountFleetImage');
const primary = { image: 'https://example.test/primary.jpg', page: 'https://example.test/primary' };
const fallback = { image: 'https://example.test/fallback.jpg', page: 'https://example.test/fallback' };

class ImageFixture extends EventTarget {
  complete = false;
  naturalWidth = 0;
  src = null;
  hidden = false;
  getAttribute() { return this.src; }
}

const image = new ImageFixture();
const credit = {};
mount(image, primary, fallback, credit);
assert.equal(image.src, primary.image);
image.dispatchEvent(new Event('error'));
assert.equal(image.src, fallback.image);
assert.equal(credit.href, fallback.page);
image.dispatchEvent(new Event('error'));
assert.equal(image.hidden, true);
assert.equal(credit.hidden, true);
image.dispatchEvent(new Event('error'));
assert.equal(image.src, fallback.image);

const earlyFailure = new ImageFixture();
earlyFailure.src = primary.image;
earlyFailure.complete = true;
mount(earlyFailure, primary, fallback);
assert.equal(earlyFailure.src, fallback.image);
console.log('Photo tests passed: primary, fallback, early failure and exhausted sources.');
