# Matrice di tracciabilità · TaxiLux

Leggere la matrice da sinistra a destra per individuare come un requisito sarà implementato e verificato. Leggerla al contrario per risalire al motivo di un test o di una scheda. L'associazione indica copertura progettata, non copertura eseguita; quest'ultima è nel [Test Report](test/TEST_REPORT.md).

| Requisito | Scenario o caso d'uso | Componente o documento | Casi TC-TL | Scheda |
|---|---|---|---|---|
| TL-R01 | SC-01/04, UC04 | Hero, servizi e condizioni | 01, 06, 14 | TL-01, TL-03 |
| TL-R02 | SC-01/02, UC01 | BookingFacade, ChannelAdapter, contatti | 03, 04, 12 | TL-02 |
| TL-R03 | SC-04, UC04 | Tariffe, acconto, extra e pagamenti | 05, 14 | TL-03 |
| TL-R04 | SC-04, UC04 | Condizioni aeroporto e cancellazione | 06 | TL-03 |
| TL-R05 | SC-02, UC02 | Accessibilità e necessità di viaggio | 07, 14 | TL-03, TL-04 |
| TL-R06 | SC-02, UC02 | Catalogo e proxy foto | 04, 07, 10 | TL-04, TL-05 |
| TL-R07 | SC-03, UC03 | HTML bilingue, messaggi, azienda | 01, 02, 12, 14 | TL-01, TL-02, TL-03 |
| TL-R08 | Tutti | CSS, viste, navigazione | 08, 09, 10, 13, 14 | TL-01, TL-05, TL-06 |
| TL-NF01 | SC-03, UC03 | Focus e preferenze di moto | 08, 09 | TL-01, TL-06 |
| TL-NF02 | SC-01/02, UC01/02 | Fallback foto e canali | 03, 10, 12 | TL-02, TL-05 |
| TL-NF03 | Tutti | Budget media e stabilità del layout | 09, 13 | TL-05, TL-06 |
| TL-NF04 | SC-03, UC03 | Percorsi statici e deployment | 02, 11 | TL-01, TL-07 |
| TL-NF05 | SC-01/04, UC01/04 | Contenuto pubblico, canali, hosting | 11, 14 | TL-03, TL-07 |

| Pattern | Diagramma | Evidenza prevista | Scheda |
|---|---|---|---|
| Facade | SD-TL-02 | TC-TL-03/04/12 | TL-02 |
| Adapter | SD-TL-02 | TC-TL-03/04/12 | TL-02 |
| Proxy | SD-TL-03 | TC-TL-10 | TL-05 |

Fonti interne: [RAD](RAD.md), [SDD](SDD.md), [DPD](DPD.md), [diagrammi](diagrams/README.md), [TCS](test/TCS.md), [mappa](MAPPA_CARD.md). Gli ID delle schede sono stabili e rimangono distinti dai numeri assegnati da GitHub.
