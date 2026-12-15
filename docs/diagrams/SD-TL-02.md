# SD-TL-02 · Facade e Adapter per il contatto

| Campo | Valore |
|---|---|
| ID | SD-TL-02 |
| Tipo | Sequence diagram |
| Versione | 1.0 |
| Data | 15/12/2026 |
| Autori | Denis7Kom (DK) |
| In riferimento a | UC-TL-01 · RAD 3.4.4 |
| Codice corrispondente | `booking.js`, `site.js` |

```mermaid
sequenceDiagram
  actor U as Visitatore
  participant B as PaginaBoundary
  participant F as BookingFacade
  participant A as ChannelAdapter
  participant X as App esterna
  Note over B,F: Al caricamento, site.js riscrive i collegamenti di contatto
  B->>F: build(canale, lingua, modello, partenza)
  F->>F: Compone oggetto e testo nella lingua
  F->>A: oggetto e testo
  A-->>F: URL codificato
  F-->>B: collegamento
  U->>B: Attiva il collegamento
  B->>X: Il browser apre l'app
  Note over U,X: Il Visitatore invia dall'app, il sito non invia nulla
```

Per un canale sconosciuto `build` restituisce `null` e non apre nulla. Per una lingua sconosciuta il messaggio è in italiano. Modello e partenza sono privi degli spazi esterni e codificati con `encodeURIComponent`.

[Indice dei diagrammi](README.md)
