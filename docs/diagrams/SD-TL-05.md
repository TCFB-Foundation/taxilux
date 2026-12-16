# SD-TL-05 · Tariffa aeroportuale e richiesta

| Campo | Valore |
|---|---|
| ID | SD-TL-05 |
| Tipo | Sequence diagram |
| Versione | 1.2 |
| Data | 16/12/2026 |
| Autori | Denis7Kom (DK) |
| In riferimento a | UC-TL-04 · RAD 3.4.4 |
| Codice corrispondente | `index.html`, `en/index.html`, `booking.js`, `site.js` |

```mermaid
sequenceDiagram
  actor U as Visitatore
  participant P as PaginaBoundary
  participant T as Tariffe (pricing.js)
  participant F as BookingFacade
  participant X as App email
  U->>P: Legge la mappa delle tariffe nel primo schermo
  P->>T: getFromFare(meta, classi prenotabili)
  T-->>P: Prezzo «da» in centesimi
  P-->>U: Sei mete con il prezzo «da»
  U->>P: Apre Prima di partire
  U->>P: Sceglie meta e classe
  P->>T: getRouteFare, calculatePaymentSplit
  T-->>P: Prezzo, acconto, saldo
  P-->>U: Acconto, saldo, pedaggi, pagamenti
  Note over P,F: Al caricamento, il collegamento della sezione ha partenza = Aeroporto di Torino
  U->>P: Attiva Richiedi un transfer
  P->>X: Apre l'email con partenza già compilata
```

Dal TL-35 i prezzi si calcolano in `pricing.js` da tariffa base e coefficiente di classe; le pagine ripetono il prezzo «da» per chi non ha JavaScript. La richiesta che parte da una fermata è in [SD-TL-06](SD-TL-06.md).

[Indice dei diagrammi](README.md)
