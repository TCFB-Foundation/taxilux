# NP-TL-01 · Percorso di navigazione

| Campo | Valore |
|---|---|
| ID | NP-TL-01 |
| Tipo | Navigazione |
| Versione | 2.1 |
| Data | 22/12/2026 |
| Autori | Denis7Kom (DK) |
| In riferimento a | RAD 3.4.5 |
| Codice corrispondente | `index.html`, `en/index.html`, `politica.html`, `en/policy.html` |

```mermaid
flowchart TB
  Home[Home: primo schermo con la mappa delle tariffe] --> Numeri[In numeri]
  Home --> Servizi
  Home --> Flotta
  Home --> Contatti
  Home --> Lingua[EN o IT]
  Home --> Fermata[Fermata della mappa o riga del tabellone]
  Fermata --> Auto[Passo Auto: classe]
  Auto --> Invio[Passo Invio: WhatsApp, email, telefono]
  Numeri --> Flotta
  Flotta --> Filtro[Filtro di classe]
  Filtro --> Scheda[Scheda del modello]
  Scheda --> Meta[Passo Meta con il modello]
  Meta --> Invio
  Flotta --> Prima[Quanto costa]
  Prima -->|Richiedi un transfer| Invio
  Prima --> Passi[Come si prenota]
  Passi --> Inclusi[Inclusi, senza supplemento]
  Inclusi --> Servizi
  Servizi --> Autisti[I nostri autisti]
  Autisti --> Contatti
  Contatti --> Tel[Telefono]
  Contatti --> WA[WhatsApp]
  Contatti --> EmailC[Email]
  Contatti --> Politica[Politica aziendale: pagina propria]
  Politica -->|Torna al sito| Home
```

Ogni nodo corrisponde a una sezione o a un collegamento delle pagine. Le schermate sono i mockup TL-MU-01…10 del RAD.

[Indice dei diagrammi](README.md)
