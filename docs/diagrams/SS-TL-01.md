# SS-TL-01 · Sottosistemi

| Campo | Valore |
|---|---|
| ID | SS-TL-01 |
| Tipo | Diagramma dei sottosistemi |
| Versione | 1.0 |
| Data | 15/12/2026 |
| Autori | Denis7Kom (DK) |
| In riferimento a | SDD 3.2.1 |
| Codice corrispondente | `index.html`, `style.css`, `fleet.js`, `site.js`, `booking.js`, `images.js` |

```mermaid
flowchart LR
  Presentazione[Presentazione]
  Catalogo[Catalogo]
  Richiesta[Richiesta]
  Foto[Foto]
  Asset[Asset e distribuzione]
  Presentazione --> Catalogo
  Presentazione --> Richiesta
  Catalogo --> Richiesta
  Catalogo --> Foto
  Presentazione --> Asset
```

Ogni sottosistema ha almeno un caso d'uso (SDD 3.2).

[Indice dei diagrammi](README.md)
