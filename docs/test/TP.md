# TP · Piano di test

| Campo | Valore |
|---|---|
| Riferimento | TL-TP-ver1.1.1 |
| Documento | Test Plan |
| Progetto | TaxiLux Torino |
| Versione | 1.1.1 |
| Data | 15/12/2026 |
| Destinatario | Referente TaxiLux |
| Presentato da | Denis7Kom (DK) |
| Approvato da | [DA COMPLETARE] |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| 15/12/2026 | 1.0.0 | Revisione precedente 1.0 (Piano di verifica della baseline e delle iterazioni successive). | [DA COMPLETARE] |
| 15/12/2026 | 1.1.0 | Intestazione, Revision History, team e Sommario secondo lo standard di documento (TL-D2). | Denis7Kom (DK) |
| 15/12/2026 | 1.1.1 | Team members aggiornato. | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Product Owner, Scrum Master, Sviluppatore, Revisore | DK | GitHub: Denis7Kom |
| Taxilux Torino | Product Owner | TT | [DA COMPLETARE] |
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
| Navigazione IT/EN, catalogo, foto e fallback, tariffe, condizioni, contatti, accessibilità, pubblicazione. | Disponibilità operativa dei veicoli, consegna dei messaggi, servizio del provider, direttive di incasso e reale esecuzione della corsa. |

## 4. Features e classi di equivalenza

| Categoria | Scelte | Relazioni |
|---|---|---|
| Lingua | IT predefinita, EN, apertura diretta | La lingua del documento e del messaggio concordano. |
| Modello | Nessuna scelta, modello noto, configurazione incerta | La richiesta non inventa il modello o la capienza. |
| Tariffa | Percorso elencato, altra destinazione | Solo il percorso pubblicato ha prezzo fisso. |
| Attesa | Entro due ore, oltre due ore | Attesa misurata dopo arrivo effettivo. Non si aggiunge una tariffa dopo il limite. |
| Foto | Primaria valida, riserva valida, tutte indisponibili | La scheda non cambia altezza né perde l'azione quando la foto manca. |
| Canale | Telefono, WhatsApp, email, non disponibile | Il canale alternativo rimane raggiungibile. |
| Interfaccia | 320, 390, 768, 1440 px, tastiera, moto ridotto | Scorrimento, focus e regole ridotte verificati a parte. |

## 5. Criteri pass/fail

**PASS** se tutte le asserzioni del caso risultano osservate. **FAIL** se almeno un esito atteso è smentito. **BLOCKED** se manca l'ambiente o un dato indispensabile. **NOT RUN** se il caso non è stato eseguito. **PARZIALE** indica che è stata verificata solo una parte del caso e non vale come PASS. Ogni difetto contiene input, commit, ambiente, atteso, osservato e riproduzione.

## 6. Approccio

Eseguire i [casi TCS](TCS.md) in anteprima su browser desktop e mobile. Coprire entrambe le lingue, navigazione con tastiera, larghezze 320, 390, 768 e 1440 px, movimento ridotto e indisponibilità di una fotografia. Registrare commit, ambiente, esito e difetti.

Per la prima scheda eseguire i casi della mappa. Per test unitari usare la conversione dei tre Adapter, la scelta della lingua nella Facade e i tentativi del Proxy. Per integrazione verificare il percorso filtro → modello → contatto e la corrispondenza tra le due pagine. Per sistema e pilot eseguire la navigazione da desktop e mobile con una persona che prova a trovare un taxi, la tariffa e il mezzo accessibile. Per accettazione far rivedere contenuti e condizioni al referente. Per installazione verificare URL HTTPS e risorse senza sessione sul sito pubblicato.

Verificare il contrasto, il focus e i nomi accessibili secondo WCAG 2.2 AA come obiettivo, con controlli manuali oltre alle verifiche automatiche. Misurare il caricamento prima del rilascio e marcare i dati di campo come non disponibili finché non osservati.

## 7. Sospensione e ripristino

Sospendere la verifica di rilascio se esiste un prezzo errato, un canale con destinatario sbagliato, un problema di accessibilità che impedisce la richiesta o un ambiente incompleto. Ripristinare con commit identificato, ripetizione del caso e regressione dei percorsi connessi. Un'immagine esterna non disponibile può essere verificata come caso negativo controllato senza bloccare gli altri test.

## 8. Deliverable

TCS, Test Report per commit, matrice e issue di regressione ove necessarie. Conservare output sintetici e schermate prive di dati personali. Il report identifica cosa è stato realmente eseguito.

## 9. Materiale e ambiente

Browser desktop e simulazione viewport, almeno un telefono reale in pilot se disponibile, URL di anteprima e produzione, fixture sintetiche di viaggio e schede dei veicoli per il controllo di capienza. Non usare dati di clienti nei test.

## 10. Responsabilità e criteri di uscita

Chi implementa esegue i controlli locali. Il referente verifica le affermazioni pubbliche, il servizio e l'accettazione. Prima del rilascio devono essere eseguiti tutti i casi applicabili e risolti i blocchi di pubblicazione.

## 11. Test cases

Il dettaglio operativo è nel [TCS](TCS.md). La [matrice](../MATRICE_TRACCIABILITA.md) permette di vedere quali requisiti e schede copre ciascuna procedura.
