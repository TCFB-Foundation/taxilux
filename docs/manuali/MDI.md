# Manuale di installazione

| Campo | Valore |
|---|---|
| Riferimento | TL-MDI-ver1.0.0 |
| Documento | Manuale di installazione |
| Progetto | TaxiLux Torino |
| Versione | 1.0.0 |
| Data | 15/12/2026 |
| Destinatario | Referente TaxiLux |
| Presentato da | Denis7Kom (DK) |
| Approvato da | [DA COMPLETARE] |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| 15/12/2026 | 1.0.0 | Prima versione: prerequisiti, controlli, avvio locale (TL-D7). | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Product Owner, Scrum Master, Sviluppatore, Revisore | DK | GitHub: Denis7Kom |
| Taxilux Torino | Product Owner | TT | [DA COMPLETARE] |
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

Sito statico bilingue per TaxiLux Torino: pagine HTML, un CSS e quattro file JavaScript.

### 1.2 Scopo del documento

Descrive come ottenere il progetto, eseguire i controlli e servire il sito in locale. I dati di hosting non sono ancora decisi e restano `[DA COMPLETARE]`.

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

Le pagine sono su `http://localhost:8000/` e `http://localhost:8000/en/`. Le fotografie della flotta si caricano dalle fonti indicate in `fleet.js` e richiedono rete.

## 4. Pubblicazione

L'host, l'indirizzo e le credenziali sono `[DA COMPLETARE]`. La decisione e il collaudo sono in [RELEASE](../RELEASE.md) e [PIPELINE](../PIPELINE.md). Non inserire credenziali nel repository.

## 5. Test del progetto

Test automatici: `npm test`. Casi di sistema: [TCS](../test/TCS.md). Esiti: [TSR](../test/TSR.md).

## 6. Glossario

| Termine | Significato |
|---|---|
| Statico | Il sito non ha server applicativo né database |
| Pacchetto | Cartella con i file da pubblicare |
