# Design Patterns Document · TaxiLux

| Campo | Valore |
|---|---|
| Riferimento | TL-DPD-ver1.1.0 |
| Documento | Design Patterns Document |
| Progetto | TaxiLux Torino |
| Versione | 1.1.0 |
| Data | 2026-12-15 |
| Destinatario | Referente TaxiLux |
| Presentato da | Den |
| Approvato da | [DA COMPLETARE] |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| [DA COMPLETARE] | 1.0.0 | Revisione precedente 1.0 (Progetto; Contratti, partecipanti, diagrammi e criteri di verifica). | [DA COMPLETARE] |
| 2026-12-15 | 1.1.0 | Intestazione, Revision History, team e Sommario secondo lo standard di documento (TL-D2). | Den |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Den | [DA COMPLETARE] | Den | GitHub: Denis7Kom |
| [DA COMPLETARE] | [DA COMPLETARE] | [DA COMPLETARE] | [DA COMPLETARE] |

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
