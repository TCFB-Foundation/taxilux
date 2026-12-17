# Manuale di installazione

| Campo | Valore |
|---|---|
| Riferimento | TL-MDI-ver1.0.3 |
| Documento | Manuale di installazione |
| Progetto | TaxiLux Torino |
| Versione | 1.0.3 |
| Data | 15/12/2026 |
| Destinatario | Referente TaxiLux |
| Presentato da | Denis7Kom (DK) |
| Approvato da | Taxilux Torino (TT) |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| 15/12/2026 | 1.0.0 | Prima versione: prerequisiti, controlli, avvio locale (TL-D7). | Denis7Kom (DK) |
| 15/12/2026 | 1.0.1 | Hosting GitHub Pages indicato (TL-D8). | Denis7Kom (DK) |
| 15/12/2026 | 1.0.2 | Ruolo di DK aggiornato secondo il Team Contract firmato. | Denis7Kom (DK) |
| 17/12/2026 | 1.0.3 | Composizione del sito e nota sul service worker (TL-46). | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Scrum Master, Sviluppatore | DK | GitHub: Denis7Kom |
| Taxilux Torino | Product Owner | TT | taxilux@gmail.com |
| GodFobos | Scrum Master, Sviluppatore, Revisore | GF | GitHub: GodFobos |
| OnImInI-Aizen | Sviluppatore | OA | GitHub: OnImInI-Aizen |

## Sommario

- [1. Introduzione](#1-introduzione)
- [2. Prerequisiti](#2-prerequisiti)
- [3. Installazione](#3-installazione)
- [4. Pubblicazione](#4-pubblicazione)
- [5. Test del progetto](#5-test-del-progetto)
- [6. Glossario](#6-glossario)

## 1. Introduzione

### 1.1 Scopo del sistema

Sito statico bilingue per TaxiLux Torino: pagine HTML, un CSS, dieci file JavaScript propri (`fleet.js`, `pricing.js`, `booking.js`, `images.js`, `request-flow.js`, `motion.js`, `sky.js`, `trunk.js`, `site.js`, `sw.js`), due manifest con le icone dell'app installabile e le librerie locali in `vendor/`.

### 1.2 Scopo del documento

Descrive come ottenere il progetto, eseguire i controlli e servire il sito in locale. Per l'hosting il progetto usa GitHub Pages dal ramo `main`; un dominio proprio non è definito.

## 2. Prerequisiti

| Voce | Valore |
|---|---|
| Node.js | 22 o superiore (`package.json`); la CI usa 24 |
| Git | Per ottenere il progetto |
| Deno | Facoltativo, solo per `npm run test:deno` |
| Browser | Uno moderno; i test di sistema del progetto sono stati eseguiti con Chromium |
| Database | Nessuno |
| Dipendenze npm | Nessuna: non serve `npm install` |

## 3. Installazione

### 3.1 Recupero del progetto

```
git clone https://github.com/TCFB-Foundation/taxilux.git
cd taxilux
```

### 3.2 Controlli

```
npm run check
npm test
```

Esito osservato il 15/12/2026: tre messaggi di conferma per `npm run check` e 51 test passati su 51 per `npm test`.

### 3.3 Avvio in locale

Apri `index.html` direttamente nel browser, oppure crea il pacchetto e servilo:

```
node scripts/package-site.mjs ../taxilux-preview
cd ../taxilux-preview
python3 -m http.server 8000
```

Le pagine sono su `http://localhost:8000/` e `http://localhost:8000/en/`. Le fotografie della flotta si caricano dalle fonti indicate in `fleet.js` e richiedono rete. Il service worker (`sw.js`) si registra solo su HTTPS o su `localhost`: aprendo `index.html` come file il sito funziona, ma senza uso offline.

## 4. Pubblicazione

L'host è GitHub Pages, servito dal ramo `main`. Un dominio proprio non è definito; le credenziali non servono e non vanno inserite nel repository. La decisione e il collaudo sono in [RELEASE](../RELEASE.md) e [PIPELINE](../PIPELINE.md). Non inserire credenziali nel repository.

## 5. Test del progetto

Test automatici: `npm test`. Casi di sistema: [TCS](../test/TCS.md). Esiti: [TSR](../test/TSR.md).

## 6. Glossario

| Termine | Significato |
|---|---|
| Statico | Il sito non ha server applicativo né database |
| Pacchetto | Cartella con i file da pubblicare |
