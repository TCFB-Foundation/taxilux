# Verifica finale · Documenti, codice e matrice

| Campo | Valore |
|---|---|
| Riferimento | TL-VF-ver1.0.0 |
| Documento | Verifica finale |
| Progetto | TaxiLux Torino |
| Versione | 1.0.0 |
| Data | 15/12/2026 |
| Destinatario | Referente TaxiLux |
| Presentato da | Denis7Kom (DK) |
| Approvato da | Taxilux Torino (TT) |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| 15/12/2026 | 1.0.0 | Prima versione: controlli eseguiti, differenze corrette, punti non verificati (TL-D8). | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Product Owner, Scrum Master, Sviluppatore, Revisore | DK | GitHub: Denis7Kom |
| Taxilux Torino | Product Owner | TT | taxilux@gmail.com |
| GodFobos | Scrum Master, Sviluppatore, Revisore | GF | GitHub: GodFobos |
| OnImInI-Aizen | Sviluppatore | OA | GitHub: OnImInI-Aizen |

## Sommario

- [1. Scopo e metodo](#1-scopo-e-metodo)
- [2. Differenze trovate e corrette](#2-differenze-trovate-e-corrette)
- [3. Cosa resta non verificato](#3-cosa-resta-non-verificato)
- [4. Decisioni aperte](#4-decisioni-aperte)

## 1. Scopo e metodo

Rapporto della verifica finale dei documenti contro il codice e tra loro (scheda TL-D8). Commit di partenza: `7399b04` (main dopo TL-D7).

| Controllo | Come | Esito |
|---|---|---|
| Intestazione, Revision History, team e Sommario nei documenti | Script ad hoc sui file di `docs/` | Presenti in tutti i documenti, tranne il README (indice), i modelli di riunione e i diagrammi, che hanno scheda propria |
| Versione in tabella = versione dell'ultima riga di storia | Stesso script | Nessuna differenza |
| Ogni TC-TL-01…17 compare nella matrice | Stesso script | Sì |
| Ogni diagramma citato dalla matrice esiste | Stesso script | Sì |
| Nomi di funzioni e campi nei documenti esistono nel codice | `grep` di `bookingLinks`, `mountFleetImage`, `selectClass`, `heroReference`, `referenceSeats`, `wheelchairAvailable` e delle chiamate citate | Tutti trovati |
| Importi uniformi nei documenti | `grep` | €100, €277, €335, €352, €481, €65,48, €34,52 coerenti |
| Link e ancore tra i file Markdown | Script ad hoc e `scripts/check-site.mjs` | Nessun errore |
| `npm run check` | Locale, Node 22.23.5 | Superato |
| `npm test` | Locale | 51 su 51 |

## 2. Differenze trovate e corrette

| Dove | Differenza | Correzione |
|---|---|---|
| `README.md` | Diceva che l'indirizzo delle richieste è anche in `site.js`; è in `booking.js` | Corretto |
| [MATRICE](MATRICE_TRACCIABILITA.md) | Citava solo alcuni diagrammi | Aggiunta la tabella dei 18 diagrammi con riferimento e codice |
| [MAPPA_CARD](MAPPA_CARD.md) | Descriveva TL-01 come «pronta per revisione» mentre le schede TL-01…TL-05 sono chiuse su GitHub | Aggiunta la colonna di stato e corretta la frase |
| [README docs](README.md) | Descrizione obsoleta della mappa | Aggiornata; aggiunto il rimando a questo rapporto |
| [MM](manuali/MM.md), [MDI](manuali/MDI.md) | Mancava il rimando a PIPELINE (non ancora in `main` al momento della scrittura) | Aggiunto |

## 3. Cosa resta non verificato

| Punto | Motivo |
|---|---|
| TC-TL-11 (accesso pubblico) e TC-TL-13 (prestazioni) | Non eseguiti: nessun URL pubblico approvato, nessuna misura |
| TC-TL-06, 07, 08, 09, 14 | Eseguiti solo in parte (vedi [TIRT](test/TIRT.md)) |
| Foto della flotta | Le sorgenti esterne non sono raggiungibili dall'ambiente di prova; il proxy è provato con risposte simulate |
| Edge su Windows | La prova di D5 è in Chromium su Linux |
| Dati del team | Voti individuali degli SP non raccolti (SCRUM riporta la stima iniziale); assegnatari e revisori sono designazioni, non verificate sulle revisioni dei PR; valori del Team Contract proposti dal Project Manager |
| Approvazione del referente | «Approvato da» riporta Taxilux Torino (TT) come approvatore previsto: nessuna approvazione è stata ancora data |
| Rilascio | La pubblicazione su GitHub Pages parte dopo il merge su `main` e non è stata configurata in questo lavoro; decisione in [PIPELINE](PIPELINE.md) (domanda P03) |
| Protezione del ramo `main` | Non leggibile dalla sessione |
| `deno test` in CI | Serve l'approvazione dell'action `denoland/setup-deno` |

## 4. Decisioni aperte

| ID | Decisione | Chi |
|---|---|---|
| P02 | `deno test` in CI | DK |
| P03 | Pubblicazione automatica prima dell'approvazione | DK, TT |
| P04 | Assegnazione dei revisori | Team |
| — | Foto dei conducenti senza bordi bianchi e avatar centrati sul volto (fase di sviluppo) | DK |
| — | Issue #6 e #7 ancora aperte | DK |
