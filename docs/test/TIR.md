# TIR · Test Incident Report

| Campo | Valore |
|---|---|
| Riferimento | TL-TIR-ver1.9.0 |
| Documento | Test Incident Report |
| Progetto | TaxiLux Torino |
| Versione | 1.9.0 |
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
| 16/12/2026 | 1.1.0 | Ambiente dell'esecuzione 5 (TL-13). | Denis7Kom (DK) |
| 16/12/2026 | 1.2.0 | Ambiente dell'esecuzione 6 (TL-14). | Denis7Kom (DK) |
| 16/12/2026 | 1.3.0 | Ambiente dell'esecuzione 7 (TL-15). | Denis7Kom (DK) |
| 16/12/2026 | 1.4.0 | Ambiente dell'esecuzione 8. | Denis7Kom (DK) |
| 16/12/2026 | 1.5.0 | Ambiente dell'esecuzione 9. | Denis7Kom (DK) |
| 16/12/2026 | 1.6.0 | Esecuzione 10. | Denis7Kom (DK) |
| 16/12/2026 | 1.7.0 | Esecuzione 11. | Denis7Kom (DK) |
| 16/12/2026 | 1.8.0 | Esecuzione 12. | Denis7Kom (DK) |
| 17/12/2026 | 1.9.0 | Ambiente delle esecuzioni 13…19 e nessun incidente fino alla 19. | Denis7Kom (DK) |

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

### 4.2 Esecuzione 5

| Voce | Valore |
|---|---|
| Esecuzione | 5 · 16/12/2026 · scheda TL-13 (#50) |
| Commit | `914407e` (main dopo TL-09…TL-12) |
| Test automatici | `npm test` e `deno test --allow-read tests/`: 75 test, 75 passati; `npm run check` superato |
| Browser | Chromium 158.0.8127.107 headless (Playwright) su Linux; sito pubblico letto dal browser integrato dell'app Claude |
| Pacchetto | Output di `node scripts/package-site.mjs`, 26 file (557 870 byte), servito via HTTP da `/taxilux/` |
| Foto della flotta | Host esterni bloccati dall'ambiente; foto di apertura e degli autisti locali |
| Prestazioni | Come nell'esecuzione 2: 390 × 844, DPR 2, 1,6 Mbit/s / 750 kbit/s, 150 ms, CPU ×4, cache disattivata, tre ripetizioni per lingua |
| Script di sistema | Script di prova esterno al repository, non committato |

### 4.3 Esecuzione 6

| Voce | Valore |
|---|---|
| Esecuzione | 6 · 16/12/2026 · scheda TL-14 (#63) |
| Commit | `af6ef8e` (ramo `feat/tl-14-animazioni-interattive`) |
| Test automatici | `npm test` e `deno test --allow-read tests/`: 83 test, 83 passati; `npm run check` superato |
| Browser | Chromium 158.0.8127.107 headless (Playwright) su Linux; 320, 390, 900, 1024, 1280 e 1440 px; «riduci movimento», senza JavaScript, GSAP bloccato |
| Pacchetto | Output di `node scripts/package-site.mjs`, 26 file (573 825 byte), servito via HTTP da `/taxilux/` |
| Prestazioni | Come nell'esecuzione 5 |

### 4.4 Esecuzione 7

| Voce | Valore |
|---|---|
| Esecuzione | 7 · 16/12/2026 · scheda TL-15 (#66) |
| Commit | `80e6b1d` (ramo `feat/tl-15-pulsante-movimento`) |
| Test automatici | `npm test` e `deno test --allow-read tests/`: 85 test, 85 passati; `npm run check` superato |
| Browser | Chromium 158.0.8127.107 headless (Playwright) su Linux; 320, 390, 768, 900, 1024, 1280 e 1440 px; preferenza di sistema «riduci movimento», pulsante attivo, senza JavaScript, GSAP bloccato, archivio del browser bloccato |
| Pacchetto | Output di `node scripts/package-site.mjs`, 26 file (577 434 byte), servito via HTTP da `/taxilux/` |
| Prestazioni | Come nell'esecuzione 5 |

### 4.5 Esecuzione 8

| Voce | Valore |
|---|---|
| Esecuzione | 8 · 16/12/2026 · schede TL-16 (#69), TL-17 (#70), TL-18 (#71) |
| Commit | `a16e8db` (ramo `feat/tl-18-luce-cursore`) |
| Test automatici | `npm test` e `deno test --allow-read tests/`: 93 test, 93 passati; `npm run check` superato |
| Browser | Chromium 158.0.8127.107 headless (Playwright) su Linux; 320, 390, 768, 900, 1024, 1100, 1280 e 1440 px; mouse, iPhone 13 emulato, levetta spenta, senza JavaScript, GSAP bloccato |
| Pacchetto | Output di `node scripts/package-site.mjs`, 26 file (590 551 byte), servito via HTTP da `/taxilux/` |
| Prestazioni | Come nell'esecuzione 5 |

### 4.6 Esecuzione 9

| Voce | Valore |
|---|---|
| Esecuzione | 9 · 16/12/2026 · schede TL-19 (#76), TL-20 (#77), TL-21 (#78), TL-22 (#79) |
| Commit | `bd8542d` (ramo `feat/tl-22-fisica-rapier`) |
| Test automatici | `npm test` e `deno test --allow-read tests/`: 106 test, 106 passati; `npm run check` superato |
| Browser | Chromium 158.0.8127.107 headless (Playwright) su Linux; WebGL2 con SwiftShader; WebGPU con SwiftShader (`--enable-unsafe-webgpu`); 320, 390, 768, 900, 1024, 1100, 1280 e 1440 px; iPhone 13 emulato; levetta spenta, senza JavaScript, GSAP bloccato |
| Pacchetto | Output di `node scripts/package-site.mjs`, 32 file (4 105 090 byte, di cui 3 409 863 di Rapier), servito via HTTP da `/taxilux/` |
| Prestazioni | Come nell'esecuzione 5 |

### 4.7 Esecuzione 10

| Voce | Valore |
|---|---|
| Esecuzione | 10 · 16/12/2026 · schede TL-23 (#85), TL-24 (#86), TL-25 (#87), TL-26 (#88), TL-27 (#89) |
| Commit | `5702b02` (ramo `feat/tl-27-testi-sovrapposti`) |
| Test automatici | `npm test` e `deno test --allow-read tests/`: 109 test, 109 passati; `npm run check` superato |
| Browser | Chromium 158.0.8127.107 headless (Playwright) su Linux; WebGL2 e WebGPU con SwiftShader; 320, 390, 768, 900, 1024, 1280 e 1440 px; iPhone 13 emulato; levetta spenta, senza JavaScript, GSAP bloccato |
| Pacchetto | Output di `node scripts/package-site.mjs`, 32 file (4 123 411 byte), servito via HTTP da `/taxilux/` |
| Strumento esterno | Controllo delle sovrapposizioni (TC-TL-31) con uno script Playwright fuori dal repository, come gli altri script di questa esecuzione |
| Limite | Le foto dei modelli da siti esterni non sono raggiungibili dall'ambiente di prova (rete con elenco di siti consentiti) |

### 4.8 Esecuzione 11

| Voce | Valore |
|---|---|
| Esecuzione | 11 · 16/12/2026 · schede TL-30 (#101), TL-31 (#102), TL-32 (#103), TL-33 (#104) |
| Codice | Ramo `fix/tl-33-scorrimento-orizzontale` su `main` `4c01ff2` |
| Test automatici | `npm test` e `deno test --allow-read tests/`: 114 test, 114 passati; `npm run check` superato |
| Browser | Chromium 158.0.8127.107 headless (Playwright) su Linux, anche con barre di scorrimento classiche (15 px); 320–1440 px; levetta spenta, senza JavaScript |
| Pacchetto | Output di `node scripts/package-site.mjs`, 32 file (4 131 175 byte) |
| Limite | Il browser e il sistema in cui il PM ha visto la barra orizzontale non sono noti; foto dei modelli da siti esterni non raggiungibili dall'ambiente di prova |

### 4.9 Esecuzione 12

| Voce | Valore |
|---|---|
| Esecuzione | 12 · 16/12/2026 · schede TL-34 (#109), TL-35 (#111) |
| Codice | Ramo `feat/tl-35-tariffe-per-classe` (con TL-34) su `main` dopo TL-33 |
| Test automatici | `npm test` e `deno test --allow-read tests/`: 128 test, 128 passati; `npm run check` superato |
| Browser | Chromium 158.0.8127.107 headless (Playwright) su Linux; IT ed EN a 320, 390 e 1440 px; tastiera |
| Pacchetto | Output di `node scripts/package-site.mjs`, 33 file (4 148 236 byte) |
| Limite | Foto dei modelli da siti esterni e da Wikimedia Commons non raggiungibili dall'ambiente di prova (le due foto di Commons sono state caricate nel browser del PM); nessun messaggio inviato |

### 4.10 Esecuzione 13

| Voce | Valore |
|---|---|
| Esecuzione | 13 · 16/12/2026 · scheda TL-36 (#113) |
| Codice | `main` al commit `6177721` (merge della scheda) |
| Test automatici | `npm test` e `deno test --allow-read tests/`: 130 test, 130 passati; `npm run check` superato |
| Browser | Chromium 158.0.8127.107 headless (Playwright) su Linux; IT ed EN |
| Pacchetto | Output di `node scripts/package-site.mjs`, 33 file (4 152 955 byte) |
| Limite | Foto dei modelli da siti esterni non raggiungibili dall'ambiente di prova; nessun messaggio inviato |

### 4.11 Esecuzione 14

| Voce | Valore |
|---|---|
| Esecuzione | 14 · 16/12/2026 · schede TL-39 (#119) e TL-40 (#121) |
| Codice | `main` al commit `e5cd61c` (merge della scheda) |
| Test automatici | `npm test` e `deno test --allow-read tests/`: 132 test, 132 passati; `npm run check` superato |
| Browser | Chromium 158.0.8127.107 headless (Playwright) su Linux; IT ed EN |
| Pacchetto | Output di `node scripts/package-site.mjs`, 37 file (4 707 634 byte) |
| Limite | Commons e altri siti di foto non raggiungibili dall'ambiente di prova: la prova delle foto scelte è nel browser del PM |

### 4.12 Esecuzione 15

| Voce | Valore |
|---|---|
| Esecuzione | 15 · 16/12/2026 · scheda TL-41 (#123) |
| Codice | `main` al commit `a65dca9` (merge della scheda) |
| Test automatici | `npm test` e `deno test --allow-read tests/`: 133 test, 133 passati; `npm run check` superato |
| Browser | Chromium 158.0.8127.107 headless (Playwright) su Linux; IT ed EN |
| Pacchetto | Output di `node scripts/package-site.mjs`, 37 file (4 708 091 byte) |
| Limite | Foto dei modelli da siti esterni non raggiungibili dall'ambiente di prova |

### 4.13 Esecuzione 16

| Voce | Valore |
|---|---|
| Esecuzione | 16 · 17/12/2026 · scheda TL-42 (#126) |
| Codice | `main` al commit `b24d37a` (merge della scheda) |
| Test automatici | `npm test` e `deno test --allow-read tests/`: 137 test, 137 passati; `npm run check` superato |
| Browser | Chromium 158.0.8127.107 headless (Playwright) su Linux; IT ed EN |
| Pacchetto | Output di `node scripts/package-site.mjs`, 44 file (4 739 763 byte) |
| Limite | Installazione reale su Android, iPhone e computer non provata; il browser integrato non registra service worker |

### 4.14 Esecuzione 17

| Voce | Valore |
|---|---|
| Esecuzione | 17 · 17/12/2026 · scheda TL-43 (#128) |
| Codice | `main` al commit `240e7c0` (merge della scheda) |
| Test automatici | `npm test` e `deno test --allow-read tests/`: 138 test, 138 passati; `npm run check` superato |
| Browser | Chromium 158.0.8127.107 headless (Playwright) su Linux; IT ed EN |
| Pacchetto | Output di `node scripts/package-site.mjs`, 44 file (4 758 155 byte) |
| Limite | Contenuto giuridico della politica non verificato da un legale |

### 4.15 Esecuzione 18

| Voce | Valore |
|---|---|
| Esecuzione | 18 · 17/12/2026 · scheda TL-44 (#130) |
| Codice | `main` al commit `f9c008c` (merge della scheda) |
| Test automatici | `npm test` e `deno test --allow-read tests/`: 139 test, 139 passati; `npm run check` superato |
| Browser | Chromium 158.0.8127.107 headless (Playwright) su Linux; IT ed EN |
| Pacchetto | Output di `node scripts/package-site.mjs`, 44 file (4 775 771 byte) |
| Limite | Lettura con screen reader reale non provata |

### 4.16 Esecuzione 19

| Voce | Valore |
|---|---|
| Esecuzione | 19 · 17/12/2026 · scheda TL-45 (#132) |
| Codice | `main` al commit `4e60a3d` (merge della scheda) |
| Test automatici | `npm test` e `deno test --allow-read tests/`: 140 test, 140 passati; `npm run check` superato |
| Browser | Chromium 158.0.8127.107 headless (Playwright) su Linux; IT ed EN |
| Pacchetto | Output di `node scripts/package-site.mjs`, 44 file (4 775 973 byte) |
| Limite | Safari e telefono reale non provati |

## 5. Test Incident Report

| ID | Test case | Descrizione | Stato |
|---|---|---|---|
| — | — | Nessun incidente nelle esecuzioni 1…19: tutti i test eseguiti hanno dato l'esito atteso. | — |

I casi parziali o non eseguiti non sono incidenti: sono elencati nel [TIRT](TIRT.md) con il limite.
