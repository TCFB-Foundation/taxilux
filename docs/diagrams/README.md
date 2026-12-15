# Diagrammi · TaxiLux

| Campo | Valore |
|---|---|
| Riferimento | TL-DGM-ver1.1.1 |
| Documento | Diagrammi |
| Progetto | TaxiLux Torino |
| Versione | 1.1.1 |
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

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Product Owner, Scrum Master, Sviluppatore, Revisore | DK | GitHub: Denis7Kom |
| Taxilux Torino | Product Owner | TT | [DA COMPLETARE] |
| GodFobos | Scrum Master, Sviluppatore, Revisore | GF | GitHub: GodFobos |
| OnImInI-Aizen | Sviluppatore | OA | GitHub: OnImInI-Aizen |

## Sommario

- [AD-TL-01 · Activity diagram del sistema corrente](#ad-tl-01--activity-diagram-del-sistema-corrente)
- [AD-TL-02 · Activity diagram del sistema proposto](#ad-tl-02--activity-diagram-del-sistema-proposto)
- [UCD-TL-01 · Attori e casi d'uso](#ucd-tl-01--attori-e-casi-duso)
- [CD-TL-01 · Modello a oggetti e class diagram concettuale](#cd-tl-01--modello-a-oggetti-e-class-diagram-concettuale)
- [SCD-TL-01 · Stato della richiesta](#scd-tl-01--stato-della-richiesta)
- [SD-TL-01 · Lingua e navigazione](#sd-tl-01--lingua-e-navigazione)
- [SD-TL-02 · Facade e Adapter per il contatto](#sd-tl-02--facade-e-adapter-per-il-contatto)
- [SD-TL-03 · Proxy foto e sorgente di riserva](#sd-tl-03--proxy-foto-e-sorgente-di-riserva)
- [DD-TL-01 · Sottosistemi, architettura e deployment](#dd-tl-01--sottosistemi-architettura-e-deployment)
- [UI-TL-01 · Percorso e wireframe](#ui-tl-01--percorso-e-wireframe)

I diagrammi rappresentano il sistema proposto salvo indicazione. Le attività di conferma e pagamento sono dell'operatore, esterne al software del sito. Le etichette richiamano i casi d'uso del [RAD](../RAD.md).

## AD-TL-01 · Activity diagram del sistema corrente

```mermaid
flowchart TD
  Open[Visitatore apre la pagina italiana] --> View[Consulta flotta e tariffe]
  View --> Pick{Come contattare TaxiLux?}
  Pick -->|Scheda| Email[Apri email con il modello]
  Pick -->|Contatti| Channel[Apri telefono, WhatsApp o email]
  Email --> Human[Il cliente contatta l'operatore]
  Channel --> Human
  Human --> Confirm[L'operatore gestisce la richiesta]
```

## AD-TL-02 · Activity diagram del sistema proposto

```mermaid
flowchart TD
  Open[Apri sito] --> Lang[Scegli IT o EN]
  Lang --> Need{Cosa serve al cliente?}
  Need -->|Veicolo| Fleet[Filtra e individua un modello]
  Need -->|Prezzo| Fare[Leggi tariffa e condizioni]
  Need -->|Contatto| Contact[Scegli un canale]
  Fleet --> Contact
  Fare --> Contact
  Contact --> App[Il sito apre il canale scelto]
  App --> Choices{Il cliente invia la richiesta?}
  Choices -->|No| Contact
  Choices -->|Sì| Agent[L'operatore verifica disponibilità e costi]
  Agent --> Outcome{Il mezzo è disponibile?}
  Outcome -->|Sì| Confirm[Conferma e acconto]
  Outcome -->|No| Alternative[Il cliente valuta un'alternativa]
```

## UCD-TL-01 · Attori e casi d'uso

```mermaid
flowchart LR
  Visitor((Visitatore))
  Operator((Operatore TaxiLux))
  Ext((Canali esterni))
  subgraph Site[Sito TaxiLux]
    UC01([UC-TL-01 Avviare una richiesta di contatto])
    UC02([UC-TL-02 Consultare la flotta])
    UC03([UC-TL-03 Cambiare lingua])
    UC04([UC-TL-04 Consultare la tariffa aeroportuale])
  end
  Visitor --- UC01 & UC02 & UC03 & UC04
  UC01 --- Ext
  Ext --- Operator
```

## CD-TL-01 · Modello a oggetti e class diagram concettuale

```mermaid
classDiagram
  class FleetVehicle {
    name
    category
    photoSource
    passengerCapacity
  }
  class RouteFare {
    origin
    destination
    amountCents
  }
  class BookingRequest {
    locale
    vehiclePreference
    route
    passengers
  }
  class BookingFacade
  class ChannelAdapter {
    <<interface>>
    +buildLink()
  }
  class ImagePort {
    <<interface>>
    +mount()
  }
  class FleetImageProxy
  BookingRequest --> "0..1" FleetVehicle
  BookingRequest --> "0..1" RouteFare
  BookingFacade --> BookingRequest
  BookingFacade --> ChannelAdapter
  FleetImageProxy ..|> ImagePort
```

## SCD-TL-01 · Stato della richiesta

```mermaid
stateDiagram-v2
  [*] --> InConsultazione
  InConsultazione --> CanaleAperto: scelta del cliente
  CanaleAperto --> InConsultazione: chiusura senza invio
  CanaleAperto --> Ricevuta: invio esterno
  Ricevuta --> Confermata: conferma operatore
  Ricevuta --> Alternativa: disponibilità da rivedere
  Alternativa --> Confermata: accordo con operatore
  Confermata --> Annullata: cancellazione concordata
  Confermata --> Completata: viaggio completato
```

Il sito osserva al massimo l'azione che apre il canale. Gli stati successivi sono operativi e non vengono registrati né mostrati come avvenuti dal sito.

## SD-TL-01 · Lingua e navigazione

```mermaid
sequenceDiagram
  actor U as Visitatore
  participant B as Browser
  participant H as Host statico
  U->>B: Seleziona English
  B->>H: GET en/index.html
  H-->>B: HTML EN e riferimenti relativi
  B-->>U: Contenuti e controlli EN
```

## SD-TL-02 · Facade e Adapter per il contatto

```mermaid
sequenceDiagram
  actor U as Visitatore
  participant B as Boundary
  participant F as BookingFacade
  participant A as ChannelAdapter
  participant X as Applicazione esterna
  U->>B: Sceglie modello e canale
  B->>F: Dati disponibili e lingua
  F->>A: Destinatario e testo normalizzati
  A-->>F: URL codificato
  F-->>B: Collegamento
  B->>X: Apre il canale
  Note over U,X: Il cliente invia direttamente nel canale
```

## SD-TL-03 · Proxy foto e sorgente di riserva

```mermaid
sequenceDiagram
  participant C as CardBoundary
  participant P as FleetImageProxy
  participant B as BrowserImage
  C->>P: Monta visual della scheda
  P->>B: Richiede la sorgente primaria
  alt primaria disponibile
    B-->>P: Immagine caricata
  else primaria non disponibile
    B-->>P: Errore
    P->>B: Richiede al massimo la riserva disponibile
    alt riserva non disponibile
      B-->>P: Errore
      P-->>C: Resta il contenitore senza fotografia
    end
  end
```

## DD-TL-01 · Sottosistemi, architettura e deployment

```mermaid
flowchart LR
  subgraph H[Host HTTPS]
    Pages[HTML IT e EN]
    Assets[CSS, JavaScript, marchio e asset locali]
  end
  subgraph B[Browser]
    UI[Presentazione e catalogo]
    Booking[Facade e Adapter]
    Images[Proxy immagini]
  end
  IM[Provider immagini autorizzati]
  Phone[Telefono, WhatsApp o email]
  Ops[Operatore]
  Pages --> UI
  Assets --> UI
  UI --> Booking --> Phone --> Ops
  UI --> Images --> IM
```

## UI-TL-01 · Percorso e wireframe

```mermaid
flowchart TB
  Header[Logo Torino · navigazione · IT/EN] --> Hero[Area servita · 24/7 · azione principale]
  Hero --> Services[Servizi e luoghi]
  Services --> Fleet[Filtri · schede · richiesta con modello]
  Fleet --> Fares[Tariffe · acconto · attesa]
  Fares --> Needs[Accessibilità · comfort · condizioni]
  Needs --> Contact[Telefono · WhatsApp · email]
```

Il wireframe descrive la sequenza e il contenuto, non l'aspetto definitivo. Su mobile il layout resta a colonna singola per le sezioni testuali e le azioni.
