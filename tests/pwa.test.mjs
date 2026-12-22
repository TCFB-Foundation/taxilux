// TL-42: PWA. Manifest IT/EN, icone, collegamenti nelle pagine e comportamento del service worker (sw.js),
// provato in un contesto isolato con cache e rete finte.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { exists, html, read } from './helpers.mjs';

// Misure di un JPEG: primo segmento SOF (0xFFC0–0xFFC2).
const jpegSize = file => {
  const bytes = readFileSync(new URL(`../${file}`, import.meta.url));
  for (let i = 2; i < bytes.length; i += 2 + bytes.readUInt16BE(i + 2)) {
    if (bytes[i] === 0xff && bytes[i + 1] >= 0xc0 && bytes[i + 1] <= 0xc2) return `${bytes.readUInt16BE(i + 7)}x${bytes.readUInt16BE(i + 5)}`;
  }
  return '';
};

const pngSize = file => {
  const bytes = readFileSync(new URL(`../${file}`, import.meta.url));
  assert.equal(bytes.subarray(1, 4).toString('latin1'), 'PNG', file);
  return `${bytes.readUInt32BE(16)}x${bytes.readUInt32BE(20)}`;
};
const precacheOf = source => runInNewContext(`${source.replace(/self\.addEventListener[\s\S]*$/, '')}\nPRECACHE`, { self: {} });

test('TL-42: manifest IT ed EN completi, con icone vere delle misure dichiarate', () => {
  for (const [file, lang, base] of [['manifest.webmanifest', 'it', 'https://x.test/taxilux/'], ['en/manifest.webmanifest', 'en', 'https://x.test/taxilux/en/']]) {
    const manifest = JSON.parse(read(file));
    assert.equal(manifest.lang, lang);
    assert.equal(manifest.short_name, 'TaxiLux');
    assert.match(manifest.name, /^TaxiLux Torino — /);
    assert.equal(manifest.display, 'standalone');
    assert.equal(manifest.theme_color, '#111110');
    assert.equal(manifest.background_color, '#111110');
    const start = new URL(manifest.start_url, base).href;
    const scope = new URL(manifest.scope, base).href;
    assert.equal(start, base, `${file}: si apre sulla pagina della sua lingua`);
    assert.ok(start.startsWith(scope), `${file}: start_url dentro scope`);
    assert.equal(scope, 'https://x.test/taxilux/', `${file}: un solo ambito per IT ed EN`);
    const purposes = new Set();
    for (const icon of manifest.icons) {
      const path = new URL(icon.src, base).pathname.replace('/taxilux/', '');
      assert.ok(exists(path), `${file}: ${path}`);
      if (icon.type === 'image/png') assert.equal(pngSize(path), icon.sizes, path);
      purposes.add(`${icon.sizes}/${icon.purpose}`);
    }
    for (const needed of ['192x192/any', '512x512/any', '512x512/maskable']) assert.ok(purposes.has(needed), `${file}: ${needed}`);
  }
  assert.equal(pngSize('assets/icons/apple-touch-icon.png'), '180x180');
});

test('TL-42: le pagine collegano manifest, icona Apple e registrano un solo service worker nella radice', () => {
  for (const [language, prefix] of [['it', ''], ['en', '../']]) {
    assert.ok(html[language].includes('<link rel="manifest" href="manifest.webmanifest">'), language);
    assert.ok(html[language].includes(`<link rel="apple-touch-icon" href="${prefix}assets/icons/apple-touch-icon.png">`), language);
    assert.ok(html[language].includes('<meta name="apple-mobile-web-app-title" content="TaxiLux">'), language);
  }
  const site = read('site.js');
  assert.match(site, /if \("serviceWorker" in navigator\) \{/);
  assert.match(site, /navigator\.serviceWorker\.register\(english \? "\.\.\/sw\.js" : "sw\.js", \{ scope: english \? "\.\.\/" : "\.\/" \}\)\.catch\(\(\) => \{\}\);/);
});

test('TL-42: la cache iniziale copre tutti i file del sito pubblicato, e solo quelli', () => {
  const precache = precacheOf(read('sw.js'));
  assert.equal(new Set(precache).size, precache.length, 'nessun doppione');
  const packaged = read('scripts/package-site.mjs').match(/const files = \[([\s\S]*?)\];/)[1].match(/'([^']+)'/g).map(item => item.slice(1, -1));
  const local = item => (item === './' ? 'index.html' : item === 'en/' ? 'en/index.html' : item);
  for (const item of precache) {
    assert.ok(exists(local(item)), item);
    assert.ok(packaged.includes(local(item)), `${item} pubblicato`);
  }
  const runtime = packaged.filter(file => !/(README\.md|LICENSE|\.txt|^sw\.js)$|^assets\/screenshots\//.test(file));
  assert.deepEqual(runtime.filter(file => !precache.map(local).includes(file)), [], 'file del sito fuori dalla cache');
});

// Service worker in un contesto finto: rete e cache controllabili.
function worker({ online, slow = false }) {
  const listeners = {};
  const stores = new Map();
  const log = [];
  const key = request => (typeof request === 'string' && request.startsWith('https:') ? request : typeof request === 'string' ? new URL(request, 'https://x.test/taxilux/sw.js').href : request.url);
  const store = name => {
    if (!stores.has(name)) stores.set(name, new Map());
    const map = stores.get(name);
    return {
      addAll: async list => { for (const item of list) map.set(key(item), `precache:${key(item)}`); },
      put: async (request, response) => { map.set(key(request), response.body); log.push(`put ${key(request)}`); },
      keys: async () => [...map.keys()],
      delete: async name => map.delete(name),
    };
  };
  const caches = {
    open: async name => store(name),
    keys: async () => [...stores.keys()],
    delete: async name => stores.delete(name),
    match: async (request, options) => {
      let wanted = key(request);
      if (options?.ignoreSearch) wanted = wanted.replace(/\?.*$/, '');
      for (const map of stores.values()) if (map.has(wanted)) return { body: map.get(wanted) };
      return undefined;
    },
  };
  const self = {
    location: new URL('https://x.test/taxilux/sw.js'),
    addEventListener: (type, fn) => { listeners[type] = fn; },
    skipWaiting: async () => log.push('skipWaiting'),
    clients: { claim: async () => log.push('claim') },
  };
  let arrive;
  const arrival = new Promise(resolve => { arrive = resolve; });
  const fetch = async (request, options) => {
    log.push(`fetch ${request.url ?? request} ${options?.cache}`);
    if (!online) throw new TypeError('offline');
    if (slow) await arrival;
    return { ok: true, type: 'basic', body: `net:${request.url ?? request}`, clone() { return { body: this.body }; } };
  };
  // Il tempo di attesa del service worker scade subito con la rete lenta e mai con quella veloce.
  const setTimeout = done => { if (slow) queueMicrotask(done); };
  runInNewContext(read('sw.js'), { self, caches, fetch, setTimeout, URL, Response: { error: () => ({ body: 'error' }) }, Promise });
  const run = async (type, extra = {}) => {
    const waits = [];
    let answer;
    listeners[type]({ ...extra, waitUntil: promise => waits.push(promise), respondWith: promise => { answer = promise; } });
    const result = answer ? await answer : undefined;
    if (type === 'fetch') arrive();
    for (const promise of waits) await promise;
    return result;
  };
  return { run, stores, log, setOnline: value => { online = value; } };
}

const get = (url, mode = 'no-cors') => ({ request: { url, method: 'GET', mode } });

test('TL-42: installazione, rete prima, cache senza rete, altri siti ignorati', async () => {
  const sw = worker({ online: true });
  await sw.run('install');
  assert.deepEqual([...sw.stores.keys()], ['taxilux-v2']);
  assert.ok(sw.stores.get('taxilux-v2').has('https://x.test/taxilux/en/'));
  assert.ok(sw.log.includes('skipWaiting'));

  sw.stores.set('taxilux-v0', new Map());
  await sw.run('activate');
  assert.deepEqual([...sw.stores.keys()], ['taxilux-v2'], 'le cache vecchie spariscono');
  assert.ok(sw.log.includes('claim'));

  const online = await sw.run('fetch', get('https://x.test/taxilux/style.css'));
  assert.equal(online.body, 'net:https://x.test/taxilux/style.css', 'online risponde la rete');
  assert.ok(sw.log.includes('put https://x.test/taxilux/style.css'), 'e la cache si aggiorna');
  assert.ok(sw.log.includes('fetch https://x.test/taxilux/style.css no-cache'), 'TL-62: la copia di 10 minuti del browser non copre una pubblicazione');

  assert.equal(await sw.run('fetch', get('https://altro.test/a.jpg')), undefined, 'altri siti: nessuna risposta del service worker');
  assert.equal(await sw.run('fetch', { request: { url: 'https://x.test/taxilux/', method: 'POST', mode: 'cors' } }), undefined);

  sw.setOnline(false);
  assert.equal((await sw.run('fetch', get('https://x.test/taxilux/style.css'))).body, 'net:https://x.test/taxilux/style.css', 'offline: copia in cache');
  assert.equal((await sw.run('fetch', get('https://x.test/taxilux/en/?utm=1', 'navigate'))).body, 'precache:https://x.test/taxilux/en/');
  assert.equal((await sw.run('fetch', get('https://x.test/taxilux/en/altro', 'navigate'))).body, 'precache:https://x.test/taxilux/en/', 'pagina sconosciuta EN → home EN');
  assert.equal((await sw.run('fetch', get('https://x.test/taxilux/altro', 'navigate'))).body, 'precache:https://x.test/taxilux/', 'pagina sconosciuta IT → home IT');
  assert.equal((await sw.run('fetch', get('https://x.test/taxilux/manca.js'))).body, 'error');
});

test('TL-56: le foto di Wikimedia restano senza rete, anche dopo un aggiornamento del sito', async () => {
  const sw = worker({ online: true });
  const url = 'https://upload.wikimedia.org/a.jpg';
  assert.equal((await sw.run('fetch', get(url))).body, `net:${url}`);
  await sw.run('activate');
  sw.setOnline(false);
  assert.equal((await sw.run('fetch', get(url))).body, `net:${url}`, 'copia salvata');
  sw.setOnline(true);
  for (let i = 0; i < 130; i += 1) await sw.run('fetch', get(`https://upload.wikimedia.org/${i}.jpg`));
  assert.equal(sw.stores.get('taxilux-photos-v1').size, 120, 'al massimo 120 foto');
});

test('TL-56: con la rete lenta si apre la copia salvata, che poi si aggiorna', async () => {
  const sw = worker({ online: true, slow: true });
  await sw.run('install');
  assert.equal((await sw.run('fetch', get('https://x.test/taxilux/style.css'))).body, 'precache:https://x.test/taxilux/style.css');
  assert.ok(sw.log.includes('put https://x.test/taxilux/style.css'), 'la rete arriva dopo e aggiorna la copia');
});

test('TL-50: scorciatoie e schermate dei manifest corrispondono a pagine e file', () => {
  for (const [file, language, prefix, fleetAnchor] of [['manifest.webmanifest', 'it', '', 'flotta'], ['en/manifest.webmanifest', 'en', '../', 'fleet']]) {
    const manifest = JSON.parse(read(file));
    assert.deepEqual(manifest.shortcuts.map(item => item.url), ['./#request', `./#${fleetAnchor}`], file);
    for (const { url } of manifest.shortcuts) assert.ok(html[language].includes(` id="${url.slice(3)}"`), `${file}: ${url}`);
    assert.deepEqual(manifest.screenshots.map(item => item.form_factor), ['narrow', 'narrow', 'wide'], file);
    for (const shot of manifest.screenshots) {
      assert.ok(shot.src.startsWith(`${prefix}assets/screenshots/`), shot.src);
      assert.equal(jpegSize(shot.src.slice(prefix.length)), shot.sizes, shot.src);
      assert.ok(shot.label, shot.src);
    }
  }
});

test('TL-50: riquadro di installazione e avviso senza rete partono nascosti, uguali in IT ed EN', () => {
  for (const language of ['it', 'en']) {
    assert.match(html[language], /<section class="wrap install" id="app" aria-labelledby="app-heading" hidden>/);
    assert.match(html[language], /<p class="install-ios" hidden>/);
    assert.match(html[language], /class="button button-yellow install-button" hidden>/);
    assert.match(html[language], /<div class="offline-note" role="status"><p hidden>[^<]+<a href="tel:\+393509234138">/);
    assert.match(html[language], /viewport-fit=cover/);
  }
});
