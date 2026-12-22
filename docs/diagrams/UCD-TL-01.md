# UCD-TL-01 · Attori e casi d'uso

| Campo | Valore |
|---|---|
| ID | UCD-TL-01 |
| Tipo | Use case diagram |
| Versione | 1.1 |
| Data | 22/12/2026 |
| Autori | Denis7Kom (DK) |
| In riferimento a | RAD 3.4.2 · UC-TL-01…05 |
| Codice corrispondente | — |

```mermaid
flowchart LR
  Visitor((Visitatore))
  Operator((Operatore TaxiLux))
  Ext((App di contatto))
  subgraph Site[Sito TaxiLux]
    UC01([UC-TL-01 Avviare una richiesta di contatto])
    UC02([UC-TL-02 Consultare la flotta])
    UC03([UC-TL-03 Cambiare lingua])
    UC04([UC-TL-04 Consultare la tariffa aeroportuale])
    UC05([UC-TL-05 Installare e usare l'app])
  end
  Visitor --- UC01 & UC02 & UC03 & UC04 & UC05
  UC04 -. prosegue con .-> UC01
  UC02 -. prosegue con .-> UC01
  UC05 -. prosegue con .-> UC01
  UC01 --- Ext
  Ext --- Operator
```

UC-TL-02 e UC-TL-04 possono proseguire con UC-TL-01 (flussi 1.a1 e 1.a2 del RAD). L'Operatore agisce fuori dal sito, attraverso le app di contatto.

[Indice dei diagrammi](README.md)
