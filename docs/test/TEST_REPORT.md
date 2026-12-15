# Test Report · TaxiLux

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
| TC-TL-05 | PARZIALE | Sei coppie percorso/importo corrispondenti; nessuna asserzione per il saldo e per tutte le voci extra. |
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
