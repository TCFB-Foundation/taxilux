# Matrice di tracciabilità · TaxiLux

| Campo | Valore |
|---|---|
| Riferimento | TL-MT-ver1.1.3 |
| Documento | Matrice di tracciabilità |
| Progetto | TaxiLux Torino |
| Versione | 1.1.3 |
| Data | 15/12/2026 |
| Destinatario | Referente TaxiLux |
| Presentato da | Denis7Kom (DK) |
| Approvato da | [DA COMPLETARE] |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| 15/12/2026 | 1.0.0 | Versione precedente senza intestazione. | [DA COMPLETARE] |
| 15/12/2026 | 1.1.0 | Intestazione, Revision History, team e Sommario secondo lo standard di documento (TL-D2). | Denis7Kom (DK) |
| 15/12/2026 | 1.1.1 | Team members aggiornato. | Denis7Kom (DK) |
| 15/12/2026 | 1.1.2 | Aggiunte le intestazioni di sezione e il Sommario (TL-D4). | Denis7Kom (DK) |
| 15/12/2026 | 1.1.3 | Nuovi casi TC-TL-15, 16 e 17 collegati a requisiti e pattern (TL-D5). | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Product Owner, Scrum Master, Sviluppatore, Revisore | DK | GitHub: Denis7Kom |
| Taxilux Torino | Product Owner | TT | [DA COMPLETARE] |
| GodFobos | Scrum Master, Sviluppatore, Revisore | GF | GitHub: GodFobos |
| OnImInI-Aizen | Sviluppatore | OA | GitHub: OnImInI-Aizen |

## Sommario

- [Come leggere la matrice](#come-leggere-la-matrice)
- [Requisiti](#requisiti)
- [Pattern](#pattern)

## Come leggere la matrice

Leggere la matrice da sinistra a destra per individuare come un requisito sarà implementato e verificato. Leggerla al contrario per risalire al motivo di un test o di una scheda. L'associazione indica copertura progettata, non copertura eseguita; quest'ultima è nel [Test Report](test/TEST_REPORT.md).

## Requisiti

| Requisito | Scenario o caso d'uso | Componente o documento | Casi TC-TL | Scheda |
|---|---|---|---|---|
| TL-R01 | SC-TL-01, SC-TL-04, UC-TL-04 | Hero, servizi e condizioni | 01, 06, 14 | TL-01, TL-03 |
| TL-R02 | SC-TL-01, SC-TL-02, UC-TL-01 | BookingFacade, ChannelAdapter, contatti | 03, 04, 12, 15, 17 | TL-02 |
| TL-R03 | SC-TL-04, UC-TL-04 | Tariffe, acconto, extra e pagamenti | 05, 14, 17 | TL-03 |
| TL-R04 | SC-TL-04, UC-TL-04 | Condizioni aeroporto e cancellazione | 06 | TL-03 |
| TL-R05 | SC-TL-02, UC-TL-02 | Accessibilità e necessità di viaggio | 07, 14 | TL-03, TL-04 |
| TL-R06 | SC-TL-02, UC-TL-02 | Catalogo e proxy foto | 04, 07, 10 | TL-04, TL-05 |
| TL-R07 | SC-TL-03, UC-TL-03 | HTML bilingue, messaggi, azienda | 01, 02, 12, 14, 16 | TL-01, TL-02, TL-03 |
| TL-R08 | Tutti | CSS, viste, navigazione | 08, 09, 10, 13, 14 | TL-01, TL-05, TL-06 |
| TL-NF01 | SC-TL-03, UC-TL-03 | Focus e preferenze di moto | 08, 09 | TL-01, TL-06 |
| TL-NF02 | SC-TL-01, SC-TL-02, UC-TL-01, UC-TL-02 | Fallback foto e canali | 03, 10, 12, 15 | TL-02, TL-05 |
| TL-NF03 | Tutti | Budget media e stabilità del layout | 09, 13 | TL-05, TL-06 |
| TL-NF04 | SC-TL-03, UC-TL-03 | Percorsi statici e deployment | 02, 11 | TL-01, TL-07 |
| TL-NF05 | SC-TL-01, SC-TL-04, UC-TL-01, UC-TL-04 | Contenuto pubblico, canali, hosting | 11, 14 | TL-03, TL-07 |

## Pattern

| Pattern | Diagramma | Evidenza prevista | Scheda |
|---|---|---|---|
| Facade | SD-TL-02 | TC-TL-03/04/12/15/16/17 | TL-02 |
| Adapter | SD-TL-02 | TC-TL-03/04/12/15/16/17 | TL-02 |
| Proxy | SD-TL-03 | TC-TL-10 | TL-05 |

Fonti interne: [RAD](RAD.md), [SDD](SDD.md), [DPD](DPD.md), [diagrammi](diagrams/README.md), [TCS](test/TCS.md), [mappa](MAPPA_CARD.md). Gli ID delle schede sono stabili e rimangono distinti dai numeri assegnati da GitHub.
