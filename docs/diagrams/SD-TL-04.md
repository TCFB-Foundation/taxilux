# SD-TL-04 · Filtro per classe

| Campo | Valore |
|---|---|
| ID | SD-TL-04 |
| Tipo | Sequence diagram |
| Versione | 1.1 |
| Data | 16/12/2026 |
| Autori | Denis7Kom (DK) |
| In riferimento a | UC-TL-02 · RAD 3.4.4 |
| Codice corrispondente | `site.js` |

```mermaid
sequenceDiagram
  actor U as Visitatore
  participant F as FiltroClasseBoundary
  participant S as selectClass
  participant C as SchedaVeicoloBoundary
  U->>F: Sceglie una classe (o Tutti)
  F->>S: selectClass(categoria)
  S->>F: Imposta aria-pressed sui pulsanti
  loop per ogni scheda
    S->>C: Mostra o nasconde in base alla classe
  end
  S->>F: Aggiorna il conteggio ("1 modello" o "n modelli")
```

Dopo un clic, `selectClass` chiama `motion.reveal` sulle schede visibili: compaiono in 0,24 s, oppure subito con «riduci movimento» (TL-12). Al caricamento non c'è animazione.

[Indice dei diagrammi](README.md)
