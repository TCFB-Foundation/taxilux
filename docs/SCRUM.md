# SCRUM · Piano operativo TaxiLux

| Campo | Valore |
|---|---|
| Riferimento | TL-SCRUM-ver1.1.1 |
| Documento | Piano operativo SCRUM |
| Progetto | TaxiLux Torino |
| Versione | 1.1.1 |
| Data | 15/12/2026 |
| Destinatario | Referente TaxiLux |
| Presentato da | Denis7Kom (DK) |
| Approvato da | [DA COMPLETARE] |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| 15/12/2026 | 1.0.0 | Revisione precedente 1.0 (Piano iniziale, nessuna assegnazione implicita). | [DA COMPLETARE] |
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

- [1. Obiettivo, ruoli e artefatti](#1-obiettivo-ruoli-e-artefatti)
- [2. Piano degli sprint](#2-piano-degli-sprint)
- [3. Eventi e aggiornamento](#3-eventi-e-aggiornamento)
- [4. Ingresso e uscita di una scheda](#4-ingresso-e-uscita-di-una-scheda)

## 1. Obiettivo, ruoli e artefatti

L'obiettivo di prodotto è un sito TaxiLux bilingue con un percorso di contatto comprensibile e condizioni verificabili. Il referente prodotto approva priorità, testi commerciali e rilascio. Chi implementa prepara una modifica collegata a una scheda e ne verifica la regressione. Il ruolo di facilitatore e l'eventuale revisore indipendente restano da assegnare se il gruppo si amplia.

Il **Product Backlog** è la [mappa delle schede](MAPPA_CARD.md). Lo **Sprint Backlog** è il sottoinsieme selezionato al planning, con obiettivo e dipendenze. L'**incremento** è una modifica verificata e pronta per la review.

## 2. Piano degli sprint

| Sprint | Obiettivo | Schede | Dipendenze e criterio della review |
|---|---|---|---|
| 1 | Un visitatore trova servizio e contatto nella propria lingua. | TL-01, TL-02 | Revisione dei flussi IT/EN e dei tre canali, con controlli da tastiera e senza invio reale. |
| 2 | Il cliente può valutare condizioni, mezzo e servizi. | TL-03, TL-04, TL-05 | Disponibilità delle prove di configurazione della flotta e delle informazioni aziendali. Revisione di prezzi, media e accessibilità. |
| 3 | Il sito è verificabile e pronto per il rilascio. | TL-06, TL-07 | Test e prova su hosting autorizzato, registro evidenze e approvazione del rilascio. |

Le date e la durata vengono fissate al planning. Le schede con dati mancanti possono progredire sui rami indipendenti, mantenendo visibile la dipendenza.

## 3. Eventi e aggiornamento

Planning definisce l'obiettivo, le schede e i casi attesi. L'aggiornamento operativo registra fatto, prossimo passo e blocchi nell'issue. La review mostra comportamento reale e scostamenti dal RAD. La retrospettiva registra almeno un miglioramento con azione verificabile. Il refinement aggiorna dipendenze, priorità e accettazione senza nascondere le modifiche allo scope.

## 4. Ingresso e uscita di una scheda

Pronta quando requisito, perimetro, file, casi di test, dipendenze e criterio atteso sono espliciti. Completata quando modifica e documenti sono collegati, i casi applicabili hanno evidenza, gli scostamenti sono riportati e il referente può valutare l'incremento. Una scheda di sviluppo approvata non autorizza automaticamente un rilascio.
