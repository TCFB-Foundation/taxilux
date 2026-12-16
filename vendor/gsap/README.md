# GSAP · copia locale

| Campo | Valore |
|---|---|
| Pacchetto | `gsap` 3.15.1 (registro npm) |
| File | `dist/gsap.min.js` e `dist/ScrollTrigger.min.js` del pacchetto, copiati senza modifiche |
| SHA-256 `gsap.min.js` | `3d1bea374ab1b703cc5c4105358eec63c4465efdc573931dc116e34a0a190c1b` |
| SHA-256 `ScrollTrigger.min.js` | `b5bb360661f478f0ff6ffa11500d8ce5e2b6aaf6f7288237cdca3aac9548035a` (44 683 byte) |
| Licenza | GreenSock Standard «no charge» license: <https://gsap.com/standard-license> |
| Uso | Il nucleo per il disegno delle linee della mappa e le risposte alle azioni (TL-12, TL-14); il plugin ScrollTrigger per il racconto a scorrimento (TL-20). |

Questo file è materiale di terzi: resta soggetto alla licenza di GreenSock indicata nell'intestazione del file e non è distribuito secondo la licenza GNU AGPL v3 del codice del progetto. Il 16/12/2026 il Project Manager ha deciso di mantenerlo ([registro decisioni](../../docs/DECISIONI.md)).

Per aggiornarli: scaricare la nuova versione con `npm pack gsap@<versione>`, copiare `package/dist/gsap.min.js` e `package/dist/ScrollTrigger.min.js` (sempre la stessa versione), aggiornare versione e SHA-256 qui, in `tests/motion.test.mjs` e in `tests/scroll-story.test.mjs`.
