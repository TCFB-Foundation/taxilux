# TIRT · Log dei risultati dei test

| Campo | Valore |
|---|---|
| Riferimento | TL-TIRT-ver1.3.0 |
| Documento | Test Incident Report Tracker (log) |
| Progetto | TaxiLux Torino |
| Versione | 1.3.0 |
| Data | 15/12/2026 |
| Destinatario | Referente TaxiLux |
| Presentato da | Denis7Kom (DK) |
| Approvato da | Taxilux Torino (TT) |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| 15/12/2026 | 1.0.0 | Prima esecuzione registrata (TL-D5). | Denis7Kom (DK) |
| 15/12/2026 | 1.1.0 | Esecuzione 2 (TL-06). | Denis7Kom (DK) |
| 15/12/2026 | 1.2.0 | Esecuzione 3 sul sito pubblico (TL-07). | Denis7Kom (DK) |
| 15/12/2026 | 1.2.1 | Ruolo di DK aggiornato secondo il Team Contract firmato. | Denis7Kom (DK) |
| 15/12/2026 | 1.3.0 | Esecuzione 4: revisione dei testi (TL-07). | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Scrum Master, Sviluppatore | DK | GitHub: Denis7Kom |
| Taxilux Torino | Product Owner | TT | taxilux@gmail.com |
| GodFobos | Scrum Master, Sviluppatore, Revisore | GF | GitHub: GodFobos |
| OnImInI-Aizen | Sviluppatore | OA | GitHub: OnImInI-Aizen |

## Sommario

- [1. Come leggere il log](#1-come-leggere-il-log)
- [2. Esecuzione 1 · 15/12/2026 · commit `eab9220`](#2-esecuzione-1--15122026--commit-eab9220)
- [3. Esecuzione 2 · 15/12/2026 · commit bdd39a0](#3-esecuzione-2--15122026--commit-bdd39a0)
- [4. Esecuzione 3 · 15/12/2026 · sito pubblico](#4-esecuzione-3--15122026--sito-pubblico)
- [5. Esecuzione 4 · 15/12/2026 · revisione dei testi](#5-esecuzione-4--15122026--revisione-dei-testi)
- [6. Riepilogo](#6-riepilogo)

## 1. Come leggere il log

Una riga per test case per esecuzione. **PASS** esito atteso osservato. **PARZIALE** verificata solo una parte dell'oracolo. **NOT RUN** non eseguito. Per l'ambiente e il commit vedi [TIR](TIR.md).

Tester: Claude (agente AI), sessione richiesta da Denis7Kom (DK).

## 2. Esecuzione 1 · 15/12/2026 · commit `eab9220`

| Test case | Test Incident ID | Tester | Data | Esito | Evidenza e limite |
|---|---|---|---|---|---|
| TC-TL-01 | — | Claude | 15/12/2026 | PASS | IT ed EN a 390 px: Torino e Milano, 24/7, sezioni servizi, flotta, tariffe, contatti presenti. Parità strutturale dai test automatici. |
| TC-TL-02 | — | Claude | 15/12/2026 | PASS | Sotto `/taxilux/`: EN → `lang="en"`, IT → `lang="it"`, apertura diretta di `/en/`; nessuna risorsa locale con errore. |
| TC-TL-03 | — | Claude | 15/12/2026 | PASS | Collegamenti `tel:+393509234138`, `wa.me/393509234138`, `mailto:taxilux@gmail.com` ispezionati. Le app non sono state aperte. |
| TC-TL-04 | — | Claude | 15/12/2026 | PASS | Conteggi Van 6, Tutti 29, Signature 5, Business 8, SUV 10 in IT ed EN; email della scheda Sprinter con il modello (verificata in IT; l'inglese è coperto da `tests/booking.test.mjs`). |
| TC-TL-05 | — | Claude | 15/12/2026 | PASS | Sei importi 100, 277, 335, 335, 352, 481 uguali all'elenco del RAD in IT ed EN; €65,48/€65.48 e saldo €34,52/€34.52; pedaggi presenti. |
| TC-TL-06 | — | Claude | 15/12/2026 | PARZIALE | Presenti attesa di due ore, cancellazione di un'ora e assenza di tariffa extra nel testo; lo scenario 14:30 non è stato valutato da una persona. |
| TC-TL-07 | — | Claude | 15/12/2026 | PARZIALE | Solo Sprinter e Crafter con «Veicolo accessibile in sedia a rotelle», tre modelli con «Capienza da confermare con l’operatore». Le fonti tecniche non sono state aperte (rete non raggiungibile). |
| TC-TL-08 | — | Claude | 15/12/2026 | PARZIALE | 69 elementi raggiunti con Tab in IT e in EN, tutti con contorno pieno di almeno 2 px; navigazione, lingua, filtri e contatti raggiunti; con movimento ridotto nessuna transizione attiva. L'ordine di lettura segue il DOM, non valutato da una persona; nessun lettore di schermo. |
| TC-TL-09 | — | Claude | 15/12/2026 | PARZIALE | Nessun overflow orizzontale a 320, 390, 768 e 1440 px in IT ed EN. La leggibilità non è stata misurata. |
| TC-TL-10 | — | Claude | 15/12/2026 | PASS | Con risposte simulate: 29 foto caricate se tutto va bene; con primarie fallite 4 riserve caricate e 25 schede senza foto; con tutto fallito 29 foto nascoste. Ogni URL richiesto una sola volta, collegamenti presenti. Il caso FOT5 è coperto da `tests/images.test.mjs`. |
| TC-TL-11 | — | — | — | NOT RUN | Nessun URL di produzione verificato. |
| TC-TL-12 | — | Claude | 15/12/2026 | PASS | `tests/booking.test.mjs` (51 test del progetto passati): accenti, `&`, apostrofi, righe multiple, tentativi di iniezione. |
| TC-TL-13 | — | — | — | NOT RUN | Nessuna misura di prestazioni. |
| TC-TL-14 | — | Claude | 15/12/2026 | PARZIALE | Nessuno script esterno, modulo o iframe; `noindex` presente. Revisione dei testi con il referente non eseguita. |
| TC-TL-15 | — | Claude | 15/12/2026 | PASS | `tests/booking.test.mjs`: canale sconosciuto → `null`. |
| TC-TL-16 | — | Claude | 15/12/2026 | PASS | `tests/booking.test.mjs`: lingua `fr` → italiano. |
| TC-TL-17 | — | Claude | 15/12/2026 | PASS | `.tariffs-action` con «Partenza: Aeroporto di Torino» e «Pickup: Turin Airport». |

## 3. Esecuzione 2 · 15/12/2026 · commit `bdd39a0`

Solo i casi rieseguiti nella scheda TL-06. Ambiente nel [TIR](TIR.md), misure nel [Test Report](TEST_REPORT.md), sezione 7.

| Test case | Test Incident ID | Tester | Data | Esito | Evidenza e limite |
|---|---|---|---|---|---|
| TC-TL-03 | — | Claude | 15/12/2026 | PASS | Regressione dei contatti in IT ed EN. |
| TC-TL-04 | — | Claude | 15/12/2026 | PASS | 29 schede; **Invio** su «Van» mostra 6 schede. |
| TC-TL-05 | — | Claude | 15/12/2026 | PASS | Sei importi invariati in IT ed EN. |
| TC-TL-08 | — | Claude | 15/12/2026 | PASS | 57 fermate in ordine DOM, contorno ≥ 2 px ovunque, movimento ridotto senza transizioni. Nessun lettore di schermo. |
| TC-TL-09 | — | Claude | 15/12/2026 | PASS | Nessun overflow alle quattro larghezze; contrasto minimo 8,70:1; bersagli conformi per spaziatura. |
| TC-TL-13 | — | Claude | 15/12/2026 | PASS | Laboratorio: LCP 1 904 ms, CLS 0, interazione 32–40 ms. Nessun dato di campo. |
| TC-TL-14 | — | Claude | 15/12/2026 | PARZIALE | Nessuno script esterno, modulo, iframe o analytics. Revisione del referente in TL-07. |

## 4. Esecuzione 3 · 15/12/2026 · sito pubblico

| Test case | Test Incident ID | Tester | Data | Esito | Evidenza e limite |
|---|---|---|---|---|---|
| TC-TL-02 | — | Claude | 15/12/2026 | PASS | Cambio lingua sul sito pubblico. |
| TC-TL-11 | — | Claude | 15/12/2026 | PASS | Pagine e risorse 200 su HTTPS, foto del catalogo caricate, canali corretti. Dettaglio nel Test Report, sezione 8. |

## 5. Esecuzione 4 · 15/12/2026 · revisione dei testi

| Test case | Test Incident ID | Tester | Data | Esito | Evidenza e limite |
|---|---|---|---|---|---|
| TC-TL-06 | — | Denis7Kom (DK) | 15/12/2026 | PASS | Testi di attesa e cancellazione rivisti sul sito pubblico. |
| TC-TL-14 | — | Denis7Kom (DK) | 15/12/2026 | PASS | Testi IT ed EN rivisti; parte automatica superata nell'esecuzione 2. |

TC-TL-07 resta PARZIALE: le fonti tecniche dei mezzi non sono state riaperte.

## 6. Riepilogo

| Esecuzione | Test passati | Test parziali | Non eseguiti | Incidenti |
|---|---|---|---|---|
| 1 | 10 | 5 | 2 | 0 |
| 2 (stato aggiornato dei 17 casi) | 13 | 3 | 1 | 0 |
| 3 (stato aggiornato dei 17 casi) | 14 | 3 | 0 | 0 |
| 4 (stato aggiornato dei 17 casi) | 16 | 1 | 0 | 0 |

**Esecuzione accettata:** sì, dal Project Manager il 15/12/2026, con TC-TL-07 parziale (fonti tecniche dei mezzi non riaperte).
