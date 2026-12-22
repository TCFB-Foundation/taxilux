# TSR · Test Summary Report

| Campo | Valore |
|---|---|
| Riferimento | TL-TSR-ver1.22.4 |
| Documento | Test Summary Report |
| Progetto | TaxiLux Torino |
| Versione | 1.22.4 |
| Data | 15/12/2026 |
| Destinatario | Referente TaxiLux |
| Presentato da | Denis7Kom (DK) |
| Approvato da | Taxilux Torino (TT) |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| 15/12/2026 | 1.0.0 | Prima sintesi: esecuzione 1 al commit eab9220 (TL-D5). | Denis7Kom (DK) |
| 15/12/2026 | 1.1.0 | Esecuzione 2: TC-TL-08, 09, 13 superati (TL-06). | Denis7Kom (DK) |
| 15/12/2026 | 1.2.0 | Esecuzione 3: TC-TL-11 superato sul sito pubblico (TL-07). | Denis7Kom (DK) |
| 15/12/2026 | 1.2.1 | Ruolo di DK aggiornato secondo il Team Contract firmato. | Denis7Kom (DK) |
| 15/12/2026 | 1.2.2 | Esecuzione 4 e accettazione (TL-07). | Denis7Kom (DK) |
| 16/12/2026 | 1.3.0 | Esecuzione 5 sul redesign v2 e nuovi file di test (TL-13). | Denis7Kom (DK) |
| 16/12/2026 | 1.3.1 | Esecuzione 5 accettata; TC-TL-14 PASS. | Denis7Kom (DK) |
| 16/12/2026 | 1.4.0 | Esecuzione 6 (TL-14). | Denis7Kom (DK) |
| 16/12/2026 | 1.4.1 | Esecuzione 6 accettata dal PM. | Denis7Kom (DK) |
| 16/12/2026 | 1.5.0 | Esecuzione 7 (TL-15). | Denis7Kom (DK) |
| 16/12/2026 | 1.5.1 | Esecuzione 7 accettata dal PM. | Denis7Kom (DK) |
| 16/12/2026 | 1.6.0 | Esecuzione 8. | Denis7Kom (DK) |
| 16/12/2026 | 1.6.1 | Esecuzione 8 accettata dal PM. | Denis7Kom (DK) |
| 16/12/2026 | 1.7.0 | Esecuzione 9. | Denis7Kom (DK) |
| 16/12/2026 | 1.8.0 | Esecuzione 10. | Denis7Kom (DK) |
| 16/12/2026 | 1.8.1 | Esecuzione 9 accettata dal PM. | Denis7Kom (DK) |
| 16/12/2026 | 1.8.2 | Esecuzione 10 accettata dal PM. | Denis7Kom (DK) |
| 16/12/2026 | 1.9.0 | Esecuzione 11. | Denis7Kom (DK) |
| 16/12/2026 | 1.10.0 | Esecuzione 12. | Denis7Kom (DK) |
| 16/12/2026 | 1.11.0 | Esecuzione 13. | Denis7Kom (DK) |
| 16/12/2026 | 1.11.1 | Esecuzioni 11, 12 e 13 accettate dal PM. | Denis7Kom (DK) |
| 17/12/2026 | 1.12.0 | Esecuzioni 14…19, tutte accettate; elenco completo dei file di test; 28 modelli. | Denis7Kom (DK) |
| 22/12/2026 | 1.13.0 | `request-flow.test.mjs` copre TC-TL-44 (TL-49). | Denis7Kom (DK) |
| 22/12/2026 | 1.14.0 | `pwa.test.mjs` copre TC-TL-45 (TL-50). | Denis7Kom (DK) |
| 22/12/2026 | 1.15.0 | `marquee.test.mjs` e `fleet.test.mjs` coprono TC-TL-46 (TL-51). | Denis7Kom (DK) |
| 22/12/2026 | 1.16.0 | `fleet.test.mjs` con 35 modelli (TL-52). | Denis7Kom (DK) |
| 22/12/2026 | 1.17.0 | `fleet.test.mjs` con 34 modelli (TL-53). | Denis7Kom (DK) |
| 22/12/2026 | 1.18.0 | Test di TL-54 in `pages.test.mjs` e `request-flow.test.mjs`. | Denis7Kom (DK) |
| 22/12/2026 | 1.19.0 | Test di TL-55 in `fleet.test.mjs` e `pages.test.mjs`. | Denis7Kom (DK) |
| 22/12/2026 | 1.20.0 | Test di TL-56 in `pwa.test.mjs`. | Denis7Kom (DK) |
| 22/12/2026 | 1.21.0 | Test di TL-57 in `pages.test.mjs`. | Denis7Kom (DK) |
| 22/12/2026 | 1.22.0 | Verifica completa TL-58 e test in `pages.test.mjs` e `fleet.test.mjs`. | Denis7Kom (DK) |
| 22/12/2026 | 1.22.1 | Test di TL-59 in `fleet.test.mjs`. | Denis7Kom (DK) |
| 22/12/2026 | 1.22.2 | Test di TL-60 in `pages.test.mjs`. | Denis7Kom (DK) |
| 22/12/2026 | 1.22.3 | Test di TL-61 in `pages.test.mjs`. | Denis7Kom (DK) |
| 22/12/2026 | 1.22.4 | Test di TL-62 in `pwa.test.mjs`. | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Scrum Master, Sviluppatore | DK | GitHub: Denis7Kom |
| Taxilux Torino | Product Owner | TT | taxilux@gmail.com |
| GodFobos | Scrum Master, Sviluppatore, Revisore | GF | GitHub: GodFobos |
| OnImInI-Aizen | Sviluppatore | OA | GitHub: OnImInI-Aizen |

## Sommario

- [1. Introduzione](#1-introduzione)
- [2. Relazioni con altri documenti](#2-relazioni-con-altri-documenti)
- [3. Testing unitario e di integrazione](#3-testing-unitario-e-di-integrazione)
- [4. Testing di sistema](#4-testing-di-sistema)
- [5. Limiti](#5-limiti)

## 1. Introduzione

Il TSR (Test Summary Report) riassume i test eseguiti. Riporta solo ciò che è stato eseguito, con commit, ambiente e limiti.

## 2. Relazioni con altri documenti

[TP](TP.md) (approccio), [TCS](TCS.md) (casi), [TIR](TIR.md) (ambiente e incidenti), [TIRT](TIRT.md) (log).

## 3. Testing unitario e di integrazione

**Esecuzione 5 (16/12/2026, commit `914407e`):** 75 test, 75 passati, con `npm test` e con `deno test`; la CI esegue entrambi.

**Esecuzione 6 (16/12/2026, commit `af6ef8e`):** 83 test, 83 passati, con `npm test` e con `deno test`.

**Esecuzione 7 (16/12/2026, commit `80e6b1d`):** 85 test, 85 passati, con `npm test` e con `deno test`.

**Esecuzione 8 (16/12/2026, commit `a16e8db`):** 93 test, 93 passati, con `npm test` e con `deno test`.

**Esecuzione 9 (16/12/2026, commit `bd8542d`):** 106 test, 106 passati, con `npm test` e con `deno test`.

**Esecuzione 10 (16/12/2026, commit `5702b02`):** 109 test, 109 passati, con `npm test` e con `deno test`.

**Esecuzione 11 (16/12/2026):** 114 test, 114 passati, con `npm test` e con `deno test`.

**Esecuzione 12 (16/12/2026):** 128 test, 128 passati, con `npm test` e con `deno test`.

**Esecuzione 13 (16/12/2026):** 130 test, 130 passati, con `npm test` e con `deno test`.

**Esecuzione 14 (16/12/2026, TL-40, commit `e5cd61c`):** 132 test, 132 passati, con `npm test` e con `deno test`.

**Esecuzione 15 (16/12/2026, TL-41, commit `a65dca9`):** 133 test, 133 passati, con `npm test` e con `deno test`.

**Esecuzione 16 (17/12/2026, TL-42, commit `b24d37a`):** 137 test, 137 passati, con `npm test` e con `deno test`.

**Esecuzione 17 (17/12/2026, TL-43, commit `240e7c0`):** 138 test, 138 passati, con `npm test` e con `deno test`.

**Esecuzione 18 (17/12/2026, TL-44, commit `f9c008c`):** 139 test, 139 passati, con `npm test` e con `deno test`.

**Esecuzione 19 (17/12/2026, TL-45, commit `4e60a3d`):** 140 test, 140 passati, con `npm test` e con `deno test`.

Le esecuzioni 6…13 sono rimaste a 130 test fino a TL-39 (TL-37, TL-38 e TL-39 non hanno aggiunto test).

Eseguito con `npm test` (Node v22.23.5) e con `deno test --allow-read tests/` (Deno 2.9.9) al commit `eab9220`: 51 test, 51 passati, 0 falliti, su entrambi i motori. La CI esegue `npm test` con Node 24; `deno test` non è in CI.

| File | Cosa verifica | Casi |
|---|---|---|
| `tests/fares.test.mjs` | Sei tariffe, acconto e saldo, condizioni, riga TL-R03 del RAD | TC-TL-05, TC-TL-06 |
| `tests/contacts.test.mjs` | Telefono, WhatsApp, email, nessun modulo né script esterno | TC-TL-03, TC-TL-14 |
| `tests/booking.test.mjs` | Canali, lingue, modello, caratteri speciali, iniezione | TC-TL-03, 04, 12, 15, 16 |
| `tests/fleet.test.mjs` | 34 modelli, classi, capienze, accessibilità, FLOTTA, foto PM e seconda foto | TC-TL-04, TC-TL-07, TC-TL-39 |
| `tests/images.test.mjs` | Foto primaria, riserva, fallimenti | TC-TL-10 |
| `tests/pages.test.mjs` | Parità IT/EN, ancore, script, layout, mappa, passi e pannello | TC-TL-01, TC-TL-02, TC-TL-09, TC-TL-18, TC-TL-19, TC-TL-41, TC-TL-42 |
| `tests/release.test.mjs` | Pacchetto e CI | TC-TL-02 |
| `tests/design.test.mjs` | Token, contrasti, caratteri locali, focus | TC-TL-08, TC-TL-09 |
| `tests/request-flow.test.mjs` | Passi della richiesta, modello, data, orario e passeggeri; messaggio con meta e prezzo | TC-TL-12, TC-TL-18, TC-TL-44 |
| `tests/motion.test.mjs` | Movimento con GSAP finto: apertura, linea evidenziata, taxi, tabellone, biglietto, aereo; adattatore nullo, riserva CSS, integrità di GSAP | TC-TL-20, TC-TL-21 |
| `tests/pricing.test.mjs` | Tariffe base, coefficienti di classe, 36 combinazioni meta × classe, arrotondamento in centesimi | TC-TL-05, TC-TL-36, TC-TL-37 |
| `tests/marquee.test.mjs` | Nastro della flotta: copie inert, 70 px/s, pausa con mouse, fuoco e tocco, anello ricostruito dopo il filtro | TC-TL-23, TC-TL-38 |
| `tests/cursor-glow.test.mjs` | Luce del cursore: un aggiornamento per fotogramma, spenta su tocco e con l'interruttore | TC-TL-24 |
| `tests/scroll-story.test.mjs` | Racconto a scorrimento con ScrollTrigger 3.15.1 e ingressi di sezione | TC-TL-26, TC-TL-30 |
| `tests/sky.test.mjs` | Cielo su GPU: ripiego senza WebGPU e WebGL2, costanti uguali in WGSL e GLSL | TC-TL-27 |
| `tests/trunk.test.mjs` | Bagagliaio con Rapier caricato solo vicino alla sezione, fisica, interruttore spento | TC-TL-28 |
| `tests/pwa.test.mjs` | Manifest IT ed EN, icone, un solo service worker, cache uguale al pacchetto, rete prima e senza rete; scorciatoie, schermate, riquadro e avviso | TC-TL-40, TC-TL-45 |

Struttura dei test: importazioni, inizializzazione (contesto `node:vm` o lettura delle pagine), esecuzione, nessuna pulizia. Non ci sono mock di persistenza perché il sito non ha un database. pgTAP non è applicabile.

## 4. Testing di sistema

Eseguito su Chromium 158 headless, su una copia del pacchetto di anteprima servita da `/taxilux/`, al commit `eab9220`.

| Sottosistema | Test case | Esiti |
|---|---|---|
| Presentazione | TC-TL-01, 02, 08, 09, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 30, 31, 32, 33, 34, 35, 38, 39, 40, 41, 42 | 24 PASS, 1 PARZIALE (TC-TL-27); 02, 08, 09, 20–23, 27, 28, 30–35 nell'esecuzione 11; 38 nelle esecuzioni 13…15; 39 nella 14; 40 nella 16; 41 nelle 17 e 19; 42 nella 18 |
| Catalogo | TC-TL-04, 07 | 1 PASS, 1 PARZIALE |
| Richiesta | TC-TL-03, 12, 15, 16, 17, 18 | 6 PASS (esecuzione 5) |
| Foto | TC-TL-10 | 1 PASS |
| Tariffe e condizioni | TC-TL-05, 06, 29, 36, 37 | 5 PASS (05, 29, 36, 37 nell'esecuzione 12) |
| Contenuti | TC-TL-14 | 1 PASS (testi del redesign approvati da DK il 16/12/2026) |
| Rilascio e prestazioni | TC-TL-11, 13 | 2 PASS (esecuzione 5, 11 sul sito pubblico) |

| Esecuzione | Fallimenti | Successi | Parziali | Non eseguiti |
|---|---|---|---|---|
| 1 | 0 | 10 | 5 | 2 |
| 2 (stato aggiornato) | 0 | 13 | 3 | 1 |
| 3 (stato aggiornato) | 0 | 14 | 3 | 0 |
| 4 (stato aggiornato) | 0 | 16 | 1 | 0 |
| 5 (stato aggiornato, 20 casi) | 0 | 19 | 1 | 0 |
| 6 (stato aggiornato, 21 casi) | 0 | 20 | 1 | 0 |
| 7 (stato aggiornato, 22 casi) | 0 | 21 | 1 | 0 |
| 8 (stato aggiornato, 24 casi) | 0 | 23 | 1 | 0 |
| 9 (stato aggiornato, 28 casi) | 0 | 27 | 1 | 0 |
| 10 (stato aggiornato, 31 casi) | 0 | 29 | 2 | 0 |
| 11 (stato aggiornato, 35 casi) | 0 | 33 | 2 | 0 |
| 12 (stato aggiornato, 37 casi) | 0 | 35 | 2 | 0 |
| 13 (stato aggiornato, 38 casi) | 0 | 36 | 2 | 0 |
| 14 (stato aggiornato, 39 casi) | 0 | 37 | 2 | 0 |
| 15 (stato aggiornato, 39 casi) | 0 | 37 | 2 | 0 |
| 16 (stato aggiornato, 40 casi) | 0 | 38 | 2 | 0 |
| 17 (stato aggiornato, 41 casi) | 0 | 39 | 2 | 0 |
| 18 (stato aggiornato, 42 casi) | 0 | 40 | 2 | 0 |
| 19 (stato aggiornato, 42 casi) | 0 | 40 | 2 | 0 |

Dopo l'esecuzione 4: 16 PASS e 1 PARZIALE (TC-TL-07, fonti tecniche dei mezzi non riaperte). I testi sono stati rivisti da Denis7Kom (DK). Esecuzione accettata dal Project Manager. Nessun incidente.

Dopo l'esecuzione 5 (redesign v2, 20 casi): 19 PASS e 1 PARZIALE (TC-TL-07, fonti tecniche dei mezzi non riaperte). Testi del redesign approvati da Denis7Kom (DK). Esecuzione accettata dal Project Manager il 16/12/2026. Nessun incidente.

Dopo l'esecuzione 6 (animazioni TL-14, 21 casi): 20 PASS e 1 PARZIALE (TC-TL-07). Nessun incidente. Esecuzione accettata dal Project Manager il 16/12/2026.

Dopo l'esecuzione 7 (pulsante «Riduci movimento» TL-15, 22 casi): 21 PASS e 1 PARZIALE (TC-TL-07). Nessun incidente. Esecuzione accettata dal Project Manager il 16/12/2026.

Dopo l'esecuzione 8 (levetta, nastro della flotta e luce del cursore TL-16…TL-18, 24 casi): 23 PASS e 1 PARZIALE (TC-TL-07). Nessun incidente. Esecuzione accettata dal Project Manager il 16/12/2026.

Dopo l'esecuzione 19 (piè di pagina centrato TL-45, 42 casi): 40 PASS e 2 PARZIALE (TC-TL-07, fonti tecniche dei mezzi non riaperte; TC-TL-27, una misura LCP su 18 a 808 ms). Nessun incidente. Tutte le esecuzioni, fino alla 19, sono state accettate dal Project Manager il 17/12/2026 ([TIRT](TIRT.md) §21).

### Verifica completa TL-58 (22/12/2026)

Script esterni al repository, su IT ed EN. Stato: in attesa di accettazione del Project Manager.

| Ambito | Copertura | Esito |
|---|---|---|
| Funzioni (Chromium, telefono e computer) | 36 combinazioni di tratta e classe, 30 calcoli, 34 schede, filtri, date, menu, lingua, animazioni, avviso senza rete | Nessun errore |
| Motore di Safari (WebKitGTK 2.52.6, 447 e 1440 px) | 36 richieste, 34 schede, menu, date, domande | Nessun errore |
| Disposizione | 18 larghezze da 280 a 1920 px | Nessuno scorrimento orizzontale |
| Accessibilità (axe, WCAG 2.2 AA) | Home, richiesta, dettagli, menu, politica a 390 e 1440 px | 0 violazioni dopo tre correzioni |

Corretti in TL-58: nome accessibile del cambio lingua, righe a scorrimento da tastiera, barra fuori dai punti di riferimento, salto della testata al caricamento. Il contrasto sopra foto e sfumature non è misurabile da axe. Non provati iPhone, Android reali e Firefox.

## 5. Limiti

- Le foto esterne non sono raggiungibili dall'ambiente: TC-TL-10 usa risposte simulate e non prova i siti reali.
- L'animazione è verificata leggendo `stroke-dashoffset` in istanti fissi, non osservata da una persona.
- Lo script di sistema non è nel repository: la prova non è ripetibile con un solo comando.
- Nessun lettore di schermo, nessun telefono reale.
- Le prestazioni sono misure di laboratorio con rete e CPU simulate; non ci sono dati di campo.

Dopo l'esecuzione 9 (pagina più lunga, racconto a scorrimento, cielo su GPU e bagagliaio con la fisica TL-19…TL-22, 28 casi): 27 PASS e 1 PARZIALE (TC-TL-07). Nessun incidente. Esecuzione accettata dal Project Manager il 16/12/2026.

Dopo l'esecuzione 10 (cartelli, classi di servizio, «Prima di partire», ingressi di sezione e testi senza sovrapposizioni TL-23…TL-27, 31 casi): 29 PASS e 2 PARZIALE (TC-TL-07; TC-TL-27 per una misura LCP a 808 ms su 18). Nessun incidente. Esecuzione accettata dal Project Manager il 16/12/2026.

Dopo l'esecuzione 11 (lingua, «Chiama», percorso delle città e scorrimento orizzontale TL-30…TL-33, 35 casi): 33 PASS e 2 PARZIALE (TC-TL-07; TC-TL-27 per 10 misure LCP su 36 oltre 800 ms). Nessun incidente. Esecuzione accettata dal Project Manager il 16/12/2026.

Dopo l'esecuzione 12 (catalogo TL-34 e tariffe per classe TL-35, 37 casi): 35 PASS e 2 PARZIALE (TC-TL-07; TC-TL-27 per 12 misure LCP su 18 oltre 800 ms). Nessun incidente. Esecuzione accettata dal Project Manager il 16/12/2026.

Dopo l'esecuzione 13 (rimessa notturna TL-36, 38 casi): 36 PASS e 2 PARZIALE (TC-TL-07, TC-TL-27). Nessun incidente. Esecuzione accettata dal Project Manager il 16/12/2026.
