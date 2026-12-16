# Rapier 2D · copia locale

| Campo | Valore |
|---|---|
| Pacchetto | `@dimforge/rapier2d-compat` 0.21.0 (registro npm) |
| File | `dist/rapier.mjs` del pacchetto, copiato senza modifiche come `rapier2d-compat.mjs`; `LICENSE` del pacchetto |
| SHA-256 | `ee54305ce57d5e5131b9dd4672c42ce50fea2baf245ad6efe731703c5cc05c14` |
| Dimensione | 3 409 863 byte (circa 1,29 MB compresso con gzip): il WebAssembly è incluso in base64 |
| Licenza | Apache License 2.0 (`LICENSE`) |
| Uso | Solo `trunk.js` (TL-22) lo carica con `import()`, quando il bagagliaio è a meno di 600 px dallo schermo e l'interruttore «Animazioni» è acceso. Non è caricato all'apertura della pagina. |

Questo file è materiale di terzi: resta soggetto alla licenza Apache 2.0 e non è distribuito secondo la licenza GNU AGPL v3 del codice del progetto. Il 16/12/2026 il Project Manager ha approvato l'aggiunta ([registro decisioni](../../docs/DECISIONI.md)).

Si usa la variante `-compat` perché non richiede un bundler: il file `.mjs` si carica direttamente nel browser.

Per aggiornarlo: `npm pack @dimforge/rapier2d-compat@<versione>`, copiare `package/dist/rapier.mjs` come `rapier2d-compat.mjs` e `package/LICENSE`, aggiornare versione e SHA-256 qui e in `tests/trunk.test.mjs`, verificare le API usate in `trunk.js` con `package/dist/*.d.ts`.
