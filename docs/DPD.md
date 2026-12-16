# Design Patterns Document · TaxiLux

| Campo | Valore |
|---|---|
| Riferimento | TL-DPD-ver1.3.1 |
| Documento | Design Patterns Document |
| Progetto | TaxiLux Torino |
| Versione | 1.3.1 |
| Data | 15/12/2026 |
| Destinatario | Referente TaxiLux |
| Presentato da | Denis7Kom (DK) |
| Approvato da | Taxilux Torino (TT) |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| 15/12/2026 | 1.0.0 | Revisione precedente 1.0 (Progetto; Contratti, partecipanti, diagrammi e criteri di verifica). | Denis7Kom (DK) |
| 15/12/2026 | 1.1.0 | Intestazione, Revision History, team e Sommario secondo lo standard di documento (TL-D2). | Denis7Kom (DK) |
| 15/12/2026 | 1.1.1 | Team members aggiornato. | Denis7Kom (DK) |
| 15/12/2026 | 1.2.0 | Pattern presenti nel codice, struttura definizione-vantaggi-conclusione e rimandi ai diagrammi PD (TL-D4). | Denis7Kom (DK) |
| 15/12/2026 | 1.2.1 | Ruolo di DK aggiornato secondo il Team Contract firmato. | Denis7Kom (DK) |
| 16/12/2026 | 1.3.0 | Richiesta in tre passi e Facade con meta e prezzo (TL-11). | Denis7Kom (DK) |
| 16/12/2026 | 1.3.1 | Facade con prezzo calcolato da pricing.js (TL-35). | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Scrum Master, Sviluppatore | DK | GitHub: Denis7Kom |
| Taxilux Torino | Product Owner | TT | taxilux@gmail.com |
| GodFobos | Scrum Master, Sviluppatore, Revisore | GF | GitHub: GodFobos |
| OnImInI-Aizen | Sviluppatore | OA | GitHub: OnImInI-Aizen |

## Sommario

- [1. Introduzione](#1-introduzione)
  - [1.1 Scopo del sistema](#11-scopo-del-sistema)
  - [1.2 Definizioni](#12-definizioni)
  - [1.3 Riferimenti](#13-riferimenti)
- [2. Design patterns](#2-design-patterns)
  - [2.1 Facade · costruzione della richiesta](#21-facade--costruzione-della-richiesta)
  - [2.2 Proxy · caricamento delle foto](#22-proxy--caricamento-delle-foto)
  - [2.3 Adapter · conversione per i canali esterni](#23-adapter--conversione-per-i-canali-esterni)

## 1. Introduzione

Il DPD specifica tre design pattern del sito statico, tutti presenti nel codice: Facade e Adapter in `booking.js`, Proxy in `images.js`. Per ciascuno indica definizione, uso nel progetto, vantaggi e conclusione. I dettagli sono nelle pagine dedicate in `patterns/`.

### 1.1 Scopo del sistema

TaxiLux permette di esplorare il catalogo e avviare una richiesta esterna. Il punto critico è rendere uguali dati e condizioni tra i due percorsi linguistici e mantenere funzionante l'interfaccia quando una foto esterna fallisce.

### 1.2 Definizioni

**Boundary** è il punto di contatto con l'utente. **Facade** semplifica l'accesso a servizi correlati. **Adapter** traduce un contratto di dati in quello del destinatario. **Proxy** sta davanti a un oggetto e ne controlla l'accesso.

### 1.3 Riferimenti

[RAD](RAD.md), [SDD](SDD.md), [diagrammi](diagrams/README.md), [TCS](test/TCS.md), [matrice](MATRICE_TRACCIABILITA.md).

## 2. Design patterns

### 2.1 Facade · costruzione della richiesta

Dal TL-35 la Facade riceve il prezzo già calcolato da `pricing.js` (`fare`: prezzo, acconto e saldo in centesimi) e compone solo il testo: non calcola tariffe. La Facade `bookingLinks.build` in `booking.js` è l'unico punto da cui schede, tariffe, contatti e la richiesta in tre passi ottengono il collegamento di contatto nella lingua della pagina. Dalla TL-11 accetta anche `destination` e `price`: la meta e il prezzo scelti sulla mappa entrano nel campo «Destinazione» e nell'oggetto; un prezzo che non ha la forma pubblicata (`€` seguito da cifre) viene scartato. In questo modo si ottengono diversi vantaggi:

- le viste non conoscono la sintassi dei canali;
- italiano e inglese condividono la stessa logica;
- il canale sconosciuto è gestito in un solo punto;
- un nuovo canale non modifica le schede.

Pertanto la Facade riduce la duplicazione e le divergenze tra le due pagine. Dettagli: [FACADE](patterns/FACADE.md) · diagramma [PD-TL-01](diagrams/PD-TL-01.md).

### 2.2 Proxy · caricamento delle foto

Il Proxy `mountFleetImage` in `images.js` sta davanti al caricamento delle foto: prova una sola riserva e poi nasconde la foto. In questo modo si ottengono diversi vantaggi:

- il guasto di un provider non impedisce di vedere il modello né di richiederlo;
- non ci sono cicli di tentativi;
- la politica di errore è in un solo posto;
- il layout resta stabile.

È una variante semplificata del proxy virtuale. Pertanto il catalogo resta utilizzabile anche senza le foto. Dettagli: [PROXY](patterns/PROXY.md) · diagramma [PD-TL-03](diagrams/PD-TL-03.md).

### 2.3 Adapter · conversione per i canali esterni

Gli Adapter `phone`, `whatsapp` ed `email` nell'oggetto `adapters` di `booking.js` traducono oggetto e testo di una richiesta nei formati `tel:`, `wa.me` e `mailto:`. In questo modo si ottengono diversi vantaggi:

- accenti, `&`, apostrofi e righe multiple non rompono il collegamento;
- numero ed email sono definiti una sola volta;
- aggiungere un canale richiede una funzione;
- il destinatario non può essere cambiato dai dati della richiesta.

Pertanto ogni canale è raggiungibile con lo stesso contratto. Dettagli: [ADAPTER](patterns/ADAPTER.md) · diagramma [PD-TL-02](diagrams/PD-TL-02.md).

La Facade e gli Adapter operano nello stesso percorso. Il Proxy è indipendente e non può impedire il passaggio dal catalogo alla richiesta.
