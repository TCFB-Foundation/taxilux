# TaxiLux Torino · Documentazione di progetto

| Documento | Contenuto |
|---|---|
| [SOW](SOW.md) | Ambito, obiettivi e consegna |
| [RAD](RAD.md) | Requisiti e casi d’uso |
| [SDD](SDD.md) | Architettura e responsabilità dei file |
| [DESIGN](DESIGN.md) | Direzione visiva, comportamento e fonti UX |
| [TP](test/TP.md) | Piano di test e criteri di rilascio |
| [TCS](test/TCS.md) | Casi di test con test frame, flusso di eventi e oracolo |
| [TIR](test/TIR.md), [TIRT](test/TIRT.md), [TSR](test/TSR.md) | Ambiente e incidenti, log degli esiti, sintesi dell'esecuzione |
| [MAPPA_CARD](MAPPA_CARD.md) | Schede di lavoro, dipendenze e stato |
| [Verifica finale](VERIFICA_FINALE.md) | Differenze trovate, verifiche eseguite e punti non verificati |
| [DECISIONI](DECISIONI.md) | Decisioni, dati mancanti e pubblicazione |
| [DPD](DPD.md) | Design pattern con contratti, partecipanti e conseguenze |
| [Facade](patterns/FACADE.md), [Proxy](patterns/PROXY.md), [Adapter](patterns/ADAPTER.md) | Specifiche distinte dei pattern |
| [Diagrammi](diagrams/README.md) | Activity, use case, class, statechart, sequenze, deployment e percorso UI |
| [Test Report](test/TEST_REPORT.md) | Esiti della baseline e verifiche rimaste |
| [SCRUM](SCRUM.md) | User story con Story Points, piano e foglio di sprint, Definition of Done |
| [Team Contract](TEAM_CONTRACT.md) | Regole del team e punti ancora da concordare |
| [Riunioni](meetings/README.md) | Modelli di agenda e verbale |
| [PIPELINE](PIPELINE.md) | Audit di repository e CI con etichette di stato |
| [Matrice](MATRICE_TRACCIABILITA.md) | Tracciabilità tra requisiti, architettura, test e schede |
| [Flotta](FLOTTA.md) | Posti di riferimento e fonti per modello |
| [Manuali](manuali/README.md) | Manuale d'uso, di manutenzione e di installazione |
| [Rilascio](RELEASE.md) | Pacchetto di anteprima, collaudo e ripristino |

Il sito esistente è la base del progetto. I documenti distinguono i requisiti concordati dalle proposte tecniche e dagli esiti di test ancora da verificare.

## Convenzioni dei documenti

Ogni documento inizia con tabella di riferimento (`TL-<SIGLA>-verX.Y.Z`), Revision History, Team members e Sommario. I dati non noti non si inventano: si chiedono al referente prima di scrivere il documento.

| Elemento | Schema ID |
|---|---|
| Requisiti | TL-R01…, TL-NF01… |
| Caso d'uso, scenario | UC-TL-nn, SC-TL-nn |
| Diagrammi | UCD-TL-nn, CD-TL-nn, SD-TL-nn, SCD-TL-nn, AD-TL-nn, DD-TL-nn |
| Test case, incidente | TC-TL-nn, TI-TL-nn |
| Scheda di lavoro | TL-01… (distinta dai numeri GitHub) |
