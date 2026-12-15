# AR-TL-01 · Architettura a livelli

| Campo | Valore |
|---|---|
| ID | AR-TL-01 |
| Tipo | Diagramma architetturale |
| Versione | 1.0 |
| Data | 15/12/2026 |
| Autori | Denis7Kom (DK) |
| In riferimento a | SDD 3.2.2 |
| Codice corrispondente | tutti i file del sito |

```mermaid
flowchart TB
  subgraph Interfaccia
    IT[index.html]
    EN[en/index.html]
    CSS[style.css]
  end
  subgraph Applicazione
    Site[site.js]
    Booking[booking.js]
    Images[images.js]
  end
  subgraph Dati
    Fleet[fleet.js]
  end
  IT --> Site
  EN --> Site
  Site --> Booking
  Site --> Images
  Site --> Fleet
```

I tre livelli sono pagine, script e dati. Non esistono livelli Service, DAO o database. Gli script sono caricati nell'ordine `fleet.js`, `booking.js`, `images.js`, `site.js`.

[Indice dei diagrammi](README.md)
