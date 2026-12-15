# NP-TL-01 · Percorso di navigazione

| Campo | Valore |
|---|---|
| ID | NP-TL-01 |
| Tipo | Navigazione |
| Versione | 1.0 |
| Data | 15/12/2026 |
| Autori | Denis7Kom (DK) |
| In riferimento a | RAD 3.4.5 |
| Codice corrispondente | `index.html`, `en/index.html` |

```mermaid
flowchart TB
  Home[Home: primo schermo] --> Servizi
  Home --> Flotta
  Home --> Tariffe
  Home --> Contatti
  Home --> Lingua[EN o IT]
  Flotta --> Filtro[Filtro di classe]
  Filtro --> Scheda[Scheda del modello]
  Scheda --> Email[Email con il modello]
  Tariffe --> EmailT[Email con partenza Aeroporto di Torino]
  Tariffe --> Esigenze[Ogni esigenza]
  Esigenze --> Autisti[I nostri autisti]
  Contatti --> Tel[Telefono]
  Contatti --> WA[WhatsApp]
  Contatti --> EmailC[Email]
```

Ogni nodo corrisponde a una sezione o a un collegamento delle pagine. Le schermate sono i mockup TL-MU-01…07 del RAD.

[Indice dei diagrammi](README.md)
