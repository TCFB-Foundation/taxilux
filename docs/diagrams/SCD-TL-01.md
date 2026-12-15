# SCD-TL-01 · Stato della richiesta

| Campo | Valore |
|---|---|
| ID | SCD-TL-01 |
| Tipo | Statechart diagram |
| Versione | 1.0 |
| Data | 15/12/2026 |
| Autori | Denis7Kom (DK) |
| In riferimento a | RAD 3.4.4 · UC-TL-01 |
| Codice corrispondente | — |

```mermaid
stateDiagram-v2
  [*] --> InConsultazione
  InConsultazione --> CanaleAperto: Visitatore attiva un collegamento di contatto
  CanaleAperto --> InConsultazione: Visitatore chiude l'app senza inviare
  CanaleAperto --> Ricevuta: Visitatore invia dall'app
  Ricevuta --> Confermata: Operatore conferma
  Ricevuta --> Alternativa: Operatore propone un'alternativa
  Alternativa --> Confermata: accordo con l'Operatore
  Confermata --> Annullata: cancellazione concordata
  Confermata --> Completata: viaggio completato
  Annullata --> [*]
  Completata --> [*]
```

Il sito osserva al massimo l'azione che apre il canale (stato CanaleAperto). Gli stati successivi sono operativi e non vengono registrati né mostrati come avvenuti dal sito.

[Indice dei diagrammi](README.md)
