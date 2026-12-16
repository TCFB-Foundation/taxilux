// Utilità condivise dai test. Solo moduli della libreria standard (node:*),
// così gli stessi file girano con `node --test` e con `deno test`.
import { existsSync, readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

export const read = file => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
export const exists = file => existsSync(new URL(`../${file}`, import.meta.url));
export const rootUrl = new URL('../', import.meta.url);

export const pages = { it: 'index.html', en: 'en/index.html' };
export const html = { it: read(pages.it), en: read(pages.en) };

// fleet.js, booking.js e images.js sono script da browser: si caricano in un contesto isolato.
export const fleet = JSON.parse(runInNewContext(`${read('fleet.js')}\nJSON.stringify(fleet)`));
// pricing.js (TL-35) è la base di booking.js e request-flow.js: si carica prima, nello stesso contesto.
export const pricing = runInNewContext(`${read('pricing.js')}\npricing`);
export const buildLink = runInNewContext(`${read('pricing.js')}\n${read('booking.js')}\nbookingLinks.build`);
export const mountFleetImage = runInNewContext(`${read('images.js')}\nmountFleetImage`);
export const requestFlow = runInNewContext(`${read('pricing.js')}\n${read('request-flow.js')}\nrequestFlow`);
export const setupMotion = runInNewContext(`${read('motion.js')}\nsetupMotion`);

const stripTags = text => text.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

/** Schede tariffa di una pagina: [{ place, amount }] nell'ordine del documento. */
export function readFares(page) {
  return [...page.matchAll(/<article class="tariff" data-route="([a-z]+)">\s*<h3>([\s\S]*?)<\/h3>\s*<p>(?:da|from) (€\d+)<\/p>/g)]
    .map(([, route, place, amount]) => ({ route, place: stripTags(place), amount }));
}

export const attributeValues = (page, attribute) =>
  [...page.matchAll(new RegExp(`\\b${attribute}="([^"]*)"`, 'g'))].map(match => match[1]);

export const decodeEntities = value => value.replaceAll('&amp;', '&');
export const setupMarquee = runInNewContext(`${read('motion.js')}\nsetupMarquee`);
export const setupCursorGlow = runInNewContext(`${read('motion.js')}\nsetupCursorGlow`);
export const setupScrollStory = runInNewContext(`${read('motion.js')}\nsetupScrollStory`);
const skyContext = {};
runInNewContext(`${read('sky.js')}\nthis.setupSky = setupSky; this.SKY_WGSL = SKY_WGSL; this.SKY_GLSL_FRAGMENT = SKY_GLSL_FRAGMENT; this.SKY = SKY;`, skyContext);
export const { setupSky, SKY_WGSL, SKY_GLSL_FRAGMENT, SKY } = skyContext;
const trunkContext = {};
runInNewContext(`${read('trunk.js')}\nthis.setupTrunk = setupTrunk; this.TRUNK_ITEMS = TRUNK_ITEMS;`, trunkContext);
export const { setupTrunk, TRUNK_ITEMS } = trunkContext;
