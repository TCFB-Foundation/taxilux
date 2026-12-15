# SD-TL-01 · Lingua e navigazione

| Campo | Valore |
|---|---|
| ID | SD-TL-01 |
| Tipo | Sequence diagram |
| Versione | 1.0 |
| Data | 15/12/2026 |
| Autori | Denis7Kom (DK) |
| In riferimento a | UC-TL-03 · RAD 3.4.4 |
| Codice corrispondente | `index.html`, `en/index.html` |

```mermaid
sequenceDiagram
  actor U as Visitatore
  participant P as PaginaBoundary
  participant B as Browser
  participant H as Host statico
  U->>P: Attiva EN nella navigazione
  P->>B: Collegamento a en/
  B->>H: GET en/index.html
  H-->>B: HTML EN e riferimenti relativi
  B-->>U: Contenuti e controlli in inglese
```

Il collegamento IT/EN è un normale link relativo (`en/` e `../`): non serve codice. Le due pagine hanno la stessa struttura e gli stessi identificatori, tranne le quattro ancore localizzate (servizi, flotta, tariffe, contatti), come verificano i test di parità.

[Indice dei diagrammi](README.md)
