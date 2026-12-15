# Design Patterns Document · TaxiLux

| Campo | Valore |
|---|---|
| Riferimento | TL-DPD-ver1.1.1 |
| Documento | Design Patterns Document |
| Progetto | TaxiLux Torino |
| Versione | 1.1.1 |
| Data | 15/12/2026 |
| Destinatario | Referente TaxiLux |
| Presentato da | Denis7Kom (DK) |
| Approvato da | [DA COMPLETARE] |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| 15/12/2026 | 1.0.0 | Revisione precedente 1.0 (Progetto; Contratti, partecipanti, diagrammi e criteri di verifica). | [DA COMPLETARE] |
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
- [2. Design patterns](#2-design-patterns)

## 1. Introduzione

Il DPD specifica tre decisioni strutturali del sito statico. Per ciascuna indica scopo, problema, soluzione, interazioni e conseguenze. I nomi delle interfacce sono proposte da implementare. L'attuale `site.js` contiene funzioni dirette per foto e richiesta email. Non implica che i tre pattern siano già presenti.

### 1.1 Scopo del sistema

TaxiLux permette di esplorare il catalogo e avviare una richiesta esterna. Il punto critico è rendere uguali dati e disponibilità dichiarate tra i due percorsi linguistici e mantenere funzionante l'interfaccia quando una foto esterna fallisce.

### 1.2 Definizioni

**Boundary** è il punto di contatto con l'utente. **Facade** semplifica l'accesso a servizi correlati. **Adapter** traduce un contratto di dati in quello del destinatario. **Proxy** espone lo stesso contratto del servizio rappresentato, interponendo una politica di accesso.

### 1.3 Riferimenti

[RAD](RAD.md), [SDD](SDD.md), [diagrammi](diagrams/README.md), [TCS](test/TCS.md), [matrice](MATRICE_TRACCIABILITA.md).

## 2. Design patterns

- [2.1 Facade · costruzione della richiesta](patterns/FACADE.md)
- [2.2 Proxy · caricamento delle foto](patterns/PROXY.md)
- [2.3 Adapter · conversione per i canali esterni](patterns/ADAPTER.md)

La Facade e gli Adapter operano nello stesso percorso. Il Proxy è indipendente e non può impedire il passaggio dal catalogo alla richiesta. I contratti possono essere realizzati con moduli o funzioni JavaScript. L'uso di classi non è un vincolo.
