# PD-TL-01 · Facade · BookingFacade

| Campo | Valore |
|---|---|
| ID | PD-TL-01 |
| Tipo | Diagramma del pattern |
| Versione | 1.0 |
| Data | 15/12/2026 |
| Autori | Denis7Kom (DK) |
| In riferimento a | DPD 2.1 · UC-TL-01 |
| Codice corrispondente | `booking.js` |

```mermaid
classDiagram
  class Boundary {
    <<boundary>>
    site.js
  }
  class BookingFacade {
    <<facade>>
    +build(channel, request) String
  }
  class BookingRequest {
    locale
    model
    pickup
  }
  class Adapters {
    <<adapter>>
    phone
    whatsapp
    email
  }
  Boundary --> BookingFacade : usa
  BookingFacade ..> BookingRequest : legge
  BookingFacade --> Adapters : delega
```

La Facade nasconde testi per lingua, campi del messaggio, oggetto e scelta del canale.

[Indice dei diagrammi](README.md)
