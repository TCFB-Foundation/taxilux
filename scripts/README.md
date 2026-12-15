# README · scripts

| Campo | Valore |
|---|---|
| Riferimento | TL-RS-ver1.0.1 |
| Documento | README · scripts |
| Progetto | TaxiLux Torino |
| Versione | 1.0.1 |
| Data | 15/12/2026 |
| Destinatario | Referente TaxiLux |
| Presentato da | Denis7Kom (DK) |
| Approvato da | Taxilux Torino (TT) |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| 15/12/2026 | 1.0.0 | Prima versione (TL-D6). | Denis7Kom (DK) |
| 15/12/2026 | 1.0.1 | Ruolo di DK aggiornato secondo il Team Contract firmato. | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Scrum Master, Sviluppatore | DK | GitHub: Denis7Kom |
| Taxilux Torino | Product Owner | TT | taxilux@gmail.com |
| GodFobos | Scrum Master, Sviluppatore, Revisore | GF | GitHub: GodFobos |
| OnImInI-Aizen | Sviluppatore | OA | GitHub: OnImInI-Aizen |

## Sommario

- [1. Contenuto](#1-contenuto)

## 1. Contenuto

| File | Scopo |
|---|---|
| `check-site.mjs` | Controlli delle pagine, della flotta e dei collegamenti Markdown |
| `check-booking.mjs` | Collegamenti di richiesta in italiano e inglese |
| `check-images.mjs` | Caricamento delle foto e fallback |
| `package-site.mjs` | Crea il pacchetto di anteprima |
| `audit-preview.cjs` | Audit del pacchetto in Microsoft Edge (percorso in `EDGE_PATH`, predefinito quello di Windows) |

Il comando `npm run check` esegue i controlli, `npm test` i test automatici.
