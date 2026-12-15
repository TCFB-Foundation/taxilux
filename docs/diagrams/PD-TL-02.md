# PD-TL-02 · Adapter · canali di contatto

| Campo | Valore |
|---|---|
| ID | PD-TL-02 |
| Tipo | Diagramma del pattern |
| Versione | 1.0 |
| Data | 15/12/2026 |
| Autori | Denis7Kom (DK) |
| In riferimento a | DPD 2.3 · UC-TL-01 |
| Codice corrispondente | `booking.js` |

```mermaid
classDiagram
  class BookingFacade {
    <<client>>
  }
  class ChannelAdapter {
    <<target>>
    +link(subject, body) String
  }
  class PhoneAdapter {
    <<adapter>>
    tel:+393509234138
  }
  class WhatsAppAdapter {
    <<adapter>>
    wa.me con testo codificato
  }
  class EmailAdapter {
    <<adapter>>
    mailto con oggetto e corpo codificati
  }
  BookingFacade --> ChannelAdapter : usa
  PhoneAdapter ..|> ChannelAdapter
  WhatsAppAdapter ..|> ChannelAdapter
  EmailAdapter ..|> ChannelAdapter
```

Nel codice il contratto è implicito: tre funzioni nell'oggetto `adapters`. Gli adaptee sono gli schemi di URL `tel:`, `https://wa.me/` e `mailto:`.

[Indice dei diagrammi](README.md)
