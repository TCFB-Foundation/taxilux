# SD-TL-05 · Tariffa aeroportuale e richiesta

| Campo | Valore |
|---|---|
| ID | SD-TL-05 |
| Tipo | Sequence diagram |
| Versione | 1.0 |
| Data | 15/12/2026 |
| Autori | Denis7Kom (DK) |
| In riferimento a | UC-TL-04 · RAD 3.4.4 |
| Codice corrispondente | `index.html`, `en/index.html`, `booking.js`, `site.js` |

```mermaid
sequenceDiagram
  actor U as Visitatore
  participant P as PaginaBoundary
  participant F as BookingFacade
  participant X as App email
  U->>P: Apre la sezione Tariffe
  P-->>U: Sei tariffe, acconto, saldo, pedaggi, pagamenti
  Note over P,F: Al caricamento, il collegamento della sezione ha partenza = Aeroporto di Torino
  U->>P: Attiva Richiedi un transfer
  P->>X: Apre l'email con partenza già compilata
```

Le tariffe sono testo delle pagine, non dati letti da un modello. L'importo non è calcolato dal sito.

[Indice dei diagrammi](README.md)
