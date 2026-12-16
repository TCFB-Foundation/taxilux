# GSAP · copia locale

| Campo | Valore |
|---|---|
| Pacchetto | `gsap` 3.15.1 (registro npm) |
| File | `dist/gsap.min.js` del pacchetto, copiato senza modifiche come `gsap.min.js` |
| SHA-256 | `3d1bea374ab1b703cc5c4105358eec63c4465efdc573931dc116e34a0a190c1b` |
| Licenza | GreenSock Standard «no charge» license: <https://gsap.com/standard-license> |
| Uso | Solo il nucleo, senza plugin. Lo carica `motion.js` per il disegno delle linee della mappa (TL-12). |

Questo file è materiale di terzi: resta soggetto alla licenza di GreenSock indicata nell'intestazione del file e non è distribuito secondo la licenza GNU AGPL v3 del codice del progetto. Il 16/12/2026 il Project Manager ha deciso di mantenerlo ([registro decisioni](../../docs/DECISIONI.md)).

Per aggiornarlo: scaricare la nuova versione con `npm pack gsap@<versione>`, copiare `package/dist/gsap.min.js`, aggiornare versione e SHA-256 qui e in `tests/motion.test.mjs`.
