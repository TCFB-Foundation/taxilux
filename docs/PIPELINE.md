# PIPELINE · Audit di repository e CI

| Campo | Valore |
|---|---|
| Riferimento | TL-PL-ver1.0.3 |
| Documento | Audit di repository e pipeline |
| Progetto | TaxiLux Torino |
| Versione | 1.0.3 |
| Data | 15/12/2026 |
| Destinatario | Referente TaxiLux |
| Presentato da | Denis7Kom (DK) |
| Approvato da | Taxilux Torino (TT) |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| 15/12/2026 | 1.0.0 | Prima versione: audit con etichette Esiste, Da predisporre, Proposta, Da verificare (TL-D6). | Denis7Kom (DK) |
| 15/12/2026 | 1.0.1 | `deno test` nella CI (P02 decisa). (TL-CI2). | Denis7Kom (DK) |
| 15/12/2026 | 1.0.2 | Pubblicazione su GitHub Pages verificata, P03 decisa (TL-07). | Denis7Kom (DK) |
| 15/12/2026 | 1.0.3 | Ruolo di DK aggiornato; P04 decisa. | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Scrum Master, Sviluppatore | DK | GitHub: Denis7Kom |
| Taxilux Torino | Product Owner | TT | taxilux@gmail.com |
| GodFobos | Scrum Master, Sviluppatore, Revisore | GF | GitHub: GodFobos |
| OnImInI-Aizen | Sviluppatore | OA | GitHub: OnImInI-Aizen |

## Sommario

- [1. Scopo e metodo](#1-scopo-e-metodo)
- [2. Repository](#2-repository)
- [3. Pipeline](#3-pipeline)
- [4. Flusso di una scheda](#4-flusso-di-una-scheda)
- [5. Domande aperte](#5-domande-aperte)
- [6. Rischi](#6-rischi)

## 1. Scopo e metodo

Questo documento fotografa repository e pipeline. Ogni voce ha una etichetta: **Esiste** (verificato nel repository o via API), **Da predisporre** (manca e serve), **Proposta** (idea non ancora approvata), **Da verificare** (non controllabile da qui).

| Dato | Valore |
|---|---|
| Data della verifica | 15/12/2026 |
| Commit verificato | `9755205` (main dopo TL-D5) |
| Repository | `TCFB-Foundation/taxilux` |

## 2. Repository

| Voce | Stato | Evidenza |
|---|---|---|
| README, CONTRIBUTING, AGENTS, SECURITY, CODE_OF_CONDUCT | Esiste | File nella radice |
| Template del PR | Esiste | `.github/pull_request_template.md` |
| Template delle issue (scheda, difetto) | Esiste | `.github/ISSUE_TEMPLATE/` (TL-D6) |
| Modelli di agenda e verbale | Esiste | `docs/meetings/` (TL-D6) |
| README nelle sottocartelle `docs/`, `tests/`, `scripts/`, `.github/` | Esiste | TL-D6 |
| Versione del runtime pinned (`.nvmrc`) | Da predisporre | Il `package.json` indica `node >=22` e la CI usa Node 24 |
| Dependabot o aggiornamento delle action | Da predisporre | Nessun file di configurazione |
| CODEOWNERS | Da predisporre | Nessun file |
| Protezione del ramo `main` | Da verificare | Le impostazioni non sono leggibili da questa sessione |

## 3. Pipeline

| Passo | Stato | Evidenza |
|---|---|---|
| CI su push a `main` e su ogni PR | Esiste | `.github/workflows/ci.yml` |
| Controlli sintattici di `fleet.js` e `site.js` | Esiste | Passi `node --check` |
| Controlli di pagina, richieste e foto | Esiste | `scripts/check-site.mjs`, `check-booking.mjs`, `check-images.mjs` |
| Test automatici (`npm test`, 51 test) | Esiste | Passo `npm test` nella CI |
| Pacchetto di anteprima come artefatto (7 giorni) | Esiste | `scripts/package-site.mjs` e `upload-artifact` |
| Analisi CodeQL (javascript-typescript, actions) | Esiste | Check «Analyze» nei PR; configurazione predefinita di GitHub |
| `deno test` nella CI | Esiste | Action `denoland/setup-deno@v2`, Deno v2.x, approvata dal Project Manager il 15/12/2026 (TL-CI2) |
| Lint e controllo dei tipi | Non applicabile | Nessuno strumento configurato; il sito è JavaScript statico senza dipendenze |
| pgTAP | Non applicabile | Nessun database |
| Pubblicazione su GitHub Pages | Esiste | Workflow «pages build and deployment» di GitHub dopo ogni merge su `main`; indirizzo https://tcfb-foundation.github.io/taxilux/; ultima pubblicazione verificata il 15/12/2026 |

## 4. Flusso di una scheda

1. Issue dal modello «Scheda di lavoro» con requisito, perimetro e casi TCS.
2. Ramo da `main` aggiornato, un ramo per issue.
3. Piano dei file e delle funzioni. Il codice inizia dopo «approvato, procedi».
4. Implementazione e verifiche locali (`npm run check`, `npm test`).
5. PR dal template, con `Closes #N` o `Refs #N`, solo verifiche eseguite spuntate.
6. CI verde e revisione di un'altra persona.
7. Merge a cura del Project Manager.

## 5. Domande aperte

| ID | Domanda | Chi decide |
|---|---|---|
| P01 | Convenzione dei nomi dei rami: `feat/tl-01-…` (AGENTS) o altra? | DK |
| P02 | Aggiungere `denoland/setup-deno` alla CI? Decisa: sì, il 15/12/2026 | DK |
| P03 | La pubblicazione automatica su `main` è voluta prima dell'approvazione del rilascio? Decisa: sì, GitHub Pages da `main`, il 15/12/2026 | DK |
| P04 | Chi è revisore di ogni scheda? Decisa: GodFobos (GF), vedi [SCRUM](SCRUM.md) | Team |

## 6. Rischi

| Rischio | Effetto | Mitigazione |
|---|---|---|
| Pubblicazione automatica a ogni merge | Contenuti non rivisti dal referente vanno online | Merge solo con CI verde e revisione; collaudo pubblico dopo ogni pubblicazione ([RELEASE](RELEASE.md)) |
| Test di sistema non nel repository | Prove non ripetibili con un comando | Decidere se introdurre Playwright (dipendenza da confermare) |
| Revisore unico = autore | Controllo incrociato debole | Revisore GF designato (P04); l'autore non approva il proprio PR |
