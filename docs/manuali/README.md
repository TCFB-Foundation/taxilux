# Manuali · Struttura e indice

| Campo | Valore |
|---|---|
| Riferimento | TL-MSTG-ver1.0.2 |
| Documento | Struttura dei manuali |
| Progetto | TaxiLux Torino |
| Versione | 1.0.2 |
| Data | 15/12/2026 |
| Destinatario | Referente TaxiLux |
| Presentato da | Denis7Kom (DK) |
| Approvato da | Taxilux Torino (TT) |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| 15/12/2026 | 1.0.0 | Prima versione: indice, modello e regole (TL-D7). | Denis7Kom (DK) |
| 15/12/2026 | 1.0.1 | Regola sui dati non noti (TL-D8). | Denis7Kom (DK) |
| 15/12/2026 | 1.0.2 | Ruolo di DK aggiornato secondo il Team Contract firmato. | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Scrum Master, Sviluppatore | DK | GitHub: Denis7Kom |
| Taxilux Torino | Product Owner | TT | taxilux@gmail.com |
| GodFobos | Scrum Master, Sviluppatore, Revisore | GF | GitHub: GodFobos |
| OnImInI-Aizen | Sviluppatore | OA | GitHub: OnImInI-Aizen |

## Sommario

- [1. Struttura e indice comune](#1-struttura-e-indice-comune)
- [2. Modello di funzione](#2-modello-di-funzione)
- [3. Regole di scrittura](#3-regole-di-scrittura)
- [4. Glossario condiviso](#4-glossario-condiviso)

## 1. Struttura e indice comune

| Manuale | Ruolo | Contenuto | Scheda |
|---|---|---|---|
| [MU](MU.md) | Visitatore | Sette funzioni del sito, dal cambio lingua alla richiesta di contatto | TL-D7 |
| [MM](MM.md) | Chi mantiene il sito | Cinque procedure di modifica e verifica | TL-D7 |
| [MDI](MDI.md) | Chi installa o pubblica | Prerequisiti, controlli, avvio, pubblicazione | TL-D7 |

## 2. Modello di funzione

Ogni funzione ha un titolo numerato e una tabella a due colonne: a sinistra i passi, a destra il riferimento (mockup `TL-MU-nn`, requisito o caso TCS). Tipiche sequenze: apri la schermata, esegui l'azione, verifica l'esito, gestisci un caso alternativo.

## 3. Regole di scrittura

- I verbi sono all'imperativo. I nomi di pulsanti e sezioni sono in **grassetto**, come nella pagina.
- I numeri (importi, conteggi, limiti) si copiano dalla pagina o dal codice, non si arrotondano.
- Ogni passo è eseguito sul sito reale prima di essere scritto. Dove l'ambiente non lo permette, il passo non si scrive.
- I dati non noti non si inventano: si chiedono al referente.
- Nessun screenshot dei manuali è inventato: le immagini sono i mockup del [RAD](../RAD.md).

## 4. Glossario condiviso

| Termine | Significato |
|---|---|
| Visitatore | Chi consulta il sito per chiedere un transfer |
| Operatore | Persona di TaxiLux che conferma le richieste |
| Mantenitore | Chi modifica il repository |
| Scheda | Unità di lavoro del progetto, TL-nn |
