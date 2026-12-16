# README · tests

| Campo | Valore |
|---|---|
| Riferimento | TL-RT2-ver1.2.0 |
| Documento | README · tests |
| Progetto | TaxiLux Torino |
| Versione | 1.2.0 |
| Data | 15/12/2026 |
| Destinatario | Referente TaxiLux |
| Presentato da | Denis7Kom (DK) |
| Approvato da | Taxilux Torino (TT) |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| 15/12/2026 | 1.0.0 | Prima versione (TL-D6). | Denis7Kom (DK) |
| 15/12/2026 | 1.0.1 | Ruolo di DK aggiornato secondo il Team Contract firmato. | Denis7Kom (DK) |
| 16/12/2026 | 1.1.0 | Richiesta in tre passi e Facade con meta e prezzo (TL-11). | Denis7Kom (DK) |
| 16/12/2026 | 1.2.0 | Aggiunto motion.test.mjs (TL-12). | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Scrum Master, Sviluppatore | DK | GitHub: Denis7Kom |
| Taxilux Torino | Product Owner | TT | taxilux@gmail.com |
| GodFobos | Scrum Master, Sviluppatore, Revisore | GF | GitHub: GodFobos |
| OnImInI-Aizen | Sviluppatore | OA | GitHub: OnImInI-Aizen |

## Sommario

- [1. Contenuto](#1-contenuto)
- [2. Comandi](#2-comandi)

## 1. Contenuto

Test con `node:test`, senza dipendenze. Il helper `helpers.mjs` carica gli script del sito in un contesto isolato.

| File | Area |
|---|---|
| `booking.test.mjs` | Collegamenti di contatto |
| `contacts.test.mjs` | Contatti e assenza di tracker |
| `fares.test.mjs` | Tariffe, acconto, condizioni |
| `fleet.test.mjs` | Catalogo, classi, capienze |
| `images.test.mjs` | Foto e fallback |
| `pages.test.mjs` | Pagine IT/EN |
| `release.test.mjs` | Pacchetto e CI |
| `design.test.mjs` | Token del redesign, contrasti, caratteri locali, focus |
| `request-flow.test.mjs` | Richiesta in tre passi: transizioni di `next(state, action)` e messaggio con meta e prezzo |
| `motion.test.mjs` | Movimento con GSAP finto e adattatore nullo, riserva CSS, integrità di GSAP locale |

## 2. Comandi

```
npm test
deno test --allow-read tests/
```
