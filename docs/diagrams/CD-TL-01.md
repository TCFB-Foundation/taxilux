# CD-TL-01 · Modello a oggetti e class diagram

| Campo | Valore |
|---|---|
| ID | CD-TL-01 |
| Tipo | Class diagram |
| Versione | 1.0 |
| Data | 15/12/2026 |
| Autori | Denis7Kom (DK) |
| In riferimento a | RAD 3.4.3 |
| Codice corrispondente | `fleet.js`, `site.js`, `booking.js`, `images.js` |

```mermaid
classDiagram
  class PaginaBoundary {
    <<boundary>>
  }
  class FiltroClasseBoundary {
    <<boundary>>
    +selectClass(category)
  }
  class SchedaVeicoloBoundary {
    <<boundary>>
    +createCar(car)
  }
  class BookingFacade {
    <<control>>
    +build(channel, request) String
  }
  class ChannelAdapter {
    <<interface>>
    +link(subject, body) String
  }
  class PhoneAdapter
  class WhatsAppAdapter
  class EmailAdapter
  class FleetImageProxy {
    <<control>>
    +mountFleetImage(image, primary, alternate, credit)
  }
  class FleetVehicle {
    <<entity>>
    name String
    category String
    image String
    page String
    referenceSeats Integer
    wheelchairAvailable Boolean
    alternate Source
  }
  class BookingRequest {
    <<entity>>
    locale String
    model String
    pickup String
  }
  class RouteFare {
    <<entity>>
    origin String
    destination String
    amount String
  }
  FiltroClasseBoundary "1" --> "1..*" SchedaVeicoloBoundary : mostra o nasconde
  SchedaVeicoloBoundary "1" --> "1" FleetVehicle : rappresenta
  SchedaVeicoloBoundary --> BookingFacade : richiede il collegamento
  PaginaBoundary --> BookingFacade : richiede il collegamento
  SchedaVeicoloBoundary --> FleetImageProxy : monta la foto
  BookingFacade ..> BookingRequest : usa
  BookingFacade --> ChannelAdapter : delega
  PhoneAdapter ..|> ChannelAdapter
  WhatsAppAdapter ..|> ChannelAdapter
  EmailAdapter ..|> ChannelAdapter
```

Corrispondenza con il codice: `FleetVehicle` è un elemento di `fleet` in `fleet.js`; `BookingRequest` è l'oggetto `{ locale, model, pickup }` passato a `bookingLinks.build`; `BookingFacade` è `bookingLinks` in `booking.js`; i tre Adapter sono le funzioni `phone`, `whatsapp` e `email` dell'oggetto `adapters`; `FleetImageProxy` è la funzione `mountFleetImage` in `images.js`. `RouteFare` non è un dato strutturato: le tariffe sono testo nelle due pagine. `PaginaBoundary` raccoglie `index.html`, `en/index.html` e `style.css`.

[Indice dei diagrammi](README.md)
