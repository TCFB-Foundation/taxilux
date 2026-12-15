# Test Report · TaxiLux

| Campo | Valore |
|---|---|
| Riferimento | TL-TR-ver1.2.0 |
| Documento | Test Report |
| Progetto | TaxiLux Torino |
| Versione | 1.2.0 |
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
| 15/12/2026 | 1.2.0 | Aggiunta l'esecuzione del 15/12/2026 al commit eab9220 con rimando a TIR, TIRT e TSR (TL-D5). | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Product Owner, Scrum Master, Sviluppatore, Revisore | DK | GitHub: Denis7Kom |
| Taxilux Torino | Product Owner | TT | taxilux@gmail.com |
| GodFobos | Scrum Master, Sviluppatore, Revisore | GF | GitHub: GodFobos |
| OnImInI-Aizen | Sviluppatore | OA | GitHub: OnImInI-Aizen |

## Sommario

- [1. Scopo e perimetro](#1-scopo-e-perimetro)
- [2. Risultati](#2-risultati)
- [3. Scostamenti e azioni](#3-scostamenti-e-azioni)
- [4. Regressione dell'incremento IT/EN](#4-regressione-dellincremento-iten)
- [5. Audit del pacchetto di anteprima](#5-audit-del-pacchetto-di-anteprima)
- [6. Esecuzione del 15/12/2026](#6-esecuzione-del-15122026)

| Attributo | Valore |
|---|---|
| Revisione | 1.0, verifica della baseline |
| Sistema osservato | Sito italiano locale, schede di flotta e condizioni esistenti |
| Ambiente | Microsoft Edge su Windows, pagina statica aperta da file locale |
| Comando | `node work/check-browser.cjs --layout-only` dalla workspace di verifica. Lo script è esterno al repository del sito. |
| Esito del comando | Exit code 0; Edge ha riportato 29 schede, 6 van, 3 collegamenti aggiornati e nessun overflow a 390 px. |

## 1. Scopo e perimetro

Registrare le evidenze della baseline, mantenendo distinti i casi del [TCS](TCS.md) progettati per la release futura. Il test eseguito non misura Chrome Web Vitals, recupero di tutte le immagini, conferma di prenotazione o consegna di messaggi.

## 2. Risultati

| Caso | Esito | Evidenza e limite |
|---|---|---|
| TC-TL-01 | PARZIALE | HTML IT aperto e visibile; nessuna verifica di una Home EN completa. |
| TC-TL-02 | NOT RUN | Cambio lingua e percorso EN non verificati. |
| TC-TL-03 | PASS per link | Verificati telefono, destinatario WhatsApp e testo, destinazione email delle 29 schede. Nessun invio. |
| TC-TL-04 | PASS per vista IT | Contatore 29 e gruppi 5, 8, 10 e 6; tre modelli Van verificati nell'email preparata. |
| TC-TL-05 | PARZIALE | Sei coppie percorso/importo corrispondenti; nessuna asserzione per il saldo e per tutte le voci extra. Il riferimento del confronto non è registrato. `scripts/check-site.mjs` confronta IT con EN, non con un elenco fisso: il confronto con gli importi del RAD (TL-R03) va eseguito e registrato a parte. |
| TC-TL-06 | NOT RUN | Politica di attesa non verificata con procedura TCS completa. |
| TC-TL-07 | NOT RUN | Capienza e configurazioni non confermate per singoli mezzi. |
| TC-TL-08 | NOT RUN | Nessun test completo da tastiera o con preferenza di movimento ridotto. |
| TC-TL-09 | PARZIALE | Anteprima a 1440 px e misura di overflow a 390 px; altre misure e lingua EN non verificate. |
| TC-TL-10 | NOT RUN | `--layout-only` esclude il caricamento effettivo delle immagini e la simulazione dei guasti. |
| TC-TL-11 | NOT RUN | Nessun URL di produzione verificato. |
| TC-TL-12 | NOT RUN | Non eseguita la batteria parametrica con caratteri speciali e due lingue. |
| TC-TL-13 | NOT RUN | Nessuna misura di prestazioni di laboratorio o dati di campo. |
| TC-TL-14 | NOT RUN | Revisione del contenuto con il referente ancora da eseguire. |

## 3. Scostamenti e azioni

Il controllo locale costituisce evidenza per le funzioni indicate, non per l'accettazione dell'intero prodotto. I test da eseguire sono assegnati per fase nella [mappa](../MAPPA_CARD.md). In ogni futura esecuzione registrare commit, versione del browser, URL, input, esito ed eventuali difetti.

## 4. Regressione dell'incremento IT/EN

Commit verificato: `52694c4` (TL-05), anteprima da file locale in Edge su Windows. I controlli Node su pagine e collegamenti, Adapter delle richieste e fallback delle immagini sono passati. Nessun messaggio è stato inviato.

| Area | Evidenza | Limite |
|---|---|---|
| Lingue e flotta | 29 schede, filtri, 26 capienze indicative, due mezzi marcati accessibili. Verificati collegamenti IT/EN e modello nell'email preparata. | I tre allestimenti senza capienza restano da confermare in esercizio. |
| Tariffe e contatti | Sei tariffe equivalenti, telefono e WhatsApp corretti, saldo dopo acconto su €100 pari a €34,52/€34.52. Attesa e cancellazione presenti in IT/EN. | Nessun test con l'operatore. |
| Layout e accessibilità | IT/EN senza overflow a 320, 390, 768 e 1440 px. In EN verificati focus visibile con Tab nei collegamenti della testata e riduzione delle transizioni delle immagini. | Contrasto, lettore di schermo e ordine completo di focus non collaudati. |
| Immagini | Test Node con sorgenti simulate per percorso normale, errore anticipato, riserva e fallimento. | Caricamento reale e peso di tutti gli asset non misurati. |
| Prestazioni e rilascio | NOT RUN per metriche Core Web Vitals e collaudo del nuovo incremento su un URL pubblico. | Serve un'anteprima distribuita e una misurazione rappresentativa. |

## 5. Audit del pacchetto di anteprima

Pacchetto del commit `f13e877`, Edge su Windows, HTTP locale sotto `/taxilux/`, viewport 390 × 844. Per ripetere l'audit, estrarre l'artefatto CI ed eseguire `node scripts/audit-preview.cjs <directory-del-pacchetto>` con Node 24 ed Edge. Impostare `EDGE_PATH` se Edge è installato altrove.

| Controllo | Evidenza | Limite |
|---|---|---|
| Tastiera | 56 controlli raggiunti in ordine DOM per lingua, tutti con focus visibile di almeno 2 px nell'ambiente provato. | Nessun test assistivo con lettore di schermo. |
| Contrasto | Sei coppie campionate (menu, servizi, capienza, prezzo, termini, pulsante telefonico). Rapporti da 8,89:1 a 16,88:1 nelle due pagine. | Campione di elementi su sfondo uniforme, non audit WCAG dell'intero sito né misura sullo sfondo fotografico. |
| Caricamento | Candidato LCP in laboratorio IT 184–888 ms ed EN 40–88 ms. Somma degli spostamenti di layout osservati senza input pari a 0 nella finestra del test. | Singolo ambiente, cache riutilizzata tra IT ed EN, foto non sempre presenti. Il valore più basso può essere il testo invece della foto. Nessuna misura INP o dato di campo. |
| Media | In un'esecuzione sono state decodificate tutte le 29 foto del catalogo, in un'altra 13 entro 8 secondi e 16 ancora in attesa. Anche il caricamento della hero dipendeva dal momento. | L'esito non è stabile con sorgenti esterne. |
| Accesso pubblico | Gli URL IT ed EN in produzione restituiscono HTTP 200. `booking.js` e `images.js` restituiscono 404 sulla versione pubblica osservata. | I risultati dell'incremento restano quelli del pacchetto locale. |

## 6. Esecuzione del 15/12/2026

Le sezioni 1–5 sono la storia delle verifiche precedenti e restano invariate. Questa sezione registra l'esecuzione dopo TL-D4.

| Voce | Valore |
|---|---|
| Commit | `eab9220` |
| Test automatici | `npm test`: 51 su 51; `deno test --allow-read tests/`: 51 su 51; `npm run check`: superato |
| Test di sistema | Chromium 158 headless su Linux, pacchetto servito da `/taxilux/`, 390 × 844 px salvo dove indicato |
| Esito dei 17 casi | 10 PASS, 5 PARZIALE, 2 NOT RUN (TC-TL-11 e TC-TL-13), nessun incidente |
| Dettaglio | [TIRT](TIRT.md) (esiti per caso), [TIR](TIR.md) (ambiente), [TSR](TSR.md) (sintesi e limiti) |

Differenze rispetto alla baseline: non è Edge su Windows; le foto esterne sono simulate perché l'ambiente non le raggiunge; gli script di sistema non sono nel repository.
