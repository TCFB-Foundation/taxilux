# SD-TL-06 · Richiesta in tre passi dalla mappa

| Campo | Valore |
|---|---|
| ID | SD-TL-06 |
| Tipo | Sequence diagram |
| Versione | 1.2 |
| Data | 22/12/2026 |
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
  opt Da «Richiedi un transfer» o dalla scheda di un modello (TL-49)
    U->>P: Apre la richiesta
    P->>R: next(stato, start)
    R-->>P: passo Meta, con l'eventuale modello
  end
  U->>M: Attiva la fermata Sestriere (da €302; con First Class €469, TL-35)
  M->>R: next(stato, chooseDestination)
  R-->>P: passo Auto, meta e prezzo
  P-->>U: Pannello visibile, focus sulla prima classe
  U->>P: Sceglie First Class
  P->>R: next(stato, chooseClass)
  R-->>P: passo Invio
  opt Data, orario e passeggeri (TL-49)
    U->>P: Compila i campi
    P->>R: next(stato, setDetails)
  end
  P->>F: build(canale, locale, pickup, destination, vehicleClass, model, fare, date, time, passengers)
  F-->>P: tel:, https://wa.me/…, mailto:…
  P-->>U: Focus su WhatsApp
  U->>X: Attiva un canale
  Note over U,X: Il messaggio non parte da solo: il visitatore lo completa e lo invia
  opt Indietro, Annulla o Esc
    U->>P: back o reset
    P->>R: next(stato, azione)
    R-->>P: passo precedente o stato iniziale; focus sul punto di partenza
  end
```

`requestFlow.next` è una funzione pura: un'azione non valida restituisce lo stesso stato e il pannello non cambia. Senza JavaScript il pannello resta nascosto.

[Indice dei diagrammi](README.md)
