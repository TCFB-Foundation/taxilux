import assert from 'node:assert/strict';
import { test } from 'node:test';
import { dirname, posix } from 'node:path';
import { attributeValues, exists, html, pages, read } from './helpers.mjs';

const ids = page => attributeValues(page, 'id');

test('lang: it per index.html e en per en/index.html', () => {
  assert.match(html.it, /<html lang="it">/);
  assert.match(html.en, /<html lang="en">/);
});

// Le ancore delle sezioni sono localizzate di proposito: il resto degli ID è identico.
const LOCALIZED_ANCHORS = { servizi: 'services', flotta: 'fleet', tariffe: 'fares', contatti: 'contact' };

test('ID unici in ogni pagina e uguali tra IT ed EN, salvo le quattro ancore localizzate', () => {
  for (const language of ['it', 'en']) {
    const values = ids(html[language]);
    assert.equal(new Set(values).size, values.length, `${language}: ID duplicati`);
  }
  const italian = ids(html.it);
  const english = ids(html.en);
  assert.deepEqual(italian.filter(id => !english.includes(id)).sort(), Object.keys(LOCALIZED_ANCHORS).sort());
  assert.deepEqual(english.filter(id => !italian.includes(id)).sort(), Object.values(LOCALIZED_ANCHORS).sort());
  assert.equal(italian.length, english.length);
});

test('parità IT/EN: stesso numero di sezioni, schede, dettagli e collegamenti interni', () => {
  const count = (page, pattern) => (page.match(pattern) ?? []).length;
  for (const pattern of [/<h2\b/g, /class="tariff"/g, /<details\b/g, /class="need"/g, /<section\b/g, /href="#[^"]+"/g]) {
    assert.equal(count(html.it, pattern), count(html.en, pattern), String(pattern));
  }
});

test('collegamenti interni #ancora puntano a un ID esistente', () => {
  for (const language of ['it', 'en']) {
    const known = new Set(ids(html[language]));
    for (const href of attributeValues(html[language], 'href').filter(value => value.startsWith('#') && value.length > 1)) {
      assert.ok(known.has(href.slice(1)), `${language}: ${href}`);
    }
  }
});

test('percorsi relativi: nessun percorso assoluto e ogni risorsa locale esiste', () => {
  for (const language of ['it', 'en']) {
    const base = dirname(pages[language]);
    const targets = [...attributeValues(html[language], 'src'), ...attributeValues(html[language], 'href')];
    for (const target of targets) {
      if (target.startsWith('#') || /^[a-z][a-z\d+.-]*:/i.test(target) || target.startsWith('//')) continue;
      assert.ok(!target.startsWith('/'), `${language}: percorso assoluto ${target}`);
      const resolved = posix.normalize(posix.join(base, target.split(/[?#]/)[0]));
      assert.ok(exists(resolved), `${language}: manca ${resolved}`);
    }
  }
});

test('script: fleet, booking, images, site in quest\'ordine e con defer', () => {
  for (const language of ['it', 'en']) {
    const scripts = [...html[language].matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*>/g)];
    assert.deepEqual(scripts.map(match => match[1].replace(/^\.\.\//, '')), ['fleet.js', 'booking.js', 'images.js', 'site.js']);
    for (const match of scripts) assert.match(match[0], /\bdefer\b/);
  }
});

test('foto di apertura locale in entrambe le lingue', () => {
  assert.match(html.it, /id="hero-photo" src="assets\/hero-s-class\.jpg"/);
  assert.match(html.en, /id="hero-photo" src="\.\.\/assets\/hero-s-class\.jpg"/);
  assert.ok(exists('assets/hero-s-class.jpg'));
});

test('cambio lingua: IT rimanda a en/ ed EN torna alla pagina italiana', () => {
  assert.match(html.it, /href="en\/(index\.html)?"/);
  assert.match(html.en, /href="\.\.\/(index\.html)?"/);
});

test('layout stabile: immagini con dimensioni, schede del catalogo con rapporto fisso, movimento ridotto', () => {
  for (const language of ['it', 'en']) {
    // Le immagini del <template> delle schede sono create a runtime: lo spazio lo riserva .car-photo.
    const withoutTemplate = html[language].replace(/<template[\s\S]*?<\/template>/g, '');
    for (const [tag] of withoutTemplate.matchAll(/<img\b[^>]*>/g)) {
      assert.match(tag, /\bwidth="\d+"/, `${language}: immagine senza width: ${tag.slice(0, 80)}`);
      assert.match(tag, /\bheight="\d+"/, `${language}: immagine senza height: ${tag.slice(0, 80)}`);
    }
    assert.match(html[language], /<template id="car-card">[\s\S]*class="car-photo"/);
  }
  const css = read('style.css');
  assert.match(css, /\.car-photo\s*\{[^}]*aspect-ratio:\s*[\d.]+/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
});

test('autisti: quattro foto separate, ritagliate sul volto e adattate al cerchio', () => {
  const css = read('style.css');
  assert.match(css, /\.driver-avatar\s*\{[^}]*background-size:\s*cover/);
  assert.match(css, /\.driver-avatar\s*\{[^}]*background-position:\s*center/);
  const files = ['one', 'two', 'three', 'four'].map((name, index) => {
    const rule = css.match(new RegExp(`\\.driver-${name}\\s*\\{[^}]*url\\("([^"]+)"\\)`));
    assert.ok(rule, `regola .driver-${name} senza immagine`);
    assert.equal(rule[1], `assets/drivers/driver-${index + 1}.jpg`);
    assert.ok(exists(rule[1]), `${rule[1]} mancante`);
    return rule[1];
  });
  assert.equal(new Set(files).size, 4);
  for (const language of ['it', 'en']) {
    for (const name of ['one', 'two', 'three', 'four']) assert.match(html[language], new RegExp(`driver-avatar driver-${name}" role="img" aria-label="[^"]+"`));
  }
});
