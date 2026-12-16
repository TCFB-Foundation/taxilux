# Diagrammi · TaxiLux

| Campo | Valore |
|---|---|
| Riferimento | TL-DGM-ver1.3.1 |
| Documento | Diagrammi |
| Progetto | TaxiLux Torino |
| Versione | 1.3.1 |
| Data | 15/12/2026 |
| Destinatario | Referente TaxiLux |
| Presentato da | Denis7Kom (DK) |
| Approvato da | Taxilux Torino (TT) |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| 15/12/2026 | 1.0.0 | Versione precedente senza intestazione. | Denis7Kom (DK) |
| 15/12/2026 | 1.1.0 | Intestazione, Revision History, team e Sommario secondo lo standard di documento (TL-D2). | Denis7Kom (DK) |
| 15/12/2026 | 1.1.1 | Team members aggiornato. | Denis7Kom (DK) |
| 15/12/2026 | 1.2.0 | Un file per diagramma con ID, versione e autori; indice (TL-D4). | Denis7Kom (DK) |
| 15/12/2026 | 1.2.1 | Ruolo di DK aggiornato secondo il Team Contract firmato. | Denis7Kom (DK) |
| 16/12/2026 | 1.3.0 | Nuovo SD-TL-06; NP-TL-01 2.0, SD-TL-04 e SD-TL-05 1.1 per il redesign v2 (TL-13). | Denis7Kom (DK) |
| 16/12/2026 | 1.3.1 | SD-TL-04 1.2: niente conteggio dei modelli (TL-40). | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Scrum Master, Sviluppatore | DK | GitHub: Denis7Kom |
| Taxilux Torino | Product Owner | TT | taxilux@gmail.com |
| GodFobos | Scrum Master, Sviluppatore, Revisore | GF | GitHub: GodFobos |
| OnImInI-Aizen | Sviluppatore | OA | GitHub: OnImInI-Aizen |

## Sommario

- [Indice](#indice)
- [Convenzioni](#convenzioni)
- [Diagramma ER](#diagramma-er)

## Indice

| ID | Titolo | Tipo | In riferimento a | Codice |
|---|---|---|---|---|
| [AD-TL-01](AD-TL-01.md) | Activity diagram del sistema corrente | Activity diagram | RAD 2.1 | `index.html`, `site.js`, `booking.js` |
| [AD-TL-02](AD-TL-02.md) | Activity diagram del sistema proposto | Activity diagram | RAD 3.1 · UC-TL-01…04 | `index.html`, `en/index.html`, `site.js`, `booking.js` |
| [UCD-TL-01](UCD-TL-01.md) | Attori e casi d'uso | Use case diagram | RAD 3.4.2 · UC-TL-01…04 | — |
| [CD-TL-01](CD-TL-01.md) | Modello a oggetti e class diagram | Class diagram | RAD 3.4.3 | `fleet.js`, `site.js`, `booking.js`, `images.js` |
| [SCD-TL-01](SCD-TL-01.md) | Stato della richiesta | Statechart diagram | RAD 3.4.4 · UC-TL-01 | — |
| [SCD-TL-02](SCD-TL-02.md) | Stato della foto di una scheda | Statechart diagram | RAD 3.4.4 · UC-TL-02 | `images.js` |
| [SD-TL-01](SD-TL-01.md) | Lingua e navigazione | Sequence diagram | UC-TL-03 · RAD 3.4.4 | `index.html`, `en/index.html` |
| [SD-TL-02](SD-TL-02.md) | Facade e Adapter per il contatto | Sequence diagram | UC-TL-01 · RAD 3.4.4 | `booking.js`, `site.js` |
| [SD-TL-03](SD-TL-03.md) | Proxy foto e sorgente di riserva | Sequence diagram | UC-TL-02 · RAD 3.4.4 | `images.js`, `site.js` |
| [SD-TL-04](SD-TL-04.md) | Filtro per classe | Sequence diagram | UC-TL-02 · RAD 3.4.4 | `site.js` |
| [SD-TL-05](SD-TL-05.md) | Tariffa aeroportuale e richiesta | Sequence diagram | UC-TL-04 · RAD 3.4.4 | `index.html`, `en/index.html`, `booking.js`, `site.js` |
| [SD-TL-06](SD-TL-06.md) | Richiesta in tre passi dalla mappa | Sequence diagram | UC-TL-01 (1.a4), UC-TL-04 · RAD 3.4.4 | `request-flow.js`, `site.js`, `booking.js` |
| [SS-TL-01](SS-TL-01.md) | Sottosistemi | Diagramma dei sottosistemi | SDD 3.2.1 | `index.html`, `style.css`, `fleet.js`, `site.js`, `booking.js`, `images.js` |
| [AR-TL-01](AR-TL-01.md) | Architettura a livelli | Diagramma architetturale | SDD 3.2.2 | tutti i file del sito |
| [DD-TL-01](DD-TL-01.md) | Deployment | Deployment diagram | SDD 3.3.1 | — |
| [NP-TL-01](NP-TL-01.md) | Percorso di navigazione | Navigazione | RAD 3.4.5 | `index.html`, `en/index.html` |
| [PD-TL-01](PD-TL-01.md) | Facade · BookingFacade | Diagramma del pattern | DPD 2.1 · UC-TL-01 | `booking.js` |
| [PD-TL-02](PD-TL-02.md) | Adapter · canali di contatto | Diagramma del pattern | DPD 2.3 · UC-TL-01 | `booking.js` |
| [PD-TL-03](PD-TL-03.md) | Proxy virtuale · foto | Diagramma del pattern | DPD 2.2 · UC-TL-02 | `images.js` |

## Convenzioni

Ogni diagramma ha un file proprio con ID, versione, data e autori. Gli ID seguono lo schema AD, UCD, CD, SCD, SD, SS, AR, DD, NP, PD con suffisso `-TL-nn`. I diagrammi rappresentano il sistema proposto, salvo AD-TL-01 che descrive il sistema corrente. Le attività di conferma e pagamento sono dell'operatore ed esterne al software del sito. Gli use case sono quelli del [RAD](../RAD.md). Ogni sequence diagram ha come prima colonna l'attore e riporta in quale caso d'uso rientra.

I diagrammi sono scritti in Mermaid e si vedono direttamente su GitHub.

## Diagramma ER

Non è presente. Il sito non ha un database né dati persistenti oltre ai file versionati: i dati sono descritti nel [SDD, sezione 4](../SDD.md#4-gestione-dei-dati-persistenti).
