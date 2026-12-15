# SCRUM · Piano operativo TaxiLux

| Campo | Valore |
|---|---|
| Riferimento | TL-SCRUM-ver1.2.0 |
| Documento | Piano operativo SCRUM |
| Progetto | TaxiLux Torino |
| Versione | 1.2.0 |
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
| 15/12/2026 | 1.2.0 | User story con Story Points, foglio di sprint, Definition of Done e eventi (TL-D6). | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Product Owner, Scrum Master, Sviluppatore, Revisore | DK | GitHub: Denis7Kom |
| Taxilux Torino | Product Owner | TT | [DA COMPLETARE] |
| GodFobos | Scrum Master, Sviluppatore, Revisore | GF | GitHub: GodFobos |
| OnImInI-Aizen | Sviluppatore | OA | GitHub: OnImInI-Aizen |

## Sommario

- [1. Obiettivo, ruoli e artefatti](#1-obiettivo-ruoli-e-artefatti)
- [2. Stima del backlog](#2-stima-del-backlog)
- [3. Piano degli sprint](#3-piano-degli-sprint)
- [4. Eventi e aggiornamento](#4-eventi-e-aggiornamento)
- [5. Ingresso e uscita di una scheda](#5-ingresso-e-uscita-di-una-scheda)

## 1. Obiettivo, ruoli e artefatti

L'obiettivo di prodotto è un sito TaxiLux bilingue con un percorso di contatto comprensibile e condizioni verificabili. Il Product Owner (TT per i contenuti commerciali, DK per il prodotto) approva priorità, testi e rilascio. Lo Scrum Master (DK, GF) cura il processo. Gli Sviluppatori (DK, GF, OA) realizzano le schede. I Revisori (DK, GF) leggono le modifiche prima del merge. Una persona non rivede il proprio lavoro: dove l'autore è l'unico revisore disponibile il limite è dichiarato nella scheda.

Il **Product Backlog** è la [mappa delle schede](MAPPA_CARD.md) più le user story della sezione 2. Lo **Sprint Backlog** è il sottoinsieme scelto al planning, con obiettivo e dipendenze. L'**incremento** è una modifica verificata e pronta per la review.

## 2. Stima del backlog

### 2.1 Metodo

Ogni user story deriva da un requisito funzionale del [RAD](RAD.md) (`US-TL-nn` = `TL-Rnn`) e usa il modello «In quanto [ruolo] voglio [azione] per [beneficio]». La priorità è quella del RAD. Gli Story Points (SP) misurano il lavoro complessivo, test compresi, sulla scala di Fibonacci 1, 2, 3, 5, 8, 13. Le voci da 8 o più si dividono. Nel metodo di riferimento ogni membro vota da solo e l'SP è la media arrotondata alla scala; i voti dei membri sono colonne da compilare.

### 2.2 Stima delle user story

La colonna SP riporta la stima iniziale del redattore del documento. Si sostituisce con la media dei voti quando il team li ha espressi.

| ID | User story | Priorità | Voto DK | Voto GF | Voto OA | SP |
|---|---|---|---|---|---|---|
| US-TL-01 | In quanto cliente voglio sapere che il servizio copre Torino e Milano a tutte le ore per decidere se contattare TaxiLux. | Alta | [DA COMPLETARE] | [DA COMPLETARE] | [DA COMPLETARE] | 3 |
| US-TL-02 | In quanto cliente voglio scegliere telefono, WhatsApp o email con modello e partenza già indicati per chiedere un transfer senza riscrivere i dati. | Alta | [DA COMPLETARE] | [DA COMPLETARE] | [DA COMPLETARE] | 5 |
| US-TL-03 | In quanto cliente voglio leggere le sei tariffe fisse, l'acconto e il saldo per conoscere il costo prima di chiedere. | Alta | [DA COMPLETARE] | [DA COMPLETARE] | [DA COMPLETARE] | 3 |
| US-TL-04 | In quanto cliente voglio conoscere attesa gratuita e cancellazione per sapere cosa succede se il volo ritarda. | Alta | [DA COMPLETARE] | [DA COMPLETARE] | [DA COMPLETARE] | 2 |
| US-TL-05 | In quanto cliente con esigenze di viaggio voglio sapere quali mezzi sono accessibili e cosa è incluso per scegliere il veicolo giusto. | Media | [DA COMPLETARE] | [DA COMPLETARE] | [DA COMPLETARE] | 3 |
| US-TL-06 | In quanto cliente voglio sfogliare la flotta per classe e vedere capienza e foto per scegliere il modello. | Alta | [DA COMPLETARE] | [DA COMPLETARE] | [DA COMPLETARE] | 5 |
| US-TL-07 | In quanto cliente straniero voglio leggere il sito in inglese per capire il servizio. | Alta | [DA COMPLETARE] | [DA COMPLETARE] | [DA COMPLETARE] | 5 |
| US-TL-08 | In quanto visitatore con tastiera o telefono voglio un sito utilizzabile e leggibile per completare la richiesta. | Media | [DA COMPLETARE] | [DA COMPLETARE] | [DA COMPLETARE] | 5 |
| | **Totale** | | | | | **31** |

La priorità di ogni US è quella della riga corrispondente del RAD, sezione dei requisiti funzionali.

## 3. Piano degli sprint

| Sprint | Obiettivo | Schede | Dipendenze e criterio della review |
|---|---|---|---|
| 1 | Un visitatore trova servizio e contatto nella propria lingua. | TL-01, TL-02 | Revisione dei flussi IT/EN e dei tre canali, con controlli da tastiera e senza invio reale. |
| 2 | Il cliente può valutare condizioni, mezzo e servizi. | TL-03, TL-04, TL-05 | Disponibilità delle prove di configurazione della flotta e delle informazioni aziendali. Revisione di prezzi, media e accessibilità. |
| 3 | Il sito è verificabile e pronto per il rilascio. | TL-06, TL-07 | Test e prova su hosting autorizzato, registro evidenze e approvazione del rilascio. |

Le date e la durata di ogni sprint sono `[DA COMPLETARE]` e si fissano al planning.

### 3.1 Foglio di sprint

Stato letto dalle issue GitHub al 15/12/2026. Assegnatario e revisore sono `[DA COMPLETARE]` finché il team non li conferma.

| Scheda | Nome | Area | Priorità | Assegnata a | Revisore | Stato |
|---|---|---|---|---|---|---|
| TL-01 | Home, servizi e navigazione IT/EN (#1) | Sito | Alta | [DA COMPLETARE] | [DA COMPLETARE] | Completata |
| TL-02 | Facade e Adapter per la richiesta (#2) | Sito | Alta | [DA COMPLETARE] | [DA COMPLETARE] | Completata |
| TL-03 | Condizioni, tariffe e informazioni (#3) | Contenuti | Alta | [DA COMPLETARE] | [DA COMPLETARE] | Completata |
| TL-04 | Capienza e accessibilità della flotta (#4) | Dati | Media | [DA COMPLETARE] | [DA COMPLETARE] | Completata |
| TL-05 | Foto e fallback (#5) | Sito | Media | [DA COMPLETARE] | [DA COMPLETARE] | Completata |
| TL-06 | Accessibilità, prestazioni, regressioni (#6) | Test | Alta | [DA COMPLETARE] | [DA COMPLETARE] | Aperta |
| TL-07 | Hosting e collaudo del rilascio (#7) | Rilascio | Alta | [DA COMPLETARE] | [DA COMPLETARE] | Aperta |
| TL-CI | CI e regole di contribuzione (#8) | Repo e pipeline | Media | [DA COMPLETARE] | [DA COMPLETARE] | Completata |
| TL-T1 | Test automatici (#27) | Test | Alta | [DA COMPLETARE] | [DA COMPLETARE] | Completata |
| TL-D1…D5 | Pacchetto documenti e test (#18–#22) | Documenti | Alta | [DA COMPLETARE] | [DA COMPLETARE] | Completate |
| TL-D6…D8 | Processo, manuali, verifica finale (#23–#25) | Documenti | Media | [DA COMPLETARE] | [DA COMPLETARE] | D6 in corso; D7 e D8 aperte |

Le schede si dimensionano con gli SP quando il team ha votato. Velocity (SP completati per sprint) e burndown si calcolano solo da questi dati e non si stimano prima.

## 4. Eventi e aggiornamento

- **Planning:** obiettivo, schede, casi TCS attesi. Nello sprint non si aggiunge nulla senza il Product Owner.
- **Aggiornamento operativo (daily):** al massimo 15 minuti, anche scritto nell'issue: fatto, prossimo passo, blocchi.
- **Review:** comportamento reale e scostamenti dal RAD.
- **Retrospettiva:** da due a tre azioni verificabili, registrate nel [verbale](meetings/README.md).
- **Refinement:** aggiorna dipendenze, priorità e accettazione senza nascondere le modifiche allo scope.

Agenda e verbale seguono i modelli di [meetings](meetings/README.md).

## 5. Ingresso e uscita di una scheda

**Pronta** quando requisito, perimetro, file, casi di test, dipendenze e criterio atteso sono espliciti.

**Definition of Done (codice):**
- modifica e documenti collegati nello stesso PR;
- `node --check`, `node scripts/check-site.mjs` e `npm test` eseguiti e riportati;
- casi TCS applicabili con evidenza o limite dichiarato;
- parità IT/EN e verifica desktop e mobile per le modifiche visive;
- CI verde e revisione di un'altra persona;
- il referente può valutare l'incremento.

**Definition of Done (documenti):** tutte le sezioni presenti, intestazione e Revision History aggiornate, ID e riferimenti coerenti, un'altra persona ha riletto, il file è nella cartella prevista.

Una scheda approvata non autorizza un rilascio pubblico. Una scheda passa a «Completata» dopo la review di un'altra persona.
