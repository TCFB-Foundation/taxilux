# Mappa delle schede

| Campo | Valore |
|---|---|
| Riferimento | TL-MAP-ver1.1.1 |
| Documento | Mappa delle schede (Product Backlog) |
| Progetto | TaxiLux Torino |
| Versione | 1.1.1 |
| Data | 15/12/2026 |
| Destinatario | Referente TaxiLux |
| Presentato da | Denis7Kom (DK) |
| Approvato da | [DA COMPLETARE] |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| 15/12/2026 | 1.0.0 | Versione precedente senza intestazione. | [DA COMPLETARE] |
| 15/12/2026 | 1.1.0 | Intestazione, Revision History, team e Sommario secondo lo standard di documento (TL-D2). | Denis7Kom (DK) |
| 15/12/2026 | 1.1.1 | Team members aggiornato. | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Product Owner, Scrum Master, Sviluppatore, Revisore | DK | GitHub: Denis7Kom |
| Taxilux Torino | Product Owner | TT | [DA COMPLETARE] |
| GodFobos | Scrum Master, Sviluppatore, Revisore | GF | GitHub: GodFobos |
| OnImInI-Aizen | Sviluppatore | OA | GitHub: OnImInI-Aizen |

## Sommario

- [TL-01 · Prima versione visuale e bilingue](#tl-01--prima-versione-visuale-e-bilingue)
- [Dipendenze e verifiche delle altre schede](#dipendenze-e-verifiche-delle-altre-schede)

| Scheda | Requisiti | Consegna |
|---|---|---|
| TL-01 | TL-R01/R07/R08, TL-NF01/04 | Home, servizi, navigazione IT/EN |
| TL-02 | TL-R02/R07, TL-NF02 | Facade e Adapter per motore di richiesta |
| TL-03 | TL-R03/R04/R05/R07, TL-NF05 | Tariffe, condizioni, azienda, assistenza |
| TL-04 | TL-R05/R06 | Fonti di capienza e accessibilità della flotta |
| TL-05 | TL-R06/R08, TL-NF02/03 | Proxy delle immagini, fallback e peso degli asset |
| TL-06 | TL-R08, TL-NF01/03 | Verifica funzionale, accessibilità, prestazioni e report |
| TL-07 | TL-NF04/05 | Preparazione dell'hosting e verifica pubblica |

## TL-01 · Prima versione visuale e bilingue

**Modifica proposta.** In `index.html` ed `en/index.html` realizzare hero, servizi, comandi IT/EN e percorso di contatto. In `style.css` definire griglia, gerarchia, stati di focus e movimento ridotto. In `site.js` localizzare filtri, contatore e messaggio preparato. Conservare l’intero catalogo e le sei tariffe.

**Verifica prevista.** TC-TL-01/02/08/09 secondo [TCS](test/TCS.md), documentando le due lingue e larghezze testate. Verificare che il selettore lingua funzioni sotto un percorso di progetto.

**Approccio FantaD.** La scheda è pronta per revisione. Dopo «approvato, procedi» si apre la modifica di implementazione, si eseguono i casi associati e si registra l’esito nella revisione GitHub.

## Dipendenze e verifiche delle altre schede

| Scheda | File e componenti | Dipendenza | Accettazione |
|---|---|---|---|
| TL-02 | `site.js`, collegamenti HTML, Facade e Adapter. | Contratti DPD; integra dopo TL-01. | TC-TL-03/04/12. Destinatari fissi, testo IT/EN, nuova richiesta senza invio automatico. |
| TL-03 | Pagine IT/EN e dati editoriali delle tariffe. | Conferma del referente sui dati aziendali. | TC-TL-05/06/14. Acconto incluso, nessuna tariffa inventata per attesa extra. |
| TL-04 | `fleet.js`, schede e fonti delle configurazioni. | Evidenze sui mezzi, inclusi allestimenti. | TC-TL-04/07. Nessuna capienza stimata presentata come confermata. |
| TL-05 | `fleet.js`, `site.js`, `style.css`, asset autorizzati. | Identificazione delle fonti. | TC-TL-10/13. Un solo fallback, scheda utilizzabile, priorità corretta della hero. |
| TL-06 | TCS, Test Report, anteprima desktop/mobile. | Incrementi TL-01–TL-05. | TC-TL-08/09/13/14 e regressione funzionale. Prove e commit nel report. |
| TL-07 | Configurazione host e istruzioni di rilascio. | TL-06 e decisioni sull'host, dati pubblici e contenuti. | TC-TL-02/11/14 a URL pubblico dopo autorizzazione al rilascio. |
