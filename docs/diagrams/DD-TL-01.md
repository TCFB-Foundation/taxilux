# DD-TL-01 · Deployment

| Campo | Valore |
|---|---|
| ID | DD-TL-01 |
| Tipo | Deployment diagram |
| Versione | 1.0 |
| Data | 15/12/2026 |
| Autori | Denis7Kom (DK) |
| In riferimento a | SDD 3.3.1 |
| Codice corrispondente | — |

```mermaid
flowchart LR
  subgraph H[Host statico HTTPS]
    Pages[HTML IT e EN]
    Assets[CSS, JavaScript, marchio e asset locali]
  end
  subgraph B[Dispositivo del visitatore]
    Browser[Browser]
  end
  IM[Sorgenti delle foto]
  Apps[Telefono, WhatsApp o email]
  Ops[Operatore]
  Pages -->|HTTPS| Browser
  Assets -->|HTTPS| Browser
  IM -->|HTTPS| Browser
  Browser --> Apps --> Ops
```

GitHub Pages è la preferenza iniziale per l'host; idoneità e piano vanno verificati prima del rilascio ([DECISIONI](../DECISIONI.md)).

[Indice dei diagrammi](README.md)
