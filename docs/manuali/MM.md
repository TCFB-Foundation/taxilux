# Manuale di manutenzione del sito

| Campo | Valore |
|---|---|
| Riferimento | TL-MM-ver1.1.8 |
| Documento | Manuale di manutenzione |
| Progetto | TaxiLux Torino |
| Versione | 1.1.8 |
| Data | 15/12/2026 |
| Destinatario | Referente TaxiLux |
| Presentato da | Denis7Kom (DK) |
| Approvato da | Taxilux Torino (TT) |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| 15/12/2026 | 1.0.0 | Prima versione: cinque procedure eseguite su copia del repository (TL-D7). | Denis7Kom (DK) |
| 15/12/2026 | 1.0.1 | `deno test` eseguito dalla CI. (TL-CI2). | Denis7Kom (DK) |
| 15/12/2026 | 1.0.2 | Ruolo di DK aggiornato secondo il Team Contract firmato. | Denis7Kom (DK) |
| 16/12/2026 | 1.0.3 | Classi e passeggeri (TL-24). | Denis7Kom (DK) |
| 16/12/2026 | 1.0.4 | TL-34: conteggi del catalogo. | Denis7Kom (DK) |
| 16/12/2026 | 1.0.5 | Cambiare tariffe e coefficienti in pricing.js (TL-35). | Denis7Kom (DK) |
| 16/12/2026 | 1.0.6 | Foto Commons e seconda foto nel catalogo (TL-40). | Denis7Kom (DK) |
| 16/12/2026 | 1.1.0 | Aggiornare l'app installabile (TL-42). | Denis7Kom (DK) |
| 17/12/2026 | 1.1.1 | Numero di test aggiornato a 140 (TL-46). | Denis7Kom (DK) |
| 21/12/2026 | 1.1.2 | Campi `photos`, `focus` e `zoom` (TL-47). | Denis7Kom (DK) |
| 22/12/2026 | 1.1.3 | Colore delle auto nelle foto (TL-48). | Denis7Kom (DK) |
| 22/12/2026 | 1.1.4 | Schermate del manifest (TL-50). | Denis7Kom (DK) |
| 22/12/2026 | 1.1.5 | Conteggi con 35 modelli (TL-52). | Denis7Kom (DK) |
| 22/12/2026 | 1.1.6 | Conteggi con 34 modelli (TL-53). | Denis7Kom (DK) |
| 22/12/2026 | 1.1.7 | Pagine della politica (TL-54). | Denis7Kom (DK) |
| 22/12/2026 | 1.1.8 | Miniature di 960 px (TL-58). | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Scrum Master, Sviluppatore | DK | GitHub: Denis7Kom |
| Taxilux Torino | Product Owner | TT | taxilux@gmail.com |
| GodFobos | Scrum Master, Sviluppatore, Revisore | GF | GitHub: GodFobos |
| OnImInI-Aizen | Sviluppatore | OA | GitHub: OnImInI-Aizen |

## Sommario

- [1. Introduzione](#1-introduzione)
- [2. Funzioni](#2-funzioni)
- [3. Glossario](#3-glossario)

## 1. Introduzione

### 1.1 Scopo

Il sito è statico: nessun database, nessun pannello. Chi lo mantiene modifica i file nel repository e verifica con gli stessi controlli della CI. Il documento descrive le modifiche ricorrenti. Ogni procedura è stata eseguita su una copia del repository il 15/12/2026 e gli esiti riportati sono quelli osservati.

### 1.2 Regola generale

Una modifica passa per un'issue, un ramo da `main` e un PR (vedi [CONTRIBUTING](../../CONTRIBUTING.md) e [PIPELINE](../PIPELINE.md)). Prezzi, condizioni e contatti si cambiano in entrambe le lingue e nei documenti. I comandi di verifica sono `npm run check` e `npm test`.

## 2. Funzioni

### 2.1. Cambiare una tariffa

Dal TL-35 tariffe base, coefficienti di classe, minimo e acconto stanno solo in `pricing.js` (`routes`, `multipliers`, `MINIMUM_FARE_CENTS`, `DEPOSIT_CENTS`). Cambi lì un valore e si aggiornano mappa, richiesta, biglietto, «Quanto costa» e messaggi. Poi aggiorna nelle due pagine i prezzi «da» e gli esempi di «Quanto costa» scritti per chi non ha JavaScript: `node scripts/check-site.mjs` segnala quelli che non coincidono. Aggiorna anche la matrice in `tests/pricing.test.mjs` (scritta a mano, non calcolata) e TL-R03 nel RAD. I passi sotto valgono per le versioni precedenti al TL-35.

| Passi | Riferimento |
|---|---|
| 1. Apri `index.html` e `en/index.html` e cerca la voce, ad esempio `<h3>Sauze d’Oulx</h3><p>€277</p>`. | Sezione Tariffe di entrambe le pagine |
| 2. Cambia l'importo in **entrambe** le pagine. Una sola pagina: `npm test` dà 2 test falliti (importi dell'elenco e parità IT/EN) e `node scripts/check-site.mjs` fallisce. | Esito osservato |
| 3. Aggiorna la riga TL-R03 del [RAD](../RAD.md) e l'elenco degli importi in `tests/fares.test.mjs`. | Test sugli importi del RAD |
| 4. Se cambia €100, aggiorna anche acconto e saldo (il minimo è €65,48). | Requisito TL-R03 |
| 5. Esegui `npm run check` e `npm test`. Con entrambe le pagine cambiate ma senza aggiornare i test, falliscono i due test «sei importi pubblicati» (IT ed EN): è atteso finché l'elenco di riferimento non è aggiornato. | Esito osservato |

### 2.2. Cambiare telefono, WhatsApp o email

| Passi | Riferimento |
|---|---|
| 1. Il numero compare in `booking.js` e nei collegamenti di `index.html` e `en/index.html` (pulsante in alto, contatti, testo visibile). | Tre file |
| 2. Cambia il numero ovunque. Se cambi solo `booking.js`, `npm test` dà 3 test falliti (telefono, WhatsApp IT e WhatsApp EN). | Esito osservato |
| 3. Aggiorna le costanti dei test in `tests/contacts.test.mjs`, `tests/booking.test.mjs` e `scripts/check-booking.mjs`. | Test dei contatti |

### 2.3. Aggiungere o togliere un modello della flotta

| Passi | Riferimento |
|---|---|
| 1. Apri `fleet.js` e aggiungi una riga nell'elenco `fleet`, nella classe giusta, con i campi `name`, `category` (`first`, `business`, `comfort`, `lounge` o `special`, vedi `vehicleClasses`), `image`, `page`, `referenceSeats` (posti compreso il conducente) e `passengers` (`[min, max]` entro i limiti della classe). Opzionali: `alternate` con `image` e `page` per la foto di riserva, `wheelchairAvailable`. | `fleet.js` |
| 2. Controlla la sintassi con `node --check fleet.js`. | Esito osservato: nessun errore |
| 3. Esegui `npm test`. Dopo aver aggiunto un trentacinquesimo modello, `node scripts/check-site.mjs` passa (35 veicoli) e `npm test` dà 5 test falliti: elenco dei 34 modelli, conteggio per classe, numero di foto, conteggio delle capienze, ordine di «Tutti». | Esito osservato |
| 4. Aggiorna `tests/fleet.test.mjs` (elenco e numeri), [FLOTTA](../FLOTTA.md) con posti e fonte, e il [RAD](../RAD.md) se il catalogo cambia. La pagina non mostra il numero di modelli (TL-40). Per una foto da Wikimedia Commons usa la miniatura di 960 px (`upload.wikimedia.org/.../960px-…`, TL-58), la pagina del file come `page` e aggiungi file, licenza e autore in [DECISIONI](../DECISIONI.md); usa solo auto nere, o tutte bianche in First e Business Class, con un solo colore per scheda (TL-48); le altre due foto vanno nell'elenco `photos` (vuoto se non ce ne sono); `focus` (`x% y%`) e `zoom` centrano l'auto nella scheda (TL-47). | Requisiti TL-R06 e TL-R05 |
| 5. Non scrivere una capienza non documentata: ometti `referenceSeats`. La scheda mostrerà «Capienza da confermare con l’operatore». | Regola del catalogo |

### 2.4. Creare e provare il pacchetto di anteprima

| Passi | Riferimento |
|---|---|
| 1. Con Node 22 o 24 esegui `node scripts/package-site.mjs <cartella-nuova>`. Il comando crea la cartella con 19 voci: pagine, script, CSS, logo, manifest, `sw.js`, `vendor` e `assets`. | Esito osservato |
| 2. Se la cartella esiste già, il comando termina con errore: usa un nome nuovo. | Esito osservato |
| 3. Servi la cartella via HTTP, ad esempio con `python3 -m http.server` dentro la cartella. Le pagine `index.html` e `en/index.html` rispondono 200. | Esito osservato |
| 4. Le foto della flotta dipendono dalle fonti esterne: se non sono raggiungibili compare la scheda senza foto. | TC-TL-10 |

### 2.4bis. Aggiornare l'app installabile

| Passi | Riferimento |
|---|---|
| 1. Un file nuovo del sito va in `scripts/package-site.mjs` **e** in `PRECACHE` di `sw.js`; il test `tests/pwa.test.mjs` fallisce se i due elenchi divergono. Fanno eccezione le schermate del manifest in `assets/screenshots/`, che restano fuori da `PRECACHE`: se cambi la prima schermata o la richiesta, rifalle con le stesse misure (TL-50). | TL-NF07 |
| 2. Se cambi l'elenco `PRECACHE`, cambia anche `CACHE` (ad esempio `taxilux-v2` → `taxilux-v3`): all'attivazione il service worker cancella le cache vecchie. Per una semplice modifica di contenuto non serve: con la rete risponde sempre la versione pubblicata. | TC-TL-40 |
| 3. Icone in `assets/icons/`, ricavate da `favicon.svg` (192, 512, maskable 512 con margine, Apple 180). | DESIGN |

### 2.5. Verificare prima del PR

| Passi | Riferimento |
|---|---|
| 1. Esegui `npm run check`: controlli di sintassi, pagine, richieste e foto. | Esito osservato: tre messaggi di conferma |
| 2. Esegui `npm test`: 141 test. | TSR |
| 3. Opzionale in locale: `npm run test:deno` se Deno è installato. | Eseguito anche dalla CI |
| 4. Per modifiche visive prova desktop e mobile in entrambe le lingue e riporta i limiti nel PR. | CONTRIBUTING |

## 3. Glossario

| Termine | Significato |
|---|---|
| PR | Richiesta di unione di un ramo in `main` |
| CI | Controlli automatici di GitHub a ogni PR |
| Pacchetto di anteprima | Cartella con i soli file pubblicabili del sito |
| Parità IT/EN | Stessi contenuti, importi e sezioni nelle due pagine |
