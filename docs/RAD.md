# RAD · Requisiti e casi d’uso

| Campo | Valore |
|---|---|
| Riferimento | TL-RAD-ver1.1.0 |
| Documento | Requirements Analysis Document |
| Progetto | TaxiLux Torino |
| Versione | 1.1.0 |
| Data | 2026-12-15 |
| Destinatario | Referente TaxiLux |
| Presentato da | Den |
| Approvato da | [DA COMPLETARE] |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| [DA COMPLETARE] | 1.0.0 | Revisione precedente 1.0 (Specifica di progetto; Requisiti, scenari, modello statico e dinamico). | [DA COMPLETARE] |
| 2026-12-15 | 1.1.0 | Intestazione, Revision History, team e Sommario secondo lo standard di documento (TL-D2). | Den |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Den | [DA COMPLETARE] | Den | GitHub: Denis7Kom |
| [DA COMPLETARE] | [DA COMPLETARE] | [DA COMPLETARE] | [DA COMPLETARE] |

## Sommario

- [1. Introduzione](#1-introduzione)
- [2. Sistema corrente](#2-sistema-corrente)
- [3. Sistema proposto](#3-sistema-proposto)
- [4. Glossario e tracciabilità](#4-glossario-e-tracciabilità)

## 1. Introduzione

### 1.1 Obiettivo del sistema

Permettere a chi cerca un taxi o un transfer di capire dove opera TaxiLux, stimare il costo quando esiste una tariffa pubblicata, scegliere un mezzo appropriato e contattare l'operatore da mobile o desktop.

### 1.2 Confini, attori e criteri di successo

Il sito fornisce informazioni e compone collegamenti. Il **visitatore** sceglie lingua, percorso, mezzo e canale. L'**operatore** verifica posti effettivi, disponibilità e costi e conferma la richiesta fuori dal sito. Le app di **telefono, email e WhatsApp** gestiscono la comunicazione. Il sito non gestisce identità, incassi, stato della prenotazione o tracciamento. Il progetto riesce quando i quattro casi d'uso sono verificabili nelle due lingue, le tariffe sono coerenti e il contatto è utilizzabile anche in caso di foto assente.

### 1.3 Definizioni, riferimenti e panoramica

**Acconto** è la parte del prezzo versata alla prenotazione. **Capienza** è il numero di passeggeri oltre al conducente. **Richiesta** è il contatto avviato dal cliente. **Conferma** è l'accordo comunicato dall'operatore. Il processo di sviluppo si legge in [SOW](SOW.md), [SDD](SDD.md) e [SCRUM](SCRUM.md).

## 2. Sistema corrente

Il sito in italiano presenta 29 modelli, filtri, sei tariffe e collegamenti di contatto. Nel codice osservato l'email della scheda contiene il modello e la pagina può mostrare una foto esterna o una sorgente di riserva. Non è stato osservato un flusso inglese completo né un inventario di capienze verificate per i singoli mezzi. Il processo corrente è illustrato in [AD-TL-01](diagrams/README.md).

## 3. Sistema proposto

### 3.1 Flusso operativo

Dal primo schermo si può scegliere se contattare l'operatore o confrontare i servizi, le tariffe e i modelli. Il contatto si apre con una scelta esplicita dell'utente; la conferma arriva dall'operatore. Il flusso, comprese indisponibilità e cambio di canale, è descritto in [AD-TL-02](diagrams/README.md).

### 3.2 Requisiti funzionali e regole del servizio

| ID | Requisito |
|---|---|
| TL-R01 | Taxi e transfer 24/7 a Torino e Milano. Per le richieste immediate indicare 30 minuti per l’arrivo del veicolo, con conferma della disponibilità da parte dell’operatore. Transfer tra aeroporti, percorsi interurbani e verso Roma, viaggi lunghi o di più giorni, gruppi su più mezzi e auto con conducente per più ore. Altri aeroporti e viaggi internazionali su accordo. |
| TL-R02 | Contatti via telefono, WhatsApp ed email. Il cliente può indicare il veicolo preciso, percorso, orario, passeggeri e necessità. Il sito chiarisce che l’invio apre una richiesta e che l’operatore conferma l’ordine. |
| TL-R03 | Sei tariffe fisse dall’aeroporto di Torino, per veicolo e per viaggio entro la capienza. Torino €100, Sauze d’Oulx €277, Sestriere €335, Breuil-Cervinia €335, Montgenèvre €352, Serre Chevalier €481. Sono gli importi pubblicati, arrotondati all’euro e confermati dal referente. Costituiscono l’elenco di riferimento dei test (TC-TL-05). Importo minimo €65,48. Acconto €65,48 alla prenotazione incluso nel prezzo, saldo dopo. Pedaggi, parcheggi e spese del conducente per più giorni da concordare. Pagamento con carta, Apple Pay, Google Pay, bonifico o fattura anche ai privati. |
| TL-R04 | Accoglienza con cartello in aeroporto, due ore d’attesa gratuita dall’arrivo effettivo anche in caso di ritardo. Alla scadenza il conducente lascia l’aeroporto. Cancellazione gratuita fino a un’ora prima. |
| TL-R05 | Seggiolini, bagagli extra, attrezzatura sportiva, trasporto in trasportino chiuso e veicolo accessibile senza supplemento. Volkswagen Crafter e Mercedes-Benz Sprinter per accessibilità, con conferma dell’allestimento. Acqua, salviette e ricarica iOS/Android inclusi. |
| TL-R06 | Catalogo per categoria e modello. Con più configurazioni documentate usare il minimo pertinente alla versione passeggeri, sottraendo il conducente solo se il dato di partenza lo include. Il valore di riferimento non sostituisce la configurazione reale del mezzo. Vedi [registro decisioni](DECISIONI.md). |
| TL-R07 | Contenuti e interfaccia in italiano e inglese. Presentare la storia dal 2011, la formazione iniziale degli autisti, l’esperienza con il servizio VIP e la collaborazione con hotel e boutique aeroportuali senza elencare nomi. Indicare italiana, inglese e spagnola tra le lingue disponibili e le altre su richiesta. |
| TL-R08 | Navigazione da tastiera, contrasto adeguato, rispetto della preferenza di movimento ridotto e flussi utilizzabili da telefono. Nessun sistema di analytics nella prima versione. |

### 3.3 Requisiti non funzionali

| ID | Qualità | Criterio osservabile |
|---|---|---|
| TL-NF01 | Usabilità e accessibilità | Test da tastiera, focus riconoscibile e azione primaria raggiungibile. Verifiche WCAG 2.2 AA previste da TP. Evitare moto decorativo se richiesto dal sistema. |
| TL-NF02 | Affidabilità | Un'immagine o un'app esterna indisponibile non blocca la lettura del modello o gli altri contatti. Il sito non dichiara inviata una richiesta che non può osservare. |
| TL-NF03 | Prestazioni | Layout stabile da 320 px in su, budget e misure distinti nel TP. Le metriche di campo non si deducono dai controlli locali. |
| TL-NF04 | Supportabilità e packaging | Asset con percorsi relativi, dati di catalogo centralizzati, pacchetto statico testato sotto percorso di progetto. |
| TL-NF05 | Dati e pubblicazione | Nessun segreto, strumento di analytics o dato di pagamento entra nel sito. Conferma dei dati del fornitore e verifica delle condizioni dell'host prima del rilascio. |

### 3.4 Modelli del sistema e casi d’uso

- **UC-TL-01 · Richiesta.** Il visitatore legge servizio e condizioni, sceglie un modello o descrive il viaggio, apre il canale di contatto e invia la richiesta. L’operatore conferma disponibilità, costi e prenotazione.
- **UC-TL-02 · Catalogo.** Il visitatore filtra una classe, controlla il modello e indica il numero di passeggeri. Se la capienza non è confermata, il sito rimanda alla conferma dell’operatore.
- **UC-TL-03 · Lingua.** Il visitatore cambia lingua e ritrova il contenuto e il canale di contatto equivalenti.
- **UC-TL-04 · Trasferimento aeroportuale.** Il visitatore legge prezzo, acconto e attesa, specifica volo e necessità, quindi contatta l’operatore.

| Scenario | Attore, trigger e precondizione | Flusso normale | Alternative e postcondizione |
|---|---|---|---|
| SC-TL-01 · Auto subito | Visitatore a Torino, apre la Home e cerca un taxi. | Legge operatività e tempo di arrivo; sceglie di chiamare; l'operatore verifica e risponde. | Se la chiamata non parte, vede numero scritto, email e WhatsApp. Il solo clic non conferma il viaggio. |
| SC-TL-02 · Viaggio con esigenze | Passeggero cerca un veicolo accessibile e comunica numero di persone e necessità. | Filtra il catalogo, vede Crafter e Sprinter, indica il mezzo e aspetta la conferma. | Se il veicolo disponibile ha una configurazione differente, l'operatore indica l'alternativa. Nessuna capienza stimata è promessa al cliente. |
| SC-TL-03 · Cliente internazionale | Visitatore atterra sulla pagina italiana e seleziona English. | Legge le stesse condizioni nella propria lingua e apre un messaggio inglese. | Se entra direttamente in EN, può tornare in IT. I dati e i prezzi sono equivalenti in entrambe le versioni. |
| SC-TL-04 · Volo in ritardo | Passeggero sceglie la tariffa aeroporto–Torino e fornisce l'orario. | Legge €100, acconto incluso e attesa calcolata dall'arrivo effettivo. L'operatore conferma volo e punto d'incontro. | Se supera due ore dopo l'arrivo il conducente lascia l'aeroporto. Per destinazioni senza tariffa si richiede quotazione. |

**Oggetti:** `FleetVehicle` identifica il modello e conserva le fonti della foto; `RouteFare` collega origine, destinazione e prezzo; `BookingRequest` raccoglie i dettagli del contatto; `ChannelAdapter` traduce il messaggio. Le interazioni, gli stati e la navigazione sono definiti in [UCD, CD, SCD, SD e wireframe](diagrams/README.md).

## 4. Glossario e tracciabilità

**IT/EN** sono le lingue di contenuto. **WhatsApp** è un'app esterna. **Operatività 24/7** è la disponibilità del servizio dichiarata dal referente. **Prezzo minimo** e **acconto** hanno lo stesso importo concordato, ma ruoli diversi. La [matrice](MATRICE_TRACCIABILITA.md) collega requisiti, casi, componenti, test e schede.
