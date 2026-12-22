import assert from 'node:assert/strict';
import { test } from 'node:test';
import { dirname, posix } from 'node:path';
import { attributeValues, exists, html, pages, pricing, read } from './helpers.mjs';

const ids = page => attributeValues(page, 'id');

test('lang: it per index.html e en per en/index.html', () => {
  assert.match(html.it, /<html lang="it">/);
  assert.match(html.en, /<html lang="en">/);
});

// Le ancore delle sezioni sono localizzate di proposito: il resto degli ID è identico.
const LOCALIZED_ANCHORS = { servizi: 'services', flotta: 'fleet', tariffe: 'fares', contatti: 'contact', viaggio: 'journey', citta: 'cities', domande: 'faq', recensioni: 'reviews' };

test('ID unici in ogni pagina e uguali tra IT ed EN, salvo le otto ancore localizzate', () => {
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

test('script: fleet, pricing, booking, images, request-flow, gsap, motion, site in quest\'ordine e con defer', () => {
  for (const language of ['it', 'en']) {
    const scripts = [...html[language].matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*>/g)];
    assert.deepEqual(scripts.map(match => match[1].replace(/^\.\.\//, '')), ['fleet.js', 'pricing.js', 'booking.js', 'images.js', 'request-flow.js', 'vendor/gsap/gsap.min.js', 'vendor/gsap/ScrollTrigger.min.js', 'motion.js', 'sky.js', 'trunk.js', 'site.js']);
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
  assert.match(css, /:root\[data-motion="reduce"\] \*,[^{]*\{[^}]*animation:\s*none !important;[^}]*transition:\s*none !important;/);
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

test('redesign v2 (TL-10): apertura con mappa delle linee e tariffe sulle fermate; nota «non in scala» tolta (TL-39)', () => {
  for (const language of ['it', 'en']) {
    const route = html[language].match(/<div class="route"[\s\S]*?<\/div>\n\s*<\/div>/);
    assert.ok(route, `${language}: mappa delle linee mancante`);
    assert.doesNotMatch(html[language], /route-note|Schema non in scala|Diagram not to scale/, `${language}: nota tolta dal PM`);
    assert.match(route[0], /<svg class="route-lines"[^>]*aria-hidden="true"/, `${language}: linee non decorative`);
    assert.equal((route[0].match(/<article class="tariff" data-route="[a-z]+">/g) ?? []).length, 6, `${language}: tariffe fuori dalla mappa`);
  }
  const css = read('style.css');
  for (let stop = 1; stop <= 6; stop++) {
    assert.match(css, new RegExp(`\\.tariff:nth-child\\(${stop}\\)\\s*\\{[^}]*--x:\\s*[\\d.]+%;\\s*--y:\\s*[\\d.]+%`), `fermata ${stop} senza coordinate`);
  }
  // TL-39: 12 px tra nome, fermata e prezzo, con lo spostamento che tiene il punto sulla linea (28 + 12 + 11).
  assert.match(css, /text-align: center; translate: -50% -51px; \}/);
});

test('redesign v2 (TL-10): «Come si prenota» in tre passi e cartello «Inclusi» con sei voci, senza JavaScript', () => {
  for (const language of ['it', 'en']) {
    const steps = html[language].match(/<ol class="steps-list">([\s\S]*?)<\/ol>/)?.[1] ?? '';
    assert.equal((steps.match(/<li>/g) ?? []).length, 3, `${language}: passi`);
    const included = html[language].match(/<section class="included"[\s\S]*?<\/section>/)?.[0] ?? '';
    assert.equal((included.match(/class="need"/g) ?? []).length, 6, `${language}: voci incluse`);
    assert.equal((included.match(/<svg class="pictogram"[^>]*aria-hidden="true"/g) ?? []).length, 6, `${language}: pittogrammi`);
  }
});

test('richiesta in tre passi (TL-11): pannello nascosto senza JavaScript, passi e canali uguali in IT ed EN', () => {
  for (const language of ['it', 'en']) {
    const panel = html[language].match(/<dialog class="request" id="request"[^>]*>[\s\S]*?<\/dialog>/)?.[0] ?? '';
    assert.match(panel, /^<dialog class="request" id="request" aria-labelledby="request-heading">/, `${language}: il pannello deve partire nascosto`);
    assert.deepEqual([...panel.matchAll(/<li data-step="([a-z]+)">/g)].map(m => m[1]), ['meta', 'auto', 'invio']);
    // TL-35: i pulsanti delle classi (con prezzo) li crea site.js da pricing.js e fleet.js.
    assert.match(panel, /<div class="request-classes" role="group" aria-labelledby="request-classes-label"><\/div>/);
    assert.deepEqual([...panel.matchAll(/data-fare="([a-z]+)"/g)].map(m => m[1]), ['total', 'deposit', 'balance']);
    assert.match(panel, /<p class="request-confirm">/, `${language}: conferma dell'operatore`);
    assert.deepEqual([...panel.matchAll(/data-channel="([a-z]+)"/g)].map(m => m[1]), ['whatsapp', 'email', 'phone']);
    assert.doesNotMatch(panel, /\bhref=/, `${language}: i collegamenti si compongono solo dopo la scelta`);
  }
});

test('animazioni in risposta (TL-14): taxi, aereo, tabellone e biglietto decorativi e uguali in IT ed EN', () => {
  for (const language of ['it', 'en']) {
    const page = html[language];
    assert.match(page, /<path class="ride-trail" pathLength="1" d=""\/><g class="ride-taxi">/);
    assert.match(page, /<g class="plane">/);
    assert.match(page, /<span class="board-taxi" aria-hidden="true"><\/span>/);
    assert.match(page, /<div class="flap-board" aria-hidden="true"><\/div>/);
    const ticket = page.match(/<div class="ticket" aria-hidden="true">[\s\S]*?<\/i><\/div><\/div>/)?.[0] ?? '';
    assert.deepEqual([...ticket.matchAll(/data-ticket="([a-z]+)"/g)].map(m => m[1]), ['destination', 'class', 'price']);
    assert.match(page, /<p class="ticket-note" id="ticket-note" role="status"><\/p>/);
  }
});

test('cartelli lingua e «Animazioni» (TL-23): fuori dal menu, IT/EN, role=switch, nascosto senza JavaScript, scelta letta prima del disegno', () => {
  for (const [language, label, current, other] of [['it', 'Animazioni', 'IT', '<a href="en/" lang="en" hreflang="en" aria-label="EN, English">EN</a>'], ['en', 'Animations', 'EN', '<a href="../" lang="it" hreflang="it" aria-label="IT, Italiano">IT</a>']]) {
    const page = html[language];
    const header = page.match(/<header class="top[\s\S]*?<\/header>/)?.[0] ?? '';
    const nav = header.match(/<nav[\s\S]*?<\/nav>/)?.[0] ?? '';
    assert.doesNotMatch(nav, /motion-switch|hreflang/, `${language}: il menu contiene solo le sezioni`);
    const plates = header.match(/<div class="plates">[\s\S]*?<\/button><\/div>/)?.[0] ?? '';
    assert.ok(header.indexOf('</nav>') < header.indexOf('<div class="plates">'), `${language}: cartelli dopo il menu`);
    assert.ok(plates.includes(other), `${language}: collegamento all'altra lingua`);
    assert.match(plates, new RegExp(`<span aria-current="true">${current}</span>`));
    assert.match(plates, new RegExp(`<button type="button" class="plate motion-switch" id="motion-toggle" role="switch" aria-checked="true"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">[\\s\\S]*?</svg><span class="motion-switch-label">${label}</span></button>`));
    assert.doesNotMatch(header, /class="motion-toggle"|Riduci movimento|Reduce motion/);
    const head = page.match(/<head>[\s\S]*?<\/head>/)?.[0] ?? '';
    assert.match(head, /localStorage\.getItem\("taxilux-motion"\)/);
    assert.match(head, /classList\.add\("js"\)/);
    assert.doesNotMatch(head, /prefers-reduced-motion/);
  }
  const css = read('style.css');
  assert.match(css, /:root:not\(\.js\) \.motion-switch \{ display: none; \}/);
  assert.match(css, /:root\[data-motion="reduce"\] \.motion-switch \{ border-color: var\(--bordo-controllo\); color: var\(--grigio-cartello\); \}/, 'stato spento leggibile');
  const site = read('site.js');
  assert.match(site, /setAttribute\("aria-checked", String\(!reduce\)\)/);
  assert.match(site, /localStorage\.setItem\("taxilux-motion", "reduce"\)/);
});

test('nuove sezioni (TL-19): solo cifre già nel RAD, IT/EN in parità, schema delle città leggibile come elenco', () => {
  for (const [language, ids] of [['it', ['viaggio', 'citta', 'domande']], ['en', ['journey', 'cities', 'faq']]]) {
    const page = html[language];
    for (const id of ids) assert.match(page, new RegExp(`<section id="${id}"`), `${language}: manca #${id}`);
    assert.equal((page.match(/class="chapter"/g) ?? []).length, 4, `${language}: quattro capitoli`);
    assert.equal((page.match(/class="figure"/g) ?? []).length, 5, `${language}: cinque cifre`);
    assert.deepEqual([...page.matchAll(/data-count="(\d+)"/g)].map(match => match[1]), ['30', '2', '1']);
    assert.match(page, /class="figure-value">2011</);
    assert.match(page, /<svg class="coverage-map" viewBox="0 0 900 300" aria-hidden="true"/);
    assert.equal((page.match(/<ul class="coverage-list">[\s\S]*?<\/ul>/)?.[0].match(/<li>/g) ?? []).length, 7, `${language}: sette località anche come testo`);
    assert.equal((page.match(/<div class="fare-details faq-list">[\s\S]*?<\/div>/)?.[0].match(/<details name="faq">/g) ?? []).length, 5, `${language}: cinque domande, una aperta alla volta`);
  }
});

test('TL-30: cambio di lingua fluido, immediato con «Animazioni» spento', () => {
  const css = read('style.css');
  const site = read('site.js');
  assert.match(css, /\.js \.plate-lang::before \{[^}]*transition: transform \.32s/);
  assert.match(css, /@view-transition \{ navigation: auto; \}/);
  assert.match(css, /:root\[data-motion="reduce"\]::view-transition-old\(root\), :root\[data-motion="reduce"\]::view-transition-new\(root\) \{ animation: none; \}/);
  assert.match(site, /const LANG_SWITCH_MS = 320;/);
  assert.match(site, /if \(document\.documentElement\.dataset\.motion === "reduce"\) return;/);
  assert.match(site, /event\.metaKey \|\| event\.ctrlKey/);
});

test('TL-31: «Chiama» della testata in giallo con icona, animato solo con JavaScript e «Animazioni» acceso', () => {
  for (const [language, label] of [['it', 'Chiama'], ['en', 'Call']]) {
    assert.match(html[language], new RegExp(`<a class="button button-call top-cta" href="tel:\\+393509234138"><span class="call-icon" aria-hidden="true"><svg[^>]*>.*?</svg></span><span class="call-label">${label}</span></a>`), language);
  }
  const css = read('style.css');
  assert.match(css, /:root\.js:not\(\[data-motion="reduce"\]\) \.button-call \{ animation: call-pulse 4s/);
  assert.match(css, /@keyframes call-pulse \{[^}]*box-shadow/);
});

test('TL-36/TL-40: la flotta è una rimessa con stalli numerati, filtri senza conteggi e una fascia zebrata in fondo', () => {
  for (const language of ['it', 'en']) {
    const garage = html[language].match(/<div class="garage">[\s\S]*?<\/div>\n      <noscript>/)?.[0] ?? '';
    assert.ok(garage.includes('<span class="garage-lamps" aria-hidden="true"></span>'), `${language}: luci decorative`);
    assert.ok(garage.includes('<div id="cars" class="cars"></div>'), `${language}: nastro dentro la rimessa`);
    assert.ok(garage.includes('<span class="garage-floor" aria-hidden="true"></span>'), `${language}: fine della rimessa`);
    assert.ok(!garage.includes('garage-exit'), `${language}: niente pulsante di uscita`);
    assert.ok(!html[language].includes('id="count"'), `${language}: niente conteggio dei modelli`);
  }
  const css = read('style.css');
  assert.match(css, /\.garage \.car::before \{ content: attr\(data-bay\);/);
  assert.match(css, /\.garage \.cars \{ grid-auto-columns: 280px; gap: 24px;/);
  assert.match(css, /\.garage-floor \{[^}]*repeating-linear-gradient/);
  assert.doesNotMatch(css, /garage-exit|filter-count|#count/);
  const site = read('site.js');
  assert.match(site, /card\.dataset\.bay = `P\$\{String\(position \+ 1\)\.padStart\(2, "0"\)\}`/);
  assert.doesNotMatch(site, /bays: true/, 'TL-41: nastro continuo, senza soste agli stalli');
  assert.match(site, /button\.textContent = label;/);
  assert.doesNotMatch(site, /filter-count|fleet\.length|modelli"|"models"/);
});

test('TL-47: tre foto in dissolvenza, 3 s ciascuna, ferme con «Animazioni» spento (TC-TL-43)', () => {
  const css = read('style.css');
  const on = String.raw`:root\.js:not\(\[data-motion="reduce"\]\) \.car-photo`;
  assert.match(css, new RegExp(on + String.raw`\[data-photos="2"\] \.car-photo-more \{ animation: photo-swap 6s ease-in-out var\(--photo-delay, -\.8s\) infinite; \}`));
  assert.match(css, new RegExp(on + String.raw`\[data-photos="3"\] \.car-photo-more \{ animation: photo-middle 9s ease-in-out var\(--photo-delay, -\.8s\) infinite; \}`));
  assert.match(css, new RegExp(on + String.raw`\[data-photos="3"\] \.car-photo-more:last-child \{ animation-name: photo-last; \}`));
  assert.match(css, /\.car-photo \.car-photo-more \{ opacity: 0; \}/);
  assert.doesNotMatch(css, /prefers-reduced-motion/, 'la preferenza di sistema non spegne le animazioni (decisione del PM)');
  assert.match(read('site.js'), /image\.alt = car\.name;/);
});

test('TL-41: prezzo di Montgenèvre staccato dalla linea verso Serre Chevalier', () => {
  const css = read('style.css');
  assert.match(css, /\.tariff:nth-child\(5\) \{ --x: 19\.51%; --y: 60\.71%; \}/);
  assert.match(css, /\.tariff:nth-child\(5\) p \{ translate: 16px 0; \}/);
  assert.equal(read('index.html').match(/data-route="[a-z]+"/g)[4], 'data-route="montgenevre"', 'la quinta fermata è Montgenèvre');
});

test('TL-43, TL-54: copyright sulla home e politica come documento su una pagina propria, IT ed EN allineate', () => {
  const footer = { it: '© 2026 TaxiLux Torino. Tutti i diritti riservati.', en: '© 2026 TaxiLux Torino. All rights reserved.' };
  const files = { it: 'politica.html', en: 'en/policy.html' };
  const numbers = {};
  for (const [language, file] of Object.entries(files)) {
    const target = file.split('/').at(-1);
    assert.ok(html[language].includes(`<p class="footer-legal"><span>${footer[language]}</span> <a href="${target}">`), `${language}: piè di pagina`);
    assert.doesNotMatch(html[language], /class="wrap policy"|2016\/679/, `${language}: la politica non sta più nella home`);
    const page = read(file);
    assert.match(page, new RegExp(`<html lang="${language}">`));
    assert.ok(page.includes(footer[language]));
    assert.equal((page.match(/<h1\b/g) ?? []).length, 1);
    assert.doesNotMatch(page, /<details|<summary|\bsrc="[^"]+\.js"/, `${language}: testo sempre visibile, senza script`);
    const known = ids(page);
    assert.equal(new Set(known).size, known.length, `${language}: ID duplicati`);
    const index = [...page.matchAll(/<li><a href="#(art-\d+)">([^<]+)<\/a><\/li>/g)];
    const titles = [...page.matchAll(/<section class="legal-article" id="(art-\d+)"[^>]*>\s*<h2[^>]*>(?:Articolo|Article) \d+\. ([^<]+)<\/h2>/g)];
    assert.equal(titles.length, 13, `${language}: 13 articoli`);
    assert.deepEqual(index.map(m => [m[1], m[2]]), titles.map(m => [m[1], m[2]]), `${language}: indice uguale agli articoli`);
    numbers[language] = [...page.matchAll(/<span class="legal-number">([\d.]+)<\/span>/g)].map(m => m[1]);
    for (const value of [...attributeValues(page, 'src'), ...attributeValues(page, 'href')]) {
      if (/^[a-z][a-z\d+.-]*:/i.test(value) || value === './') continue;
      if (value.startsWith('#')) assert.ok(known.includes(value.slice(1)), `${language}: ${value}`);
      else assert.ok(exists(posix.normalize(posix.join(dirname(file), value))), `${language}: ${value}`);
    }
    for (const link of attributeValues(page, 'href').filter(value => value.startsWith('mailto:'))) {
      assert.equal(link, `mailto:taxilux@gmail.com?subject=${language === 'it' ? 'Politica%20aziendale%20TaxiLux' : 'TaxiLux%20company%20policy'}`);
    }
    assert.ok(attributeValues(page, 'href').includes('tel:+393509234138'));
    // Le regole già pubblicate nelle FAQ restano le stesse nella politica.
    assert.match(page, language === 'it' ? /fino a un’ora prima del viaggio/ : /up to one hour before the trip/);
    assert.match(page, language === 'it' ? /due ore dall’arrivo effettivo del volo/ : /two hours from the actual arrival of the flight/);
    for (const law of ['2016/679', '196/2003', '206/2005', '1681', '2220', '633/1941', '593/2008']) assert.ok(page.includes(law), `${language}: ${law}`);
    assert.match(page, /<code>taxilux-motion<\/code>/, `${language}: unica chiave salvata nel browser`);
    assert.doesNotMatch(page, /ODR/, `${language}: piattaforma ODR chiusa dal 20/07/2025`);
  }
  assert.deepEqual(numbers.it, numbers.en, 'stessi punti numerati in IT ed EN');
  // La politica dice che il sito salva una sola preferenza: nessun'altra chiave nel codice.
  const keys = new Set(['site.js', 'motion.js', 'index.html', 'politica.html'].flatMap(file => [...read(file).matchAll(/localStorage\.(?:get|set|remove)Item\("([^"]+)"/g)].map(match => match[1])));
  assert.deepEqual([...keys], ['taxilux-motion']);
  assert.doesNotMatch(read('site.js') + read('index.html') + read('politica.html'), /document\.cookie/);
});

test('TL-54: home con auto e prezzo in alto, prezzo del primo schermo da pricing.js, richiesta dal calcolo', () => {
  const lowest = pricing.formatFare(Math.min(...pricing.routes.map(route => pricing.getFromFare(route.id, ['comfort', 'business', 'first', 'lounge', 'special']))), 'it');
  for (const [language, text] of [['it', `Da ${lowest} per veicolo, non per persona`], ['en', `From ${lowest} per vehicle, not per person`]]) {
    const order = [...html[language].matchAll(/<section\b[^>]*aria-labelledby="([a-z]*-?heading)"/g)].map(m => m[1].replace('-heading', ''));
    assert.deepEqual(order, ['heading', 'figures', 'fleet', 'conditions', 'steps', 'needs', 'journey', 'services', 'coverage', 'drivers', 'reviews', 'faq', 'contact', 'app']);
    assert.ok(html[language].includes(text), `${language}: ${text}`);
    assert.match(html[language], /<a class="button button-yellow steps-action" href="#cont[a-z]+" data-request="steps">/);
  }
  assert.match(read('site.js'), /startRequest\(request, \{ route: chosen\("destination"\), vehicleClass: chosen\("class"\) \}\);/);
});

test('TL-44: sei recensioni d’esempio per lingua, etichettate, con stelle leggibili e solo mete, classi e autisti del sito', () => {
  const routes = ['Sestriere', 'Breuil-Cervinia', 'Sauze d’Oulx', 'Serre Chevalier', 'Montgenèvre'];
  for (const [language, anchor, tag] of [['it', 'recensioni', 'Esempi'], ['en', 'reviews', 'Examples']]) {
    const section = html[language].match(new RegExp(`<section id="${anchor}" class="wrap reviews"[\\s\\S]*?</section>`))?.[0] ?? '';
    assert.ok(section.includes(`<span class="review-tag">${tag}</span>`), `${language}: etichetta`);
    assert.equal((section.match(/<figure class="review">/g) ?? []).length, 6, `${language}: sei schede`);
    const ratings = [...section.matchAll(/role="img" aria-label="(\d) (?:stelle su 5|out of 5 stars)"/g)].map(match => Number(match[1]));
    assert.deepEqual(ratings, [5, 5, 5, 5, 4, 5]);
    for (const route of routes) assert.ok(section.includes(route), `${language}: ${route}`);
    for (const driver of ['Marco', 'Antonio']) assert.ok(html[language].includes(`${driver} `) && section.includes(driver), `${language}: ${driver} è un autista del sito`);
    for (const cls of section.match(/(?:First|Business|Comfort|Lounge) Class/g)) assert.ok(['First Class', 'Business Class', 'Comfort Class', 'Lounge Class'].includes(cls));
    assert.doesNotMatch(section, /itemprop|itemtype|application\/ld\+json/, `${language}: nessun dato strutturato di recensione`);
  }
  assert.ok(html.it.indexOf('id="recensioni"') < html.it.indexOf('id="domande"'), 'prima delle domande frequenti');
});

test('TL-45: piè di pagina centrato su una colonna', () => {
  const css = read('style.css');
  assert.match(css, /\.footer \{ flex-direction: column; justify-content: center; gap: 8px; padding-block: 28px 32px; text-align: center; \}/);
  assert.match(css, /\.footer-legal \{ display: flex; flex-wrap: wrap; justify-content: center;/);
});

test('TL-49: richiesta guidata, foto d’apertura e barra in fondo uguali in IT ed EN', () => {
  for (const [language, anchor, label] of [['it', '#contatti', 'Richiedi un transfer'], ['en', '#contact', 'Request a transfer']]) {
    const page = html[language];
    // Senza JavaScript i due collegamenti portano ai contatti.
    assert.ok(page.includes(`<a class="button button-yellow" href="${anchor}" data-request="hero">${label}</a>`), `${language}: hero`);
    assert.ok(page.includes(`<a class="tab tab-main" href="${anchor}" data-request="bar">${label.split(' ')[0]}</a>`), `${language}: bar`);
    assert.match(page, /<img class="hero-car" src="(?:\.\.\/)?assets\/hero-s-class\.jpg"[^>]* alt="[^"]+"/);
    assert.match(page, /<div class="quick-bar"[^>]*>[\s\S]*?href="tel:\+393509234138"[\s\S]*?<\/div>/);
    const panel = page.match(/<dialog class="request"[\s\S]*?<\/dialog>/)[0];
    assert.deepEqual([...panel.matchAll(/data-step-panel="([a-z]+)"/g)].map(m => m[1]), ['meta', 'auto', 'invio']);
    assert.deepEqual([...panel.matchAll(/<(?:input|select)[^>]* name="([a-z]+)"/g)].map(m => m[1]), ['date', 'time', 'passengers']);
    assert.match(page, /<button type="button" class="car-request">/);
  }
});

test('TL-55: finestra «Dettagli» in IT ed EN, pulsante discreto e prezzo solo nella finestra', () => {
  const css = read('style.css');
  for (const [language, more, price] of [['it', 'Dettagli', 'Prezzo'], ['en', 'Details', 'Price']]) {
    const page = html[language];
    assert.ok(page.includes(`<button type="button" class="car-more">${more}</button>`), language);
    const panel = page.match(/<dialog class="car-details"[\s\S]*?<\/dialog>/)[0];
    assert.deepEqual([...panel.matchAll(/data-detail="([a-z]+)"/g)].map(m => m[1]), ['passengers', 'luggage', 'price']);
    assert.ok(panel.includes(`<dt>${price}</dt>`), language);
    // Il prezzo sta solo nella finestra, non sulla scheda.
    assert.doesNotMatch(page.match(/<template id="car-card">[\s\S]*?<\/template>/)[0], /price|€/);
  }
  assert.match(css.match(/\.car-more \{[^}]*\}/)[0], /min-height: 44px; .*border: 0; .*background: none;/);
});

test('TL-61: una riga di icone con il testo per i lettori di schermo, «Dettagli» in fondo alla scheda', () => {
  const site = read('site.js');
  for (const page of [html.it, html.en]) {
    const card = page.match(/<template id="car-card">[\s\S]*?<\/template>/)[0];
    assert.match(card, /<\/h3>\s*<ul class="car-spec">\s*<li class="car-capacity">[\s\S]*?<li class="car-luggage">[\s\S]*?<\/ul>\s*<div class="car-actions">[\s\S]*?<\/div>\s*<button type="button" class="car-more">/);
  }
  assert.equal((site.match(/\{ id: "(?:electric|awd|access)", (?:line|word): "/g) ?? []).length, 3);
  assert.match(site, /full\.className = "visually-hidden";\s*full\.textContent = name;/);
  assert.match(site, /item\.append\(badgeSymbol\(badge\), text\);/);
  const css = read('style.css');
  const phone = css.slice(css.indexOf('/* Sul telefono «Dettagli»')).split('\n}')[0];
  assert.match(phone, /\.car-seats \{ display: none; \}/);
  assert.match(phone, /\.car-more \{ position: absolute; top: 3px; right: 0;/);
  assert.match(site, /car\.name\.length > 25/);
});

test('TL-57: barra, menu e testi apribili del telefono in IT ed EN', () => {
  const css = read('style.css');
  const labels = { it: ['Prezzi', 'Auto', 'Richiedi', 'Chiama', 'Menu'], en: ['Prices', 'Cars', 'Request', 'Call', 'Menu'] };
  for (const language of ['it', 'en']) {
    const page = html[language];
    const bar = page.match(/<div class="quick-bar"[\s\S]*?<\/div>/)[0];
    assert.deepEqual([...bar.matchAll(/class="tab[^>]*>(?:<svg[\s\S]*?<\/svg>)?([^<]+)</g)].map(m => m[1]), labels[language]);
    const menu = page.match(/<dialog class="menu"[\s\S]*?<\/dialog>/)[0];
    assert.equal((menu.match(/<a href="#/g) ?? []).length, 6, 'cinque sezioni e installazione');
    assert.match(menu, /class="menu-motion" role="switch"/);
    assert.match(menu, language === 'it' ? /href="politica\.html"/ : /href="policy\.html"/);
    // Aperti nell'HTML: senza JavaScript non manca nessun testo.
    const more = [...page.matchAll(/class="more" aria-expanded="true" aria-controls="([a-z-]+)"/g)].map(m => m[1]);
    assert.deepEqual(more, ['planner-extra', 'included-note', 'about-copy']);
    for (const id of more) assert.match(page, new RegExp(`class="[^"]*more-panel" id="${id}"`));
  }
  assert.doesNotMatch(html.it + html.en, /is-closed/);
  // Fuori dal telefono i pulsanti non ci sono e i pannelli restano aperti.
  assert.match(css, /\n\.more \{ display: none; \}/);
  assert.ok(css.indexOf('.more-panel.is-closed') > css.indexOf('/* TL-57: sezioni corte sul telefono.'));
  assert.match(css, /:root:not\(\.js\) \.tab-menu \{ display: none; \}/);
});

test('TL-58: notizie tolte dalle domande frequenti ancora presenti altrove, righe che scorrono raggiungibili da tastiera', () => {
  const facts = { it: ['trasportino chiuso', 'Greco, arabo, russo e ucraino', '<strong>Fattura</strong>'], en: ['closed carrier', 'Greek, Arabic, Russian and Ukrainian', '<strong>Invoice</strong>'] };
  for (const language of ['it', 'en']) for (const fact of facts[language]) assert.ok(html[language].includes(fact), `${language}: ${fact}`);
  assert.match(read('site.js'), /row\.scrollWidth > row\.clientWidth/);
});
