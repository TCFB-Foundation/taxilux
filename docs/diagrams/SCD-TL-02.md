# SCD-TL-02 · Stato della foto di una scheda

| Campo | Valore |
|---|---|
| ID | SCD-TL-02 |
| Tipo | Statechart diagram |
| Versione | 1.0 |
| Data | 15/12/2026 |
| Autori | Denis7Kom (DK) |
| In riferimento a | RAD 3.4.4 · UC-TL-02 |
| Codice corrispondente | `images.js` |

```mermaid
stateDiagram-v2
  [*] --> CaricamentoPrimaria
  CaricamentoPrimaria --> Mostrata: il browser carica la sorgente primaria
  CaricamentoPrimaria --> CaricamentoRiserva: errore e riserva diversa disponibile
  CaricamentoPrimaria --> Nascosta: errore senza riserva
  CaricamentoRiserva --> Mostrata: il browser carica la riserva
  CaricamentoRiserva --> Nascosta: errore della riserva
  Mostrata --> [*]
  Nascosta --> [*]
```

Una sola riserva per modello: dopo il secondo errore la foto resta nascosta e la scheda mantiene nome, capienza e collegamento. Se la foto del primo schermo fallisce prima dell'esecuzione degli script, l'errore viene riconosciuto all'avvio (`alreadyFailed`).

[Indice dei diagrammi](README.md)
