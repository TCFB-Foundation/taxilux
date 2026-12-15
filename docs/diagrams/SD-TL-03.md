# SD-TL-03 · Proxy foto e sorgente di riserva

| Campo | Valore |
|---|---|
| ID | SD-TL-03 |
| Tipo | Sequence diagram |
| Versione | 1.0 |
| Data | 15/12/2026 |
| Autori | Denis7Kom (DK) |
| In riferimento a | UC-TL-02 · RAD 3.4.4 |
| Codice corrispondente | `images.js`, `site.js` |

```mermaid
sequenceDiagram
  participant C as SchedaVeicoloBoundary
  participant P as FleetImageProxy
  participant B as Browser (immagine)
  C->>P: mountFleetImage(immagine, primaria, riserva)
  P->>B: Imposta la sorgente primaria
  alt primaria caricata
    B-->>P: Immagine caricata
  else errore con riserva diversa
    B-->>P: Errore
    P->>B: Imposta la sorgente di riserva
    alt riserva non caricata
      B-->>P: Errore
      P-->>C: Foto nascosta, scheda utilizzabile
    end
  else errore senza riserva
    B-->>P: Errore
    P-->>C: Foto nascosta, scheda utilizzabile
  end
```

[Indice dei diagrammi](README.md)
