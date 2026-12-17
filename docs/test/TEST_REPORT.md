# Test Report · TaxiLux

| Campo | Valore |
|---|---|
| Riferimento | TL-TR-ver1.13.0 |
| Documento | Test Report |
| Progetto | TaxiLux Torino |
| Versione | 1.13.0 |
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
| 15/12/2026 | 1.3.0 | Esecuzione TL-06: TC-TL-08, 09 e 13 eseguiti, TC-TL-14 in parte, regressione (TL-06). | Denis7Kom (DK) |
| 15/12/2026 | 1.4.0 | Collaudo pubblico: TC-TL-11 e TC-TL-02 (TL-07). | Denis7Kom (DK) |
| 15/12/2026 | 1.4.1 | Ruolo di DK aggiornato secondo il Team Contract firmato. | Denis7Kom (DK) |
| 16/12/2026 | 1.5.0 | Sezione 9: esecuzione TL-13 sul redesign v2. | Denis7Kom (DK) |
| 16/12/2026 | 1.5.1 | Esecuzione TL-13 accettata; TC-TL-14 chiuso. | Denis7Kom (DK) |
| 16/12/2026 | 1.6.0 | Sezione 10: esecuzione TL-14. | Denis7Kom (DK) |
| 16/12/2026 | 1.6.1 | Esecuzione TL-14 accettata. | Denis7Kom (DK) |
| 16/12/2026 | 1.7.0 | Sezione 11: esecuzione TL-15. | Denis7Kom (DK) |
| 16/12/2026 | 1.7.1 | Esecuzione TL-15 accettata. | Denis7Kom (DK) |
| 16/12/2026 | 1.8.0 | Sezione 12: esecuzione TL-16…TL-18. | Denis7Kom (DK) |
| 16/12/2026 | 1.8.1 | Esecuzione TL-16…TL-18 accettata. | Denis7Kom (DK) |
| 16/12/2026 | 1.9.0 | Sezione 13: esecuzione TL-19…TL-22. | Denis7Kom (DK) |
| 16/12/2026 | 1.10.0 | Esecuzione 10. | Denis7Kom (DK) |
| 16/12/2026 | 1.10.1 | Esecuzione TL-19…TL-22 accettata. | Denis7Kom (DK) |
| 16/12/2026 | 1.10.2 | Esecuzione TL-23…TL-27 accettata. | Denis7Kom (DK) |
| 16/12/2026 | 1.11.0 | Esecuzione 11. | Denis7Kom (DK) |
| 16/12/2026 | 1.12.0 | Esecuzione 12. | Denis7Kom (DK) |
| 16/12/2026 | 1.12.1 | Esecuzioni 11 e 12 accettate. | Denis7Kom (DK) |
| 16/12/2026 | 1.12.2 | Conferma del PM sulla barra orizzontale (TL-38). | Denis7Kom (DK) |
| 17/12/2026 | 1.13.0 | Sezioni 17…23: esecuzioni TL-36…TL-45, tutte accettate dal PM; Sommario completo. | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Scrum Master, Sviluppatore | DK | GitHub: Denis7Kom |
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
- [7. Esecuzione TL-06: accessibilità, prestazioni e regressione](#7-esecuzione-tl-06-accessibilità-prestazioni-e-regressione)
- [8. Collaudo pubblico del 15/12/2026](#8-collaudo-pubblico-del-15122026)
- [9. Esecuzione TL-13: redesign v2](#9-esecuzione-tl-13-redesign-v2)
- [10. Esecuzione TL-14: animazioni in risposta](#10-esecuzione-tl-14-animazioni-in-risposta)
- [11. Esecuzione TL-15: pulsante «Riduci movimento»](#11-esecuzione-tl-15-pulsante-riduci-movimento)
- [12. Esecuzione TL-16…TL-18: levetta, nastro e luce](#12-esecuzione-tl-16tl-18-levetta-nastro-e-luce)
- [13. Esecuzione TL-19…TL-22: pagina più lunga, scorrimento, GPU e fisica](#13-esecuzione-tl-19tl-22-pagina-più-lunga-scorrimento-gpu-e-fisica)
- [14. Esecuzione TL-23…TL-27: cartelli, classi, «Prima di partire», ingressi e testi](#14-esecuzione-tl-23tl-27-cartelli-classi-prima-di-partire-ingressi-e-testi)
- [15. Esecuzione TL-30…TL-33: lingua, «Chiama», percorso delle città, scorrimento orizzontale](#15-esecuzione-tl-30tl-33-lingua-chiama-percorso-delle-città-scorrimento-orizzontale)
- [16. Esecuzione TL-34 e TL-35: catalogo e tariffe per classe](#16-esecuzione-tl-34-e-tl-35-catalogo-e-tariffe-per-classe)
- [17. Esecuzione TL-36: rimessa notturna](#17-esecuzione-tl-36-rimessa-notturna)
- [18. Esecuzione TL-39 e TL-40: foto scelte, doppia foto, fine della rimessa](#18-esecuzione-tl-39-e-tl-40-foto-scelte-doppia-foto-fine-della-rimessa)
- [19. Esecuzione TL-41: prezzo di Montgenèvre e nastro continuo](#19-esecuzione-tl-41-prezzo-di-montgenèvre-e-nastro-continuo)
- [20. Esecuzione TL-42: app installabile](#20-esecuzione-tl-42-app-installabile)
- [21. Esecuzione TL-43: copyright e politica aziendale](#21-esecuzione-tl-43-copyright-e-politica-aziendale)
- [22. Esecuzione TL-44: recensioni d'esempio](#22-esecuzione-tl-44-recensioni-desempio)
- [23. Esecuzione TL-45: piè di pagina centrato](#23-esecuzione-tl-45-piè-di-pagina-centrato)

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

## 7. Esecuzione TL-06: accessibilità, prestazioni e regressione

| Voce | Valore |
|---|---|
| Esecuzione | 2 · 15/12/2026 · scheda TL-06 (#6) |
| Commit | `bdd39a0` (main dopo TL-08 e TL-CI2) |
| Browser | Chromium 158.0.8127.107 headless (Playwright) su Linux |
| Pacchetto | Output di `node scripts/package-site.mjs`, 15 file, servito via HTTP da `/taxilux/` |
| Foto della flotta | Richieste verso host esterni bloccate dall'ambiente; la foto di apertura e le foto degli autisti sono locali |
| Prestazioni | Profilo mobile 390 × 844, DPR 2; rete limitata a 1,6 Mbit/s in discesa, 750 kbit/s in salita, 150 ms di latenza; CPU rallentata 4×; cache disattivata; tre ripetizioni per lingua |

| Caso | Esito | Misura |
|---|---|---|
| TC-TL-08 | PASS | 57 fermate di Tab per lingua a 1440 px, in ordine crescente nel DOM; tutte con contorno pieno di almeno 2 px; raggiunti navigazione, cambio lingua, filtri, 29 schede, telefono, WhatsApp ed email. **Invio** su «Van» mostra 6 schede. Con movimento ridotto 0 elementi con transizioni o animazioni attive. |
| TC-TL-09 | PASS | Nessuno scorrimento orizzontale a 320, 390, 768 e 1440 px in IT ed EN. Contrasto del testo calcolato su 221–223 elementi per vista: minimo 8,70:1, nessun valore sotto 4,5:1 (3:1 per testo grande). Bersagli sotto 24 × 24 px (cambio lingua, voci del menu da 768 px) conformi per spaziatura (WCAG 2.2, 2.5.8). Lettura a 320 px controllata sulle catture. |
| TC-TL-13 | PASS | Mediana di 3 prove per lingua, dati di laboratorio: FCP 624 ms, LCP 1 904 ms (elemento `IMG#hero-photo`), CLS 0. Interazione con il filtro «Van» (tocco): 32 ms senza rallentamento CPU, 40 ms con CPU 4×. Target: LCP ≤ 2,5 s, CLS ≤ 0,1, INP ≤ 200 ms. Dati di campo: non disponibili, il sito non raccoglie metriche. |
| TC-TL-14 | PARZIALE | 0 script esterni, 0 moduli, 0 iframe, `noindex` presente in IT ed EN. Tutti i 31 host esterni richiesti sono fonti delle foto di `fleet.js`: nessun analytics. La revisione dei testi con il referente resta nella scheda TL-07 (#7). |
| Regressione | PASS | Contatti `tel:+393509234138`, `wa.me/393509234138`, `mailto:taxilux@gmail.com`; tariffe €100, €277, €335, €335, €352, €481; 29 schede in IT ed EN. `npm test` 52/52 e `deno test` 52/52. |

Osservazioni senza esito negativo: il testo della barra delle classi è a 9,92 px e l'etichetta in alto a 11,2 px. Non viola un criterio WCAG AA, ma è il testo più piccolo del sito. Una misura dell'interazione presa durante il caricamento rallentato e lo scorrimento ha dato fino a 448 ms: comprende il lavoro di caricamento e non è attribuibile al filtro, che isolato vale 32–40 ms.

Limiti: Chromium su Linux, non Edge né un telefono reale; nessun lettore di schermo; foto della flotta non caricate; lo script di prova è esterno al repository (richiede Playwright, dipendenza non approvata).

## 8. Collaudo pubblico del 15/12/2026

| Voce | Valore |
|---|---|
| Indirizzo | https://tcfb-foundation.github.io/taxilux/ e https://tcfb-foundation.github.io/taxilux/en/ |
| Commit pubblicato | `cde05e9`, pubblicato da GitHub alle 20:59 UTC; i file del sito sono gli stessi di `bdd39a0` (i commit successivi cambiano solo documenti) |
| Strumenti | Browser integrato dell'app Claude (Chromium 156, Windows), senza accesso a GitHub; lettura anonima delle pagine e degli script con lo strumento di fetch web |

| Caso | Esito | Evidenza |
|---|---|---|
| TC-TL-11 | PASS | HTTPS; `/` e `/en/` rispondono 200 con `lang` `it` ed `en`. `style.css`, `fleet.js`, `site.js`, `booking.js`, `images.js`, favicon, due loghi, foto di apertura e quattro foto degli autisti rispondono 200 con il tipo corretto. `booking.js` e `images.js`, in 404 nella baseline, ora sono presenti. 29 schede; tutte le 29 foto del catalogo caricate dalle fonti esterne entro circa 20 secondi (Hongqi H5, da `resizer.mail.ru`, è l'ultima). Contatti `tel:+393509234138`, `wa.me/393509234138`, `mailto:taxilux@gmail.com`; sei tariffe uguali in IT ed EN; `noindex` presente. |
| TC-TL-02 | PASS | Dalla pagina italiana **EN** porta a `/taxilux/en/`; dalla pagina inglese **IT** porta a `../`. |
| TC-TL-14 | PARZIALE | Parte automatica come nell'esecuzione 2. La revisione dei testi con il referente non è avvenuta. |

`drivers.png` risponde 404: è stato rimosso con TL-08 ed è atteso. Nessuna richiesta reale inviata.

## 9. Esecuzione TL-13: redesign v2

| Voce | Valore |
|---|---|
| Data e commit | 16/12/2026 · `914407e` (TL-09…TL-12 in `main`) |
| Ambiente | Vedi [TIR](TIR.md) §4.2 |
| Test automatici | 75 test con `npm test` e `deno test`, 75 passati; `npm run check` superato |
| Esito dei 20 casi | 19 PASS, 1 PARZIALE (TC-TL-07 non rieseguito), 0 FAIL ([TIRT](TIRT.md) §6); esecuzione accettata dal Project Manager il 16/12/2026 |

| Misura | Risultato | Nota |
|---|---|---|
| LCP di laboratorio, 390 px | 584–600 ms (IT), 572–600 ms (EN), elemento `H1#heading` | Il titolo sostituisce la foto come elemento più grande: prima era 1 904 ms sulla foto. |
| CLS di laboratorio | 0,015 (IT), 0,055 (EN) | Sotto 0,1. Causa probabile: sostituzione dei caratteri con `font-display: swap`; non analizzata oltre. |
| Disegno delle linee | Completo tra 0,2 s e 2,6 s, fermo dopo | Una volta sola; statico con «riduci movimento», senza JavaScript e sul telefono. |
| Larghezze | 320…1440 px senza scorrimento orizzontale né sovrapposizioni sulla mappa | IT ed EN. |

Azione chiusa: i testi nuovi del redesign sono stati approvati da Denis7Kom (DK) il 16/12/2026 e TC-TL-14 è PASS.

## 10. Esecuzione TL-14: animazioni in risposta

| Voce | Valore |
|---|---|
| Data e commit | 16/12/2026 · `af6ef8e` (ramo `feat/tl-14-animazioni-interattive`) |
| Ambiente | Vedi [TIR](TIR.md) §4.3 |
| Test automatici | 83 test con `npm test` e `deno test`, 83 passati |
| Esito | Casi rieseguiti tutti PASS; stato dei 21 casi 20 PASS, 1 PARZIALE (TC-TL-07) ([TIRT](TIRT.md) §7); esecuzione accettata dal Project Manager il 16/12/2026 |

| Misura | Esecuzione 5 | Esecuzione 6 | Nota |
|---|---|---|---|
| LCP di laboratorio, 390 px | 572–600 ms | 612–648 ms | Elemento `H1#heading` in entrambe; circa 40 ms in più per il codice aggiunto. |
| CLS di laboratorio | 0,015 / 0,055 | 0,015 / 0,061 | IT / EN, sotto 0,1. |
| Dal clic su una fermata a due fotogrammi dopo | 157–167 ms | 171–263 ms | Misura che comprende lo strumento, non un INP. Il lavoro in più è taxi e tabellone. |
| Apertura | Linee complete a 2,6 s | Linee e fermate complete a 3,0 s | Un solo momento ≤ 3 s; fermo dopo. |

## 11. Esecuzione TL-15: pulsante «Riduci movimento»

| Voce | Valore |
|---|---|
| Data e commit | 16/12/2026 · `80e6b1d` (ramo `feat/tl-15-pulsante-movimento`) |
| Ambiente | Vedi [TIR](TIR.md) §4.4 |
| Test automatici | 85 test con `npm test` e `deno test`, 85 passati |
| Esito | Casi rieseguiti tutti PASS, nuovo TC-TL-22 PASS; stato dei 22 casi 21 PASS, 1 PARZIALE (TC-TL-07) ([TIRT](TIRT.md) §8); esecuzione accettata dal Project Manager il 16/12/2026 |

| Misura | Esecuzione 6 | Esecuzione 7 | Nota |
|---|---|---|---|
| LCP di laboratorio, 390 px | 612–648 ms | 616–672 ms | Elemento `H1#heading`; differenza nel rumore della misura. |
| CLS di laboratorio | 0,015 / 0,061 | 0,014 / 0,053 | IT / EN, sotto 0,1. Il pulsante è disegnato dal primo fotogramma (classe `js` dalla testata), quindi la testata non cresce dopo il caricamento. |
| Dal clic su una fermata a due fotogrammi dopo | 171–263 ms | 231–316 ms | Misura con lo strumento, non un INP. Ora il taxi è animato anche quando il sistema chiede meno movimento. |
| Testata | 84 px su una riga | 120 px a 320–390, 116 px a 768–1024, 84 px da 1280 | Il pulsante aggiunge una voce: sotto 1100 px il menu va sulla seconda riga. |

**Conseguenza per l'accessibilità.** Con la decisione del PM la preferenza di sistema non spegne più il movimento: chi la usa vede il momento d'apertura (≤ 3 s) e le risposte alle azioni finché non preme il pulsante. Il criterio WCAG 2.2.2 resta rispettato; il criterio 2.3.3 (livello AAA) non è soddisfatto ([registro decisioni](../DECISIONI.md)).

## 12. Esecuzione TL-16…TL-18: levetta, nastro e luce

| Voce | Valore |
|---|---|
| Data e commit | 16/12/2026 · `a16e8db` (ramo `feat/tl-18-luce-cursore`) |
| Ambiente | Vedi [TIR](TIR.md) §4.5 |
| Test automatici | 93 test con `npm test` e `deno test`, 93 passati |
| Esito | Casi rieseguiti tutti PASS, nuovi TC-TL-23 e TC-TL-24 PASS; stato dei 24 casi 23 PASS, 1 PARZIALE (TC-TL-07) ([TIRT](TIRT.md) §9); esecuzione accettata dal Project Manager il 16/12/2026 |

| Misura | Esecuzione 7 | Esecuzione 8 | Nota |
|---|---|---|---|
| LCP di laboratorio, 390 px | 616–672 ms | 652–684 ms | Elemento `H1#heading`; circa 20 ms in più, nel rumore della misura con CPU rallentata 4×. |
| CLS di laboratorio | 0,014 / 0,053 | 0,014 / 0,055 | IT / EN, sotto 0,1. |
| Dal clic su una fermata a due fotogrammi dopo | 231–316 ms | 220–269 ms | Con il nastro in movimento; misura con lo strumento, non un INP. |
| Velocità del nastro | — | 39–40 px/s | Un aggiornamento di `scrollLeft` per fotogramma; fermo fuori schermo e con la scheda del browser nascosta. |
| Pacchetto | 577 434 byte | 590 551 byte | +13 kB di HTML, CSS e JavaScript; nessuna dipendenza nuova. |

## 13. Esecuzione TL-19…TL-22: pagina più lunga, scorrimento, GPU e fisica

| Voce | Valore |
|---|---|
| Data e commit | 16/12/2026 · `bd8542d` (ramo `feat/tl-22-fisica-rapier`) |
| Ambiente | Vedi [TIR](TIR.md) §4.6 |
| Test automatici | 106 test con `npm test` e `deno test`, 106 passati |
| Esito | Casi rieseguiti tutti PASS, nuovi TC-TL-25…28 PASS; stato dei 28 casi 27 PASS, 1 PARZIALE (TC-TL-07) ([TIRT](TIRT.md) §10); esecuzione accettata dal Project Manager il 16/12/2026 |

| Misura | Esecuzione 8 | Esecuzione 9 | Nota |
|---|---|---|---|
| LCP di laboratorio, 390 px | 652–684 ms | 700–724 ms | Circa 40 ms in più: due script in più all'avvio (ScrollTrigger 44 683 byte, `sky.js`) e il primo fotogramma del cielo. Sotto gli 800 ms del caso. |
| CLS di laboratorio | 0,014 / 0,055 | 0,014 / 0,055 | IT / EN. La sezione fissata nasce sotto la prima schermata. |
| Pagina a 1440 px | 5 428 px | 9 803 px | IT, con lo spazio della sezione fissata. |
| Pacchetto | 590 551 byte | 4 105 090 byte | 3 409 863 byte sono Rapier, scaricato solo vicino al bagagliaio (circa 1,29 MB con gzip). |
| Rapier pronto | — | 515 ms | Rete locale; su rete mobile sarà più lento, ma non blocca la pagina. |
| Oggetti fermi | — | 2,75 s | Sotto i 5 s di WCAG 2.2.2. |
| Cielo WGSL e GLSL | — | 0,37/255 di differenza media | Stesso fotogramma; massimo 41/255 (0,16). |

**Limiti.** Nessuna GPU reale, nessun Safari, nessun telefono vero, nessun lettore di schermo. La cattura headless della tela WebGPU è bianca: i pixel sono stati verificati leggendoli dalla GPU.

## 14. Esecuzione TL-23…TL-27: cartelli, classi, «Prima di partire», ingressi e testi

| Voce | Valore |
|---|---|
| Data e commit | 16/12/2026 · `5702b02` (ramo `feat/tl-27-testi-sovrapposti`) |
| Ambiente | Vedi [TIR](TIR.md) §4.7 |
| Test automatici | 109 test con `npm test` e `deno test`, 109 passati |
| Esito | Stato dei 31 casi 29 PASS, 2 PARZIALE (TC-TL-07, TC-TL-27) ([TIRT](TIRT.md) §11); esecuzione accettata dal Project Manager il 16/12/2026 |

| Misura | Esecuzione 9 | Esecuzione 10 | Nota |
|---|---|---|---|
| LCP di laboratorio, 390 px | 700–724 ms | 728–808 ms | 18 misure; una sola sopra 800 ms (808, la prima a freddo). Mediana circa 748 ms. |
| CLS di laboratorio | 0,014 / 0,055 | 0,014 / 0,055 | IT / EN. |
| Testata a 320 px | 153 px | 112 px | Cartelli fuori dal menu (TL-23). |
| Scorrimento laterale con animazioni accese | non misurato | 0 px | Prima della correzione fino a 41 px (900 px), dal timbro degli autisti. |
| Testi sovrapposti | non misurato | 0 su 14 pagine | Prima della correzione 2 («dal 2011» / «since 2011» a 320 px). |
| Velocità del nastro | 40 px/s | 70 px/s | Richiesta del Project Manager. |
| Pacchetto | 4 105 090 byte | 4 123 411 byte | |

**Limiti.** Nessuna GPU reale, nessun Safari, nessun telefono vero, nessun lettore di schermo. Il controllo delle sovrapposizioni guarda i testi visibili in stato finale (animazioni spente) e le linee SVG lunghe; non le scritte dentro le foto.

## 15. Esecuzione TL-30…TL-33: lingua, «Chiama», percorso delle città, scorrimento orizzontale

| Voce | Valore |
|---|---|
| Data | 16/12/2026 |
| Ambiente | Vedi [TIR](TIR.md) §4.8 |
| Test automatici | 114 test con `npm test` e `deno test`, 114 passati |
| Esito | Stato dei 35 casi 33 PASS, 2 PARZIALE (TC-TL-07, TC-TL-27) ([TIRT](TIRT.md) §12); esecuzione accettata dal Project Manager il 16/12/2026 |

| Misura | Esecuzione 10 | Esecuzione 11 | Nota |
|---|---|---|---|
| LCP di laboratorio, 390 px | 724–808 ms (stessa sessione) | 764–836 ms | 36 misure; mediana circa 756 → 793 ms. Il confronto commit per commit attribuisce circa 10 ms a TL-30 e il resto, nel rumore della macchina, a TL-31 e TL-32. |
| Testata a 320 px | 112 px | 116 px | «Chiama» ora visibile anche sul telefono. |
| Linee delle mappe | da 1 a 0 in un fotogramma | graduali | `autoRound: false` (TL-32). |
| Scorrimento laterale | 0 px | 0 px | Anche con barre classiche e con un elemento largo 3000 px. |
| Pacchetto | 4 123 411 byte | 4 131 175 byte | |

**Limiti.** Nessuna GPU reale, nessun Safari o Firefox, nessun telefono vero, nessun lettore di schermo. La barra orizzontale vista dal PM non è stata riprodotta; il 16/12/2026 il PM ha confermato sul proprio dispositivo che non compare più (TL-38).

## 16. Esecuzione TL-34 e TL-35: catalogo e tariffe per classe

| Voce | Valore |
|---|---|
| Data | 16/12/2026 |
| Ambiente | Vedi [TIR](TIR.md) §4.9 |
| Test automatici | 128 test con `npm test` e `deno test`, 128 passati (13 nuovi per il sistema tariffario e i messaggi) |
| Esito | Stato dei 37 casi 35 PASS, 2 PARZIALE (TC-TL-07, TC-TL-27) ([TIRT](TIRT.md) §13); esecuzione accettata dal Project Manager il 16/12/2026 |

**Matrice delle tariffe (euro per veicolo).**

| Meta | Comfort | Business | First | Signature | Lounge | Special One |
|---|---:|---:|---:|---:|---:|---:|
| Torino | 90 | 100 | 140 | 190 | 135 | 170 |
| Sauze d’Oulx | 249 | 277 | 388 | 526 | 374 | 471 |
| Sestriere | 302 | 335 | 469 | 637 | 452 | 570 |
| Breuil-Cervinia | 302 | 335 | 469 | 637 | 452 | 570 |
| Montgenèvre | 317 | 352 | 493 | 669 | 475 | 598 |
| Serre Chevalier | 433 | 481 | 673 | 914 | 649 | 818 |

Signature Class è calcolata e testata ma non si offre: nessun modello le appartiene.

| Misura | Esecuzione 11 | Esecuzione 12 | Nota |
|---|---|---|---|
| LCP di laboratorio, 390 px | 764–836 ms | 772–824 ms | 18 misure. |
| CLS di laboratorio | 0,014 / 0,053 | 0,014 / 0,049 | IT / EN. |
| Modelli | 29 | 28 | TL-34. |
| Pacchetto | 4 131 175 byte | 4 148 236 byte | `pricing.js` in più. |

**Limiti.** Nessuna GPU reale, nessun Safari o Firefox, nessun telefono vero, nessun lettore di schermo; WhatsApp ed email verificati solo nei collegamenti, senza invio.

## 17. Esecuzione TL-36: rimessa notturna

| Voce | Valore |
|---|---|
| Data | 16/12/2026 |
| Ambiente | Vedi [TIR](TIR.md) §4.10 |
| Test automatici | 130 test con `npm test` e `deno test`, 130 passati |
| Esito | Stato dei 38 casi: 36 PASS, 2 PARZIALE (TC-TL-07, TC-TL-27) ([TIRT](TIRT.md) §14); esecuzione accettata dal Project Manager il 17/12/2026 |

TC-TL-38 PASS: `scrollLeft` da 0 a 304 px a 1440 px e da 0 a 274 px a 390 e 320 px, con sosta e ripartenza; stalli numerati e filtri come segnaletica a terra; nessun errore JS.

## 18. Esecuzione TL-39 e TL-40: foto scelte, doppia foto, fine della rimessa

| Voce | Valore |
|---|---|
| Data | 16/12/2026 |
| Ambiente | Vedi [TIR](TIR.md) §4.11 |
| Test automatici | 132 test con `npm test` e `deno test`, 132 passati |
| Esito | Stato dei 39 casi: 37 PASS, 2 PARZIALE (TC-TL-07, TC-TL-27) ([TIRT](TIRT.md) §15); esecuzione accettata dal Project Manager il 17/12/2026 |

TC-TL-39 PASS: i 22 file Commons a 1280 px si caricano nel browser del PM; Li Auto L7 e L9 alternano due foto; filtri senza numero di modelli; in fondo la fascia zebrata, senza collegamenti; 0 px di scorrimento orizzontale.

## 19. Esecuzione TL-41: prezzo di Montgenèvre e nastro continuo

| Voce | Valore |
|---|---|
| Data | 16/12/2026 |
| Ambiente | Vedi [TIR](TIR.md) §4.12 |
| Test automatici | 133 test con `npm test` e `deno test`, 133 passati |
| Esito | Stato dei 39 casi: 37 PASS, 2 PARZIALE (TC-TL-07, TC-TL-27) ([TIRT](TIRT.md) §16); esecuzione accettata dal Project Manager il 17/12/2026 |

TC-TL-23 PASS: nastro a circa 70 px/s senza soste; con il mouse sopra resta fermo; all'uscita riparte; filtri senza numeri e fascia zebrata in fondo, nessun errore.

## 20. Esecuzione TL-42: app installabile

| Voce | Valore |
|---|---|
| Data | 17/12/2026 |
| Ambiente | Vedi [TIR](TIR.md) §4.13 |
| Test automatici | 137 test con `npm test` e `deno test`, 137 passati |
| Esito | Stato dei 40 casi: 38 PASS, 2 PARZIALE (TC-TL-07, TC-TL-27) ([TIRT](TIRT.md) §17); esecuzione accettata dal Project Manager il 17/12/2026 |

TC-TL-40 PASS: IT ed EN registrano lo stesso service worker con ambito `/taxilux/`; cache `taxilux-v1` con 38 voci; senza rete `/`, `/en/` e `/en/#fleet` si aprono con stile, caratteri e 28 schede. Limite: installazione reale su Android, iPhone e computer non provata.

## 21. Esecuzione TL-43: copyright e politica aziendale

| Voce | Valore |
|---|---|
| Data | 17/12/2026 |
| Ambiente | Vedi [TIR](TIR.md) §4.14 |
| Test automatici | 138 test con `npm test` e `deno test`, 138 passati |
| Esito | Stato dei 41 casi: 39 PASS, 2 PARZIALE (TC-TL-07, TC-TL-27) ([TIRT](TIRT.md) §18); esecuzione accettata dal Project Manager il 17/12/2026 |

TC-TL-41 PASS: copyright e collegamento nel piè di pagina IT ed EN; 13 capitoli apribili da tastiera; 0 px di scorrimento orizzontale. Limite: il testo giuridico non è stato verificato da un legale.

## 22. Esecuzione TL-44: recensioni d'esempio

| Voce | Valore |
|---|---|
| Data | 17/12/2026 |
| Ambiente | Vedi [TIR](TIR.md) §4.15 |
| Test automatici | 139 test con `npm test` e `deno test`, 139 passati |
| Esito | Stato dei 42 casi: 40 PASS, 2 PARZIALE (TC-TL-07, TC-TL-27) ([TIRT](TIRT.md) §19); esecuzione accettata dal Project Manager il 17/12/2026 |

TC-TL-42 PASS: cartello «Esempi» / «Examples», sei schede per lingua, 3 colonne a 1440, 2 a 820 e 1 a 390 px, 0 px di scorrimento orizzontale. Limite: lettura con screen reader reale non provata.

## 23. Esecuzione TL-45: piè di pagina centrato

| Voce | Valore |
|---|---|
| Data | 17/12/2026 |
| Ambiente | Vedi [TIR](TIR.md) §4.16 |
| Test automatici | 140 test con `npm test` e `deno test`, 140 passati |
| Esito | Stato dei 42 casi: 40 PASS, 2 PARZIALE (TC-TL-07, TC-TL-27) ([TIRT](TIRT.md) §20); esecuzione accettata dal Project Manager il 17/12/2026 |

TC-TL-41 PASS in regressione: logo, luogo e riga copyright centrati a 1440, 390 e 320 px in IT ed EN; 0 px di scorrimento orizzontale; nessun errore JS. Limite: Safari e telefono reale non provati.
