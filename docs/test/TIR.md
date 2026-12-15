# TIR · Test Incident Report

| Campo | Valore |
|---|---|
| Riferimento | TL-TIR-ver1.0.0 |
| Documento | Test Incident Report |
| Progetto | TaxiLux Torino |
| Versione | 1.0.0 |
| Data | 15/12/2026 |
| Destinatario | Referente TaxiLux |
| Presentato da | Denis7Kom (DK) |
| Approvato da | Taxilux Torino (TT) |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| 15/12/2026 | 1.0.0 | Prima versione: ambiente dell'esecuzione 1 e registro degli incidenti (TL-D5). | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Product Owner, Scrum Master, Sviluppatore, Revisore | DK | GitHub: Denis7Kom |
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

## 5. Test Incident Report

| ID | Test case | Descrizione | Stato |
|---|---|---|---|
| — | — | Nessun incidente nell'esecuzione 1: tutti i test eseguiti hanno dato l'esito atteso. | — |

I casi parziali o non eseguiti non sono incidenti: sono elencati nel [TIRT](TIRT.md) con il limite.
