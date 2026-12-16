# SD-TL-06 · Richiesta in tre passi dalla mappa

| Campo | Valore |
|---|---|
| ID | SD-TL-06 |
| Tipo | Sequence diagram |
| Versione | 1.1 |
| Data | 16/12/2026 |
| Autori | Denis7Kom (DK) |
| In riferimento a | UC-TL-01 (1.a4), UC-TL-04 · RAD 3.4.4 |
| Codice corrispondente | `request-flow.js`, `site.js`, `booking.js` |

```mermaid
sequenceDiagram
  actor U as Visitatore
  participant M as FermataBoundary
  participant P as PannelloRichiestaBoundary
  participant R as requestFlow.next
  participant F as BookingFacade
  participant X as App di contatto
  U->>M: Attiva la fermata Sestriere (da €302; con First Class €469, TL-35)
  M->>R: next(stato, chooseDestination)
  R-->>P: passo Auto, meta e prezzo
  P-->>U: Pannello visibile, focus sulla prima classe
  U->>P: Sceglie SUV
  P->>R: next(stato, chooseClass)
  R-->>P: passo Invio
  P->>F: build(canale, locale, pickup, destination, price, model)
  F-->>P: tel:, https://wa.me/…, mailto:…
  P-->>U: Focus su WhatsApp
  U->>X: Attiva un canale
  Note over U,X: Il messaggio non parte da solo: il visitatore lo completa e lo invia
  opt Indietro, Annulla o Esc
    U->>P: back o reset
    P->>R: next(stato, azione)
    R-->>P: passo precedente o stato iniziale; focus sulla fermata
  end
```

`requestFlow.next` è una funzione pura: un'azione non valida restituisce lo stesso stato e il pannello non cambia. Senza JavaScript il pannello resta nascosto.

[Indice dei diagrammi](README.md)
