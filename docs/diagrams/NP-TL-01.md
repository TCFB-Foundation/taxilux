# NP-TL-01 · Percorso di navigazione

| Campo | Valore |
|---|---|
| ID | NP-TL-01 |
| Tipo | Navigazione |
| Versione | 2.0 |
| Data | 16/12/2026 |
| Autori | Denis7Kom (DK) |
| In riferimento a | RAD 3.4.5 |
| Codice corrispondente | `index.html`, `en/index.html` |

```mermaid
flowchart TB
  Home[Home: primo schermo con la mappa delle tariffe] --> Passi[Come si prenota]
  Home --> Servizi
  Home --> Flotta
  Home --> Contatti
  Home --> Lingua[EN o IT]
  Home --> Fermata[Fermata della mappa o riga del tabellone]
  Fermata --> Auto[Passo Auto: classe]
  Auto --> Invio[Passo Invio: WhatsApp, email, telefono]
  Passi --> Inclusi[Inclusi, senza supplemento]
  Inclusi --> Servizi
  Servizi --> Flotta
  Flotta --> Filtro[Filtro di classe]
  Filtro --> Scheda[Scheda del modello]
  Scheda --> Email[Email con il modello]
  Flotta --> Prima[Prima di partire]
  Prima --> EmailT[Email con partenza Aeroporto di Torino]
  Prima --> Autisti[I nostri autisti]
  Autisti --> Contatti
  Contatti --> Tel[Telefono]
  Contatti --> WA[WhatsApp]
  Contatti --> EmailC[Email]
```

Ogni nodo corrisponde a una sezione o a un collegamento delle pagine. Le schermate sono i mockup TL-MU-01…10 del RAD.

[Indice dei diagrammi](README.md)
