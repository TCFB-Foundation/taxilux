# TCS · Specifica dei casi di test

| Campo | Valore |
|---|---|
| Riferimento | TL-TCS-ver1.41.2 |
| Documento | Test Case Specification |
| Progetto | TaxiLux Torino |
| Versione | 1.41.2 |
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
| 15/12/2026 | 1.2.0 | Ogni caso con test frame, pre-condizione, flusso di eventi e oracolo; nuovi TC-TL-15…17; corrispondenza con T01–T09 (TL-D5). | Denis7Kom (DK) |
| 15/12/2026 | 1.2.1 | Ruolo di DK aggiornato secondo il Team Contract firmato. | Denis7Kom (DK) |
| 16/12/2026 | 1.3.0 | Nuovo TC-TL-18 per la richiesta in tre passi; TC-TL-17 aggiornato alla nuova sezione (TL-11). | Denis7Kom (DK) |
| 16/12/2026 | 1.4.0 | Nuovi TC-TL-19 e TC-TL-20; frame di TC-TL-18 secondo TP §11 (TL-13). | Denis7Kom (DK) |
| 16/12/2026 | 1.5.0 | TC-TL-20 aggiornato e nuovo TC-TL-21 (TL-14). | Denis7Kom (DK) |
| 16/12/2026 | 1.6.0 | TC-TL-08/20/21 con il pulsante; nuovo TC-TL-22 (TL-15). | Denis7Kom (DK) |
| 16/12/2026 | 1.7.0 | TC-TL-08 e TC-TL-22 con l'interruttore «Animazioni» (TL-16). | Denis7Kom (DK) |
| 16/12/2026 | 1.8.0 | Nuovo TC-TL-23 · Nastro della flotta (TL-17). | Denis7Kom (DK) |
| 16/12/2026 | 1.9.0 | Nuovo TC-TL-24 · Luce del cursore (TL-18). | Denis7Kom (DK) |
| 16/12/2026 | 1.10.0 | Nuovo TC-TL-25 (TL-19). | Denis7Kom (DK) |
| 16/12/2026 | 1.11.0 | Nuovo TC-TL-26 (TL-20). | Denis7Kom (DK) |
| 16/12/2026 | 1.12.0 | Nuovo TC-TL-27 (TL-21). | Denis7Kom (DK) |
| 16/12/2026 | 1.13.0 | Nuovo TC-TL-28 (TL-22). | Denis7Kom (DK) |
| 16/12/2026 | 1.13.1 | TC-TL-22 con i cartelli (TL-23). | Denis7Kom (DK) |
| 16/12/2026 | 1.13.2 | TC-TL-04 e TC-TL-23 con le classi del PM e 70 px/s (TL-24). | Denis7Kom (DK) |
| 16/12/2026 | 1.14.0 | Nuovo TC-TL-29 (TL-25). | Denis7Kom (DK) |
| 16/12/2026 | 1.15.0 | Nuovo TC-TL-30 (TL-26). | Denis7Kom (DK) |
| 16/12/2026 | 1.16.0 | Nuovo TC-TL-31 (TL-27). | Denis7Kom (DK) |
| 16/12/2026 | 1.17.0 | Nuovo TC-TL-32 (TL-30). | Denis7Kom (DK) |
| 16/12/2026 | 1.18.0 | Nuovo TC-TL-33 (TL-31). | Denis7Kom (DK) |
| 16/12/2026 | 1.19.0 | Nuovo TC-TL-34 (TL-32). | Denis7Kom (DK) |
| 16/12/2026 | 1.20.0 | Nuovo TC-TL-35 (TL-33). | Denis7Kom (DK) |
| 16/12/2026 | 1.20.1 | TC-TL-04 e TC-TL-23 con 28 modelli e classi mescolate (TL-34). | Denis7Kom (DK) |
| 16/12/2026 | 1.21.0 | Nuovo TC-TL-36 (TL-35). | Denis7Kom (DK) |
| 16/12/2026 | 1.22.0 | Nuovo TC-TL-37; TC-TL-05, 17 e 29 con prezzi per classe (TL-35). | Denis7Kom (DK) |
| 16/12/2026 | 1.23.0 | Nuovo TC-TL-38 (TL-36). | Denis7Kom (DK) |
| 16/12/2026 | 1.23.1 | TC-TL-23 con la rimessa (TL-36). | Denis7Kom (DK) |
| 16/12/2026 | 1.23.2 | TC-TL-19, 23 e 38 dopo TL-39. | Denis7Kom (DK) |
| 16/12/2026 | 1.24.0 | Nuovo TC-TL-39 (TL-40). | Denis7Kom (DK) |
| 16/12/2026 | 1.25.0 | Nuovo TC-TL-40 (TL-42). | Denis7Kom (DK) |
| 16/12/2026 | 1.26.0 | Nuovo TC-TL-41 (TL-43). | Denis7Kom (DK) |
| 16/12/2026 | 1.27.0 | Nuovo TC-TL-42 (TL-44). | Denis7Kom (DK) |
| 21/12/2026 | 1.28.0 | Nuovo TC-TL-43; TC-TL-04 e TC-TL-39 aggiornati (TL-47). | Denis7Kom (DK) |
| 22/12/2026 | 1.28.1 | TC-TL-43: auto bianche in First e Business Class (TL-48). | Denis7Kom (DK) |
| 22/12/2026 | 1.29.0 | Nuovo TC-TL-44; TC-TL-04 e TC-TL-18 aggiornati (TL-49). | Denis7Kom (DK) |
| 22/12/2026 | 1.30.0 | Nuovo TC-TL-45 (TL-50). | Denis7Kom (DK) |
| 22/12/2026 | 1.31.0 | Nuovo TC-TL-46; TC-TL-04, TC-TL-18 e TC-TL-43 aggiornati (TL-51). | Denis7Kom (DK) |
| 22/12/2026 | 1.32.0 | TC-TL-04, TC-TL-23 e TC-TL-43 con 35 modelli (TL-52). | Denis7Kom (DK) |
| 22/12/2026 | 1.33.0 | TC-TL-04, TC-TL-23 e TC-TL-43 con 34 modelli e Traverse 1–6 (TL-53). | Denis7Kom (DK) |
| 22/12/2026 | 1.34.0 | Nuovo TC-TL-47; TC-TL-17, TC-TL-40 e TC-TL-41 aggiornati (TL-54). | Denis7Kom (DK) |
| 22/12/2026 | 1.35.0 | Nuovo TC-TL-48; TC-TL-04 aggiornato (TL-55). | Denis7Kom (DK) |
| 22/12/2026 | 1.36.0 | Nuovo TC-TL-49 (TL-56). | Denis7Kom (DK) |
| 22/12/2026 | 1.37.0 | Nuovo TC-TL-50 (TL-57). | Denis7Kom (DK) |
| 22/12/2026 | 1.38.0 | TL-58: TC-TL-25 con cinque domande; TC-TL-50 con tastiera e nomi accessibili. | Denis7Kom (DK) |
| 22/12/2026 | 1.39.0 | TL-59: TC-TL-48 con i bagagli corretti. | Denis7Kom (DK) |
| 22/12/2026 | 1.40.0 | TL-60: TC-TL-48 con i simboli. | Denis7Kom (DK) |
| 22/12/2026 | 1.41.0 | TL-61: TC-TL-48 con la riga di icone. | Denis7Kom (DK) |
| 22/12/2026 | 1.41.1 | TL-61: TC-TL-48 con «Dettagli» diverso su telefono e computer. | Denis7Kom (DK) |
| 22/12/2026 | 1.41.2 | TC-TL-40: aggiornamento entro 10 minuti dalla prima visita (TL-62). | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Scrum Master, Sviluppatore | DK | GitHub: Denis7Kom |
| Taxilux Torino | Product Owner | TT | taxilux@gmail.com |
| GodFobos | Scrum Master, Sviluppatore, Revisore | GF | GitHub: GodFobos |
| OnImInI-Aizen | Sviluppatore | OA | GitHub: OnImInI-Aizen |

## Sommario

- [1. Test case di sistema](#1-test-case-di-sistema)
- [2. Corrispondenza con i casi storici](#2-corrispondenza-con-i-casi-storici)

## 1. Test case di sistema

Ogni caso è una tabella con test frame, pre-condizione, flusso di eventi e oracolo. Gli esiti attesi derivano dal [RAD](../RAD.md) e non dal codice. I dati sono sintetici. Gli esiti eseguiti sono nel [TIRT](TIRT.md) e nel [TSR](TSR.md). I frame sono definiti nel [TP](TP.md), sezione 11.

### Sommario dei casi

| ID | Funzione | Requisiti | Caso d'uso |
|---|---|---|---|
| TC-TL-01 | Aprire la Home IT ed EN | TL-R01, TL-R07 | UC-TL-03 |
| TC-TL-02 | Cambiare lingua da una sottocartella | TL-R07, TL-NF04 | UC-TL-03 |
| TC-TL-03 | Collegamenti di contatto | TL-R02 | UC-TL-01 |
| TC-TL-04 | Filtro di classe e richiesta con modello | TL-R02, TL-R06 | UC-TL-02, UC-TL-01 |
| TC-TL-05 | Tariffe, acconto e saldo | TL-R03 | UC-TL-04 |
| TC-TL-06 | Attesa e cancellazione | TL-R04 | UC-TL-04 |
| TC-TL-07 | Veicoli accessibili e capienza | TL-R05, TL-R06 | UC-TL-02 |
| TC-TL-08 | Tastiera e interruttore «Animazioni» | TL-R08, TL-NF01 | UC-TL-03 |
| TC-TL-09 | Larghezze di schermo | TL-R08, TL-NF03 | UC-TL-02 |
| TC-TL-10 | Foto non disponibili | TL-R06, TL-NF02 | UC-TL-02 |
| TC-TL-11 | Accesso pubblico | TL-NF04, TL-NF05 | UC-TL-03 |
| TC-TL-12 | Caratteri speciali nei messaggi | TL-R02, TL-R07 | UC-TL-01 |
| TC-TL-13 | Misure di prestazione | TL-NF03 | tutti |
| TC-TL-14 | Contenuti, pagamento e assenza di analytics | TL-R07, TL-NF05 | UC-TL-01 |
| TC-TL-15 | Canale sconosciuto | TL-R02, TL-NF02 | UC-TL-01 |
| TC-TL-16 | Lingua sconosciuta | TL-R07 | UC-TL-01 |
| TC-TL-17 | Richiesta dalla tariffa | TL-R02, TL-R03 | UC-TL-04 |
| TC-TL-18 | Richiesta in tre passi dalla mappa | TL-R02, TL-R03, TL-R08 | UC-TL-01, UC-TL-04 |
| TC-TL-19 | Mappa delle tariffe e tabellone | TL-R03, TL-R08, TL-NF03 | UC-TL-04 |
| TC-TL-20 | Movimento della mappa | TL-R08, TL-NF01, TL-NF06 | UC-TL-03 |
| TC-TL-21 | Animazioni in risposta alle azioni | TL-R08, TL-NF01, TL-NF06 | UC-TL-01, UC-TL-03 |
| TC-TL-22 | Interruttore «Animazioni» | TL-R08, TL-NF01, TL-NF06 | UC-TL-03 |
| TC-TL-23 | Nastro della flotta | TL-R06, TL-NF01, TL-NF06 | UC-TL-02 |
| TC-TL-24 | Luce del cursore | TL-R08, TL-NF01 | — |
| TC-TL-25 | Nuove sezioni dai fatti del RAD | TL-R01, TL-R03, TL-R04, TL-R05, TL-R07 | UC-TL-03 |
| TC-TL-26 | Racconto a scorrimento | TL-NF01, TL-NF06 | UC-TL-03 |
| TC-TL-27 | Cielo su GPU | TL-NF01, TL-NF06 | — |
| TC-TL-28 | Bagagliaio con la fisica | TL-R05, TL-NF01, TL-NF06 | — |
| TC-TL-29 | Quanto costa interattivo | TL-R03, TL-NF05 | UC-TL-01, UC-TL-04 |
| TC-TL-30 | Ingressi di sezione | TL-NF01, TL-NF06 | — |
| TC-TL-31 | Nessun testo sovrapposto | TL-NF01, TL-R08 | — |
| TC-TL-32 | Cambio di lingua fluido | TL-R07, TL-NF06 | — |
| TC-TL-33 | «Chiama» in evidenza e animato | TL-R02, TL-NF06 | — |
| TC-TL-34 | Percorso delle città fluido | TL-NF06 | — |
| TC-TL-35 | Nessuna barra di scorrimento orizzontale | TL-NF01 | — |
| TC-TL-36 | Matrice delle tariffe per classe | TL-R03 | — |
| TC-TL-37 | Prezzi per classe nella richiesta, nel biglietto e in «Quanto costa» | TL-R03, TL-R02 | UC-TL-01, UC-TL-04 |
| TC-TL-38 | Rimessa notturna | TL-R06, TL-NF06 | — |
| TC-TL-39 | Foto scelte, doppia foto e fine della rimessa | TL-R06, TL-NF06 | — |
| TC-TL-40 | App installabile e uso senza rete | TL-NF07 | UC-TL-05 |
| TC-TL-41 | Copyright e politica aziendale | TL-R09 | UC-TL-03 |
| TC-TL-42 | Recensioni d’esempio | TL-R10 | — |
| TC-TL-47 | Home orientata alla richiesta | TL-R02, TL-R03 | UC-TL-01, UC-TL-04 |
| TC-TL-48 | Bagagli, contrassegni e dettagli | TL-R05, TL-R06 | UC-TL-02 |
| TC-TL-49 | Flotta senza rete e rete lenta | TL-NF07 | UC-TL-05 |
| TC-TL-50 | Interfaccia per il telefono | TL-R02, TL-R08 | UC-TL-01, UC-TL-03 |
| TC-TL-43 | Tre foto per modello e classi premium in testa | TL-R06, TL-NF06 | UC-TL-02 |
| TC-TL-44 | Richiesta rapida dal telefono | TL-R02, TL-R08 | UC-TL-01 |
| TC-TL-45 | Installazione, avviso senza rete e scorciatoie | TL-NF07 | UC-TL-05 |
| TC-TL-46 | Foto sfasate e nastro trascinabile | TL-R06, TL-NF06 | UC-TL-02 |

### 1.1 Presentazione e lingua

### TC-TL-01 · Aprire la Home IT ed EN

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-01 |
| Test frame | — |

**Pre-condizione.** Pacchetto di anteprima servito via HTTP. Nessuna sessione.

**Flusso di eventi**

1. Aprire la Home italiana a 390 px.
2. Leggere la zona servita, la disponibilità e le sezioni.
3. Aprire la Home inglese a 390 px e ripetere la lettura.

| Input | Valore |
|---|---|
| Viewport | 390 × 844 px |
| URL | `/` e `/en/` sotto lo stesso percorso |

**Oracolo.** In entrambe le lingue compaiono Torino e Milano, la disponibilità 24/7 con arrivo in 30 minuti, i servizi, la flotta, le tariffe, le condizioni e i contatti, con le stesse sezioni.

### TC-TL-02 · Cambiare lingua da una sottocartella

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-02 |
| Test frame | — |

**Pre-condizione.** Pacchetto servito da un percorso di progetto (non dalla radice), ad esempio `/taxilux/`.

**Flusso di eventi**

1. Aprire la pagina italiana.
2. Attivare **EN** nella navigazione.
3. Attivare **IT** nella pagina inglese.
4. Aprire direttamente `/taxilux/en/`.

| Input | Valore |
|---|---|
| Percorso | `/taxilux/` |

**Oracolo.** Le due pagine si aprono, l'attributo `lang` è `en` o `it` in coerenza con la pagina e nessuna risorsa locale restituisce errore.

### 1.2 Contatto

### TC-TL-03 · Collegamenti di contatto

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-03 |
| Test frame | CNL1 LNG1 MOD1 PRT1 · CNL2 LNG1 MOD1 PRT1 · CNL3 LNG1 MOD1 PRT1 |

**Pre-condizione.** Home italiana aperta, JavaScript attivo. I contatti di TaxiLux sono noti.

**Flusso di eventi**

1. Ispezionare i collegamenti di telefono, WhatsApp ed email senza attivarli.
2. Verificare destinatario e protocollo.

| Input | Valore |
|---|---|
| Telefono atteso | `tel:+393509234138` |
| WhatsApp atteso | `https://wa.me/393509234138?text=…` |
| Email attesa | `mailto:taxilux@gmail.com?subject=…&body=…` |

**Oracolo.** I tre collegamenti hanno i destinatari di TaxiLux. Nessun messaggio è inviato dalla pagina.

### TC-TL-04 · Filtro di classe e richiesta con modello

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-04 |
| Test frame | CNL3 LNG1 MOD2 PRT1 · FLT5, FLT1, FLT2, FLT3, FLT4 |

**Pre-condizione.** Home italiana aperta, JavaScript attivo, catalogo completo.

**Flusso di eventi**

1. Scegliere **Special One**.
2. Contare le schede visibili e aprire i collegamenti «Richiedi» e «WhatsApp» della scheda Mercedes-Benz Sprinter (senza inviare).
3. Scegliere **Tutti**, poi **First Class**, **Business Class**, **Comfort Class** e **Lounge Class**.

| Input | Valore |
|---|---|
| Classe | Special One, Tutti, First Class, Business Class, Comfort Class, Lounge Class |

**Oracolo.** Le schede visibili sono 2, 34, 6, 9, 11 e 6; la pagina non scrive il numero di modelli (TL-40). In **Tutti** le prime 15 schede sono First Class e Business Class, poi vengono le altre 19 (TL-47, TL-52); due schede vicine sono di classi diverse (TL-34), tranne Business e Comfort, al massimo due di fila (TL-52). In **Business Class** ci sono Mercedes-Benz Classe E, Lexus ES, Genesis G80, Range Rover Sport e Tesla Model X (1–3 passeggeri), in **Comfort Class** Mercedes-Benz Classe C, Škoda Superb, Tesla Model 3, BYD Seal, Hongqi H5 ed EXEED VX (1–4) (scenario SC-TL-09). Chevrolet Traverse, in Comfort, dice 1–6 e con quel modello il campo passeggeri arriva a 6; con la sola classe Comfort arriva a 4 (scenario SC-TL-10, TL-53). Ogni scheda mostra «min–max passeggeri» su una riga (Sprinter 6–12, Classe S 1–2). «Richiedi» apre la richiesta con Mercedes-Benz Sprinter già scelta (TL-49); il messaggio WhatsApp della scheda la riporta nel campo «Modello preferito».

### TC-TL-12 · Caratteri speciali nei messaggi

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-12 |
| Test frame | CNL2 LNG2 MOD4 PRT1 · CNL3 LNG1 MOD4 PRT1 · CNL3 LNG1 MOD3 PRT1 |

**Pre-condizione.** Dati sintetici.

**Flusso di eventi**

1. Costruire il collegamento WhatsApp inglese con un modello contenente accento, `&`, apostrofo e riga multipla.
2. Costruire il collegamento email italiano con lo stesso modello e con un modello con spazi esterni.
3. Decodificare i collegamenti.

| Input | Valore |
|---|---|
| Modello | `Citroën & Fils d'Or⏎Test` (dato sintetico) |
| Modello con spazi | `  Mercedes-Benz Sprinter  ` |

**Oracolo.** Destinatario e protocollo restano fissi. I dati sono preservati dopo la decodifica, gli spazi esterni sono tolti e nessun carattere diventa un nuovo parametro.

### TC-TL-15 · Canale sconosciuto

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-15 |
| Test frame | CNL4 |

**Pre-condizione.** Contesto di prova con `booking.js`.

**Flusso di eventi**

1. Chiamare `bookingLinks.build` con un canale non previsto, ad esempio `sms`.

| Input | Valore |
|---|---|
| Canale | `sms` |

**Oracolo.** La funzione restituisce `null` e non produce alcun collegamento.

### TC-TL-16 · Lingua sconosciuta

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-16 |
| Test frame | CNL3 LNG3 MOD1 PRT1 |

**Pre-condizione.** Contesto di prova con `booking.js`.

**Flusso di eventi**

1. Chiamare `bookingLinks.build("email", { locale: "fr" })`.

| Input | Valore |
|---|---|
| Lingua | `fr` |

**Oracolo.** Oggetto e corpo sono in italiano.

### TC-TL-17 · Richiesta dalla tariffa

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-17 |
| Test frame | CNL3 LNG1 MOD1 PRT2 · CNL3 LNG2 MOD1 PRT2 |

**Pre-condizione.** Home aperta, JavaScript attivo.

**Flusso di eventi**

1. Ispezionare il collegamento **Richiedi un transfer** nella sezione «Quanto costa» (EN «What it costs»), nelle due lingue.

| Input | Valore |
|---|---|
| Lingue | it, en |

**Oracolo.** L'indirizzo del collegamento, usato senza JavaScript, è un'email con «Partenza: Aeroporto di Torino» (EN: «Pickup: Turin Airport») già compilata; destinatario TaxiLux. Con JavaScript il pulsante apre la richiesta guidata (TC-TL-47).

### TC-TL-18 · Richiesta in tre passi dalla mappa

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-18 |
| Test frame | Richiesta: CNL2 LNG1 MOD2 PRT2 DST2 · CNL3 LNG1 MOD2 PRT2 DST2 · CNL2 LNG2 MOD2 PRT2 DST2 · CNL2 LNG1 MOD1 PRT1 DST3. Passi: vedi TP §11.4 |

**Pre-condizione.** Home aperta, JavaScript attivo. Il pannello «La tua richiesta» (EN «Your request») non è visibile.

**Flusso di eventi**

1. Con la sola tastiera, raggiungere la fermata **Sestriere** sulla mappa (o sul tabellone) e premere Invio.
2. Verificare che il pannello compaia al passo **Auto**, con il focus sul primo pulsante di classe.
3. Scegliere **First Class**: il passo diventa **Invio** e il focus va su **WhatsApp**.
4. Ispezionare i collegamenti WhatsApp, Email e Chiama senza attivarli.
5. Premere Esc: il pannello si chiude e il focus torna sulla fermata scelta.

| Input | Valore |
|---|---|
| Meta | Sestriere (da €302) |
| Classe | First Class (TL-35; prima SUV) |
| Lingue | it, en |

**Oracolo.** Dal TL-35 il testo di WhatsApp contiene «Partenza: Aeroporto di Torino», «Destinazione: Sestriere», «Classe: First Class», «Prezzo del transfer: €469», «Acconto: €65,48», «Saldo: €403,52» (EN «Transfer price: €469», «Deposit: €65.48», «Remaining balance: €403.52»). Fino al TL-34: «Destinazione: Sestriere — €335», «Partenza: Aeroporto di Torino» e «Modello preferito: Classe SUV» (EN «Destination: Sestriere — €335», «Pickup: Turin Airport», «Preferred vehicle: SUV class»); l'oggetto email termina con «Sestriere, Classe SUV»; destinatari di TaxiLux; nessun messaggio parte da solo. Senza JavaScript il pannello resta nascosto e le sei tariffe restano leggibili.

### TC-TL-19 · Mappa delle tariffe e tabellone

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-19 |
| Test frame | — |

**Pre-condizione.** Home IT ed EN aperte. Larghezze 320, 390, 768, 900, 1024, 1280 e 1440 px.

**Flusso di eventi**

1. A ogni larghezza, leggere le sei fermate e i prezzi nel primo schermo.
2. Sotto 900 px verificare il tabellone verticale; da 900 px in su lo schema con le linee.
3. Verificare che nomi e prezzi non si sovrappongano e che la pagina non scorra in orizzontale.
4. Ripetere senza JavaScript.

**Oracolo.** Sei fermate con gli importi del RAD (TL-R03), nessuna nota «non in scala» (tolta dal PM, TL-39); almeno 12 px tra nome e prezzo nello schema, nessuna sovrapposizione né scorrimento orizzontale; senza JavaScript tariffe e linee restano visibili.

### TC-TL-20 · Movimento della mappa

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-20 |
| Test frame | MOV2 · PRF2 · MAP2 · MOV1 PRF1 MAP1 |

**Pre-condizione.** Home IT aperta a 1440 px (MAP1) o a 390 px (MAP2).

**Flusso di eventi**

1. Con GSAP bloccato (MOV2): leggere `stroke-dashoffset` delle linee a 0,3 s e dopo 3,5 s.
2. Con l'interruttore «Animazioni» spento (PRF2): leggere le linee subito. Con la sola preferenza di sistema «riduci movimento» (PRF3): leggere le linee a 0,2 s e a 2,6 s.
3. A 390 px (MAP2): verificare che non ci sia la classe `motion` e che il tabellone sia statico.
4. Nel caso di successo: leggere linee e opacità delle fermate a 0,2 s e a 2,6 s; filtrare la flotta per «Van».

**Oracolo.** MOV2: linee e fermate nascoste all'inizio e complete entro 3,9 s. PRF2 e MAP2: nessuna animazione, contenuto completo. PRF3: apertura animata come nel caso di successo. Successo: linee e fermate complete una sola volta entro 3 s, poi ferme; dopo il filtro le schede visibili hanno opacità 1. Nessun errore in console.

### TC-TL-21 · Animazioni in risposta alle azioni

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-21 |
| Test frame | Vedi TP §11.5, categoria AZM |

**Pre-condizione.** Home IT ed EN aperte a 1440 px; poi a 390 px; poi con l'interruttore «Animazioni» spento.

**Flusso di eventi**

1. Passare il puntatore su Breuil-Cervinia: leggere l'opacità delle tre linee.
2. Scegliere Sestriere: leggere opacità del taxi e `stroke-dasharray` del tratto a 0,25 s e dopo 1,5 s; leggere il tabellone.
3. Scegliere SUV: leggere il biglietto.
4. Attivare Email (senza aprire l'app): leggere matrice e riga di stato.
5. Cinque clic su «Aeroporto di Torino» entro 2 s: leggere l'opacità dell'aereo.
6. A 390 px scegliere Montgenèvre: leggere il taxi del tabellone. Con l'interruttore «Animazioni» spento ripetere 2, 4 e 5.

**Oracolo.** Linea di Breuil-Cervinia piena, le altre a 0,28. Taxi visibile durante il viaggio e nascosto alla fine; tratto fino a Sestriere. Tabellone «SESTRIERE €335». Biglietto con meta, classe e prezzo e timbro «Prezzo fisso» («Fixed fare»). Matrice strappata, riga «Richiesta preparata in Email: completala e inviala tu.» («Request prepared in Email: complete it and send it yourself.»). Aereo visibile. A 390 px taxi sulla riga scelta. Con l'interruttore «Animazioni» spento: tratto e tabellone subito finali, matrice nascosta senza animazione, nessun aereo. Testo del messaggio WhatsApp invariato (TC-TL-18). Nessun errore in console.

### TC-TL-22 · Interruttore «Animazioni»

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-22 |
| Test frame | — |

**Pre-condizione.** Home IT ed EN aperte a 1440 px con la preferenza di sistema «riduci movimento» attiva; archivio del browser vuoto.

**Flusso di eventi**

1. Leggere classe dell'elemento html, linee e fermate a 0,25 s e dopo 3 s; leggere l'interruttore.
2. Raggiungere l'interruttore con Tab e premere Spazio.
3. Scegliere Sestriere; leggere taxi e tratto.
4. Ricaricare la pagina; leggere interruttore, linee e fermate.
5. Premere di nuovo l'interruttore e scegliere Sestriere.
6. Ripetere 2 con l'archivio del browser bloccato; aprire la pagina senza JavaScript e a 320, 390, 768, 1024 e 1440 px.

**Oracolo.** 1: classe `motion`, linee e fermate animate (la preferenza di sistema non si applica); interruttore come cartello giallo dopo il menu e dopo il cartello «IT | EN», `role="switch"`, `aria-checked="true"`, nome «Animazioni» («Animations»), onda gialla. 2: `aria-checked="false"`, `data-motion="reduce"`, cartello grigio con il segno piatto, transizioni a 0 s, scelta salvata. 3: tratto completo subito, taxi nascosto. 4: interruttore spento, linee e fermate complete subito. 5: scelta rimossa, cartello giallo, taxi di nuovo animato. 6: con archivio bloccato l'interruttore funziona senza errori; senza JavaScript non compare; nessuno scorrimento orizzontale; testata su una riga da 961 px, su due righe sotto (logo e cartelli sopra, menu sotto); sotto 720 px il cartello mostra solo l'onda, nome ancora presente per gli screen reader. Il cartello della lingua marca la lingua corrente con `aria-current` e collega l'altra.

### TC-TL-23 · Nastro della flotta

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-23 |
| Test frame | — |

**Pre-condizione.** Home IT ed EN a 1440 px, nastro della flotta visibile, interruttore «Animazioni» acceso.

**Flusso di eventi**

1. Con il mouse fuori dal nastro leggere `scrollLeft` a 0 e 1 s; contare le copie in coda.
2. Portare il mouse su una scheda; leggere `scrollLeft` a 0,5 e 1,3 s e la trasformazione della scheda; togliere il mouse.
3. Scegliere «Van»; leggere schede visibili, copie e movimento.
4. Premere la freccia ›, poi ‹.
5. Portare il nastro 20 px prima della fine dell'anello; leggere dopo 1,2 s.
6. Dare il fuoco al collegamento di una scheda; leggere `scrollLeft` per 0,8 s. Scorrere la pagina fino in cima.
7. Spegnere l'interruttore; leggere copie, aggancio e movimento (dal TL-39 non ci sono più le frecce ‹ ›).
8. Leggere la barra di scorrimento; ripetere a 320, 390, 768 e 1024 px.

**Oracolo.** 1: avanza di circa 70 px/s senza soste (dal TL-36 al TL-40 a scatti, 220 px/s e 1,4 s di sosta; continuo dal TL-41); 34 copie, tutte aria-hidden e fuori dal giro di Tab (TL-51). 2: fermo; scheda `scale(1.06)` (dal TL-36 nella rimessa: foto `scale(1.06)` e fermaruota acceso, scheda ferma; nastro a scatti, vedi TC-TL-38); riparte quando il mouse esce. 3: «6 modelli», 6 schede e 6 copie, in movimento. 4: una scheda avanti (≈ 280 px), poi indietro. 5: ricomincia dall'inizio dell'anello senza salto visibile. 6: fermo con il fuoco; fermo quando il nastro è fuori schermo. 7: nessuna copia, aggancio `x`, fermo; › sposta di una scheda. 8: `scrollbar-width: none`, nessuna barra visibile; nessuno scorrimento orizzontale della pagina; nessun errore in console.

### TC-TL-24 · Luce del cursore

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-24 |
| Test frame | — |

**Pre-condizione.** Home IT a 1440 px con mouse; interruttore «Animazioni» acceso.

**Flusso di eventi**

1. Muovere il mouse fino a (700, 420); leggere visualizzazione, opacità e centro dell'alone.
2. Fare clic su «Tariffe» nel menu con l'alone sopra.
3. Portare il mouse nell'angolo in basso a destra; leggere lo scorrimento orizzontale.
4. Spegnere l'interruttore e muovere il mouse; riaccenderlo e muovere il mouse.
5. Aprire la pagina come iPhone 13 (tocco) e toccare la pagina.

**Oracolo.** 1: alone visibile, opacità 1, centro sotto il puntatore, `pointer-events: none`. 2: la pagina va a `#tariffe`. 3: nessuno scorrimento orizzontale. 4: spento: `display: none`; acceso: di nuovo visibile. 5: `display: none`. Nessun errore in console.

### TC-TL-25 · Nuove sezioni dai fatti del RAD

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-25 |
| Test frame | — |

**Pre-condizione.** Home IT ed EN.

**Flusso di eventi**

1. Leggere «Dall'atterraggio alla meta», «In numeri», «Torino e Milano» e «Domande frequenti».
2. Confrontare ogni cifra e ogni affermazione con TL-R01, TL-R03, TL-R04, TL-R05 e TL-R07.
3. Aprire le cinque domande con la tastiera, una dopo l'altra.
4. Aprire la pagina a 320, 390, 768, 1024 e 1440 px.

**Oracolo.** 1: quattro capitoli, cinque cifre (2011, 24/7, 30 min, 2 ore, 1 ora), sette località nello schema e nell'elenco, cinque domande in un solo cartello, in IT e in EN; animali, lingue degli autisti e fattura si leggono nelle loro sezioni (TL-58). 2: nessuna cifra o affermazione assente dal RAD. 3: ogni domanda si apre con Invio e chiude quella di prima. 4: nessuno scorrimento orizzontale; sotto 720 px lo schema lascia il posto all'elenco.

### TC-TL-26 · Racconto a scorrimento

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-26 |
| Test frame | — |

**Pre-condizione.** Home IT a 1440 px, interruttore «Animazioni» acceso.

**Flusso di eventi**

1. Leggere il numero di ScrollTrigger e le cifre di «In numeri» all'apertura.
2. Scorrere da «Dall'atterraggio alla meta» per 0; 0,3; 0,6; 1,0 e 1,4 schermate; leggere posizione della sezione, `--story`, opacità e fermate dei capitoli.
3. Portare «In numeri» nello schermo; leggere le cifre dopo 1,6 s.
4. Portare lo schema delle città nello schermo; leggere `stroke-dashoffset` delle linee dopo 1,6 s.
5. Spegnere l'interruttore; riaccenderlo.
6. Aprire la pagina a 390, 768 e 1024 px e scorrere fino in fondo.

**Oracolo.** 1: ScrollTrigger presenti; 30, 2 e 1 partono da 0. 2: la sezione resta in cima (0 px), `--story` cresce, le fermate dei capitoli diventano gialle una dopo l'altra, testo sempre a opacità 1. 3: 2011, 24/7, 30, 2, 1. 4: tutte a 0. 5: spento: nessuno ScrollTrigger, cifre finali, capitoli a opacità 1, nessuna sezione fissata; acceso: di nuovo attivi. 6: sotto 900 px nessuna sezione fissata, cifre finali, nessuno scorrimento orizzontale; a 1024 px sezione fissata. Nessun errore in console.

### TC-TL-27 · Cielo su GPU

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-27 |
| Test frame | — |

**Pre-condizione.** Home IT a 1440 px; Chromium con WebGPU attivo, poi Chromium senza WebGPU.

**Flusso di eventi**

1. Aprire la pagina; leggere `renderer`, `moving` e l'opacità della tela.
2. Disegnare lo stesso fotogramma (tempo 7,5 s, puntatore 0,6; 0,55) con WGSL e con GLSL in 256 × 144 pixel e confrontarli.
3. Spegnere l'interruttore; confrontare due catture a 0,7 s di distanza.
4. Aprire la pagina a 390 px.
5. Misurare LCP e CLS come in TC-TL-13.

**Oracolo.** 1: `webgpu` con WebGPU, `webgl2` senza; in movimento; tela visibile. 2: differenza media sotto 1 livello su 255, massimo di entrambi ≤ 41 (0,16). 3: fermo, catture identiche. 4: `webgl2` o `webgpu`, fermo. 5: LCP entro 800 ms, CLS invariato. Nessun errore in console.

### TC-TL-28 · Bagagliaio con la fisica

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-28 |
| Test frame | — |

**Pre-condizione.** Home IT a 1440 px con mouse, interruttore «Animazioni» acceso.

**Flusso di eventi**

1. Aprire la pagina; contare le richieste a `vendor/rapier/`.
2. Portare il bagagliaio nello schermo; misurare il tempo fino a «pronto» e fino a «fermo».
3. Prendere un oggetto e trascinarlo in alto; lasciarlo.
4. Premere «Scuoti», poi «Ricomincia».
5. Spegnere l'interruttore; riaccenderlo con il bagagliaio nello schermo.
6. Ripetere 2 come iPhone 13 e nella pagina EN.

**Oracolo.** 1: nessuna richiesta. 2: una richiesta; pronto in meno di 1 s su rete locale; fermo entro 5 s. 3: l'oggetto segue il mouse e vola. 4: gli oggetti si muovono di nuovo. 5: spento: riquadro nascosto, mondo liberato; acceso: di nuovo in movimento. 6: funziona, `touch-action: pan-y`, nessuno scorrimento orizzontale. Nessun errore in console.

### TC-TL-29 · Quanto costa interattivo

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-29 |
| Test frame | — |

**Pre-condizione.** Home IT ed EN a 1440, 768 e 390 px.

**Flusso di eventi**

1. Leggere acconto, saldo, prezzo, barra e pulsante all'apertura.
2. Scegliere Serre Chevalier; poi Montgenèvre con la freccia sinistra.
3. Aprire «Pedaggi e parcheggi».
4. Scegliere «Fattura».
5. Aprire la pagina senza JavaScript.

**Oracolo.** 1: €65,48 / €34,52 / €100 (EN €65.48 / €34.52), barra al 65,48 %, «Richiedi un transfer per Torino» (Torino e Business Class di serie, TL-35). Con Sestriere e First Class: €65,48 / €403,52 / €469, barra 13,96 %. 2: Serre Chevalier €65,48 / €415,52 / €481, barra 13,61 %, email con «Serre Chevalier» nell'oggetto; Montgenèvre €286,52 / €352. 3: pannello aperto, l'altro chiuso. 4: solo «Fattura» premuta. 5: cifre di Torino, pannelli visibili, pulsante con l'email generica. Nessuno scorrimento orizzontale, nessun errore.

### TC-TL-30 · Ingressi di sezione

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-30 |
| Test frame | — |

**Pre-condizione.** Home IT a 1440 px, interruttore acceso.

**Flusso di eventi**

1. All'apertura leggere opacità e trasformazione delle schede di autisti, servizi e inclusi.
2. Portare al centro «Inclusi»; leggere a 0,15; 0,45; 0,8 e 1,6 s.
3. Portare al centro «Servizi»; leggere a 0,15; 0,5 e 1,6 s.
4. Portare al centro gli autisti; leggere a 0,12; 0,4 e 1,6 s.
5. Spegnere l'interruttore.

**Oracolo.** 1: autisti a opacità 0, ingranditi e inclinati; servizi a opacità 0, 140 px più in alto; inclusi a 0,35. 2: si accendono in ordine, la scheda raggiunta è bianca un istante; tutte a 1 entro 1,6 s. 3: cadono una dopo l'altra; tutte a posto entro 1,6 s. 4: tutte a scala 1, rotazione 0, opacità 1 entro 1,6 s. 5: tutte a opacità 1, nessuna trasformazione. Nessun errore.

### TC-TL-31 · Nessun testo sovrapposto

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-31 |
| Test frame | — |

**Pre-condizione.** Pacchetto servito via HTTP; interruttore «Animazioni» spento (stati finali); IT ed EN a 320, 390, 768, 900, 1024, 1280 e 1440 px.

**Flusso di eventi**

1. Per ogni pagina e larghezza, raccogliere i rettangoli di ogni testo visibile (anche grigio, anche nelle tele SVG), esclusi i pannelli chiusi delle domande, le copie del nastro e il nastro stesso (che scorre).
2. Confrontare ogni coppia di testi di elementi diversi (tolleranza 2 px) e ogni testo con le linee SVG larghe più di 200 px (spessore della linea compreso).
3. Controllo dello strumento: aggiungere a 1440 px una scritta sopra il ramo di Milano Linate e ripetere.

**Oracolo.** 1–2: nessuna sovrapposizione in nessuna pagina e larghezza. 3: lo strumento segnala la scritta aggiunta (contro «Milano Linate» e contro la linea).

### TC-TL-32 · Cambio di lingua fluido

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-32 |
| Test frame | — |

**Pre-condizione.** Pacchetto servito via HTTP; IT a 1440 e 390 px.

**Flusso di eventi**

1. Con «Animazioni» acceso, cliccare EN e leggere la posizione del riquadro bianco a 150 ms e l'indirizzo dopo l'apertura.
2. Tornare indietro con il browser.
3. Spegnere «Animazioni» e cliccare EN.

**Oracolo.** 1: il riquadro si sposta verso EN, si apre `/en/` con `lang="en"` e il riquadro su EN. 2: il cartello torna fermo su IT. 3: nessuna animazione e nessuna attesa aggiunta. Testata di 112 px a 320 e 390 px, nessuno scorrimento orizzontale, nessun errore in console.

### TC-TL-33 · «Chiama» in evidenza e animato

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-33 |
| Test frame | — |

**Pre-condizione.** Pacchetto servito via HTTP; IT ed EN a 320, 360, 390, 1024 e 1440 px.

**Flusso di eventi**

1. Leggere colore, nome accessibile, collegamento e animazioni del pulsante «Chiama»/«Call» della testata.
2. Spegnere «Animazioni».
3. Misurare la testata e lo scorrimento orizzontale a ogni larghezza.

**Oracolo.** 1: fondo giallo, `tel:+393509234138`, nome «Chiama»/«Call», animazioni `call-pulse` e `call-ring` attive. 2: nessuna animazione. 3: pulsante visibile anche sul telefono (44 × 44 px) e sulla prima riga della testata; nessuno scorrimento orizzontale.

### TC-TL-34 · Percorso delle città fluido

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-34 |
| Test frame | — |

**Pre-condizione.** Pacchetto servito via HTTP; IT a 1440 px, «Animazioni» acceso; poi spento; poi senza JavaScript.

**Flusso di eventi**

1. Portare lo schema nello schermo e leggere ogni 200 ms `stroke-dashoffset` della linea, di un ramo e della maschera del ramo verso Roma, e l'opacità di fermate e scritte.
2. Leggere `stroke-dashoffset` di una linea della mappa iniziale ogni 80 ms dall'apertura.
3. Spegnere «Animazioni»; aprire la pagina senza JavaScript.

**Oracolo.** 1: valori intermedi tra 1 e 0 (nessun salto unico), fermate e scritte che si accendono dopo la linea che le raggiunge, tutto completo entro 3 s. 2: valori intermedi tra 1 e 0. 3: schema completo e fermo in entrambi i casi. Nessun errore in console.

### TC-TL-35 · Nessuna barra di scorrimento orizzontale

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-35 |
| Test frame | — |

**Pre-condizione.** Pacchetto servito via HTTP; Chromium con barre di scorrimento classiche (15 px); IT a 390, 1280 e 1440 px, «Animazioni» acceso e spento.

**Flusso di eventi**

1. Scorrere tutta la pagina a passi di 450 px e leggere a ogni passo `scrollWidth − clientWidth`.
2. Inserire un elemento largo 3000 px e provare lo scorrimento orizzontale con la rotella.

**Oracolo.** 1: 0 a ogni passo e a ogni larghezza. 2: la finestra non scorre di lato (`scrollX` resta 0) e non compare la barra orizzontale.

### TC-TL-36 · Matrice delle tariffe per classe

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-36 |
| Test frame | — |

**Pre-condizione.** `npm test` (node:test) e `deno test --allow-read tests/`.

**Flusso di eventi**

1. Confrontare le 36 combinazioni meta × classe di `pricing.getRouteFare` con la matrice del PM scritta a mano in `tests/pricing.test.mjs`.
2. Provare arrotondamenti (636,50 → 637; 100,49 → 100; 100,50 → 101), minimo (€65,48), acconto e saldo.
3. Provare classi e mete sconosciute, importi negativi, `null`, `undefined`, `NaN`, `Infinity`, non interi.
4. Formattare €469, €65,48 (IT) e €65.48 (EN).

**Oracolo.** 1: 36 su 36 uguali (Sestriere First Class €469, Signature €637). 2: come indicato; acconto sempre €65,48, saldo mai negativo, acconto + saldo = prezzo. 3: errore `RangeError` per ognuno. 4: come indicato. Nessun coefficiente o importo scritto a mano in `site.js`, `booking.js`, `request-flow.js`.

### TC-TL-37 · Prezzi per classe nella richiesta, nel biglietto e in «Quanto costa»

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-37 |
| Test frame | — |

**Pre-condizione.** Pacchetto servito via HTTP; IT ed EN a 1440, 390 e 320 px; nessun messaggio viene inviato.

**Flusso di eventi**

1. Leggere i prezzi delle sei fermate della mappa.
2. Scegliere Sestriere: leggere le classi offerte, la loro capienza e il prezzo.
3. Scegliere First Class: leggere riepilogo, prezzo, acconto, saldo, biglietto, collegamenti WhatsApp, email e telefono.
4. Indietro, scegliere Comfort Class; Indietro due volte, scegliere Torino, poi Comfort Class; poi «Indifferente».
5. In «Quanto costa» scegliere Sestriere e First Class.
6. Ripetere da tastiera (Invio sulla fermata, Tab, Invio) e misurare lo scorrimento orizzontale.

**Oracolo.** 1: «da €90», «da €249», «da €302», «da €302», «da €317», «da €433» (EN «from»). 2: Comfort €302 (1–4), Business €335 (1–3), First €469 (1–2), Lounge €452 (2–6), Special One €570 (Group & Access, 6–12), «Indifferente» da €302; Signature Class assente (nessun modello). 3: «Aeroporto di Torino → Sestriere · First Class · €469»; €469 / €65,48 / €403,52 (EN €65.48 / €403.52); biglietto «Sestriere | First Class | €469» con timbro «Richiesta»; messaggio come TC-TL-17; telefono `tel:+393509234138`. 4: Comfort €302 / €236,52; Torino: €90, €100, €140, €135, €170, da €90; Comfort €90 / €24,52; Indifferente «da €90», saldo «da confermare», messaggio «indicativo» senza saldo. 5: €65,48 / €403,52 / €469, barra 13,96 %, mete €140, €388, €469, €469, €493, €673, classi €302, €335, €469, €452, €570, email con «Classe: First Class» e «Prezzo del transfer: €469». 6: dalla fermata Serre Chevalier il focus va a Comfort, Tab + Invio sceglie Business (€481) e porta il focus su WhatsApp; scorrimento orizzontale 0. Nessun errore in console.

### TC-TL-38 · Rimessa notturna

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-38 |
| Test frame | — |

**Pre-condizione.** Pacchetto servito via HTTP; IT ed EN a 1440, 390 e 320 px; «Animazioni» acceso, poi spento.

**Flusso di eventi**

1. Portare la flotta nello schermo e leggere `scrollLeft` del nastro ogni 0,5 s per 4 s.
2. Leggere testo dei filtri, numeri degli stalli delle prime schede e di una copia, fine della rimessa.
3. Spegnere «Animazioni».

**Oracolo.** 1: il nastro sale di circa 35 px ogni 0,5 s, senza soste (TL-41); con il mouse sopra resta fermo e riparte quando il mouse esce. 2: «Tutti», «First Class», «Business Class», «Comfort Class», «Lounge Class», «Special One» senza numeri (TL-40); stalli P01, P02, P03; la copia di P01 dice P01; in fondo la fascia zebrata, senza collegamento (TL-40). 3: nastro fermo, nessuna copia. Nessuno scorrimento orizzontale, nessun errore.

### TC-TL-39 · Foto scelte, doppia foto e fine della rimessa

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-39 |
| Test frame | — |

**Pre-condizione.** Pacchetto servito via HTTP; IT ed EN a 1440 e 390 px; «Animazioni» acceso, poi spento.

**Flusso di eventi**

1. In «Business Class» trovare Li Auto L7 e osservare la foto per 7 s.
2. Controllare che ogni scheda dei 20 modelli dell'elenco in DECISIONI mostri la foto di Commons; bloccare `upload.wikimedia.org` e ricaricare.
3. Leggere i filtri e la fine della rimessa.
4. Spegnere «Animazioni» e guardare di nuovo Li Auto L7.

**Oracolo.** 1: le foto si alternano in dissolvenza, ognuna visibile circa 3 s, come in ogni scheda (dal TL-47 le foto sono tre per modello, vedi TC-TL-43). 2: con Commons bloccato compare la foto di riserva, nessuna scheda vuota (le foto aggiuntive spariscono e resta la prima). 3: filtri senza numeri, nessun «n modelli», in fondo la fascia zebrata senza collegamento né fuoco da tastiera. 4: resta la prima foto, nessuna animazione. Nessuno scorrimento orizzontale, nessun errore.

### TC-TL-43 · Tre foto per modello e classi premium in testa

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-43 |
| Test frame | — |

**Pre-condizione.** UC-TL-02, scenario SC-TL-05. Pacchetto servito via HTTP; IT ed EN a 1440 e 390 px; «Animazioni» acceso, poi spento.

**Flusso di eventi**

1. In «Tutti» leggere la classe delle 34 schede; ricaricare e rileggere.
2. Guardare la scheda Mercedes-Benz Classe S per 10 s.
3. Contare le foto di ogni scheda, controllare il colore dell'auto e l'inquadratura.
4. Bloccare una foto aggiuntiva e ricaricare.
5. Spegnere «Animazioni».

**Oracolo.** 1: le prime 15 schede sono First Class e Business Class, mai tre Business di fila, le altre 19 Comfort, Lounge e Special One mescolate, mai tre Comfort di fila; l'ordine cambia alla ricarica. 2: tre foto in dissolvenza, circa 3 s ciascuna, senza lampi del fondo. 3: tre foto diverse dello stesso modello per scheda, una sola e ferma per Volkswagen Crafter, due per Ford Econoline e Škoda Superb; l'auto è nera, oppure tutta bianca solo in First e Business Class (Bentley Flying Spur, TL-48), con lo stesso colore nelle tre foto; è al centro e non è tagliata. 4: le altre due foto si alternano ogni 3 s. 5: resta la prima foto. Nessuno scorrimento orizzontale, nessun errore.

### TC-TL-46 · Foto sfasate e nastro trascinabile

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-46 |
| Test frame | — |

**Pre-condizione.** UC-TL-02, scenario SC-TL-08. Pacchetto servito via HTTP; IT ed EN a 1440 px con mouse; «Animazioni» acceso, poi spento.

**Flusso di eventi**

1. Osservare le schede visibili per 9 s.
2. Portare il mouse sul nastro, trascinare a sinistra, poi a destra oltre il punto di partenza.
3. Iniziare il trascinamento sopra «Richiedi» e rilasciare; poi fare un clic normale su «Richiedi».
4. Togliere il mouse.
5. Spegnere «Animazioni» e trascinare.
6. Trascinare fino alle schede copiate dopo l'ultima, premere «Richiedi», chiudere; provare Tab.

**Oracolo.** 1: le schede vicine cambiano foto in momenti diversi. 2: il nastro è fermo, segue il puntatore nei due sensi senza fine né salti visibili; nessun testo selezionato. 3: il trascinamento non apre la richiesta, il clic sì. 4: il nastro riparte da dove è stato lasciato. 5: si trascina, senza scorrere da solo. 6: si apre la richiesta con quel modello; Tab passa solo dalle schede vere. Una scheda e la sua copia mostrano la stessa foto, anche dopo un filtro. Nessun errore.

### TC-TL-44 · Richiesta rapida dal telefono

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-44 |
| Test frame | Passi: vedi TP §11.4 |

**Pre-condizione.** UC-TL-01 (1.a1, 1.a3, 1.a4), scenari SC-TL-05 e SC-TL-06. Pacchetto servito via HTTP; IT ed EN a 390 × 844 e 360 × 640 px, poi a 1440 px.

**Flusso di eventi**

1. Aprire la Home e guardare la prima schermata senza scorrere.
2. Toccare **Richiedi un transfer**; scegliere Sestriere e First Class; indicare 24/12/2026, 14:30 e 2 passeggeri; leggere i collegamenti WhatsApp ed Email senza attivarli.
3. Svuotare data e orario; poi indicare una data passata.
4. Tornare ad **Auto**, scegliere Comfort Class e leggere i passeggeri proposti.
5. Chiudere; scorrere fino alla flotta e usare la barra in fondo.
6. Premere **Richiedi** sulla scheda Mercedes-Benz Classe S e scegliere Sestriere.
7. Chiudere con Esc e con la croce.
8. Ripetere 2 e 6 a 1440 px. Disattivare JavaScript e ricaricare.

| Input | Valore |
|---|---|
| Data, orario, passeggeri | 24/12/2026, 14:30, 2 |

**Oracolo.** 1: si vedono l'auto nera, il titolo e «Richiedi un transfer» (EN «Request a transfer»). 2: il pannello è a tutto schermo e parte da sei mete con il prezzo «da»; il messaggio contiene «Destinazione: Sestriere», «Classe: First Class», «Prezzo del transfer: €469», «Data e orario: 24 dicembre 2026, 14:30», «Numero di passeggeri: 2» (EN «24 December 2026, 14:30», «Number of passengers: 2»). 3: «Data e orario:» resta vuota; con la data passata compare «Scegli una data da oggi in poi.» e la data non entra nel messaggio. 4: First Class propone 1–2 passeggeri, Comfort Class 1–4; dopo il cambio di classe i passeggeri si scelgono di nuovo. 5: «Richiedi un transfer» e «Chiama» sono sempre visibili e non coprono la fine della pagina. 6: dopo la meta si passa a Invio; il messaggio contiene «Classe: First Class» e «Modello preferito: Mercedes-Benz Classe S». 7: il pannello si chiude e il fuoco torna al pulsante di partenza. 8: dal primo schermo il pannello sta nella pagina, dalla scheda al centro dello schermo, senza barra in fondo; senza JavaScript «Richiedi un transfer» porta ai contatti. Nessuno scorrimento orizzontale, nessun errore JS, nessun messaggio parte da solo.

### TC-TL-45 · Installazione, avviso senza rete e scorciatoie

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-45 |
| Test frame | — |

**Pre-condizione.** UC-TL-05, scenario SC-TL-07. Pacchetto servito su localhost o HTTPS; IT ed EN a 390 × 844 px.

**Flusso di eventi**

1. Aprire la pagina in un browser che non propone l'installazione.
2. Simulare `beforeinstallprompt`, premere **Installa l'app** e accettare; ripetere rifiutando.
3. Aprire con lo user agent di iPhone, poi con l'app già a schermo intero.
4. Togliere la rete, leggere l'avviso, ricaricare, ridare la rete.
5. Aprire le due scorciatoie del manifest, anche con la pagina già aperta.
6. Confrontare scorciatoie e schermate del manifest con i file.
7. Su un telefono con tacca, controllare testata, barra in fondo e richiesta.

**Oracolo.** 1: nessun riquadro. 2: compare «TaxiLux sul telefono» (EN «TaxiLux on your phone») con un pulsante; la finestra del browser si apre una volta sola e solo dopo il tocco; poi il riquadro sparisce in entrambi i casi. 3: su iPhone i passi «Condividi» e «Aggiungi alla schermata Home» senza pulsante; a schermo intero nessun riquadro. 4: «Sei senza rete» (EN «You are offline») con +39 350 923 41 38 anche dopo la ricarica; con la rete l'avviso sparisce. 5: «Richiedi un transfer» apre la richiesta al passo Meta, «La flotta» porta alla flotta; chiusa la richiesta, una ricarica non la riapre. 6: file presenti, con le misure dichiarate. 7: nessun testo o pulsante sotto tacca o barra di sistema (verifica manuale). Nessuno scorrimento orizzontale, nessun errore JS.

### TC-TL-40 · App installabile e uso senza rete

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-40 |
| Test frame | — |

**Pre-condizione.** Pacchetto servito via HTTP su localhost o HTTPS; browser con service worker; prima visita con la rete.

**Flusso di eventi**

1. Aprire IT ed EN e leggere la registrazione del service worker e il manifest collegato.
2. Leggere la cache `taxilux-v2`.
3. Togliere la rete e aprire `/`, `/en/` e `/en/#fleet`.
4. Con la rete e un server che risponde `Cache-Control: max-age=600` come GitHub Pages, entro 10 minuti dalla prima visita cambiare pagina, CSS e script pubblicati e riaprire.

**Oracolo.** 1: un solo service worker con ambito `/taxilux/` (script `/taxilux/sw.js`) da entrambe le lingue; il manifest IT apre `/taxilux/`, quello EN `/taxilux/en/`, stesso ambito. 2: i file di `PRECACHE` (pagine, CSS, script, vendor, icone, caratteri, foto locali). 3: le pagine si aprono con stile, caratteri e 28 schede; nessun errore JS; le foto esterne possono mancare. 4: alla prima riapertura pagina, CSS e script sono tutti della versione nuova (rete prima, TL-62). Installazione su dispositivo: dal menu del browser, verifica manuale.

### TC-TL-41 · Copyright e politica aziendale

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-41 |
| Test frame | — |

**Pre-condizione.** Pacchetto servito via HTTP; IT ed EN a 1440, 390 e 320 px.

**Flusso di eventi**

1. Scorrere la home fino al piè di pagina, leggere copyright e collegamento e premerlo.
2. Nella pagina della politica usare l'indice per andare all'articolo 8, poi «IT | EN» e «Torna al sito», con mouse e tastiera.
3. Confrontare attesa e cancellazione con le domande frequenti.
4. Aprire un collegamento email della politica senza inviare.
5. Senza rete, dopo una prima visita alla home, aprire la politica.

**Oracolo.** 1: «© 2026 TaxiLux Torino. Tutti i diritti riservati.» (EN «All rights reserved.»); si apre `politica.html` (EN `en/policy.html`); la home non contiene più la politica. 2: titolo, data, indice e 13 articoli numerati, tutti visibili senza aprire nulla, con punti 1.1, 1.2 e così via, uguali in IT ed EN; ogni voce porta al suo articolo; si passa allo stesso documento nell'altra lingua e si torna alla home nella lingua del documento. 3: due ore dall’arrivo effettivo del volo e cancellazione gratuita fino a un’ora prima, come nelle FAQ. 4: destinatario taxilux@gmail.com, oggetto «Politica aziendale TaxiLux» (EN «TaxiLux company policy»). 5: il documento si apre. Nessuno scorrimento orizzontale, nessun errore JS.

### TC-TL-47 · Home orientata alla richiesta

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-47 |
| Test frame | — |

**Pre-condizione.** Home IT ed EN a 1440 e 390 px, JavaScript attivo.

**Flusso di eventi**

1. Leggere il primo schermo e scorrere tutta la pagina.
2. In «Quanto costa» (EN «What it costs») scegliere Sestriere e First Class e premere il pulsante.
3. Chiudere con Esc.
4. Premere «Richiedi un transfer» sotto «Come si prenota».

**Oracolo.** 1: «Da €90 per veicolo, non per persona» (EN «From €90 per vehicle, not per person»), uguale al prezzo «da» più basso di `pricing.js`; ordine: tariffe, in numeri, flotta, quanto costa, come si prenota, inclusi, dall'atterraggio alla meta, servizi, Torino e Milano, autisti, recensioni, domande frequenti, contatti, riquadro dell'app. 2: richiesta aperta al passo Invio con Sestriere, First Class, €469, al massimo 2 passeggeri; il messaggio contiene gli stessi dati. 3: il pannello si chiude e il fuoco torna al pulsante. 4: richiesta aperta al passo Meta. Nessuno scorrimento orizzontale, nessun errore JS.

### TC-TL-48 · Bagagli, contrassegni e dettagli

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-48 |
| Test frame | — |

**Pre-condizione.** Home IT ed EN a 1440, 390 e 320 px, JavaScript attivo.

**Flusso di eventi**

1. Leggere le schede Audi Q7, Tesla Model X, BYD Han e Mercedes-Benz Sprinter.
2. Premere «Dettagli» (EN «Details») su Audi Q7 e leggere la finestra.
3. Chiudere con Esc, poi riaprire e chiudere con × e con un clic fuori.
4. Riaprire e premere «Richiedi».

**Oracolo.** 1: a 1440, 390 e 320 px, in una riga sotto il nome, Audi Q7 «1–3», «3+3», «4×4»; Tesla Model X «1–3», «3+3», fulmine e «4×4»; BYD Han «1–3», «2+3» e nessun contrassegno; Sprinter «6–12», «8+12» e sedia a rotelle. La frase intera («3 valigie + 3 a mano», «Trazione integrale») appare con il mouse e la legge il lettore di schermo. Nessun simbolo sulla foto, nessun prezzo sulla scheda; a 1440 px «Dettagli» è l'ultima riga, larga quanto la scheda; a 390 e 320 px sta accanto alla classe, senza sedili disegnati e senza coprirla; ovunque è alto almeno 44 px. Tutti i nomi dei modelli stanno su una riga e tutte le schede hanno la stessa altezza. 2: Business Class, uso consigliato, 1–3 passeggeri, 3 valigie + 3 a mano, acqua, salviette e caricabatterie, «da €100 per veicolo (aeroporto → Torino)», trazione integrale con simbolo e spiegazione, nota sulla stima con le misure di valigia e bagaglio a mano. 3: la finestra si chiude e il fuoco torna a «Dettagli» di Audi Q7. 4: la richiesta si apre con Audi Q7 già scelta. Nessuno scorrimento orizzontale.

### TC-TL-49 · Flotta senza rete e rete lenta

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-49 |
| Test frame | — |

**Pre-condizione.** UC-TL-05, scenario SC-TL-14. Pacchetto su localhost o HTTPS, prima visita con la rete.

**Flusso di eventi**

1. Aprire il sito nel browser, guardare la flotta, togliere la rete e ricaricare.
2. Aprire il sito come app (a schermo intero) con la rete, attendere, togliere la rete e ricaricare.
3. Rallentare la rete oltre 3 secondi e ricaricare.
4. Guardare più di 120 foto.

**Oracolo.** 1: le foto di Wikimedia già viste restano. 2: tutti i modelli con foto su Wikimedia la mostrano. 3: dopo 3 secondi si apre la copia salvata; la visita dopo mostra la versione nuova. 4: `taxilux-photos-v1` contiene al massimo 120 foto. Nessun errore JS.

### TC-TL-50 · Interfaccia per il telefono

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-50 |
| Test frame | — |

**Pre-condizione.** UC-TL-01 (1.a3), UC-TL-03 (1.a2), scenario SC-TL-15. IT ed EN a 320, 390, 412, 768 e 1440 px.

**Flusso di eventi**

1. Toccare le cinque voci della barra in fondo.
2. Nel menu toccare ogni voce; riaprirlo e chiuderlo con croce, Esc e tocco fuori.
3. Nel menu spegnere e riaccendere «Animazioni».
4. Fare scorrere di lato mete, classi, servizi inclusi, viaggio, autisti e recensioni; aprire i tre testi con «+». Raggiungere le righe con Tab e scorrerle con le frecce (TL-58).
5. Ripetere senza JavaScript e a 1440 px.

**Oracolo.** 1: «Quanto costa», flotta, richiesta guidata, chiamata, menu. 2: ogni voce chiude il menu e porta alla sua sezione; alla chiusura il fuoco torna su «Menu»; «Installa l'app» c'è solo quando il browser la permette. 3: stato uguale a quello dell'interruttore della testata. 4: nessun contenuto mancante, comandi alti almeno 44 px, nessuno scorrimento orizzontale della pagina. 5: senza JavaScript la testata mostra il suo menu e tutti i testi sono aperti; a 1440 px niente barra, niente «+» e pagina come prima. Nessun errore JS.

### TC-TL-42 · Recensioni d’esempio

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-42 |
| Test frame | — |

**Pre-condizione.** Pacchetto servito via HTTP; IT ed EN a 1440, 820 e 390 px.

**Flusso di eventi**

1. Aprire `#recensioni` (EN `#reviews`).
2. Leggere cartello, numero di schede, stelle e didascalie.
3. Con lo screen reader leggere una valutazione.

**Oracolo.** 1: la sezione sta tra «I nostri autisti» e le domande frequenti. 2: cartello «Esempi» (EN «Examples»); 6 schede, valutazioni 5, 5, 5, 5, 4, 5; tratte, classi e autisti sono quelli del sito; 3 colonne a 1440, 2 a 820, 1 a 390. 3: «5 stelle su 5» (EN «5 out of 5 stars»). Nessuno scorrimento orizzontale, nessun errore JS.

### 1.3 Tariffe e condizioni

### TC-TL-05 · Tariffe, acconto e saldo

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-05 |
| Test frame | — |

**Pre-condizione.** Pagine IT ed EN aperte.

**Flusso di eventi**

1. Leggere le sei tariffe.
2. Leggere importo minimo, acconto e saldo sulla corsa da €100.
3. Leggere pedaggi, parcheggi e spese del conducente.

| Input | Valore |
|---|---|
| Elenco di riferimento (RAD TL-R03) | Prezzi «da» (TL-35): Torino 90, Sauze d’Oulx 249, Sestriere 302, Breuil-Cervinia 302, Montgenèvre 317, Serre Chevalier 433 euro; tariffe base Business Class 100, 277, 335, 335, 352, 481 |

**Oracolo.** Sulla mappa ogni meta ha «da»/«from» davanti al prezzo. Gli importi coincidono con l'elenco fisso del RAD in entrambe le lingue, non soltanto tra IT ed EN. L'importo minimo e l'acconto sono €65,48 (EN: €65.48) e il saldo su €100 è €34,52 (EN: €34.52). Gli extra da concordare sono espliciti.

### TC-TL-06 · Attesa e cancellazione

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-06 |
| Test frame | — |

**Pre-condizione.** Scenario: arrivo del volo alle 14:30.

**Flusso di eventi**

1. Leggere la condizione di attesa all'aeroporto.
2. Valutare l'attesa alle 16:29 e dopo le 16:30.
3. Leggere la condizione di cancellazione.

| Input | Valore |
|---|---|
| Arrivo effettivo | 14:30 |

**Oracolo.** Attesa gratuita entro due ore dall'arrivo effettivo. Dopo, il conducente lascia l'aeroporto e non compare una tariffa extra. Cancellazione gratuita fino a un'ora prima del viaggio.

### TC-TL-07 · Veicoli accessibili e capienza

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-07 |
| Test frame | — |

**Pre-condizione.** Catalogo aperto, JavaScript attivo.

**Flusso di eventi**

1. Cercare Volkswagen Crafter e Mercedes-Benz Sprinter.
2. Leggere capienza e avviso di accessibilità.
3. Confrontare con [FLOTTA](../FLOTTA.md) e con la fonte indicata.

**Oracolo.** Solo Crafter e Sprinter sono indicati come accessibili. La capienza senza dato di riferimento è rimandata all'operatore. Dove il dato esiste il conducente non è contato come passeggero.

### 1.4 Interfaccia e prestazioni

### TC-TL-08 · Tastiera e interruttore «Animazioni»

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-08 |
| Test frame | — |

**Pre-condizione.** Pagine IT ed EN aperte.

**Flusso di eventi**

1. Premere Tab fino a raggiungere navigazione, cambio lingua, filtri e contatti.
2. Verificare il focus a ogni passo.
3. Raggiungere con Tab l'interruttore «Animazioni» («Animations»), spegnerlo con Spazio e ricaricare.

**Oracolo.** Ordine coerente con la lettura, focus visibile (almeno 2 px), controlli raggiungibili e utilizzabili, transizioni decorative disattivate.

### TC-TL-09 · Larghezze di schermo

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-09 |
| Test frame | — |

**Pre-condizione.** Pagine IT ed EN.

**Flusso di eventi**

1. Aprire ogni pagina a 320, 390, 768 e 1440 px.
2. Scorrere e raggiungere le azioni.

| Input | Valore |
|---|---|
| Larghezze | 320, 390, 768, 1440 px |

**Oracolo.** Nessuno scorrimento orizzontale indesiderato; testo e controlli leggibili.

### TC-TL-10 · Foto non disponibili

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-10 |
| Test frame | FOT1 · FOT2 · FOT3 · FOT4 · FOT5 |

**Pre-condizione.** Ambiente di prova con intercettazione delle immagini. Catalogo scorso fino in fondo.

**Flusso di eventi**

1. Rispondere a tutte le immagini con successo.
2. Far fallire le primarie e rispondere con successo alle riserve.
3. Far fallire tutte le sorgenti.
4. Provare una foto già fallita prima dell'esecuzione dello script.

**Oracolo.** Ogni sorgente è richiesta al massimo una volta e non c'è alcun ciclo. Le schede senza foto restano con nome, capienza e collegamento utilizzabili. Le schede con riserva la mostrano quando la primaria fallisce.

### TC-TL-13 · Misure di prestazione

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-13 |
| Test frame | — |

**Pre-condizione.** Build archiviata e ambiente di misura dichiarato.

**Flusso di eventi**

1. Misurare LCP, CLS e reattività in laboratorio.
2. Annotare dispositivo, rete e build.

**Oracolo.** Report con dati di laboratorio distinti dai dati di campo e scostamenti dai target (LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1) espliciti.

### 1.5 Pubblicazione e contenuti

### TC-TL-11 · Accesso pubblico

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-11 |
| Test frame | — |

**Pre-condizione.** Hosting di rilascio scelto e approvato. Browser senza login.

**Flusso di eventi**

1. Aprire l'URL HTTPS.
2. Passare a EN.
3. Verificare asset e i tre canali.

**Oracolo.** Entrambe le pagine sono accessibili da sessione anonima; collegamenti e media funzionano o mostrano il fallback previsto.

### TC-TL-14 · Contenuti, pagamento e assenza di analytics

| Campo | Valore |
|---|---|
| Test case ID | TC-TL-14 |
| Test frame | — |

**Pre-condizione.** Contenuto IT/EN disponibile al referente.

**Flusso di eventi**

1. Verificare identità e metodi di pagamento.
2. Verificare servizi e testo sugli autisti.
3. Verificare l'assenza di script esterni, moduli e analytics.

**Oracolo.** Testi aderenti al RAD; nessuna affermazione di personale reale basata su dati di esempio; nessun caricamento di analytics.

## 2. Corrispondenza con i casi storici

I casi T01–T09 dell'inventario iniziale sono sostituiti dagli ID `TC-TL-nn`.

| Storico | Nuovo |
|---|---|
| T01 | TC-TL-01 |
| T02 | TC-TL-02 |
| T03 | TC-TL-03 |
| T04 | TC-TL-04 |
| T05 | TC-TL-05 |
| T06 | TC-TL-07 |
| T07 | TC-TL-08 |
| T08 | TC-TL-09, TC-TL-10 |
| T09 | TC-TL-11 |
