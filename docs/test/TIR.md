# TIR · Test Incident Report

| Campo | Valore |
|---|---|
| Riferimento | TL-TIR-ver1.0.2 |
| Documento | Test Incident Report |
| Progetto | TaxiLux Torino |
| Versione | 1.0.2 |
| Data | 15/12/2026 |
| Destinatario | Referente TaxiLux |
| Presentato da | Denis7Kom (DK) |
| Approvato da | Taxilux Torino (TT) |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| 15/12/2026 | 1.0.0 | Prima versione: ambiente dell'esecuzione 1 e registro degli incidenti (TL-D5). | Denis7Kom (DK) |
| 15/12/2026 | 1.0.1 | Ambiente dell'esecuzione 2 (TL-06). | Denis7Kom (DK) |
| 15/12/2026 | 1.0.2 | Ruolo di DK aggiornato secondo il Team Contract firmato. | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Scrum Master, Sviluppatore | DK | GitHub: Denis7Kom |
| Taxilux Torino | Product Owner | TT | taxilux@gmail.com |
| GodFobos | Scrum Master, Sviluppatore, Revisore | GF | GitHub: GodFobos |
| OnImInI-Aizen | Sviluppatore | OA | GitHub: OnImInI-Aizen |

## Sommario

- [1. Introduzione](#1-introduzione)
- [2. Scopo](#2-scopo)
- [3. Relazione con altri documenti](#3-relazione-con-altri-documenti)
- [4. Ambiente di esecuzione](#4-ambiente-di-esecuzione)
- [5. Test Incident Report](#5-test-incident-report)

## 1. Introduzione

Il TIR (Test Incident Report) registra gli incidenti emersi durante i test: un incidente è un esito diverso dall'atteso. Ogni incidente ha un ID `TI-TL-nn` con lo stesso numero del test case.

## 2. Scopo

Permettere di riprodurre e correggere i difetti. Quando un test fallisce si porta a termine la serie, si corregge e si ripetono tutti i test come regressione.

## 3. Relazione con altri documenti

[TP](TP.md) (piano), [TCS](TCS.md) (casi), [TIRT](TIRT.md) (log degli esiti), [TSR](TSR.md) (sintesi), [Test Report](TEST_REPORT.md) (storico per commit).

## 4. Ambiente di esecuzione

| Voce | Valore |
|---|---|
| Esecuzione | 1 · 15/12/2026 |
| Commit | `eab9220` (main dopo TL-D4) |
| Test automatici | `npm test` con Node v22.23.5 e `deno test --allow-read tests/` con Deno 2.9.9, su Linux (CI usa Node 24) |
| Test di sistema | Chromium 158.0.8127.107 headless (Playwright), Linux, viewport 390 × 844 px salvo dove indicato |
| Pacchetto provato | Output di `node scripts/package-site.mjs`, servito via HTTP da `/taxilux/` |
| Foto del catalogo | Le sorgenti esterne non sono raggiungibili dall'ambiente: le prove sulle foto usano risposte simulate |
| Script di sistema | Script di prova esterno al repository, non committato |

### 4.1 Esecuzione 2

| Voce | Valore |
|---|---|
| Esecuzione | 2 · 15/12/2026 · scheda TL-06 (#6) |
| Commit | `bdd39a0` (main dopo TL-08 e TL-CI2) |
| Browser | Chromium 158.0.8127.107 headless (Playwright) su Linux |
| Pacchetto | Output di `node scripts/package-site.mjs`, 15 file, servito via HTTP da `/taxilux/` |
| Foto della flotta | Richieste verso host esterni bloccate dall'ambiente; la foto di apertura e le foto degli autisti sono locali |
| Prestazioni | Profilo mobile 390 × 844, DPR 2; rete limitata a 1,6 Mbit/s in discesa, 750 kbit/s in salita, 150 ms di latenza; CPU rallentata 4×; cache disattivata; tre ripetizioni per lingua |

## 5. Test Incident Report

| ID | Test case | Descrizione | Stato |
|---|---|---|---|
| — | — | Nessun incidente nelle esecuzioni 1 e 2: tutti i test eseguiti hanno dato l'esito atteso. | — |

I casi parziali o non eseguiti non sono incidenti: sono elencati nel [TIRT](TIRT.md) con il limite.
