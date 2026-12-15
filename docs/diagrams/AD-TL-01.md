# AD-TL-01 · Activity diagram del sistema corrente

| Campo | Valore |
|---|---|
| ID | AD-TL-01 |
| Tipo | Activity diagram |
| Versione | 1.0 |
| Data | 15/12/2026 |
| Autori | Denis7Kom (DK) |
| In riferimento a | RAD 2.1 |
| Codice corrispondente | `index.html`, `site.js`, `booking.js` |

```mermaid
flowchart TD
  Open[Visitatore apre la pagina italiana] --> View[Consulta flotta e tariffe]
  View --> Pick{Come contattare TaxiLux?}
  Pick -->|Scheda| Email[Apri email con il modello]
  Pick -->|Contatti| Channel[Apri telefono, WhatsApp o email]
  Email --> Human[Il cliente contatta l'operatore]
  Channel --> Human
  Human --> Confirm[L'operatore gestisce la richiesta]
```

Le attività dopo l'apertura del canale sono dell'operatore, esterne al software del sito.

[Indice dei diagrammi](README.md)
