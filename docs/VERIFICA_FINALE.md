# Verifica finale · Documenti, codice e matrice

| Campo | Valore |
|---|---|
| Riferimento | TL-VF-ver1.1.0 |
| Documento | Verifica finale |
| Progetto | TaxiLux Torino |
| Versione | 1.1.0 |
| Data | 15/12/2026 |
| Destinatario | Referente TaxiLux |
| Presentato da | Denis7Kom (DK) |
| Approvato da | Taxilux Torino (TT) |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| 15/12/2026 | 1.0.0 | Prima versione: controlli eseguiti, differenze corrette, punti non verificati (TL-D8). | Denis7Kom (DK) |
| 15/12/2026 | 1.0.1 | Tolto il punto aperto su `deno test` in CI. (TL-CI2). | Denis7Kom (DK) |
| 15/12/2026 | 1.0.2 | Aggiornato dopo TL-06. | Denis7Kom (DK) |
| 15/12/2026 | 1.0.3 | Aggiornato dopo il collaudo pubblico (TL-07). | Denis7Kom (DK) |
| 15/12/2026 | 1.0.4 | Ruolo di DK aggiornato; P04 decisa. | Denis7Kom (DK) |
| 15/12/2026 | 1.0.5 | Aggiornato dopo TL-07. | Denis7Kom (DK) |
| 16/12/2026 | 1.0.6 | Importi con tariffe per classe (TL-35). | Denis7Kom (DK) |
| 17/12/2026 | 1.1.0 | Verifica dopo TL-45: conteggi, differenze e punti non verificati (TL-46). | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Scrum Master, Sviluppatore | DK | GitHub: Denis7Kom |
| Taxilux Torino | Product Owner | TT | taxilux@gmail.com |
| GodFobos | Scrum Master, Sviluppatore, Revisore | GF | GitHub: GodFobos |
| OnImInI-Aizen | Sviluppatore | OA | GitHub: OnImInI-Aizen |

## Sommario

- [1. Scopo e metodo](#1-scopo-e-metodo)
- [2. Differenze trovate e corrette](#2-differenze-trovate-e-corrette)
- [3. Cosa resta non verificato](#3-cosa-resta-non-verificato)
- [4. Decisioni aperte](#4-decisioni-aperte)

## 1. Scopo e metodo

Rapporto della verifica finale dei documenti contro il codice e tra loro (scheda TL-D8). Commit di partenza: `7399b04` (main dopo TL-D7).

| Controllo | Come | Esito |
|---|---|---|
| Intestazione, Revision History, team e Sommario nei documenti | Script ad hoc sui file di `docs/` | Presenti in tutti i documenti, tranne il README (indice), i modelli di riunione e i diagrammi, che hanno scheda propria |
| Versione in tabella = versione dell'ultima riga di storia | Stesso script | Nessuna differenza |
| Ogni TC-TL-01…17 compare nella matrice | Stesso script | Sì |
| Ogni diagramma citato dalla matrice esiste | Stesso script | Sì |
| Nomi di funzioni e campi nei documenti esistono nel codice | `grep` di `bookingLinks`, `mountFleetImage`, `selectClass`, `heroReference`, `referenceSeats`, `wheelchairAvailable` e delle chiamate citate | Tutti trovati |
| Importi uniformi nei documenti | `grep` | Tariffe base €100, €277, €335, €352, €481; prezzi «da» €90, €249, €302, €317, €433; €65,48, €34,52 coerenti; matrice 6 × 6 in `tests/pricing.test.mjs` (TL-35) |
| Link e ancore tra i file Markdown | Script ad hoc e `scripts/check-site.mjs` | Nessun errore |
| `npm run check` | Locale, Node 22.23.5 | Superato |
| `npm test` | Locale, Node 22.23.5, `main` al commit `4e60a3d` (17/12/2026) | 140 su 140 |
| `deno test --allow-read tests/` | Locale, stesso commit | 140 su 140 |
| Numero di test a ogni merge da TL-36 a TL-45 | `npm test` e `deno test` su un checkout di ciascun commit (TL-46) | 130, 132, 133, 137, 138, 139, 140; Node e Deno coincidono |
| Documenti contro `main` dopo TL-45 (TL-46) | Confronto con codice, tabella dei PR e `gh` per le issue | Differenze nella sezione 2 |

## 2. Differenze trovate e corrette

| Dove | Differenza | Correzione |
|---|---|---|
| `README.md` | Diceva che l'indirizzo delle richieste è anche in `site.js`; è in `booking.js` | Corretto |
| [MATRICE](MATRICE_TRACCIABILITA.md) | Citava solo alcuni diagrammi | Aggiunta la tabella dei 18 diagrammi con riferimento e codice |
| [MAPPA_CARD](MAPPA_CARD.md) | Descriveva TL-01 come «pronta per revisione» mentre le schede TL-01…TL-05 sono chiuse su GitHub | Aggiunta la colonna di stato e corretta la frase |
| [README docs](README.md) | Descrizione obsoleta della mappa | Aggiornata; aggiunto il rimando a questo rapporto |
| [MM](manuali/MM.md), [MDI](manuali/MDI.md) | Mancava il rimando a PIPELINE (non ancora in `main` al momento della scrittura) | Aggiunto |
| `docs/test` (TSR, TIR, TEST_REPORT, TIRT) | Fermi alle esecuzioni 12-13; TSR con «29 modelli» e con elenco dei file di test incompleto | Aggiunte le esecuzioni 14…19, i file di test mancanti e il Sommario completo (TL-46) |
| [MAPPA_CARD](MAPPA_CARD.md), [SCRUM](SCRUM.md) | TL-45 «in revisione»; chiusura ferma a TL-29, 109 test; «nessuna issue aperta» | Stato e numeri aggiornati; indicate le issue rimaste aperte |
| [MM](manuali/MM.md), [MU](manuali/MU.md), [MDI](manuali/MDI.md) | 137 test; frecce ‹ › che non esistono più; «quattro file JavaScript» | 140 test; frecce tolte; composizione del sito aggiornata |
| [RELEASE](RELEASE.md), [RAD](RAD.md) | Pacchetto senza manifest e service worker; credito della foto di apertura già tolto; didascalia TL-MU-03 con conteggio | Corretti; immagine TL-MU-03 rifatta |

## 3. Cosa resta non verificato

| Punto | Motivo |
|---|---|
| TC-TL-07 | Parziale: fonti tecniche dei mezzi non riaperte |
| Foto della flotta | Le sorgenti esterne non sono raggiungibili dall'ambiente di prova; il proxy è provato con risposte simulate |
| Edge su Windows | La prova di D5 è in Chromium su Linux |
| Dati del team | Assegnatari e revisori sono designazioni, non verificate sulle revisioni dei PR |
| Approvazione del referente | «Approvato da» riporta Taxilux Torino (TT); le firme del Team Contract si raccolgono nel file `docs/TEAM_CONTRACT.md`, sezione 2 |
| Rilascio | Pubblicazione automatica su GitHub Pages decisa; collaudo pubblico superato (Test Report, sezione 8) |
| Protezione del ramo `main` | Non leggibile dalla sessione |
| App installabile e uso senza rete (TC-TL-40) | Provate solo in locale in Chromium; sul sito pubblico e su dispositivi reali non provate; il browser integrato non registra service worker |
| Politica aziendale (TL-43) | Testo scritto da Claude e approvato dal PM; non verificato da un legale. Partita IVA, sede e REA mancano e non sono stati inventati |
| Safari, telefono reale, screen reader | Mai provati |

## 4. Decisioni aperte

| ID | Decisione | Chi |
|---|---|---|
| — | Foto dei conducenti senza bordi bianchi e avatar centrati sul volto (fase di sviluppo) | DK |
| — | Issue #121, #123, #125, #126, #128, #130 e #132: schede unite ma issue aperte (i PR usano `Refs`); la chiusura spetta al PM | DK |
