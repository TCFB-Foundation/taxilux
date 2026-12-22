# RAD · Requisiti e casi d’uso

| Campo | Valore |
|---|---|
| Riferimento | TL-RAD-ver1.27.2 |
| Documento | Requirements Analysis Document |
| Progetto | TaxiLux Torino |
| Versione | 1.27.2 |
| Data | 15/12/2026 |
| Destinatario | Referente TaxiLux |
| Presentato da | Denis7Kom (DK) |
| Approvato da | Taxilux Torino (TT) |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| 15/12/2026 | 1.0.0 | Revisione precedente 1.0 (Specifica di progetto; Requisiti, scenari, modello statico e dinamico). | Denis7Kom (DK) |
| 15/12/2026 | 1.1.0 | Intestazione, Revision History, team e Sommario secondo lo standard di documento (TL-D2). | Denis7Kom (DK) |
| 15/12/2026 | 1.2.0 | Struttura completa secondo lo standard (TL-D3), mockup, dati e team aggiornato. | Denis7Kom (DK) |
| 15/12/2026 | 1.2.1 | Link ai file dei diagrammi, tolta la dicitura di proposta su priorità e difficoltà (TL-D4). | Denis7Kom (DK) |
| 15/12/2026 | 1.2.2 | Frequenza stimata dei casi d'uso completata (TL-D8). | Denis7Kom (DK) |
| 15/12/2026 | 1.2.3 | Ruolo di DK aggiornato secondo il Team Contract firmato. | Denis7Kom (DK) |
| 16/12/2026 | 1.3.0 | Redesign v2: TL-NF06 movimento, richiesta in tre passi (UC-TL-01 1.a4), UC-TL-04 e percorso aggiornati, mockup TL-MU-01…10 (TL-13). | Denis7Kom (DK) |
| 16/12/2026 | 1.4.0 | TL-NF06: fermate accese con la linea e animazioni in risposta ≤ 1,2 s (TL-14). | Denis7Kom (DK) |
| 16/12/2026 | 1.5.0 | TL-R08, TL-NF01, TL-NF06: pulsante «Riduci movimento»; la preferenza di sistema non si applica da sola (TL-15). | Denis7Kom (DK) |
| 16/12/2026 | 1.5.1 | Interruttore «Animazioni» al posto del pulsante (TL-16). | Denis7Kom (DK) |
| 16/12/2026 | 1.6.0 | TL-NF06: nastro della flotta in movimento continuo, con pausa (TL-17). | Denis7Kom (DK) |
| 16/12/2026 | 1.6.1 | TL-NF06: racconto a scorrimento (TL-20). | Denis7Kom (DK) |
| 16/12/2026 | 1.6.2 | TL-NF06: cielo su GPU (TL-21). | Denis7Kom (DK) |
| 16/12/2026 | 1.6.3 | TL-NF06: bagagliaio con la fisica (TL-22). | Denis7Kom (DK) |
| 16/12/2026 | 1.7.0 | TL-R06 e UC-TL-02: classi di servizio e capienza per classe (TL-24). | Denis7Kom (DK) |
| 16/12/2026 | 1.7.1 | TL-NF06: ingressi di sezione (TL-26). | Denis7Kom (DK) |
| 16/12/2026 | 1.7.2 | TL-34: 28 modelli, classi mescolate in «Tutti». | Denis7Kom (DK) |
| 16/12/2026 | 1.8.0 | TL-R03 e UC-TL-04: tariffe per meta e classe, prezzo «da», acconto e saldo (TL-35); approvazione del PO in attesa. | Denis7Kom (DK) |
| 16/12/2026 | 1.8.1 | TL-R03 approvato dal PO (TL-38). | Denis7Kom (DK) |
| 16/12/2026 | 1.9.0 | TL-40: niente conteggio dei modelli nel filtro. | Denis7Kom (DK) |
| 16/12/2026 | 1.10.0 | TL-NF07: installazione e uso senza rete (TL-42). | Denis7Kom (DK) |
| 16/12/2026 | 1.11.0 | TL-R09: copyright e politica aziendale (TL-43). | Denis7Kom (DK) |
| 16/12/2026 | 1.12.0 | TL-R10: recensioni d’esempio (TL-44). | Denis7Kom (DK) |
| 17/12/2026 | 1.12.1 | Didascalia e immagine di TL-MU-03 senza conteggio dei modelli (TL-46). | Denis7Kom (DK) |
| 21/12/2026 | 1.13.0 | TL-47: SC-TL-05; UC-TL-02 con tre foto e classi premium in testa. | Denis7Kom (DK) |
| 22/12/2026 | 1.14.0 | TL-48: SC-TL-05 e UC-TL-02 con auto bianche in First e Business Class. | Denis7Kom (DK) |
| 22/12/2026 | 1.15.0 | TL-49: SC-TL-06; UC-TL-01 con richiesta guidata, data, orario, passeggeri e modello. | Denis7Kom (DK) |
| 22/12/2026 | 1.16.0 | TL-50: SC-TL-07, UC-TL-05 e TL-NF07 con installazione guidata, avviso senza rete e scorciatoie. | Denis7Kom (DK) |
| 22/12/2026 | 1.17.0 | TL-51: SC-TL-08; UC-TL-02 con foto sfasate, nastro trascinabile e 26 modelli. | Denis7Kom (DK) |
| 22/12/2026 | 1.18.0 | TL-52: SC-TL-09; UC-TL-02 con 35 modelli, nove nuovi in Business e Comfort Class. | Denis7Kom (DK) |
| 22/12/2026 | 1.19.0 | TL-53: SC-TL-10; TL-R06 e UC-TL-02 con classi riviste, Traverse 1–6 e 34 modelli. | Denis7Kom (DK) |
| 22/12/2026 | 1.20.0 | TL-54: SC-TL-11, SC-TL-12; TL-R09, UC-TL-01, UC-TL-03 e UC-TL-04 con politica su pagina propria e home riordinata. | Denis7Kom (DK) |
| 22/12/2026 | 1.21.0 | TL-55: SC-TL-13; TL-R05, TL-R06 e UC-TL-02 con bagagli, contrassegni e finestra «Dettagli». | Denis7Kom (DK) |
| 22/12/2026 | 1.22.0 | TL-56: TL-NF07, SC-TL-14 e UC-TL-05 con foto della flotta senza rete e rete lenta. | Denis7Kom (DK) |
| 22/12/2026 | 1.23.0 | TL-57: TL-R08, SC-TL-15, UC-TL-01 (1.a3) e UC-TL-03 con barra, menu e sezioni corte sul telefono. | Denis7Kom (DK) |
| 22/12/2026 | 1.24.0 | TL-58: SC-TL-15 con le domande frequenti in un solo cartello. | Denis7Kom (DK) |
| 22/12/2026 | 1.25.0 | TL-59: TL-R06 con la misura dei bagagli. | Denis7Kom (DK) |
| 22/12/2026 | 1.26.0 | TL-60: TL-R06, SC-TL-13 e UC-TL-02 con i contrassegni come simboli. | Denis7Kom (DK) |
| 22/12/2026 | 1.27.0 | TL-61: TL-R06, SC-TL-13 e UC-TL-02 con una riga di icone. | Denis7Kom (DK) |
| 22/12/2026 | 1.27.1 | TL-R06: «Dettagli» in fondo su computer, accanto alla classe su telefono (TL-61). | Denis7Kom (DK) |
| 22/12/2026 | 1.27.2 | TL-NF07: versione nuova già alla prima apertura dopo la pubblicazione (TL-62). | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Scrum Master, Sviluppatore | DK | GitHub: Denis7Kom |
| Taxilux Torino | Product Owner | TT | taxilux@gmail.com |
| GodFobos | Scrum Master, Sviluppatore, Revisore | GF | GitHub: GodFobos |
| OnImInI-Aizen | Sviluppatore | OA | GitHub: OnImInI-Aizen |

## Sommario

- [1. Introduzione](#1-introduzione)
  - [1.1 Obiettivo del sistema](#11-obiettivo-del-sistema)
  - [1.2 Confini del sistema](#12-confini-del-sistema)
  - [1.3 Obiettivi e criteri di successo](#13-obiettivi-e-criteri-di-successo)
  - [1.4 Definizioni, acronimi, abbreviazioni](#14-definizioni-acronimi-abbreviazioni)
  - [1.5 Riferimenti](#15-riferimenti)
  - [1.6 Panoramica](#16-panoramica)
- [2. Sistema corrente](#2-sistema-corrente)
  - [2.1 Activity diagram](#21-activity-diagram)
- [3. Sistema proposto](#3-sistema-proposto)
  - [3.1 Activity diagram](#31-activity-diagram)
  - [3.2 Requisiti funzionali](#32-requisiti-funzionali)
  - [3.3 Requisiti non funzionali](#33-requisiti-non-funzionali)
  - [3.4 Modelli del sistema](#34-modelli-del-sistema)
- [4. Glossario](#4-glossario)

## 1. Introduzione

### 1.1 Obiettivo del sistema

Permettere a chi cerca un taxi o un transfer di capire dove opera TaxiLux, stimare il costo quando esiste una tariffa pubblicata, scegliere un mezzo appropriato e contattare l'operatore da mobile o desktop.

### 1.2 Confini del sistema

Il sito fornisce informazioni e compone collegamenti. Il **visitatore** sceglie lingua, percorso, mezzo e canale. L'**operatore** verifica posti effettivi, disponibilità e costi e conferma la richiesta fuori dal sito. Le app di **telefono, email e WhatsApp** gestiscono la comunicazione. Il sito non gestisce identità, incassi, stato della prenotazione o tracciamento.

Fuori dai confini: account, pagamento online, prenotazione automatica, tracciamento di marketing, database e server applicativo.

### 1.3 Obiettivi e criteri di successo

Il progetto riesce quando:

- i cinque casi d'uso (UC-TL-01…05) sono verificabili nelle due lingue;
- le sei tariffe pubblicate coincidono con l'elenco di TL-R03 in entrambe le pagine;
- il contatto è utilizzabile anche quando una foto non si carica;
- i casi di test TC-TL-01…14 del [TCS](test/TCS.md) hanno esito registrato nel [Test Report](test/TEST_REPORT.md).

### 1.4 Definizioni, acronimi, abbreviazioni

**Acconto** è la parte del prezzo versata alla prenotazione. **Capienza** è il numero di passeggeri oltre al conducente. **Richiesta** è il contatto avviato dal cliente. **Conferma** è l'accordo comunicato dall'operatore. Le altre voci sono nel [Glossario](#4-glossario).

| Sigla | Significato |
|---|---|
| RAD, SDD, DPD | Documento dei requisiti, di progetto, dei design pattern |
| TP, TCS | Piano di test, specifica dei casi di test |
| UC, SC | Caso d'uso, scenario |
| RF, RNF | Requisito funzionale, non funzionale (qui TL-R e TL-NF) |
| MU | Mockup (schermata) |
| IT/EN | Italiano, inglese |

### 1.5 Riferimenti

[SOW](SOW.md), [SDD](SDD.md), [DPD](DPD.md), [TP](test/TP.md), [TCS](test/TCS.md), [SCRUM](SCRUM.md), [Matrice di tracciabilità](MATRICE_TRACCIABILITA.md), [Diagrammi](diagrams/README.md), [Registro decisioni](DECISIONI.md), [Flotta](FLOTTA.md).

### 1.6 Panoramica

La sezione 2 descrive il sito esistente. La sezione 3 riporta requisiti, scenari, casi d'uso, modello a oggetti, modello dinamico e interfaccia. La sezione 4 è il glossario.

## 2. Sistema corrente

Il sito in italiano presenta 34 modelli, filtri, sei tariffe e collegamenti di contatto. Nel codice osservato l'email della scheda contiene il modello e la pagina può mostrare una foto esterna o una sorgente di riserva. Il flusso inglese è presente in `en/index.html` con le stesse sezioni. L'inventario delle capienze è in [FLOTTA](FLOTTA.md): 31 modelli hanno un posto di riferimento e 3 sono da confermare con l'operatore.

### 2.1 Activity diagram

Il processo corrente è illustrato in [AD-TL-01](diagrams/AD-TL-01.md).

## 3. Sistema proposto

### 3.1 Activity diagram

Dal primo schermo si può scegliere se contattare l'operatore o confrontare i servizi, le tariffe e i modelli. Il contatto si apre con una scelta esplicita dell'utente; la conferma arriva dall'operatore. Il flusso, comprese indisponibilità e cambio di canale, è descritto in [AD-TL-02](diagrams/AD-TL-02.md).

### 3.2 Requisiti funzionali

**Attori.** Il **Visitatore** consulta il sito e avvia una richiesta. L'**Operatore** (esterno al sito) conferma disponibilità, costi e prenotazione. Le **App di contatto** (telefono, WhatsApp, email) trasportano la richiesta.

Scala priorità: Alta, Media, Bassa. Scala difficoltà: Facile, Media, Alta.

| ID | Descrizione | Priorità | Difficoltà |
|---|---|---|---|
| TL-R01 | Taxi e transfer 24/7 a Torino e Milano. Per le richieste immediate indicare 30 minuti per l’arrivo del veicolo, con conferma della disponibilità da parte dell’operatore. Transfer tra aeroporti, percorsi interurbani e verso Roma, viaggi lunghi o di più giorni, gruppi su più mezzi e auto con conducente per più ore. Altri aeroporti e viaggi internazionali su accordo. | Alta | Facile |
| TL-R02 | Contatti via telefono, WhatsApp ed email. Il cliente può indicare il veicolo preciso, percorso, orario, passeggeri e necessità. Il sito chiarisce che l’invio apre una richiesta e che l’operatore conferma l’ordine. Dalla mappa delle tariffe, da «Richiedi un transfer» o dalla scheda di un modello il visitatore compone la richiesta in tre passi (meta, classe, invio): il messaggio contiene meta, classe o modello, prezzo, data, orario e passeggeri (TL-49). Sul telefono «Richiedi un transfer» e «Chiama» restano sempre in fondo allo schermo. | Alta | Media |
| TL-R03 | Tariffe per meta e classe dall’aeroporto di Torino, per veicolo e per viaggio entro la capienza, calcolate in un solo punto (`pricing.js`, TL-35). Tariffe base Business Class: Torino €100, Sauze d’Oulx €277, Sestriere €335, Breuil-Cervinia €335, Montgenèvre €352, Serre Chevalier €481. Coefficienti di classe: Comfort Class 0,90, Business Class 1,00, First Class 1,40, Signature Class 1,90, Lounge Class 1,35, Special One 1,70; tutti i modelli di una classe hanno lo stesso prezzo sulla stessa meta. Prezzo = base × coefficiente arrotondato all’euro (0,5 verso l’alto), mai sotto il minimo di €65,48; calcolo in centesimi interi. Acconto fisso €65,48 alla prenotazione, incluso nel prezzo e non moltiplicato; saldo = prezzo − acconto, mai negativo. La mappa mostra il prezzo «da» della classe prenotabile più economica (oggi Comfort Class): Torino €90, Sauze d’Oulx €249, Sestriere €302, Breuil-Cervinia €302, Montgenèvre €317, Serre Chevalier €433. Una classe senza modelli (oggi Signature Class) non si offre. Con classe indifferente il prezzo è «da» e indicativo. Il prezzo vale dopo la conferma dell’operatore. Pedaggi, parcheggi e spese del conducente per più giorni da concordare. Pagamento con carta, Apple Pay, Google Pay, bonifico o fattura. Politica tariffaria approvata dal Product Owner (TT) il 16/12/2026. | Alta | Facile |
| TL-R04 | Accoglienza con cartello in aeroporto, due ore d’attesa gratuita dall’arrivo effettivo anche in caso di ritardo. Alla scadenza il conducente lascia l’aeroporto. Cancellazione gratuita fino a un’ora prima. | Alta | Facile |
| TL-R05 | Seggiolini, bagagli extra, attrezzatura sportiva, trasporto in trasportino chiuso e veicolo accessibile senza supplemento. Volkswagen Crafter e Mercedes-Benz Sprinter per accessibilità, con conferma dell’allestimento. Acqua, salviette e ricarica iOS/Android inclusi. | Media | Facile |
| TL-R06 | Catalogo per categoria e modello. Con più configurazioni documentate usare il minimo pertinente alla versione passeggeri, sottraendo il conducente solo se il dato di partenza lo include. Il valore di riferimento non sostituisce la configurazione reale del mezzo. Vedi [registro decisioni](DECISIONI.md). Classi di servizio scelte dal PM il 16/12/2026: First Class (1–2 passeggeri), Business Class (1–3), Comfort Class (1–4), Lounge Class (da 2 al massimo del veicolo), Special One · Group & Access (6–12); Express Explorer ed Econoline 3–6; Chevrolet Traverse 1–6 pur in Comfort Class (TL-53): la classe resta indicata 1–4 e 5 o 6 passeggeri si scelgono solo con quel modello. Ogni scheda mostra in una riga di icone passeggeri («min–max»), bagagli («valigie+a mano») stimati a pieno carico, al massimo una valigia e un bagaglio a mano a testa (TL-59), contrassegni veri per tutte le versioni del modello (elettrica, trazione integrale, sedia a rotelle), spiegati a parole nei dettagli (TL-60, TL-61), e il pulsante «Dettagli», in fondo alla scheda su computer e accanto alla classe su telefono (fino a 560 px); il prezzo «da» della classe sta solo nei dettagli. Il contenuto è lo stesso su telefono e computer (TL-61); valori in [FLOTTA](FLOTTA.md). | Alta | Media |
| TL-R07 | Contenuti e interfaccia in italiano e inglese. Presentare la storia dal 2011, la formazione iniziale degli autisti, l’esperienza con il servizio VIP e la collaborazione con hotel e boutique aeroportuali senza elencare nomi. Indicare italiana, inglese e spagnola tra le lingue disponibili e le altre su richiesta. | Alta | Media |
| TL-R08 | Navigazione da tastiera, contrasto adeguato, interruttore «Animazioni» nella testata (sul telefono nel menu) che spegne le animazioni e flussi utilizzabili da telefono. Sul telefono una barra in fondo porta a prezzi, auto, richiesta, chiamata e menu; le sezioni secondarie sono corte e nessun contenuto è tolto (TL-57). Le animazioni sono attive per tutti finché il visitatore non spegne l'interruttore: la preferenza di sistema non si applica da sola (decisione del PM del 16/12/2026). Nessun sistema di analytics nella prima versione. | Media | Media |
| TL-R09 | In fondo a ogni pagina il copyright («© 2026 TaxiLux Torino. Tutti i diritti riservati.») e un collegamento alla politica aziendale con note legali, un documento su una pagina propria (`politica.html`, `en/policy.html`) con data, indice e articoli numerati in tono formale (TL-54): prenotazione, pagamenti, cancellazione e recesso, attesa, sicurezza e bagagli, comportamento a bordo, informativa privacy (art. 13 GDPR), cookie e dati tecnici, accessibilità, proprietà intellettuale, reclami e controversie, modifiche (TL-43). | Testo scritto su richiesta del PM, da rivedere con un legale; i dati societari obbligatori non sono ancora noti. |
| TL-R10 | Una sezione di recensioni prima delle domande frequenti: sei schede con valutazione in stelle, citazione, nome abbreviato, tratta, classe e mese, con il cartello «Esempi» (TL-44). | Le recensioni sono d’esempio; nessun dato strutturato di recensione per i motori di ricerca. |

### 3.3 Requisiti non funzionali

I requisiti sono raggruppati per categoria (FURPS+). Le categorie Implementazione e Vincoli legali non hanno requisiti propri: i vincoli sull'host e sulle fonti sono in [DECISIONI](DECISIONI.md).

| ID | Categoria | Descrizione | Criterio osservabile |
|---|---|---|---|
| TL-NF01 | Usabilità e accessibilità | Il sito è utilizzabile da tastiera e il movimento si spegne con un interruttore. | Test da tastiera, focus riconoscibile e azione primaria raggiungibile. Verifiche WCAG 2.2 AA previste da TP. L'interruttore «Animazioni» spegne ogni animazione e la scelta resta nel browser. |
| TL-NF02 | Affidabilità | Il guasto di una risorsa esterna non blocca il sito. | Un'immagine o un'app esterna indisponibile non blocca la lettura del modello o gli altri contatti. Il sito non dichiara inviata una richiesta che non può osservare. |
| TL-NF03 | Prestazioni | Il layout è stabile e i media hanno un budget. | Layout stabile da 320 px in su, budget e misure distinti nel TP. Le metriche di campo non si deducono dai controlli locali. |
| TL-NF04 | Supportabilità e packaging | Il sito è statico, con percorsi relativi, ed è pubblicabile da una sottocartella. | Asset con percorsi relativi, dati di catalogo centralizzati, pacchetto statico testato sotto percorso di progetto. |
| TL-NF06 | Movimento | Ciò che si muove da solo per più di 5 secondi si ferma su richiesta del visitatore. | All’apertura, ≤ 3 s, una volta: le linee della mappa si disegnano e ogni fermata, con il suo prezzo, si accende quando la linea la raggiunge. Allo scorrimento (TL-20): «Dall’atterraggio alla meta» resta fissa e si compie seguendo la rotella, le cifre di «In numeri» contano e le linee di «Torino e Milano» si disegnano una volta. Dietro la prima schermata un cielo notturno su GPU fa scorrere luci di traffico lontane, solo da 900 px e fino a 30 fotogrammi al secondo; sotto 900 px è un fotogramma fermo (TL-21). Autisti, servizi e inclusi entrano una volta allo scorrimento (timbro, caduta con rimbalzo, accensione in sequenza), ciascuno in meno di 2 s (TL-26). In «Inclusi» gli oggetti dei servizi cadono una volta in un bagagliaio e si fermano in circa 3 s; poi si muovono solo se il visitatore li prende, li tocca o preme «Scuoti» (TL-22). Il nastro della flotta scorre da solo in continuo (TL-17, decisione del PM del 16/12/2026) e si ferma con il mouse sopra, con il fuoco su una scheda, al tocco, fuori dallo schermo e con l'interruttore «Animazioni» spento (WCAG 2.2.2). Le altre animazioni rispondono a un’azione del visitatore (passaggio su una fermata, scelta della meta, scelta della classe, invio, filtro, cinque clic sull’aeroporto) e durano al massimo 1,2 s. Con l'interruttore «Animazioni» spento, senza JavaScript o senza la libreria la pagina è statica e completa; se la libreria non arriva, linee e fermate compaiono comunque entro 3,5 s. |
| TL-NF05 | Dati e pubblicazione | Nessun segreto o dato personale entra nel sito. | Nessun segreto, strumento di analytics o dato di pagamento entra nel sito. Conferma dei dati del fornitore e verifica delle condizioni dell'host prima del rilascio. |
| TL-NF07 | Installazione e uso senza rete | Il sito si installa come app e, dopo una prima visita, si apre senza rete (TL-42). Il sito propone l'installazione, avvisa quando manca la rete e l'icona ha due scorciatoie (TL-50). | Manifest IT ed EN con icone; un service worker nella radice mette in cache i file del sito: con la rete risponde sempre la versione pubblicata, già alla prima apertura dopo una pubblicazione (TL-62), senza rete la copia salvata; se la rete non risponde entro 3 secondi si apre la copia salvata. Le foto della flotta su Wikimedia già viste restano senza rete; l'app installata salva da sola la prima foto di ogni modello, tranne con il risparmio dati (TL-56). I canali (telefono, WhatsApp, email) dipendono dalla rete e dal dispositivo. |

### 3.4 Modelli del sistema

#### 3.4.1 Scenari

| Scenario | Partecipanti | Flusso (Attore → Sistema) | Alternative e postcondizione |
|---|---|---|---|
| SC-TL-01 · Auto subito | Visitatore a Torino. | Il Visitatore apre la Home e cerca un taxi. Il sistema mostra operatività 24/7 e tempo di arrivo di 30 minuti. Il Visitatore sceglie di chiamare. Il sistema apre il collegamento telefonico. L'Operatore verifica e risponde. | Se la chiamata non parte, vede numero scritto, email e WhatsApp. Il solo clic non conferma il viaggio. |
| SC-TL-02 · Viaggio con esigenze | Passeggero con esigenze particolari, Operatore. | Il Passeggero cerca un veicolo accessibile e comunica numero di persone e necessità. Filtra il catalogo. Il sistema mostra Crafter e Sprinter come accessibili. Il Passeggero indica il mezzo e aspetta la conferma. | Se il veicolo disponibile ha una configurazione differente, l'operatore indica l'alternativa. Nessuna capienza stimata è promessa al cliente. |
| SC-TL-03 · Cliente internazionale | Visitatore straniero. | Il Visitatore atterra sulla pagina italiana e seleziona English. Il sistema mostra le stesse condizioni in inglese. Il Visitatore apre un messaggio in inglese. | Se entra direttamente in EN, può tornare in IT. I dati e i prezzi sono equivalenti in entrambe le versioni. |
| SC-TL-04 · Volo in ritardo | Passeggero in arrivo, Operatore. | Il Passeggero sceglie la tariffa aeroporto–Torino e fornisce l'orario. Il sistema mostra €100, acconto incluso e attesa calcolata dall'arrivo effettivo. L'Operatore conferma volo e punto d'incontro. | Se supera due ore dopo l'arrivo il conducente lascia l'aeroporto. Per destinazioni senza tariffa si richiede quotazione. |
| SC-TL-05 · Scelta dell'auto di rappresentanza | Giulia, assistente di direzione; Operatore. | Giulia prenota per un dirigente da Torino a Sestriere e apre la flotta in «Tutti». Il sistema mostra per primi i modelli First Class e Business Class mescolati. Giulia guarda la scheda della Mercedes-Benz Classe S: tre foto dello stesso modello, sempre nero, si alternano da sole, con l'auto al centro. La Bentley Flying Spur, accanto, è bianca in tutte e tre le foto (TL-48). Preme «Richiedi». Il sistema apre la richiesta con «Mercedes-Benz Classe S» già scelta (TL-49); Giulia sceglie Sestriere. | Se una foto non si carica, il sistema alterna le altre. Con «Animazioni» spento Giulia vede solo la prima foto. (TL-47) |
| SC-TL-06 · Richiesta completa dal telefono | Marco, sciatore in arrivo a Torino; Operatore. | Il 22/12/2026 Marco apre il sito dal telefono. Vede subito una Mercedes-Benz Classe S nera, il titolo e «Richiedi un transfer». Lo tocca: si apre «La tua richiesta» a tutto schermo. Sceglie Sestriere, poi First Class (€469). Indica 24/12/2026, 14:30, 2 passeggeri e tocca WhatsApp. Il sistema apre la chat con partenza, meta, classe, prezzo, acconto, saldo, data, orario e passeggeri. Marco invia. L'Operatore conferma. | Se Marco lascia vuoti data, orario o passeggeri, nel messaggio restano le voci da completare. Una data passata non entra nel messaggio e il sistema lo dice. First Class porta al massimo 2 passeggeri: il sistema non ne propone 3. Per una meta fuori elenco Marco scrive su WhatsApp dal primo passo. (TL-49) |
| SC-TL-07 · TaxiLux sulla schermata Home | Marta, albergatrice a Sestriere; Operatore. | Marta chiama spesso un transfer per i suoi ospiti. Apre il sito con Chrome su Android e trova «TaxiLux sul telefono». Tocca «Installa l'app» e conferma nella finestra del telefono: l'icona TaxiLux compare tra le app. Il giorno dopo tiene premuta l'icona e sceglie «Richiedi un transfer»: l'app si apre già sulla richiesta. In galleria la rete cade: compare «Sei senza rete» con il numero da chiamare; Marta legge le tariffe e, tornata la rete, l'avviso sparisce. | Con un iPhone non c'è il pulsante: il sito spiega «Condividi», poi «Aggiungi alla schermata Home». Se il browser non permette l'installazione o l'app è già installata, il riquadro non compare. (TL-50) |
| SC-TL-08 · Sfogliare la flotta con il mouse | Paolo, organizzatore di un congresso. | Paolo guarda la flotta dal computer. Le schede cambiano foto una dopo l'altra, non tutte insieme. Porta il mouse sul nastro: si ferma. Preme il tasto e trascina a sinistra, poi a destra, finché trova la Classe V; rilascia senza aprire nulla per errore. Toglie il mouse e il nastro riparte. | Con dito, rotella o tastiera il nastro si scorre come prima. Con «Animazioni» spento non scorre da solo ma si trascina. (TL-51) |
| SC-TL-09 · Auto conosciuta per il cliente | Elena, organizzatrice di viaggi d'affari; Operatore. | Elena deve portare tre ospiti dall'aeroporto di Torino a Sestriere e cerca un'auto che conoscono. Apre la flotta, tocca «Business Class» e trova Mercedes-Benz Classe E nera, 1–3 passeggeri, con tre foto. Per un quarto ospite apre «Comfort Class» e vede Mercedes-Benz Classe C e Škoda Superb, 1–4 passeggeri. Tocca «Richiedi» sulla Škoda Superb: la richiesta si apre con modello e classe già scelti. | Se il modello non è disponibile l'Operatore propone un'auto della stessa classe. Postcondizione: il modello scelto è nel messaggio preparato. (TL-52) |
| SC-TL-10 · Sei persone in Comfort | Ahmed, padre di una famiglia di sei persone; Operatore. | Ahmed vuole spendere il meno possibile da Torino aeroporto a Sestriere per sei persone. In «Comfort Class» la scheda Chevrolet Traverse dice «1–6 passeggeri», le altre 1–4. Tocca «Richiedi» sul Traverse: il modello è già scelto e nel campo passeggeri può indicare 6. | Scegliendo solo la classe Comfort il campo arriva a 4. Spazio per i bagagli e disponibilità li conferma l'Operatore. Postcondizione: modello e 6 passeggeri nel messaggio preparato. (TL-53) |
| SC-TL-11 · Dal prezzo alla richiesta | Laura, sciatrice arrivata per la prima volta sul sito; Operatore. | Laura legge nel primo schermo «Da €90 per veicolo, non per persona», scorre, vede le auto e subito dopo «Quanto costa». Sceglie Sestriere e First Class: €469, di cui €65,48 alla prenotazione. Preme «Richiedi un transfer per Sestriere»: la richiesta si apre al passo Invio con meta, classe e prezzo già scritti. Aggiunge data e passeggeri e apre WhatsApp. | Può tornare indietro e cambiare classe. Postcondizione: il messaggio contiene Sestriere, First Class e €469; lo invia Laura. (TL-54) |
| SC-TL-12 · Leggere la politica come documento | Paolo, responsabile acquisti di un'azienda; Operatore. | Paolo deve allegare le condizioni del servizio a una pratica. In fondo alla home preme «Politica aziendale e note legali» e apre una pagina separata con data, indice e 13 articoli numerati. Dall'indice va all'articolo 4, legge il punto 4.1 sulla cancellazione, stampa la pagina e torna al sito. | In inglese lo stesso documento, con gli stessi numeri. Postcondizione: Paolo può citare un punto preciso, ad esempio 4.1. (TL-54) |
| SC-TL-13 · Le valigie ci stanno? | Elena, in vacanza sulla neve con due amici; Operatore. | Elena apre il sito dal computer. Hanno tre valigie grandi e devono salire a Sestriere. Sulla scheda Audi Q7 legge accanto alle icone 1–3 passeggeri, 3+3 bagagli e «4×4». Preme «Dettagli»: legge «Per la montagna e per chi porta molti bagagli», acqua, salviette e caricabatterie a bordo, «da €100 per veicolo (aeroporto → Torino)». Preme «Richiedi» e la richiesta si apre con Audi Q7 già scelta. | Dal telefono la scheda mostra gli stessi dati. Postcondizione: Elena sa che le valigie ci stanno, salvo conferma dell'Operatore. (TL-55) |
| SC-TL-14 · In valle con poca rete | Marta, albergatrice a Sestriere, con l'app già installata; Operatore. | A Sestriere il telefono ha una tacca. Marta apre l'app dall'icona: dopo 3 secondi vede la home salvata, senza schermo bianco. Scorre la flotta e mostra a un ospite la foto della Classe V. Poi la rete sparisce del tutto: le foto restano, compare il numero da chiamare. | Con il risparmio dati acceso l'app salva solo le foto già viste. Postcondizione: Marta consulta flotta e tariffe anche senza rete. (TL-56) |
| SC-TL-15 · Tutto con il pollice | Chiara, in arrivo a Caselle con una mano sulla valigia; Operatore. | Chiara apre il sito dal telefono. Nella barra in fondo tocca «Prezzi»: arriva a «Quanto costa», fa scorrere le mete di lato e sceglie Sestriere. Apre «Pagamento e costi extra» e legge che i pedaggi si concordano. Tocca «Menu», poi «Domande frequenti»: un solo cartello, cinque domande, una risposta aperta alla volta (TL-58). Torna alla barra e tocca «Richiedi»: si apre la richiesta. | Dal menu spegne le animazioni o installa l'app. Senza JavaScript la testata ha il menu di prima e tutti i testi sono aperti. Postcondizione: Chiara raggiunge ogni sezione senza scorrere tutta la pagina. (TL-57) |

#### 3.4.2 Casi d'uso

Il diagramma [UCD-TL-01](diagrams/UCD-TL-01.md) mostra attori e casi d'uso. I testi dei messaggi riportati tra virgolette sono quelli delle pagine.

**UC-TL-01 · Avviare una richiesta di contatto**

| Campo | Valore |
|---|---|
| Identificativo | UC-TL-01 |
| Data · Versione · Autore | 15/12/2026 · 1.0 · Denis7Kom (DK) |
| Descrizione | Il visitatore apre telefono, WhatsApp o email verso TaxiLux con un messaggio già composto. |
| Attore principale | Visitatore |
| Attori secondari | Operatore, App di contatto |
| Entry condition | Il visitatore ha aperto la pagina IT o EN. |
| Exit condition (successo) | L'app di contatto si apre con destinatario e testo corretti. La conferma resta all'operatore. |
| Exit condition (insuccesso) | Nessuna app si apre. Numero scritto, email e altri canali restano visibili. |
| Priorità · Frequenza | Alta · Alta (ogni richiesta di transfer) |
| Generalization of | — |
| Rimandi | TL-R02, TL-R07, TL-MU-01, TL-MU-06, TL-MU-08, TL-MU-09, SD-TL-02, SD-TL-06 |

*Flusso principale*

1. Il Visitatore legge servizio e condizioni e sceglie un canale: **Chiama** (intestazione), il numero, **WhatsApp** o l'indirizzo email nella sezione Contatti.
2. Il Sistema ha già associato a ciascun collegamento destinatario e testo nella lingua della pagina (telefono, WhatsApp, email) tramite BookingFacade e ChannelAdapter.
3. Il Visitatore attiva il collegamento.
4. Il Sistema consegna il collegamento al browser, che apre l'app corrispondente. Il sito non invia nulla.
5. Il Visitatore completa i campi del messaggio rimasti vuoti (data e orario, partenza, destinazione, numero di passeggeri, modello preferito, esigenze particolari) e lo invia dall'app.
6. L'Operatore conferma disponibilità, costi e prenotazione fuori dal sito.

*Flussi alternativi*

- **1.a1 · Richiesta con modello.** Il Visitatore attiva **Richiedi** su una scheda della flotta. Il Sistema apre la richiesta guidata al passo Meta con il modello e la sua classe già scelti; dopo la meta passa a Invio e il messaggio riporta "Modello preferito: `<modello>`" (TL-49, scenario SC-TL-05). Se poi il Visitatore sceglie un'altra classe, il modello esce dal messaggio. **WhatsApp** sulla scheda apre invece subito la chat con il modello nel campo "Modello preferito".
- **1.a2 · Richiesta dal calcolo del prezzo.** Il Visitatore attiva **Richiedi un transfer** nella sezione «Quanto costa» (EN «What it costs»). Il Sistema apre la richiesta guidata al passo Invio con la meta e la classe scelte nel calcolo e lo stesso prezzo (TL-54, scenario SC-TL-11). Senza JavaScript il collegamento apre l'email con "Partenza: Aeroporto di Torino" (EN: "Turin Airport") già compilato.
- **1.a3 · Richiesta dall'hero.** Il Visitatore attiva **Richiedi un transfer** nel primo schermo o, sul telefono, **Richiedi** nella barra in fondo. Il Sistema apre la richiesta guidata al passo Meta: sei mete con il prezzo «da» e il collegamento WhatsApp per un'altra meta (TL-49, scenario SC-TL-06). Prosegue come 1.a4. Senza JavaScript il collegamento porta alla sezione Contatti.
- **1.a4 · Richiesta in tre passi dalla mappa.** Il Visitatore sceglie una fermata sulla mappa delle tariffe (sul telefono, una riga del tabellone), poi la classe dell'auto, poi, se vuole, data, orario e passeggeri (al massimo quelli della classe o del modello), poi il canale. Il Sistema compone il messaggio con partenza, destinazione, classe, prezzo, acconto e saldo (TL-35) e con data, orario e passeggeri indicati; le voci vuote restano da completare. Una data passata non entra nel messaggio e compare «Scegli una data da oggi in poi.» (TL-49). **Indietro** riporta al passo precedente; **Annulla**, Esc e, sul telefono, la croce in alto chiudono il pannello. Sotto 900 px il pannello è a tutto schermo; da 900 px sta accanto alla mappa, oppure al centro dello schermo se si apre da una scheda. Senza JavaScript il pannello non compare e restano gli altri canali. Sequenza in [SD-TL-06](diagrams/SD-TL-06.md).

*Errori*

- **4.a1 · App non disponibile.** Se il dispositivo non ha l'app, il Visitatore usa il numero scritto, l'email o un altro canale. Il sito non segnala invii.

*Note.* Un canale sconosciuto non produce alcun collegamento. Data, orario e passeggeri restano nella pagina e nel messaggio: il sito non li salva e non li invia.

**UC-TL-02 · Consultare la flotta**

| Campo | Valore |
|---|---|
| Identificativo | UC-TL-02 |
| Data · Versione · Autore | 15/12/2026 · 1.0 · Denis7Kom (DK) |
| Descrizione | Il visitatore filtra per classe, controlla modello, capienza indicativa e accessibilità e può richiedere un modello. |
| Attore principale | Visitatore |
| Attori secondari | Operatore |
| Entry condition | La pagina è aperta e JavaScript è attivo. |
| Exit condition (successo) | Il visitatore vede i modelli della classe scelta. |
| Exit condition (insuccesso) | Senza JavaScript compare "Attiva JavaScript per consultare i modelli della flotta." |
| Priorità · Frequenza | Alta · Alta (ogni visita) |
| Rimandi | TL-R05, TL-R06, TL-MU-03, SD-TL-03 |

*Flusso principale*

1. Il Visitatore apre la sezione **La flotta** o sceglie una classe (First Class, Business Class, Comfort Class, Lounge Class, Special One) dalla barra sotto il primo schermo.
2. Il Sistema mostra 34 modelli (TL-53; TL-52, scenario SC-TL-09), i pulsanti **Tutti**, **First Class**, **Business Class**, **Comfort Class**, **Lounge Class**, **Special One** con le classi mescolate in **Tutti** (TL-34): prima First Class e Business Class, poi le altre (TL-47). Ogni scheda alterna in dissolvenza tre foto del modello, centrate sull'auto; le auto sono nere oppure, solo in First Class e Business Class, tutte bianche (TL-48), con un solo colore per scheda; un modello senza altre foto adatte ne mostra una o due (TL-47, scenario SC-TL-05); le schede cambiano foto in momenti diversi e con il mouse il nastro si trascina (TL-51, scenario SC-TL-08); i filtri non mostrano il numero di modelli (TL-40).
3. Il Visitatore sceglie un pulsante.
4. Il Sistema segna il pulsante come premuto, nasconde le schede di altre classi.
5. Il Visitatore legge classe e nome, poi in una sola riga di icone: passeggeri "`<min>`–`<max>`" (limiti della classe applicati al veicolo, decisione del PM del 16/12/2026), bagagli "`<valigie>`+`<a mano>`" e i contrassegni del modello (fulmine, «4×4», sedia a rotelle). La frase intera appare con il mouse e la legge il lettore di schermo (TL-55, TL-61, scenario SC-TL-13). Dalla scheda può aprire la richiesta guidata («Richiedi», TL-49) o scrivere via WhatsApp.
6. Se vuole richiedere il modello, prosegue con UC-TL-01 (1.a1).

*Flussi alternativi*

- **5.a1 · Dettagli (TL-55).** Il Visitatore preme **Dettagli** (EN **Details**). Il Sistema apre una finestra con classe, nome, uso consigliato, passeggeri, bagagli, dotazione comune, prezzo «da» della classe dall'aeroporto a Torino e contrassegni spiegati. Da qui il Visitatore preme **Richiedi** e prosegue con UC-TL-01 (1.a1), apre WhatsApp, oppure chiude con ×, Esc o un clic fuori: il fuoco torna a «Dettagli» della stessa scheda.
- **3.a2 · Trascinamento (TL-51).** Il Visitatore preme il tasto del mouse sul nastro e lo muove a destra o a sinistra. Il Sistema tiene fermo lo scorrimento automatico, sposta il nastro con il puntatore, senza fine nei due sensi mentre scorre ad anello, e al rilascio non attiva pulsanti. Un movimento sotto 5 px resta un clic.
- **3.a1 · Foto non caricata.** Il Sistema prova una sorgente di riserva una sola volta. Se anche questa fallisce, nasconde la foto e lascia nome, capienza e collegamento utilizzabili. Una foto aggiuntiva che non si carica esce dal giro e le altre continuano ad alternarsi (TL-47).

*Note.* La capienza è un riferimento di scheda tecnica (passeggeri = posti − 1), non una garanzia sul veicolo assegnato. I tre modelli senza dato sono Ford Econoline, Volkswagen Crafter e Mercedes-Benz Sprinter.

**UC-TL-03 · Cambiare lingua**

| Campo | Valore |
|---|---|
| Identificativo | UC-TL-03 |
| Data · Versione · Autore | 15/12/2026 · 1.0 · Denis7Kom (DK) |
| Descrizione | Il visitatore passa da italiano a inglese o viceversa e ritrova contenuti e canali equivalenti. |
| Attore principale | Visitatore |
| Entry condition | La pagina IT o EN è aperta. |
| Exit condition (successo) | La pagina nell'altra lingua mostra le stesse sezioni, le stesse tariffe e gli stessi canali. |
| Exit condition (insuccesso) | — |
| Priorità · Frequenza | Alta · Media (visitatori stranieri) |
| Rimandi | TL-R07, TL-MU-07, SD-TL-01 |

*Flusso principale*

1. Il Visitatore attiva **EN** (pagina italiana) o **IT** (pagina inglese) nella navigazione.
2. Il Sistema apre la pagina iniziale nell'altra lingua, con testi, messaggi di contatto e filtri nella lingua scelta.
3. Il Visitatore legge le stesse sezioni (servizi, flotta, tariffe, esigenze, autisti, contatti).

*Flussi alternativi*

- **1.a1 · Politica aziendale (TL-54).** Dal piè di pagina il Visitatore apre la politica aziendale nella lingua corrente, si sposta tra gli articoli con l'indice, passa allo stesso documento nell'altra lingua con «IT | EN» e torna alla home con **Torna al sito** (scenario SC-TL-12).
- **1.a2 · Navigazione dal telefono (TL-57).** Sotto 900 px il Visitatore usa la barra in fondo (**Prezzi**, **Auto**, **Richiedi**, **Chiama**, **Menu**). **Menu** apre un pannello dal basso con le altre sezioni, le animazioni, l'installazione quando è disponibile e la politica; si chiude con la croce, Esc, un tocco fuori o la scelta di una voce (scenario SC-TL-15).

*Note.* Le ancore delle sezioni sono localizzate (es. `#tariffe` e `#fares`). Il cambio lingua porta all'inizio della pagina.

**UC-TL-04 · Consultare la tariffa aeroportuale**

| Campo | Valore |
|---|---|
| Identificativo | UC-TL-04 |
| Data · Versione · Autore | 15/12/2026 · 1.0 · Denis7Kom (DK) |
| Descrizione | Il visitatore legge prezzo per meta e classe, acconto, saldo, attesa e condizioni di un transfer dall'aeroporto di Torino e contatta l'operatore. |
| Attore principale | Visitatore |
| Attori secondari | Operatore |
| Entry condition | La pagina è aperta. |
| Exit condition (successo) | Il visitatore conosce prezzo, acconto e saldo e può avviare la richiesta. |
| Exit condition (insuccesso) | Per una destinazione senza tariffa pubblicata il sito non indica prezzo: serve una quotazione dell'operatore. |
| Priorità · Frequenza | Alta · Alta (ogni richiesta con tariffa) |
| Rimandi | TL-R01, TL-R03, TL-R04, TL-MU-04, TL-MU-05, TL-MU-09, TL-MU-10 |

*Flusso principale*

1. Il Visitatore legge la mappa delle tariffe nel primo schermo, oppure la raggiunge con **Tariffe** dalla navigazione.
2. Il Sistema mostra le sei mete con il prezzo «da» (Torino €90, Sauze d’Oulx €249, Sestriere €302, Breuil-Cervinia €302, Montgenèvre €317, Serre Chevalier La Salle-les-Alpes €433), l'importo minimo €65,48 e l'acconto €65,48 detratto dal totale (TL-35).
3. Il Visitatore sceglie in **Quanto costa** meta e classe: il Sistema ricalcola prezzo, acconto e saldo (Torino e Business Class di serie: €100, €65,48, €34,52; Sestriere e First Class: €469, €65,48, €403,52).
3.b Il Visitatore legge in **Quanto costa** pedaggi, spese e metodi di pagamento.
4. Il Visitatore legge in **Inclusi, senza supplemento** attesa gratuita di due ore dall'arrivo effettivo, cancellazione gratuita fino a un'ora prima e servizi inclusi.
5. Il Visitatore sceglie una fermata e prosegue con UC-TL-01 (1.a4), oppure attiva **Richiedi un transfer** sotto il calcolo e prosegue con UC-TL-01 (1.a2).

*Flussi alternativi*

- **2.a1 · Destinazione non in elenco.** Il Visitatore contatta l'operatore per una quotazione su accordo.

*Note.* Gli importi sono arrotondati all'euro. L'attesa oltre le due ore non ha supplemento pubblicato: il conducente lascia l'aeroporto.

**UC-TL-05 · Installare e usare l'app**

| Campo | Valore |
|---|---|
| Identificativo | UC-TL-05 |
| Data · Versione · Autore | 22/12/2026 · 1.0 · Denis7Kom (DK) |
| Descrizione | Il visitatore aggiunge TaxiLux al telefono, apre l'app dall'icona e la consulta anche senza rete. |
| Attore principale | Visitatore |
| Entry condition | La pagina IT o EN è aperta su HTTPS. |
| Exit condition (successo) | L'icona TaxiLux è sul dispositivo e apre il sito a schermo intero. |
| Exit condition (insuccesso) | Il sito resta utilizzabile nel browser. |
| Priorità · Frequenza | Media · Bassa (clienti abituali) |
| Rimandi | TL-NF07, SC-TL-07 |

*Flusso principale*

1. Il Sistema mostra il riquadro «TaxiLux sul telefono» quando il browser permette l'installazione.
2. Il Visitatore attiva **Installa l'app** e conferma nella finestra del browser.
3. Il Sistema nasconde il riquadro.
4. Il Visitatore apre l'app dall'icona, oppure sceglie una scorciatoia: **Richiedi un transfer** apre la richiesta al passo Meta (UC-TL-01, 1.a3), **La flotta** porta alla flotta (UC-TL-02).

*Flussi alternativi*

- **1.a1 · iPhone e iPad.** Il Sistema mostra nel riquadro i passi «Condividi» e «Aggiungi alla schermata Home», senza pulsante.
- **1.a2 · Installazione non disponibile o app già aperta dall'icona.** Il riquadro non compare.
- **2.a1 · Il Visitatore rifiuta.** Il riquadro sparisce fino alla visita successiva; il sito non insiste.
- **4.a1 · Rete assente.** Il Sistema mostra in alto «Sei senza rete» con il numero di telefono e la copia salvata del sito, con le foto della flotta già salvate (TL-56). Quando la rete torna l'avviso sparisce.
- **4.a2 · Rete lenta (TL-56).** Se la rete non risponde entro 3 secondi il Sistema apre la copia salvata e la aggiorna quando la risposta arriva (scenario SC-TL-14).

#### 3.4.3 Modello a oggetti

| Oggetto | Tipo | Responsabilità | Nel codice |
|---|---|---|---|
| PaginaBoundary | Boundary | Mostra sezioni, navigazione e cambio lingua. | `index.html`, `en/index.html`, `style.css` |
| SchedaVeicoloBoundary | Boundary | Mostra classe, nome, capienza, foto e collegamento di una scheda. | `<template id="car-card">` e `createCar` in `site.js` |
| FiltroClasseBoundary | Boundary | Mostra i pulsanti di classe. | `#filters`, `selectClass` in `site.js` |
| BookingFacade | Control | Compone il collegamento per canale e lingua. | `bookingLinks.build` in `booking.js` |
| ChannelAdapter | Control | Traduce una richiesta neutrale in `tel:`, `wa.me` o `mailto:`. | `adapters` in `booking.js` |
| FotoProxy | Control | Monta una foto con una sola riserva e un esito finale nascosto. | `mountFleetImage` in `images.js` |
| FleetVehicle | Entity | Nome, categoria, foto, pagina fonte, posti di riferimento, accessibilità. | elementi di `fleet` in `fleet.js` |
| RouteFare | Entity | Origine, destinazione e prezzo pubblicato. | solo nel testo HTML delle due pagine |
| BookingRequest | Entity | Lingua, meta, classe, modello, data, orario, passeggeri e luogo di partenza usati per comporre il messaggio. | argomenti di `bookingLinks.build` |

Le relazioni sono nel [class diagram CD-TL-01](diagrams/CD-TL-01.md).

#### 3.4.4 Modello dinamico

- Stato della richiesta: [SCD-TL-01](diagrams/SCD-TL-01.md).
- Lingua e navigazione: [SD-TL-01](diagrams/SD-TL-01.md).
- Facade e Adapter per il contatto: [SD-TL-02](diagrams/SD-TL-02.md).
- Proxy foto e sorgente di riserva: [SD-TL-03](diagrams/SD-TL-03.md).

#### 3.4.5 Interfaccia utente

**Percorso di navigazione.** Il percorso è in [NP-TL-01](diagrams/NP-TL-01.md). In sintesi: Home (primo schermo con la mappa delle tariffe) → In numeri → Flotta (filtri, binario di schede) → Quanto costa → Come si prenota → Inclusi, senza supplemento → Dall'atterraggio alla meta → Servizi → Torino e Milano → Autisti → Recensioni → Domande frequenti → Contatti (TL-54); dal piè di pagina si apre la politica aziendale, su una pagina propria; dalla navigazione si raggiunge ogni sezione e il cambio lingua. Dalla mappa, da «Richiedi un transfer» e dalle schede parte la richiesta in tre passi (TL-49).

**Mockup.** Le immagini sono catture del sito dopo il redesign v2 (TL-10…TL-12), a 390 × 844 px salvo TL-MU-09 (1440 × 900 px), con «riduci movimento» attivo. Nelle catture della flotta le foto dei modelli non sono caricate, perché l'ambiente di cattura non raggiunge i siti delle fonti: compare lo sfondo di riserva. Il disegno di partenza è nel file Figma «TaxiLux — Redesign 2026» (variante A «Segnaletica 2.0»).

| ID | Immagine | Descrizione | Versione |
|---|---|---|---|
| TL-MU-01 | ![TL-MU-01](img/TL-MU-01.png) | Visitatore: primo schermo IT del redesign v2 con titolo, servizio 24/7, tempo di arrivo, tariffe fisse e azioni **Richiedi un transfer** e **Scopri la flotta**. | 2.0 |
| TL-MU-02 | ![TL-MU-02](img/TL-MU-02.png) | Visitatore: sezione Servizi con taxi in città, transfer aeroportuali, lunghe percorrenze, gruppi e VIP. | 2.0 |
| TL-MU-03 | ![TL-MU-03](img/TL-MU-03.png) | Visitatore: flotta con foto della Classe S, filtri di classe senza conteggio (qui «Special One») e binario orizzontale di schede con le foto di Sprinter e Crafter. | 2.0 |
| TL-MU-04 | ![TL-MU-04](img/TL-MU-04.png) | Visitatore: tabellone delle tariffe sul telefono, dall'aeroporto di Torino alle sei mete, con la linea gialla. | 2.0 |
| TL-MU-05 | ![TL-MU-05](img/TL-MU-05.png) | Visitatore: cartello giallo «Inclusi, senza supplemento» con attesa, seggiolini, bagagli, attrezzatura, accessibilità e cancellazione. | 2.0 |
| TL-MU-06 | ![TL-MU-06](img/TL-MU-06.png) | Visitatore: cartello contatti con telefono, WhatsApp ed email. | 2.0 |
| TL-MU-07 | ![TL-MU-07](img/TL-MU-07.png) | Visitatore: primo schermo EN, equivalente di TL-MU-01. | 2.0 |
| TL-MU-08 | ![TL-MU-08](img/TL-MU-08.png) | Visitatore: pannello «La tua richiesta» al passo Invio, con meta Sestriere €335, classe SUV e i tre canali. | 2.0 |
| TL-MU-09 | ![TL-MU-09](img/TL-MU-09.png) | Visitatore (1440 × 900 px): mappa delle linee con la fermata Sestriere scelta e il pannello della richiesta accanto al testo. | 2.0 |
| TL-MU-10 | ![TL-MU-10](img/TL-MU-10.png) | Visitatore: sezione «Come si prenota» in tre passi. | 2.0 |

## 4. Glossario

**IT/EN** sono le lingue di contenuto. **WhatsApp** è un'app esterna. **Operatività 24/7** è la disponibilità del servizio dichiarata dal referente. **Prezzo minimo** e **acconto** hanno lo stesso importo concordato, ma ruoli diversi. **Facade** è il punto unico che compone le richieste. **Adapter** traduce la richiesta nel formato di un canale. **Proxy** mette in carico le foto con una riserva. **Mockup (MU)** è la cattura di una schermata. La [matrice](MATRICE_TRACCIABILITA.md) collega requisiti, casi, componenti, test e schede.
