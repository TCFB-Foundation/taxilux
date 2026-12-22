// TaxiLux service worker (TL-42). Rende il sito installabile e consultabile senza rete.
// Strategia: rete prima, cache come riserva. Ogni risposta riuscita dello stesso sito aggiorna la cache, quindi una
// pubblicazione su GitHub Pages si vede alla prima visita online, senza cambiare CACHE. TL-56: se la rete non risponde
// entro PATIENCE si apre la copia salvata, che intanto si aggiorna per la volta dopo. Le foto della flotta su Wikimedia
// restano in PHOTOS dopo la prima volta; le altre richieste verso altri siti non passano da qui.
// Cambia CACHE solo quando cambia l'elenco PRECACHE.
const CACHE = "taxilux-v2";
const PHOTOS = "taxilux-photos-v1";
const PHOTO_HOST = "upload.wikimedia.org";
const PHOTO_LIMIT = 120;
const PATIENCE = 3000;
const PRECACHE = [
  "./", "en/", "politica.html", "en/policy.html", "manifest.webmanifest", "en/manifest.webmanifest",
  "style.css", "fleet.js", "pricing.js", "booking.js", "images.js", "request-flow.js", "motion.js", "sky.js", "trunk.js", "site.js",
  "vendor/gsap/gsap.min.js", "vendor/gsap/ScrollTrigger.min.js", "vendor/rapier/rapier2d-compat.mjs",
  "favicon.svg", "logo-torino-dark.svg", "logo-torino-light.svg", "assets/hero-s-class.jpg",
  "assets/icons/icon-192.png", "assets/icons/icon-512.png", "assets/icons/icon-maskable-512.png", "assets/icons/apple-touch-icon.png",
  "assets/fleet/byd-han.jpg", "assets/fleet/chevrolet-traverse.jpg", "assets/fleet/mercedes-sprinter.jpg", "assets/fleet/volkswagen-crafter.jpg",
  "assets/fonts/barlow-latin-400-normal.woff2", "assets/fonts/barlow-latin-500-normal.woff2", "assets/fonts/barlow-latin-600-normal.woff2",
  "assets/fonts/barlow-condensed-latin-600-normal.woff2", "assets/fonts/barlow-condensed-latin-700-normal.woff2",
  "assets/drivers/driver-1.jpg", "assets/drivers/driver-2.jpg", "assets/drivers/driver-3.jpg", "assets/drivers/driver-4.jpg",
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(key => key.startsWith("taxilux-") && key !== CACHE && key !== PHOTOS).map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});

// Una foto pubblicata su Wikimedia non cambia: prima la copia salvata, poi la rete. Con CORS la copia occupa il suo
// peso vero; una risposta opaca ne occuperebbe molto di più.
async function photo(event) {
  const { url } = event.request;
  const saved = await caches.match(url);
  if (saved) return saved;
  const response = await fetch(url, { mode: "cors", credentials: "omit", referrerPolicy: "no-referrer" });
  if (response.ok) {
    const copy = response.clone();
    event.waitUntil(caches.open(PHOTOS).then(async cache => {
      await cache.put(url, copy);
      const keys = await cache.keys();
      await Promise.all(keys.slice(0, Math.max(0, keys.length - PHOTO_LIMIT)).map(key => cache.delete(key)));
    }).catch(() => {}));
  }
  return response;
}

// Dopo un'attesa andata a vuoto gli altri file della stessa pagina non aspettano di nuovo, per 30 secondi.
let slowUntil = 0;

async function page(event, url) {
  const { request } = event;
  const started = Date.now();
  let answered = false;
  // TL-62: GitHub Pages fa tenere ogni file 10 minuti al browser; «no-cache» chiede prima se è cambiato (304 se non lo è).
  const network = fetch(request, { cache: "no-cache" }).then(response => {
    answered = true;
    if (Date.now() - started < PATIENCE) slowUntil = 0;
    if (response.ok && response.type === "basic") {
      const copy = response.clone();
      event.waitUntil(caches.open(CACHE).then(cache => cache.put(request, copy)));
    }
    return response;
  });
  const saved = () => caches.match(request, { ignoreSearch: true });
  // La copia salvata vince solo se esiste: senza copia si aspetta la rete.
  const late = new Promise(resolve => setTimeout(resolve, started < slowUntil ? 0 : PATIENCE)).then(saved).then(cached => {
    if (cached && !answered && Date.now() - started >= PATIENCE) slowUntil = Date.now() + 30000;
    return cached ?? network;
  });
  event.waitUntil(network.catch(() => {}));
  try {
    return await Promise.race([network, late]);
  } catch {
    const cached = await saved();
    if (cached) return cached;
    // Pagina non in cache senza rete: si apre la home nella lingua della richiesta.
    if (request.mode === "navigate") return caches.match(url.pathname.includes("/en/") ? "en/" : "./");
    return Response.error();
  }
}

self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET") return;
  if (url.host === PHOTO_HOST) event.respondWith(photo(event));
  else if (url.origin === self.location.origin) event.respondWith(page(event, url));
});
