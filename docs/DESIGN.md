# Design · TaxiLux Torino

| Campo | Valore |
|---|---|
| Riferimento | TL-DSN-ver1.1.3 |
| Documento | Direzione di design |
| Progetto | TaxiLux Torino |
| Versione | 1.1.3 |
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
| 15/12/2026 | 1.1.2 | Aggiunte le intestazioni di sezione e il Sommario (TL-D4). | Denis7Kom (DK) |
| 15/12/2026 | 1.1.3 | Ruolo di DK aggiornato secondo il Team Contract firmato. | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Scrum Master, Sviluppatore | DK | GitHub: Denis7Kom |
| Taxilux Torino | Product Owner | TT | taxilux@gmail.com |
| GodFobos | Scrum Master, Sviluppatore, Revisore | GF | GitHub: GodFobos |
| OnImInI-Aizen | Sviluppatore | OA | GitHub: OnImInI-Aizen |

## Sommario

- [Direzione visiva](#direzione-visiva)
- [Percorso proposto](#percorso-proposto)
- [Movimento](#movimento)
- [Prestazioni](#prestazioni)

## Direzione visiva

La prima schermata deve chiarire in pochi secondi dove opera il servizio, quando è disponibile e come contattarlo. Inquadrare una fotografia dell’auto con spazio scuro per il testo. Conservare il simbolo Torino, usare oro come accento e bianco caldo per i testi. La gerarchia e la fotografia danno carattere, mentre tariffe e condizioni restano facili da leggere.

## Percorso proposto

**Percorso proposto:** città e richiesta → servizi → flotta filtrabile → prezzi e condizioni → contatti e informazioni sull’azienda. Usare etichette esplicite, termini familiari e una scelta primaria visibile, con telefono ed email facilmente raggiungibili. Lavorare sulla fiducia attraverso prezzi leggibili, condizioni alla fonte e contatti chiari. [Euristiche di Nielsen Norman Group](https://www.nngroup.com/articles/ten-usability-heuristics/) · [Fiducia e credibilità](https://www.nngroup.com/reports/ecommerce-ux-trust-and-credibility/)

## Movimento

**Movimento proposto:** un ingresso breve per la foto principale, transizioni leggere per pulsanti e schede, orientamento stabile durante il filtro. Obiettivo di progetto di 160–240 ms per il feedback sui controlli. Con movimento ridotto, le transizioni decorative sono disattivate. Il contenuto e il focus restano accessibili. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Tecnica W3C C39](https://www.w3.org/WAI/WCAG22/Techniques/css/C39)

## Prestazioni

**Prestazioni:** obiettivi di riferimento LCP ≤ 2,5 s, INP ≤ 200 ms e CLS ≤ 0,1 al 75º percentile in campo. Prima della pubblicazione, usare misure di laboratorio per individuare problemi, senza presentarle come misure reali. [Core Web Vitals](https://web.dev/articles/vitals)
