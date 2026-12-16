import assert from 'node:assert/strict';
import { test } from 'node:test';
import { dirname, posix } from 'node:path';
import { attributeValues, exists, html, pages, read } from './helpers.mjs';

// L'elenco dei file del pacchetto è nello script di rilascio: si legge senza eseguirlo
// (lo script crea cartelle e richiede un argomento).
const source = read('scripts/package-site.mjs');
const packaged = [...source.match(/const files = \[([\s\S]*?)\];/)[1].matchAll(/'([^']+)'/g)].map(match => match[1]);

test('pacchetto: ogni file elencato esiste e non è vuoto', () => {
  assert.ok(packaged.length >= 10);
  assert.equal(new Set(packaged).size, packaged.length);
  for (const file of packaged) {
    assert.ok(exists(file), `manca ${file}`);
    assert.ok(read(file).length > 0, `${file} è vuoto`);
  }
});

test('pacchetto: contiene tutte le risorse locali usate dalle due pagine', () => {
  for (const language of ['it', 'en']) {
    const base = dirname(pages[language]);
    const targets = [...attributeValues(html[language], 'src'), ...attributeValues(html[language], 'href')];
    for (const target of targets) {
      if (target.startsWith('#') || /^[a-z][a-z\d+.-]*:/i.test(target) || target.startsWith('//')) continue;
      const resolved = posix.normalize(posix.join(base, target.split(/[?#]/)[0]));
      if (resolved === 'en' || resolved === '.' || resolved.endsWith('/')) continue; // collegamenti a cartelle
      assert.ok(packaged.includes(resolved), `${language}: ${resolved} non è nel pacchetto`);
    }
  }
});

test('stili: ogni url() locale esiste ed è nel pacchetto', () => {
  const css = read('style.css');
  for (const [, quoted] of css.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)) {
    if (/^(data:|https?:|#)/.test(quoted)) continue;
    const resolved = posix.normalize(quoted.split(/[?#]/)[0]);
    assert.ok(exists(resolved), `style.css: manca ${resolved}`);
    assert.ok(packaged.includes(resolved), `style.css: ${resolved} non è nel pacchetto`);
  }
});

test('CI: esegue npm test, deno test e i controlli del progetto', () => {
  const workflow = read('.github/workflows/ci.yml');
  assert.match(workflow, /run: npm test/);
  assert.match(workflow, /uses: denoland\/setup-deno@v2/);
  assert.match(workflow, /run: deno test --allow-read tests\//);
  assert.match(workflow, /run: npm run check/);
  assert.match(workflow, /node-version-file: \.nvmrc/);
  const check = JSON.parse(read('package.json')).scripts.check;
  for (const module of ['fleet.js', 'site.js', 'images.js', 'booking.js', 'request-flow.js', 'motion.js']) {
    assert.ok(check.includes(`node --check ${module}`), `npm run check senza ${module}`);
  }
  for (const script of ['check-site.mjs', 'check-booking.mjs', 'check-images.mjs']) assert.ok(check.includes(`node scripts/${script}`));
});

test('Node: .nvmrc, engines e CI indicano la stessa versione principale', () => {
  const major = read('.nvmrc').trim();
  assert.match(major, /^\d+$/);
  assert.equal(JSON.parse(read('package.json')).engines.node, `>=${major}`);
});
