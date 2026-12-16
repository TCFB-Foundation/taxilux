# TaxiLux Torino

La [documentazione di progetto](docs/README.md) raccoglie requisiti, architettura, design, test e schede di lavoro.

Sito pubblico: https://tcfb-foundation.github.io/taxilux/

Sito statico per presentare la flotta di TaxiLux e avviare richieste di transfer via telefono, WhatsApp ed email. L'operatore conferma la disponibilità e la prenotazione.

Apri `index.html` in un browser. Le fotografie vengono caricate dalle fonti indicate in `fleet.js`. Per cambiare la flotta, modifica `fleet.js`. I recapiti sono in `index.html`, in `en/index.html` e in `booking.js`, che prepara i collegamenti di richiesta.

Eseguire con Node.js 24:

```sh
node --check fleet.js
node --check site.js
node scripts/check-site.mjs
npm test
```

`npm test` esegue i test in `tests/` (`node:test`, nessuna dipendenza): tariffe, contatti, parità IT/EN, flotta, richieste, foto e pacchetto. Gli stessi test girano anche con Deno: `deno test --allow-read tests/` (o `npm run test:deno`); la CI li esegue con entrambi. Non esistono test pgTAP perché il sito non ha un database.

Il workflow CI esegue i controlli, `npm test` e `deno test` nei PR verso `main`. I casi che richiedono un browser o un operatore sono nel [TCS](docs/test/TCS.md). La pubblicazione è gestita separatamente secondo il [registro decisioni](docs/DECISIONI.md).

Per contribuire, leggere [CONTRIBUTING](CONTRIBUTING.md), [AGENTS](AGENTS.md) e il [codice di condotta](CODE_OF_CONDUCT.md). Le segnalazioni riservate seguono [SECURITY](SECURITY.md).

## Licenza

Copyright © 2026 TCFB Foundation. Il codice del progetto è distribuito secondo la [GNU Affero General Public License v3.0](LICENSE).

Fotografie e altri materiali di terzi sono soggetti ai diritti e alle autorizzazioni dei rispettivi titolari. GSAP in `vendor/gsap/` è di GreenSock e resta soggetto alla sua licenza Standard «no charge» ([dettagli](vendor/gsap/README.md)); i caratteri Barlow in `assets/fonts/` sono distribuiti con la SIL Open Font License 1.1. La licenza del codice non concede diritti su marchi o materiali di terzi.
