# PD-TL-03 · Proxy virtuale · foto

| Campo | Valore |
|---|---|
| ID | PD-TL-03 |
| Tipo | Diagramma del pattern |
| Versione | 1.0 |
| Data | 15/12/2026 |
| Autori | Denis7Kom (DK) |
| In riferimento a | DPD 2.2 · UC-TL-02 |
| Codice corrispondente | `images.js` |

```mermaid
classDiagram
  class SchedaVeicoloBoundary {
    <<client>>
  }
  class FleetImageProxy {
    <<proxy>>
    +mountFleetImage(image, primary, alternate, credit)
  }
  class BrowserImage {
    <<real subject>>
    src
    error
  }
  SchedaVeicoloBoundary --> FleetImageProxy : usa
  FleetImageProxy --> BrowserImage : imposta la sorgente e ascolta l'errore
```

Il Proxy è una variante semplificata: non espone la stessa interfaccia del soggetto reale. Applica una politica di errore (una sola riserva, poi foto nascosta) davanti al caricamento del browser.

[Indice dei diagrammi](README.md)
