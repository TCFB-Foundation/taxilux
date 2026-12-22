# TaxiLux Torino

Sito statico in italiano e inglese per TaxiLux, servizio di taxi e transfer premium a Torino e Milano. Mostra le tariffe fisse dall'aeroporto di Torino su una mappa delle linee, la flotta e le condizioni, e prepara la richiesta via telefono, WhatsApp o email. Il sito non invia nulla da solo: l'operatore conferma disponibilità e prenotazione.

Sito pubblico: https://tcfb-foundation.github.io/taxilux/ · Documentazione di progetto: [docs/](docs/README.md) (requisiti, architettura, design, test, schede di lavoro).

## Struttura

| Percorso | Contenuto |
|---|---|
| `index.html`, `en/index.html` | Pagine IT ed EN, con gli stessi ID e le stesse sezioni |
| `politica.html`, `en/policy.html` | Politica aziendale e note legali, stessi articoli in IT ed EN |
| `style.css` | Token del redesign v2 «Segnaletica», mappa, tabellone, sezioni |
| `fleet.js` | Dati della flotta: 34 modelli, classi, fonti delle foto e ordine mescolato di «Tutti» |
| `pricing.js` | Sistema tariffario: tariffe base, coefficienti di classe, minimo, acconto, calcolo e formato degli importi (TL-35) |
| `booking.js` | Facade e Adapter dei collegamenti di richiesta (telefono, WhatsApp, email) |
| `images.js` | Proxy delle foto con una sorgente di riserva |
| `request-flow.js` | Passi della richiesta (Meta → Auto → Invio), funzione pura |
| `motion.js` | Movimento: linee della mappa, risposte alle azioni, nastro della flotta, luce del cursore, racconto a scorrimento |
| `sky.js` | Cielo della prima schermata su GPU: WebGPU (WGSL), riserva WebGL2 (GLSL) |
| `trunk.js` | Bagagliaio con la fisica in «Inclusi», con Rapier 2D caricato solo quando serve |
| `site.js` | Collega dati e pagine: flotta, filtro, richiesta, movimento; registra il service worker |
| `manifest.webmanifest`, `en/manifest.webmanifest` | Manifest dell'app IT ed EN (TL-42) |
| `sw.js` | Service worker: cache dei file del sito, rete prima e copia salvata senza rete (TL-42) |
| `vendor/gsap/` | GSAP 3.15.1, nucleo e ScrollTrigger, materiale di terzi ([dettagli](vendor/gsap/README.md)) |
| `vendor/rapier/` | Rapier 2D 0.21.0, Apache 2.0, materiale di terzi ([dettagli](vendor/rapier/README.md)) |
| `assets/` | Foto locali, caratteri Barlow (SIL OFL 1.1) |
| `tests/`, `scripts/` | Test automatici e controlli ([tests](tests/README.md), [scripts](scripts/README.md)) |

Per cambiare la flotta modifica `fleet.js`. I recapiti sono in `index.html`, `en/index.html` e `booking.js`. Le tariffe (base, coefficienti di classe, minimo, acconto) stanno in `pricing.js` (TL-35); le pagine ripetono solo il prezzo «da» per chi non ha JavaScript. Prima del TL-35 le tariffe erano testo delle pagine: si cambiavano in entrambe le lingue e nel [RAD](docs/RAD.md) (requisito TL-R03), poi si aggiorna `tests/fares.test.mjs`.

## Avvio e verifiche

Apri `index.html` in un browser: non serve un server né un'installazione. Le foto della flotta arrivano dalle fonti indicate in `fleet.js`.

Le verifiche richiedono Node.js 24 (versione in [`.nvmrc`](.nvmrc)) e, per la seconda esecuzione dei test, Deno 2:

```sh
npm run check                 # sintassi di tutti i moduli, pagine, richieste, foto, link Markdown
npm test                      # test automatici con node:test
deno test --allow-read tests/ # gli stessi test con Deno (anche: npm run test:deno)
```

Il progetto non ha dipendenze npm. I test coprono tariffe, contatti, parità IT/EN, flotta, richieste, foto, design, passi della richiesta, movimento e pacchetto. Non ci sono test pgTAP perché il sito non ha un database. I casi che richiedono un browser o una persona sono nel [TCS](docs/test/TCS.md).

La CI esegue `npm run check`, `npm test` e `deno test` su ogni PR e su `main`, e crea il pacchetto di anteprima. Ogni merge su `main` pubblica il sito su GitHub Pages ([registro decisioni](docs/DECISIONI.md)).

## Contribuire

Leggi [CONTRIBUTING](CONTRIBUTING.md), [AGENTS](AGENTS.md) e il [codice di condotta](CODE_OF_CONDUCT.md). Le modifiche sono elencate nel [CHANGELOG](CHANGELOG.md). Per barriere di accessibilità vedi [ACCESSIBILITY](ACCESSIBILITY.md), per domande [SUPPORT](SUPPORT.md), per vulnerabilità [SECURITY](SECURITY.md).

## Licenza

Copyright © 2026 TCFB Foundation. Il codice del progetto è distribuito secondo la [GNU Affero General Public License v3.0](LICENSE).

Fotografie e altri materiali di terzi sono soggetti ai diritti e alle autorizzazioni dei rispettivi titolari. GSAP in `vendor/gsap/` è di GreenSock e resta soggetto alla sua licenza Standard «no charge» ([dettagli](vendor/gsap/README.md)); i caratteri Barlow in `assets/fonts/` sono distribuiti con la SIL Open Font License 1.1. La licenza del codice non concede diritti su marchi o materiali di terzi.
