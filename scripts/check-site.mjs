import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = file => readFileSync(resolve(root, file), 'utf8');
const exists = file => existsSync(resolve(root, file));
const pages = [['index.html', 'it']];
if (exists('en/index.html')) pages.push(['en/index.html', 'en']);
const results = [];

for (const [file, language] of pages) {
  const html = read(file);
  assert.match(html, new RegExp(`<html lang="${language}">`), file);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, `${file}: duplicate IDs`);
  for (const [, target] of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) {
    if (target === '#') continue;
    if (target.startsWith('#')) {
      assert.ok(ids.includes(target.slice(1)), `${file}: missing ${target}`);
      continue;
    }
    if (/^[a-z][a-z\d+.-]*:|^\/\//i.test(target)) continue;
    assert.ok(!target.startsWith('/'), `${file}: asset must work under a subpath: ${target}`);
    assert.ok(exists(resolve(root, dirname(file), target.split(/[?#]/)[0])), `${file}: missing ${target}`);
  }
  // TL-35: il prezzo «da» scritto nella pagina (senza JavaScript) deve coincidere con quello di pricing.js.
  const fares = [...html.matchAll(/<article class="tariff" data-route="([a-z]+)">[\s\S]*?<p>(?:da|from) (€\d+)<\/p>/g)].map(match => [match[1], match[2]]);
  assert.ok(fares.length > 0, `${file}: missing fare cards`);
  const priceTools = runInNewContext(`${read('fleet.js')}\n${read('pricing.js')}\n({ pricing, vehicleClasses, fleet })`);
  const bookable = priceTools.pricing.availableClasses(priceTools.vehicleClasses, priceTools.fleet);
  for (const [route, shown] of fares) {
    assert.equal(shown, priceTools.pricing.formatFare(priceTools.pricing.getFromFare(route, bookable)), `${file}: ${route} shows ${shown}, pricing.js disagrees`);
  }
  results.push(fares);
}
if (results.length > 1) assert.deepEqual(results[0], results[1], 'IT/EN fares must match');

const vehicles = runInNewContext(`${read('fleet.js')}\nJSON.stringify(fleet)`);
const fleet = JSON.parse(vehicles);
assert.ok(fleet.length > 0, 'empty fleet');
assert.equal(new Set(fleet.map(vehicle => vehicle.name)).size, fleet.length, 'duplicate vehicle');
for (const vehicle of fleet) {
  assert.ok(vehicle.name.trim(), 'empty vehicle name');
  assert.ok(['first', 'business', 'comfort', 'lounge', 'special'].includes(vehicle.category), vehicle.name);
  // TL-39: foto su https oppure file locale in assets/fleet/ (foto fornite dal PM).
  if (vehicle.image.startsWith('assets/fleet/')) assert.ok(existsSync(resolve(root, vehicle.image)), `${vehicle.name}: missing ${vehicle.image}`);
  else assert.equal(new URL(vehicle.image).protocol, 'https:', vehicle.name);
}

for (const file of ['README.md', ...readdirSync(resolve(root, 'docs'), { recursive: true })
  .filter(name => name.endsWith('.md')).map(name => resolve(root, 'docs', name))]) {
  const docsFile = resolve(root, file);
  const content = readFileSync(docsFile, 'utf8');
  for (const [, link] of content.matchAll(/\]\(([^):#]+\.md)(?:#[^)]+)?\)/g)) {
    assert.ok(existsSync(resolve(dirname(docsFile), link)), `${docsFile}: missing ${link}`);
  }
}
console.log(`Site checks passed for ${pages.length} page(s), ${fleet.length} vehicles and Markdown links.`);
