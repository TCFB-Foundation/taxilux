# Design · TaxiLux Torino

| Campo | Valore |
|---|---|
| Riferimento | TL-DSN-ver1.4.0 |
| Documento | Direzione di design |
| Progetto | TaxiLux Torino |
| Versione | 1.4.0 |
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
| 16/12/2026 | 1.2.0 | Token, caratteri e focus del redesign v2 (TL-09). | Denis7Kom (DK) |
| 16/12/2026 | 1.3.0 | Direzione scelta (variante A) e impaginazione della home (TL-10). | Denis7Kom (DK) |
| 16/12/2026 | 1.4.0 | Movimento: disegno unico delle linee con GSAP e risposta al filtro (TL-12). | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Scrum Master, Sviluppatore | DK | GitHub: Denis7Kom |
| Taxilux Torino | Product Owner | TT | taxilux@gmail.com |
| GodFobos | Scrum Master, Sviluppatore, Revisore | GF | GitHub: GodFobos |
| OnImInI-Aizen | Sviluppatore | OA | GitHub: OnImInI-Aizen |

## Sommario

- [Redesign v2 «Segnaletica»](#redesign-v2-segnaletica)
- [Impaginazione della home (TL-10)](#impaginazione-della-home-tl-10)
- [Direzione visiva](#direzione-visiva)
- [Percorso proposto](#percorso-proposto)
- [Movimento](#movimento)
- [Prestazioni](#prestazioni)

## Redesign v2 «Segnaletica»

La fonte del disegno è il file Figma «TaxiLux — Redesign 2026», pagina «Redesign v2 · Segnaletica». Il tema nasce dalla segnaletica stradale e dalle linee di trasporto: una mappa schematica dei percorsi da Caselle alle Alpi porta le tariffe fisse sulle fermate; su telefono diventa un tabellone. Il giallo segnale è l'unico accento; il simbolo Torino del logo resta oro.

| Token | Valore | Uso |
|---|---|---|
| `--notte` | #0F1115 | Fondo |
| `--asfalto` / `--asfalto-chiaro` | #1A1D22 / #262A31 | Superfici e foto in attesa |
| `--bianco` | #F4F4F1 | Testo |
| `--grigio-cartello` | #9AA0A8 | Testo secondario (≥ 5,4:1 su tutte le superfici) |
| `--bordo-controllo` | #6E747E | Bordi di pulsanti e filtri (≥ 3:1, WCAG 1.4.11) |
| `--giallo-segnale` | #FFCC00 | Azioni, linee, prezzi |
| `--verde-libero` | #3DDC84 | Indicatore «in servizio» |

Caratteri: Barlow Condensed (insegne e titoli) e Barlow (testo), licenza SIL OFL 1.1, ospitati in `assets/fonts/` senza richieste esterne. Focus: anello giallo di 3 px con stacco di 3 px. I contrasti e i caratteri locali sono verificati da `tests/design.test.mjs`.

## Impaginazione della home (TL-10)

Il 16/12/2026 il PM ha scelto la variante A «Segnaletica 2.0» tra quattro direzioni (Figma, pagina «Varianti · Direzioni (16/12/2026)»). La mappa delle linee è l'elemento principale; il giallo si usa come superficie di cartello, non come accento diffuso.

| Ordine | Sezione | Note |
|---|---|---|
| 1 | Apertura (`#tariffe` / `#fares`) | Titolo, testo, due azioni e mappa delle linee dall'aeroporto di Torino. Le sei tariffe restano in HTML; la mappa è solo disposizione CSS. |
| 2 | Come si prenota | Tre passi reali: meta e modello, richiesta, conferma con acconto. |
| 3 | Inclusi, senza supplemento | Cartello giallo con sei voci e pittogrammi; nota completa sull'attesa in aeroporto. |
| 4 | Servizi | Quattro servizi. |
| 5 | Flotta | Foto Classe S con credito, filtro per classe e binario orizzontale di schede. |
| 6 | Prima di partire | Acconto e saldo, pedaggi, pagamenti, richiesta via email. |
| 7 | Autisti | Quattro profili. |
| 8 | Contatti | Cartello giallo con bordo interno scuro; azioni scure, focus scuro. |

| Larghezza | Mappa |
|---|---|
| < 900 px | Tabellone verticale: linea gialla, fermate e prezzi in riga (righe ≥ 64 px). |
| ≥ 900 px | Schema con linee SVG decorative (`aria-hidden`) e fermate posizionate in percentuale della viewBox 820 × 560. |
| ≥ 1400 px | Testo e mappa affiancati. |

Le linee vengono disegnate una sola volta con GSAP in TL-12; senza JavaScript o con movimento ridotto la mappa resta statica e completa.

## Direzione visiva

La prima schermata deve chiarire in pochi secondi dove opera il servizio, quando è disponibile e come contattarlo. Inquadrare una fotografia dell’auto con spazio scuro per il testo. Conservare il simbolo Torino, usare oro come accento e bianco caldo per i testi. La gerarchia e la fotografia danno carattere, mentre tariffe e condizioni restano facili da leggere.

## Percorso proposto

**Percorso proposto:** città e richiesta → servizi → flotta filtrabile → prezzi e condizioni → contatti e informazioni sull’azienda. Usare etichette esplicite, termini familiari e una scelta primaria visibile, con telefono ed email facilmente raggiungibili. Lavorare sulla fiducia attraverso prezzi leggibili, condizioni alla fonte e contatti chiari. [Euristiche di Nielsen Norman Group](https://www.nngroup.com/articles/ten-usability-heuristics/) · [Fiducia e credibilità](https://www.nngroup.com/reports/ecommerce-ux-trust-and-credibility/)

## Movimento

**Movimento (TL-12):** un solo momento orchestrato. All'apertura, su schermi da 900 px in su, le tre linee della mappa si disegnano una volta con GSAP 3.15.1 (solo nucleo, copia locale in `vendor/gsap/`), circa 2,1 s in totale, poi restano ferme: nessun movimento continuo (WCAG 2.2.2). L'unica altra animazione risponde a un'azione: quando si filtra la flotta, le schede visibili compaiono in 0,24 s. Con «riduci movimento», senza JavaScript o sul tabellone del telefono la pagina è statica e completa; se GSAP non si carica, una regola CSS di riserva mostra le linee dopo 3,5 s. Il modulo `motion.js` espone `setupMotion(root, { gsap, reducedMotion, mapVisible })` → `{ animated, duration, reveal(), stop() }` ed è verificato con un GSAP finto in `tests/motion.test.mjs`. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Tecnica W3C C39](https://www.w3.org/WAI/WCAG22/Techniques/css/C39)

## Prestazioni

**Prestazioni:** obiettivi di riferimento LCP ≤ 2,5 s, INP ≤ 200 ms e CLS ≤ 0,1 al 75º percentile in campo. Prima della pubblicazione, usare misure di laboratorio per individuare problemi, senza presentarle come misure reali. [Core Web Vitals](https://web.dev/articles/vitals)
