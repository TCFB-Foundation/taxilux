# Design · TaxiLux Torino

| Campo | Valore |
|---|---|
| Riferimento | TL-DSN-ver1.1.0 |
| Documento | Direzione di design |
| Progetto | TaxiLux Torino |
| Versione | 1.1.0 |
| Data | 2026-12-15 |
| Destinatario | Referente TaxiLux |
| Presentato da | Den |
| Approvato da | [DA COMPLETARE] |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| [DA COMPLETARE] | 1.0.0 | Versione precedente senza intestazione. | [DA COMPLETARE] |
| 2026-12-15 | 1.1.0 | Intestazione, Revision History, team e Sommario secondo lo standard di documento (TL-D2). | Den |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Den | [DA COMPLETARE] | Den | GitHub: Denis7Kom |
| [DA COMPLETARE] | [DA COMPLETARE] | [DA COMPLETARE] | [DA COMPLETARE] |

## Sommario



La prima schermata deve chiarire in pochi secondi dove opera il servizio, quando è disponibile e come contattarlo. Inquadrare una fotografia dell’auto con spazio scuro per il testo. Conservare il simbolo Torino, usare oro come accento e bianco caldo per i testi. La gerarchia e la fotografia danno carattere, mentre tariffe e condizioni restano facili da leggere.

**Percorso proposto:** città e richiesta → servizi → flotta filtrabile → prezzi e condizioni → contatti e informazioni sull’azienda. Usare etichette esplicite, termini familiari e una scelta primaria visibile, con telefono ed email facilmente raggiungibili. Lavorare sulla fiducia attraverso prezzi leggibili, condizioni alla fonte e contatti chiari. [Euristiche di Nielsen Norman Group](https://www.nngroup.com/articles/ten-usability-heuristics/) · [Fiducia e credibilità](https://www.nngroup.com/reports/ecommerce-ux-trust-and-credibility/)

**Movimento proposto:** un ingresso breve per la foto principale, transizioni leggere per pulsanti e schede, orientamento stabile durante il filtro. Obiettivo di progetto di 160–240 ms per il feedback sui controlli. Con movimento ridotto, le transizioni decorative sono disattivate. Il contenuto e il focus restano accessibili. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Tecnica W3C C39](https://www.w3.org/WAI/WCAG22/Techniques/css/C39)

**Prestazioni:** obiettivi di riferimento LCP ≤ 2,5 s, INP ≤ 200 ms e CLS ≤ 0,1 al 75º percentile in campo. Prima della pubblicazione, usare misure di laboratorio per individuare problemi, senza presentarle come misure reali. [Core Web Vitals](https://web.dev/articles/vitals)
