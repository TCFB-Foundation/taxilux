# Manuale d'uso del sito · Visitatore

| Campo | Valore |
|---|---|
| Riferimento | TL-MU-ver1.0.1 |
| Documento | Manuale d'uso per il visitatore |
| Progetto | TaxiLux Torino |
| Versione | 1.0.1 |
| Data | 15/12/2026 |
| Destinatario | Referente TaxiLux |
| Presentato da | Denis7Kom (DK) |
| Approvato da | Taxilux Torino (TT) |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| 15/12/2026 | 1.0.0 | Prima versione: sette funzioni, passi eseguiti sul sito reale (TL-D7). | Denis7Kom (DK) |
| 15/12/2026 | 1.0.1 | Ruolo di DK aggiornato secondo il Team Contract firmato. | Denis7Kom (DK) |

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

### 1.1 Scopo del sito

Il sito TaxiLux Torino presenta servizi, flotta, tariffe e condizioni, e permette di avviare una richiesta di transfer per telefono, WhatsApp o email. Il sito non prenota: la richiesta apre il tuo programma di chiamata o di messaggi e l'operatore conferma disponibilità e prenotazione.

### 1.2 Scopo del documento

Guida il visitatore, in italiano o in inglese, a consultare il sito e a contattare TaxiLux. Ogni passo è stato eseguito sul sito reale (pacchetto di anteprima) il 15/12/2026. I nomi dei pulsanti sono quelli della pagina italiana, con l'equivalente inglese tra parentesi.

## 2. Funzioni

### 2.1. Aprire il sito nella tua lingua

| Passi | Riferimento |
|---|---|
| 1. Apri la pagina del sito. La pagina italiana è la radice, quella inglese è nella cartella `en/`. | Mockup TL-MU-01 (IT) e TL-MU-07 (EN) |
| 2. Leggi in alto zona servita (Torino e Milano), disponibilità 24/7 e tempo di arrivo di 30 minuti per le richieste immediate. | ![TL-MU-01](../img/TL-MU-01.png) |
| 3. Per cambiare lingua premi **EN** nel menu. Nella pagina inglese premi **IT** per tornare. | ![TL-MU-07](../img/TL-MU-07.png) |

### 2.2. Scoprire i servizi

| Passi | Riferimento |
|---|---|
| 1. Premi **Servizi** (Services) nel menu, oppure scorri. | ![TL-MU-02](../img/TL-MU-02.png) |
| 2. Leggi le voci: taxi in città, transfer aeroportuali, lunghe percorrenze, gruppi e VIP. | Requisito TL-R01 |

### 2.3. Scegliere un veicolo dalla flotta

| Passi | Riferimento |
|---|---|
| 1. Premi **Flotta** (Fleet) o il pulsante **Scopri la flotta** (Explore the fleet). | ![TL-MU-03](../img/TL-MU-03.png) |
| 2. Premi **Signature**, **Business**, **SUV** o **Van** per vedere una sola classe. Il conteggio in alto cambia (ad esempio «6 modelli» per Van). | Requisito TL-R06 |
| 3. Sulla scheda leggi la capienza. Se compare «Capienza indicativa: n passeggeri» il valore è di riferimento. Se compare «Capienza da confermare con l’operatore» la configurazione va confermata. | Casi: Sprinter, Crafter, Econoline |
| 4. Per i mezzi accessibili in sedia a rotelle cerca l'avviso sulla scheda. Sono indicati solo Mercedes-Benz Sprinter e Volkswagen Crafter, con conferma dell'allestimento da parte dell'operatore. | Requisito TL-R05 |
| 5. Se una foto non si carica, la scheda resta utilizzabile con nome, capienza e collegamento. | Caso alternativo |

### 2.4. Conoscere tariffe e condizioni

| Passi | Riferimento |
|---|---|
| 1. Premi **Tariffe** (Fares). | ![TL-MU-04](../img/TL-MU-04.png) |
| 2. Leggi le sei tariffe fisse dall'aeroporto di Torino: Torino €100, Sauze d’Oulx €277, Sestriere €335, Breuil-Cervinia €335, Montgenèvre €352, Serre Chevalier €481. Sono per veicolo e per viaggio, entro la capienza. | Requisito TL-R03 |
| 3. Apri **Acconto e saldo**: importo minimo e acconto €65,48; su un transfer da €100 il saldo è €34,52. | Mockup TL-MU-04 |
| 4. Apri **Pedaggi e spese del viaggio** e **Metodi di pagamento**. | Requisito TL-NF05 |
| 5. Leggi attesa gratuita di due ore dall'arrivo effettivo e cancellazione gratuita fino a un'ora prima. | ![TL-MU-05](../img/TL-MU-05.png) · Requisito TL-R04 |

### 2.5. Chiedere un transfer

| Passi | Riferimento |
|---|---|
| 1. Premi **Richiedi un transfer** (Request a transfer). Nella sezione Tariffe lo stesso pulsante prepara una email con la partenza «Aeroporto di Torino» («Turin Airport»). | Mockup TL-MU-01 |
| 2. Oppure, su una scheda della flotta, premi la freccia ↗ per preparare una email con il modello scelto nell'oggetto e nel messaggio. | UC-TL-01 |
| 3. Si apre il tuo programma di posta con destinatario e testo già compilati. **Il messaggio non parte da solo**: controlla, completa percorso, orario e passeggeri, poi invia. | Requisito TL-R02 |
| 4. Se non si apre alcun programma, copia l'indirizzo `taxilux@gmail.com` e scrivi dal tuo account. | Caso alternativo |

### 2.6. Chiamare o scrivere su WhatsApp

| Passi | Riferimento |
|---|---|
| 1. Vai a **Contatti** (Contact). | ![TL-MU-06](../img/TL-MU-06.png) |
| 2. Premi il numero +39 350 923 41 38 per chiamare, **WhatsApp** per aprire una chat con un messaggio già pronto, oppure l'indirizzo email. | Requisito TL-R02 |
| 3. Su un computer senza telefonia il numero non si compone: usa WhatsApp o la email. | Caso alternativo |
| 4. In WhatsApp il testo è precompilato ma non è inviato finché non premi invio. | TC-TL-03 |

### 2.7. Usare il sito da tastiera

| Passi | Riferimento |
|---|---|
| 1. Premi **Tab** per spostarti tra menu, filtri, schede e contatti. Il contorno attorno all'elemento mostra dove sei. | TC-TL-08 |
| 2. Premi **Invio** per attivare un collegamento o un filtro. | Requisito TL-R08 |
| 3. Se il sistema chiede meno animazioni, il sito ne rispetta la preferenza. | TL-NF01 |

## 3. Glossario

| Termine | Significato |
|---|---|
| Transfer | Corsa prenotata da un punto a un altro, ad esempio dall'aeroporto |
| Tariffa fissa | Importo stabilito per percorso, veicolo e viaggio, entro la capienza |
| Acconto | Parte del prezzo versata alla prenotazione, poi detratta dal totale |
| Saldo | Importo restante dopo l'acconto |
| Capienza indicativa | Passeggeri di riferimento senza il conducente, non garanzia sul veicolo assegnato |
| Operatore | Persona di TaxiLux che conferma disponibilità e prenotazione |
