# TCS · Specifica dei casi di test

| Campo | Valore |
|---|---|
| Riferimento | TL-TCS-ver1.1.1 |
| Documento | Test Case Specification |
| Progetto | TaxiLux Torino |
| Versione | 1.1.1 |
| Data | 15/12/2026 |
| Destinatario | Referente TaxiLux |
| Presentato da | Denis7Kom (DK) |
| Approvato da | [DA COMPLETARE] |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| 15/12/2026 | 1.0.0 | Versione precedente senza intestazione. | [DA COMPLETARE] |
| 15/12/2026 | 1.1.0 | Intestazione, Revision History, team e Sommario secondo lo standard di documento (TL-D2). | Denis7Kom (DK) |
| 15/12/2026 | 1.1.1 | Team members aggiornato. | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Product Owner, Scrum Master, Sviluppatore, Revisore | DK | GitHub: Denis7Kom |
| Taxilux Torino | Product Owner | TT | [DA COMPLETARE] |
| GodFobos | Scrum Master, Sviluppatore, Revisore | GF | GitHub: GodFobos |
| OnImInI-Aizen | Sviluppatore | OA | GitHub: OnImInI-Aizen |

## Sommario

- [Procedure dettagliate](#procedure-dettagliate)

| ID | Requisito | Azione | Risultato atteso |
|---|---|---|---|
| T01 | TL-R01/R07 | Aprire la Home IT e la Home EN a 390 px. | Area servita, servizio 24/7, servizi, contatti e condizioni sono leggibili nella lingua scelta. |
| T02 | TL-R07 | Passare da IT a EN e tornare a IT. | Funzionano i due URL e corrispondono lingua del documento, navigazione e testi principali. |
| T03 | TL-R02 | Aprire telefono, WhatsApp ed email e avviare l’email da una scheda. | I destinatari sono quelli di TaxiLux e il modello scelto compare nella richiesta, senza invio automatico. |
| T04 | TL-R06 | Filtrare tutte le categorie e tornare al catalogo completo. | Modelli e contatori corrispondono. Il totale iniziale è 29. |
| T05 | TL-R03/R04 | Confrontare le sei tariffe e leggere attesa, acconto e cancellazione. | Le cifre coincidono con l'elenco fisso del RAD (TL-R03). Su Torino €100, l’acconto è compreso e il saldo è €34,52. Dopo due ore di attesa non compare una tariffa extra. |
| T06 | TL-R05/R06 | Cercare un veicolo accessibile e verificare una capienza. | Crafter e Sprinter sono indicati. Un dato non verificato per il mezzo viene rimandato all’operatore. Il conducente non è contato come passeggero. |
| T07 | TL-R08 | Navigare con Tab e attivare movimento ridotto. | Focus visibile, ordine coerente, controlli raggiungibili e moto decorativo disattivato. |
| T08 | TL-R08 | Provare larghezze 320, 390, 768 e 1440 px e simulare una foto mancante. | Nessuno scorrimento orizzontale indesiderato. Contenuto e richiesta restano accessibili. |
| T09 | TL-R01/R02 | Aprire l’URL pubblico senza sessione GitHub dopo il rilascio. | HTTPS, entrambe le lingue, risorse e canali di contatto funzionano. |

I casi definiscono esiti attesi. Gli esiti reali saranno registrati per commit.

## Procedure dettagliate

| ID stabile | Precondizioni e input | Procedura | Esito atteso |
|---|---|---|---|
| TC-TL-01 | Anteprima IT ed EN, viewport 390 px. | Aprire entrambe le Home e leggere hero, servizi, tariffe e contatti. | Torino e Milano, 24/7, servizi, condizioni e contatti equivalenti in entrambe le lingue. |
| TC-TL-02 | Sito in sottocartella, avvio in IT. | Aprire EN dal menu, tornare in IT e aprire direttamente la pagina EN. | Link relativi funzionanti, `lang` coerente, nessun asset mancante. |
| TC-TL-03 | Contatti TaxiLux noti. | Ispezionare telefono, WhatsApp, email. Aprire il canale solo in test manuale senza inviare. | Numero +393509234138, WhatsApp 393509234138, email taxilux@gmail.com. Nessun messaggio automatico. |
| TC-TL-04 | Tutte le classi e la scheda Sprinter disponibili. | Selezionare Van e aprire la richiesta del mezzo. Poi tornare a Tutti. | Si vedono 6 van e poi 29 modelli. Il messaggio contiene Mercedes-Benz Sprinter nella lingua scelta. |
| TC-TL-05 | Pagina tariffe aperta. | Leggere importi, acconto e saldo per la corsa da €100. Controllare pedaggi e parcheggi. | Gli importi coincidono con l'elenco fisso del RAD (TL-R03), non soltanto tra IT ed EN: Torino 100, Sauze d'Oulx 277, Sestriere 335, Breuil-Cervinia 335, Montgenèvre 352, Serre Chevalier 481 euro. Su €100 l'acconto incluso è €65,48, il saldo €34,52. Gli extra da concordare sono espliciti. |
| TC-TL-06 | Scenario con arrivo del volo alle 14:30. | Leggere condizioni per attesa alle 16:29 e oltre le 16:30 e cancellazione. | Attesa gratuita entro due ore dall'arrivo effettivo. Poi il conducente lascia l'aeroporto. Cancellazione gratuita fino a un'ora prima del viaggio. |
| TC-TL-07 | Schede con fonte tecnica e due mezzi accessibili. | Cercare Crafter e Sprinter e confrontare capacità di riferimento, fonte e avviso. | I due modelli sono identificati. Si sottrae il conducente se incluso nel dato di partenza. La capacità effettiva incerta viene confermata dall'operatore. |
| TC-TL-08 | Tastiera e preferenza di movimento ridotto. | Raggiungere navigazione, filtro, contatti e cambio lingua con Tab. Attivare preferenza ridotta e ricaricare. | Ordine sensato, focus visibile, tasti utilizzabili e moto decorativo disattivato. |
| TC-TL-09 | Viewport 320, 390, 768 e 1440 px. | Aprire ogni lingua, scorrere e raggiungere le azioni. | Nessun overflow orizzontale indesiderato, testo e controlli leggibili. |
| TC-TL-10 | Intercettazione immagini limitata all'ambiente di test. | Provare primaria valida, primaria fallita con riserva e fallimento di entrambe. | Riserva provata al massimo una volta, nessun loop, spazio della scheda e richiesta preservati. |
| TC-TL-11 | Hosting di rilascio e browser senza login. | Aprire URL HTTPS, passare a EN e verificare asset e i tre canali. | Entrambe le pagine accessibili da sessione anonima; collegamenti e media funzionano o mostrano il fallback previsto. |
| TC-TL-12 | Modello con accento e dati sintetici con `&`, apostrofo e nuova riga. | Costruire e decodificare link email e WhatsApp IT/EN. | Destinatario e protocollo fissi. I dati sono preservati dopo decodifica e non diventano nuovi parametri. |
| TC-TL-13 | Build archiviata e ambiente di misura dichiarato. | Misurare LCP, CLS e reattività; annotare dispositivo, rete e build. | Report con dati di laboratorio distinti dai dati di campo e scostamenti dai target espliciti. |
| TC-TL-14 | Contenuto IT/EN disponibile al referente. | Verificare identità, pagamento offline, servizi, profili e assenza di analytics. | Testi aderenti al RAD, nessuna affermazione di personale reale da dati di esempio e nessun caricamento di analytics. |

I casi T01–T09 dell'inventario iniziale restano come gruppi storici. Le nuove issue e la matrice citano gli ID operativi `TC-TL-xx`.
