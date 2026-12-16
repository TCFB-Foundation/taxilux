# Facade · Richiesta di viaggio

| Campo | Valore |
|---|---|
| Riferimento | TL-DPD-FAC-ver1.3.1 |
| Documento | Design pattern Facade |
| Progetto | TaxiLux Torino |
| Versione | 1.3.1 |
| Data | 15/12/2026 |
| Destinatario | Referente TaxiLux |
| Presentato da | Denis7Kom (DK) |
| Approvato da | Taxilux Torino (TT) |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| 15/12/2026 | 1.0.0 | Versione precedente senza intestazione. | Denis7Kom (DK) |
| 15/12/2026 | 1.1.0 | Intestazione, Revision History, team e Sommario secondo lo standard di documento (TL-D2). | Denis7Kom (DK) |
| 15/12/2026 | 1.1.1 | Team members aggiornato. | Denis7Kom (DK) |
| 15/12/2026 | 1.2.0 | Struttura del pattern (definizione, nel progetto, passi, vantaggi, conclusione), diagramma PD e allineamento al codice (TL-D4). | Denis7Kom (DK) |
| 15/12/2026 | 1.2.1 | Ruolo di DK aggiornato secondo il Team Contract firmato. | Denis7Kom (DK) |
| 16/12/2026 | 1.3.0 | Richiesta in tre passi e Facade con meta e prezzo (TL-11). | Denis7Kom (DK) |
| 16/12/2026 | 1.3.1 | Nome della sezione aggiornato al redesign v2 (TL-13). | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Scrum Master, Sviluppatore | DK | GitHub: Denis7Kom |
| Taxilux Torino | Product Owner | TT | taxilux@gmail.com |
| GodFobos | Scrum Master, Sviluppatore, Revisore | GF | GitHub: GodFobos |
| OnImInI-Aizen | Sviluppatore | OA | GitHub: OnImInI-Aizen |

## Sommario

- [Definizione](#definizione)
- [Nel progetto](#nel-progetto)
- [Passi](#passi)
- [Vantaggi](#vantaggi)
- [Conclusione](#conclusione)
- [Diagramma](#diagramma)
- [Verifica](#verifica)

## Definizione

La **Facade** (facciata) è un oggetto che offre un solo punto d'ingresso a un insieme di operazioni correlate. Come la reception di un albergo: l'ospite parla con una persona, non con cucina, pulizie e manutenzione.

## Nel progetto

Le schede della flotta, la sezione «Prima di partire», la sezione Contatti e la richiesta in tre passi hanno bisogno di un collegamento di contatto in lingua italiana o inglese. `bookingLinks.build(channel, { locale, model, pickup, destination, price })` in `booking.js` è la Facade: riceve il canale e i pochi dati disponibili e restituisce il collegamento pronto, oppure `null` se il canale è sconosciuto. Non invia nulla e non calcola prezzi o disponibilità.

Esempio: la scheda del Mercedes-Benz Sprinter chiama `build("email", { locale: "it", model: "Mercedes-Benz Sprinter" })` e ottiene un `mailto:` con oggetto «Richiesta transfer TaxiLux — Mercedes-Benz Sprinter» e il modello nel campo «Modello preferito». Gli altri campi restano vuoti perché li compila il visitatore.

Dal TL-35 la richiesta con meta passa `{ destination, vehicleClass, fare, estimate }`, dove `fare` arriva da `pricing.calculatePaymentSplit`: per Sestriere e First Class il messaggio contiene «Classe: First Class», «Prezzo del transfer: €469», «Acconto: €65,48», «Saldo: €403,52». Prima del TL-35, nella richiesta in tre passi (TL-11) `site.js` chiamava ad esempio `build("whatsapp", { locale: "it", pickup: "Aeroporto di Torino", destination: "Sestriere", price: "€335", model: "Classe SUV" })`: il testo contiene «Destinazione: Sestriere — €335» e «Partenza: Aeroporto di Torino». La sequenza dei passi vive in `request-flow.js`, una funzione pura `next(state, action)` che non conosce i canali.

## Passi

1. La boundary (`site.js`) passa a `build` il canale e i dati noti: lingua, modello, partenza.
2. La Facade sceglie i testi nella lingua (italiano se la lingua è sconosciuta) e toglie gli spazi esterni a modello e partenza.
3. Compone oggetto e corpo con saluto e sei campi.
4. Delega all'Adapter del canale, che codifica il testo.
5. Restituisce il collegamento. La boundary lo imposta come `href`; il browser lo apre solo quando il visitatore lo attiva.

## Vantaggi

- Le viste non conoscono la sintassi dei canali né i testi per lingua.
- Italiano e inglese usano la stessa logica: meno rischio di divergenza.
- Il canale sconosciuto è gestito in un solo punto.
- Un nuovo canale richiede una nuova funzione nell'oggetto `adapters`, senza toccare le schede.

## Conclusione

Con tre canali e due lingue la Facade è giustificata. Deve restare piccola: senza accesso al DOM e senza logica commerciale. Con un solo canale sarebbe sufficiente costruire il link nella vista.

## Diagramma

[PD-TL-01](../diagrams/PD-TL-01.md) · sequenza [SD-TL-02](../diagrams/SD-TL-02.md).

## Verifica

TL-R02 e TL-R07; [TC-TL-03/04/12](../test/TCS.md); `tests/booking.test.mjs` (canale sconosciuto, lingua di riserva, caratteri speciali, tentativi di iniezione).
