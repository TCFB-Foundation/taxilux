# TP · Piano di test

| Campo | Valore |
|---|---|
| Riferimento | TL-TP-ver1.5.30 |
| Documento | Test Plan |
| Progetto | TaxiLux Torino |
| Versione | 1.5.30 |
| Data | 15/12/2026 |
| Destinatario | Referente TaxiLux |
| Presentato da | Denis7Kom (DK) |
| Approvato da | Taxilux Torino (TT) |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| 15/12/2026 | 1.0.0 | Revisione precedente 1.0 (Piano di verifica della baseline e delle iterazioni successive). | Denis7Kom (DK) |
| 15/12/2026 | 1.1.0 | Intestazione, Revision History, team e Sommario secondo lo standard di documento (TL-D2). | Denis7Kom (DK) |
| 15/12/2026 | 1.1.1 | Team members aggiornato. | Denis7Kom (DK) |
| 15/12/2026 | 1.2.0 | Approccio per livelli reali (unità, integrazione, sistema), category partition di §11 e nuovi casi TC-TL-15…17 (TL-D5). | Denis7Kom (DK) |
| 15/12/2026 | 1.2.1 | La CI esegue anche `deno test`. (TL-CI2). | Denis7Kom (DK) |
| 15/12/2026 | 1.2.2 | Ruolo di DK aggiornato secondo il Team Contract firmato. | Denis7Kom (DK) |
| 16/12/2026 | 1.3.0 | Redesign v2: features richiesta e movimento, categorie DST, §11.4 passi della richiesta, §11.5 movimento, TC-TL-19 (TL-13). | Denis7Kom (DK) |
| 16/12/2026 | 1.4.0 | Categoria AZM e TC-TL-21 per le animazioni in risposta (TL-14). | Denis7Kom (DK) |
| 16/12/2026 | 1.5.0 | PRF2 pulsante, PRF3 preferenza di sistema ignorata, TC-TL-22 (TL-15). | Denis7Kom (DK) |
| 16/12/2026 | 1.5.1 | PRF2 con l'interruttore «Animazioni» (TL-16). | Denis7Kom (DK) |
| 16/12/2026 | 1.5.2 | TC-TL-23 (TL-17). | Denis7Kom (DK) |
| 16/12/2026 | 1.5.3 | TC-TL-24 (TL-18). | Denis7Kom (DK) |
| 16/12/2026 | 1.5.4 | TC-TL-25 (TL-19). | Denis7Kom (DK) |
| 16/12/2026 | 1.5.5 | TC-TL-26 (TL-20). | Denis7Kom (DK) |
| 16/12/2026 | 1.5.6 | TC-TL-27 (TL-21). | Denis7Kom (DK) |
| 16/12/2026 | 1.5.7 | TC-TL-28 (TL-22). | Denis7Kom (DK) |
| 16/12/2026 | 1.5.8 | Classi del PM (TL-24). | Denis7Kom (DK) |
| 16/12/2026 | 1.5.9 | TC-TL-29 (TL-25). | Denis7Kom (DK) |
| 16/12/2026 | 1.5.10 | TC-TL-30 (TL-26). | Denis7Kom (DK) |
| 16/12/2026 | 1.5.11 | TC-TL-31 (TL-27). | Denis7Kom (DK) |
| 16/12/2026 | 1.5.12 | TC-TL-32 (TL-30). | Denis7Kom (DK) |
| 16/12/2026 | 1.5.13 | TC-TL-33 (TL-31). | Denis7Kom (DK) |
| 16/12/2026 | 1.5.14 | TC-TL-34 (TL-32). | Denis7Kom (DK) |
| 16/12/2026 | 1.5.15 | TC-TL-35 (TL-33). | Denis7Kom (DK) |
| 16/12/2026 | 1.5.16 | TC-TL-36 (TL-35). | Denis7Kom (DK) |
| 16/12/2026 | 1.5.17 | TC-TL-37 (TL-35). | Denis7Kom (DK) |
| 16/12/2026 | 1.5.18 | TC-TL-38 (TL-36). | Denis7Kom (DK) |
| 16/12/2026 | 1.5.19 | TC-TL-39 (TL-40). | Denis7Kom (DK) |
| 16/12/2026 | 1.5.20 | TC-TL-40 (TL-42). | Denis7Kom (DK) |
| 16/12/2026 | 1.5.21 | TC-TL-41 (TL-43). | Denis7Kom (DK) |
| 16/12/2026 | 1.5.22 | TC-TL-42 (TL-44). | Denis7Kom (DK) |
| 21/12/2026 | 1.5.23 | TC-TL-43 (TL-47). | Denis7Kom (DK) |
| 22/12/2026 | 1.5.24 | Frame di TC-TL-44 (TL-49). | Denis7Kom (DK) |
| 22/12/2026 | 1.5.25 | TC-TL-45 (TL-50). | Denis7Kom (DK) |
| 22/12/2026 | 1.5.26 | TC-TL-46 (TL-51). | Denis7Kom (DK) |
| 22/12/2026 | 1.5.27 | TC-TL-47 (TL-54). | Denis7Kom (DK) |
| 22/12/2026 | 1.5.28 | TC-TL-48 (TL-55). | Denis7Kom (DK) |
| 22/12/2026 | 1.5.29 | TC-TL-49 (TL-56). | Denis7Kom (DK) |
| 22/12/2026 | 1.5.30 | TC-TL-50 (TL-57). | Denis7Kom (DK) |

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
- [3. Panoramica e ambito](#3-panoramica-e-ambito)
- [4. Features e classi di equivalenza](#4-features-e-classi-di-equivalenza)
- [5. Criteri pass/fail](#5-criteri-passfail)
- [6. Approccio](#6-approccio)
- [7. Sospensione e ripristino](#7-sospensione-e-ripristino)
- [8. Deliverable](#8-deliverable)
- [9. Materiale e ambiente](#9-materiale-e-ambiente)
- [10. Responsabilità e criteri di uscita](#10-responsabilità-e-criteri-di-uscita)
- [11. Test cases](#11-test-cases)

## 1. Introduzione

Verificare il sito come strumento di consultazione e inizio contatto. Il test di sito si conclude all'apertura del canale. L'eventuale verifica operativa di una prenotazione avviene separatamente con l'operatore e un dato di prova concordato.

## 2. Relazioni con altri documenti

Il [RAD](../RAD.md) definisce l'atteso, il [SDD](../SDD.md) divide i componenti, il [DPD](../DPD.md) separa costruzione messaggi e gestione foto. La [matrice](../MATRICE_TRACCIABILITA.md) identifica la copertura progettata. Il [Test Report](TEST_REPORT.md) registra quella effettiva senza inferirla dal progetto.

## 3. Panoramica e ambito

| In verifica | Fuori dal controllo automatico del sito |
|---|---|
| Navigazione IT/EN, mappa e tabellone delle tariffe, richiesta in tre passi, movimento, catalogo, foto e fallback, condizioni, contatti, accessibilità, pubblicazione. | Disponibilità operativa dei veicoli, consegna dei messaggi, servizio del provider, direttive di incasso e reale esecuzione della corsa. |

## 4. Features e classi di equivalenza

| Categoria | Scelte | Relazioni |
|---|---|---|
| Lingua | IT predefinita, EN, apertura diretta | La lingua del documento e del messaggio concordano. |
| Modello | Nessuna scelta, modello noto, configurazione incerta | La richiesta non inventa il modello o la capienza. |
| Tariffa | Percorso elencato, altra destinazione | Solo il percorso pubblicato ha prezzo fisso. |
| Attesa | Entro due ore, oltre due ore | Attesa misurata dopo arrivo effettivo. Non si aggiunge una tariffa dopo il limite. |
| Foto | Primaria valida, riserva valida, tutte indisponibili | La scheda non cambia altezza né perde l'azione quando la foto manca. |
| Canale | Telefono, WhatsApp, email, non disponibile | Il canale alternativo rimane raggiungibile. |
| Interfaccia | 320, 390, 768, 1440 px, tastiera, interruttore «Animazioni» | Scorrimento, focus e regole ridotte verificati a parte. |
| Richiesta in tre passi | Meta, Auto, Invio, Indietro, Annulla | Il passo successivo richiede quello precedente; il prezzo nel messaggio è solo quello pubblicato. |
| Movimento | Consentito, ridotto, senza GSAP, mappa nascosta, senza JavaScript | Un solo disegno ≤ 3 s; in ogni altro caso pagina statica e completa. |

## 5. Criteri pass/fail

**PASS** se tutte le asserzioni del caso risultano osservate. **FAIL** se almeno un esito atteso è smentito. **BLOCKED** se manca l'ambiente o un dato indispensabile. **NOT RUN** se il caso non è stato eseguito. **PARZIALE** indica che è stata verificata solo una parte del caso e non vale come PASS. Ogni difetto contiene input, commit, ambiente, atteso, osservato e riproduzione.

## 6. Approccio

I test sono progettati dal sistema verso le unità e si eseguono in ordine inverso: prima le unità, poi l'integrazione, infine il sistema.

### 6.1 Test di sistema

| Tipo | Come | Stato |
|---|---|---|
| Funzionale | Casi del [TCS](TCS.md) in un browser (Chromium headless) su una copia del pacchetto di anteprima servita da una sottocartella. Entrambe le lingue, larghezze 320, 390, 768 e 1440 px, tastiera, movimento ridotto, foto non disponibili. | Eseguito in parte: vedi [TSR](TSR.md) |
| Prestazioni | Misura di laboratorio prima del rilascio (TC-TL-13). I dati di campo restano non disponibili finché non osservati. | Non eseguito |
| Pilot | Una persona prova a trovare un taxi, la tariffa e il mezzo accessibile da desktop e mobile. | Non eseguito |
| Accettazione | Il referente rivede contenuti e condizioni (TC-TL-14). | Non eseguito |
| Installazione | URL HTTPS e risorse senza sessione sul sito pubblicato (TC-TL-11). | Non eseguito |

Il contrasto, il focus e i nomi accessibili si verificano secondo WCAG 2.2 AA come obiettivo, con controlli manuali oltre a quelli automatici.

### 6.2 Test di integrazione

`tests/pages.test.mjs` e `tests/release.test.mjs` verificano insieme pagine, script e pacchetto: parità IT/EN, ancore, percorsi relativi, ordine e `defer` degli script, risorse locali incluse nel pacchetto. `scripts/check-site.mjs`, `scripts/check-booking.mjs` e `scripts/check-images.mjs` sono controlli di CI sullo stesso percorso filtro → modello → contatto.

### 6.3 Test di unità

I test usano `node:test` e `node:assert/strict`, senza dipendenze, e si eseguono con `npm test` (Node) e `deno test --allow-read tests/`; la CI esegue entrambi. Struttura di ogni file: importazioni da `tests/helpers.mjs`, inizializzazione (i file `fleet.js`, `booking.js`, `images.js`, `request-flow.js` e `motion.js` sono eseguiti in un contesto isolato con `node:vm`; la pagina è letta come testo), esecuzione delle asserzioni, nessuna pulizia perché non c'è stato condiviso. Il Proxy delle foto è provato con un nodo immagine simulato; il movimento con un GSAP finto che registra le chiamate. Il contenuto dei file è in [TSR](TSR.md).

pgTAP non è applicabile: il sito non ha un database. Non si scrivono test per ciò che non esiste.

## 7. Sospensione e ripristino

Sospendere la verifica di rilascio se esiste un prezzo errato, un canale con destinatario sbagliato, un problema di accessibilità che impedisce la richiesta o un ambiente incompleto. Ripristinare con commit identificato, ripetizione del caso e regressione dei percorsi connessi. Un'immagine esterna non disponibile può essere verificata come caso negativo controllato senza bloccare gli altri test.

## 8. Deliverable

TCS, [TIR](TIR.md), [TIRT](TIRT.md), [TSR](TSR.md), [Test Report](TEST_REPORT.md), matrice e issue di regressione ove necessarie. Conservare output sintetici e schermate prive di dati personali. Il report identifica cosa è stato realmente eseguito.

## 9. Materiale e ambiente

Browser desktop e simulazione viewport, almeno un telefono reale in pilot se disponibile, URL di anteprima e produzione, fixture sintetiche di viaggio e schede dei veicoli per il controllo di capienza. Non usare dati di clienti nei test.

## 10. Responsabilità e criteri di uscita

Chi implementa esegue i controlli locali. Il referente verifica le affermazioni pubbliche, il servizio e l'accettazione. Prima del rilascio devono essere eseguiti tutti i casi applicabili e risolti i blocchi di pubblicazione.

## 11. Test cases

Il metodo è la category partition. Per ogni funzione con input si elencano i parametri, le categorie e le scelte. Tag: `[error]` scelta non valida, `[property X]` scelta che abilita altre, `[single]` scelta provata una sola volta. Ogni test case successivo rende valide tutte le scelte precedenti e rompe la successiva; l'ultimo è il caso di successo. Le funzioni senza input hanno frame «—». Il dettaglio operativo dei casi è nel [TCS](TCS.md); [la matrice](../MATRICE_TRACCIABILITA.md) mostra quali requisiti e schede copre ciascuno.

### 11.1 Richiesta di contatto · `bookingLinks.build(canale, { locale, model, pickup, destination, price })`

| Parametro | Categoria | Scelte |
|---|---|---|
| Canale | Valore | CNL1 telefono `[property CNL_OK]` · CNL2 WhatsApp `[property CNL_OK]` · CNL3 email `[property CNL_OK]` · CNL4 canale sconosciuto `[error]` |
| Lingua | Valore | LNG1 `it` `[property LNG_OK]` · LNG2 `en` `[property LNG_OK]` · LNG3 lingua sconosciuta (si usa l'italiano) `[single]` |
| Modello | Contenuto | MOD1 vuoto `[property MOD_OK]` · MOD2 nome noto, es. Mercedes-Benz Sprinter `[property MOD_OK]` · MOD3 con spazi esterni `[single]` · MOD4 con accento, `&`, apostrofo e riga multipla `[property MOD_OK]` |
| Partenza | Contenuto | PRT1 vuota `[property PRT_OK]` · PRT2 «Aeroporto di Torino» / «Turin Airport» `[property PRT_OK]` |
| Meta | Contenuto | DST1 vuota `[property DST_OK]` · DST2 meta e prezzo pubblicato, es. Sestriere €335 `[property DST_OK]` · DST3 prezzo non pubblicato, es. «€9 & x» (scartato) `[single]` |

| Test case | Test frame | Esito |
|---|---|---|
| TC-TL-15 | CNL4 | null, nessun collegamento |
| TC-TL-03 | CNL1 LNG1 MOD1 PRT1 · CNL2 LNG1 MOD1 PRT1 · CNL3 LNG1 MOD1 PRT1 | tre collegamenti con destinatario TaxiLux |
| TC-TL-16 | CNL3 LNG3 MOD1 PRT1 | messaggio in italiano |
| TC-TL-04 | CNL3 LNG1 MOD2 PRT1 | oggetto e corpo con il modello |
| TC-TL-17 | CNL3 LNG1 MOD1 PRT2 · CNL3 LNG2 MOD1 PRT2 | partenza compilata nelle due lingue |
| TC-TL-12 | CNL2 LNG2 MOD4 PRT1 · CNL3 LNG1 MOD4 PRT1 · CNL3 LNG1 MOD3 PRT1 | caratteri preservati dopo decodifica, nessun parametro in più |
| TC-TL-18 | CNL2 LNG1 MOD2 PRT2 DST2 · CNL3 LNG1 MOD2 PRT2 DST2 · CNL2 LNG2 MOD2 PRT2 DST2 · CNL2 LNG1 MOD1 PRT1 DST3 | meta, prezzo, partenza e classe nel messaggio; prezzo non pubblicato scartato |

Le scelte DST1 corrispondono a tutti i casi precedenti, che non indicano la meta.

### 11.2 Filtro per classe · `selectClass(categoria)`

| Parametro | Categoria | Scelte |
|---|---|---|
| Classe | Valore | FLT1 Tutti (29) · FLT2 First Class (5) · FLT3 Business Class (6) · FLT4 Comfort Class (10) · FLT5 Lounge Class (6) · FLT6 Special One (2) |

| Test case | Test frame | Esito |
|---|---|---|
| TC-TL-04 | FLT5, poi FLT1 · FLT2 · FLT3 · FLT4 | conteggi 6, 29, 5, 8, 10 e testo «n modelli» |

### 11.3 Foto di una scheda · `mountFleetImage(immagine, primaria, riserva, credito)`

| Parametro | Categoria | Scelte |
|---|---|---|
| Esito della foto | Sorgenti | FOT1 primaria valida `[property FOT_OK]` · FOT2 primaria fallita e riserva valida `[property FOT_OK]` · FOT3 primaria e riserva fallite `[error]` · FOT4 primaria fallita senza riserva `[error]` · FOT5 foto già fallita prima dello script `[single]` |

| Test case | Test frame | Esito |
|---|---|---|
| TC-TL-10 | FOT1 · FOT2 · FOT3 · FOT4 · FOT5 | una sola riserva, nessun ciclo, scheda e collegamento utilizzabili |

### 11.4 Passi della richiesta · `requestFlow.next(stato, azione)`

| Parametro | Categoria | Scelte |
|---|---|---|
| Stato | Passo | STP1 Meta `[property META]` · STP2 Auto `[property AUTO]` · STP3 Invio `[property INVIO]` |
| Azione | Tipo e dati | AZN1 meta valida `[property DEST_OK]` · AZN2 meta vuota o oltre 80 caratteri `[error]` · AZN3 prezzo non nella forma pubblicata `[error]` · AZN4 classe valida `[if AUTO or INVIO]` · AZN5 classe sconosciuta `[error]` · AZN6 classe senza meta `[if META]` `[error]` · AZN7 Indietro · AZN8 Annulla · AZN9 azione sconosciuta o assente `[error]` · AZN10 apertura senza modello · AZN11 apertura con modello e classe · AZN12 apertura con classe non valida `[error]` · AZN13 dettagli validi o vuoti `[if INVIO]` · AZN14 dettagli non validi o fuori dal passo Invio `[error]` |

| Test case | Test frame | Esito |
|---|---|---|
| TC-TL-18 | STP1 AZN2 · STP1 AZN3 · STP1 AZN6 · STP1 AZN9 · STP2 AZN5 · STP1 AZN1 · STP2 AZN4 · STP3 AZN7 · STP2 AZN7 · STP3 AZN1 · STP3 AZN8 | errori: stesso stato; poi Meta → Auto → Invio, ritorno indietro, nuova meta e annullamento |
| TC-TL-44 | STP1 AZN10 · STP1 AZN11 · STP1 AZN12 · STP3 AZN13 · STP3 AZN14 · STP1 AZN14 | pannello aperto al passo Meta; con il modello Meta → Invio; errori: stesso stato |

### 11.5 Movimento · `setupMotion(radice, { gsap, reducedMotion, mapVisible, mapMode })`

| Parametro | Categoria | Scelte |
|---|---|---|
| Libreria | Presenza | MOV1 GSAP caricato `[property GSAP]` · MOV2 GSAP assente `[single]` |
| Preferenza | Interruttore e sistema | PRF1 movimento consentito `[if GSAP]` · PRF2 interruttore «Animazioni» spento `[single]` · PRF3 solo preferenza di sistema «riduci movimento», ignorata `[single]` |
| Mappa | Larghezza | MAP1 mappa visibile (≥ 900 px) `[if GSAP]` · MAP2 tabellone (< 900 px) `[single]` |

| Test case | Test frame | Esito |
|---|---|---|
| TC-TL-20 | MOV2 · PRF2 · PRF3 · MAP2 · MOV1 PRF1 MAP1 | statico in tre casi (con riserva CSS se GSAP manca); un solo momento ≤ 3 s nel caso di successo, fermate accese con la linea |

| Parametro | Categoria | Scelte |
|---|---|---|
| Azione | Origine | AZM1 puntatore o focus su una fermata · AZM2 scelta della meta · AZM3 passo Invio · AZM4 clic su un canale · AZM5 cinque clic sull'aeroporto |

| Test case | Test frame | Esito |
|---|---|---|
| TC-TL-21 | PRF2 AZM2 · PRF2 AZM4 · PRF2 AZM5 · MAP2 AZM2 · MOV1 PRF1 MAP1 AZM1 · AZM2 · AZM3 · AZM4 · AZM5 | stato finale immediato senza movimento; con movimento ogni risposta ≤ 1,2 s, matrice strappata una volta, aereo solo sulla mappa |

### 11.6 Funzioni senza input

| Test case | Funzione | Test frame |
|---|---|---|
| TC-TL-01 | Aprire la Home IT ed EN | — |
| TC-TL-02 | Cambiare lingua | — |
| TC-TL-05 | Consultare tariffe | — |
| TC-TL-06 | Condizioni di attesa e cancellazione | — |
| TC-TL-07 | Veicoli accessibili e capienza | — |
| TC-TL-08 | Navigazione da tastiera e interruttore «Animazioni» | — |
| TC-TL-22 | Interruttore «Animazioni» | — |
| TC-TL-23 | Nastro della flotta | — |
| TC-TL-24 | Luce del cursore | — |
| TC-TL-25 | Nuove sezioni dai fatti del RAD | — |
| TC-TL-26 | Racconto a scorrimento | — |
| TC-TL-27 | Cielo su GPU | — |
| TC-TL-28 | Bagagliaio con la fisica | — |
| TC-TL-29 | Quanto costa interattivo | — |
| TC-TL-30 | Ingressi di sezione | — |
| TC-TL-31 | Nessun testo sovrapposto | — |
| TC-TL-32 | Cambio di lingua fluido | — |
| TC-TL-33 | «Chiama» in evidenza e animato | — |
| TC-TL-34 | Percorso delle città fluido | — |
| TC-TL-35 | Nessuna barra di scorrimento orizzontale | — |
| TC-TL-36 | Matrice delle tariffe per classe | — |
| TC-TL-37 | Prezzi per classe nella richiesta, nel biglietto e in «Quanto costa» | — |
| TC-TL-38 | Rimessa notturna | — |
| TC-TL-39 | Foto scelte, doppia foto e fine della rimessa | — |
| TC-TL-40 | App installabile e uso senza rete | — |
| TC-TL-45 | Installazione, avviso senza rete e scorciatoie | — |
| TC-TL-46 | Foto sfasate e nastro trascinabile | — |
| TC-TL-41 | Copyright e politica aziendale | — |
| TC-TL-42 | Recensioni d’esempio | — |
| TC-TL-47 | Home orientata alla richiesta | — |
| TC-TL-48 | Bagagli, contrassegni e dettagli | — |
| TC-TL-49 | Flotta senza rete e rete lenta | — |
| TC-TL-50 | Interfaccia per il telefono | — |
| TC-TL-43 | Tre foto per modello e classi premium in testa | — |
| TC-TL-09 | Larghezze di schermo | — |
| TC-TL-11 | Accesso pubblico | — |
| TC-TL-13 | Misure di prestazione | — |
| TC-TL-14 | Contenuti, pagamento e assenza di analytics | — |
| TC-TL-19 | Mappa delle tariffe e tabellone | — |
