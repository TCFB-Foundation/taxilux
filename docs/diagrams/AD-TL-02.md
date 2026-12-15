# AD-TL-02 · Activity diagram del sistema proposto

| Campo | Valore |
|---|---|
| ID | AD-TL-02 |
| Tipo | Activity diagram |
| Versione | 1.0 |
| Data | 15/12/2026 |
| Autori | Denis7Kom (DK) |
| In riferimento a | RAD 3.1 · UC-TL-01…04 |
| Codice corrispondente | `index.html`, `en/index.html`, `site.js`, `booking.js` |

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

Conferma, acconto e alternativa sono attività dell'operatore, fuori dal sito.

[Indice dei diagrammi](README.md)
