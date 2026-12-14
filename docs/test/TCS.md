# TCS · Specifica dei casi di test

| ID | Requisito | Azione | Risultato atteso |
|---|---|---|---|
| T01 | TL-R01/R07 | Aprire la Home IT e la Home EN a 390 px. | Area servita, servizio 24/7, servizi, contatti e condizioni sono leggibili nella lingua scelta. |
| T02 | TL-R07 | Passare da IT a EN e tornare a IT. | Funzionano i due URL e corrispondono lingua del documento, navigazione e testi principali. |
| T03 | TL-R02 | Aprire telefono, WhatsApp ed email e avviare l’email da una scheda. | I destinatari sono quelli di TaxiLux e il modello scelto compare nella richiesta, senza invio automatico. |
| T04 | TL-R06 | Filtrare tutte le categorie e tornare al catalogo completo. | Modelli e contatori corrispondono. Il totale iniziale è 29. |
| T05 | TL-R03/R04 | Confrontare le sei tariffe e leggere attesa, acconto e cancellazione. | Le cifre coincidono con RAD. Su Torino €100, l’acconto è compreso e il saldo è €34,52. Dopo due ore di attesa non compare una tariffa extra. |
| T06 | TL-R05/R06 | Cercare un veicolo accessibile e verificare una capienza. | Crafter e Sprinter sono indicati. Un dato non verificato per il mezzo viene rimandato all’operatore. Il conducente non è contato come passeggero. |
| T07 | TL-R08 | Navigare con Tab e attivare movimento ridotto. | Focus visibile, ordine coerente, controlli raggiungibili e moto decorativo disattivato. |
| T08 | TL-R08 | Provare larghezze 320, 390, 768 e 1440 px e simulare una foto mancante. | Nessuno scorrimento orizzontale indesiderato. Contenuto e richiesta restano accessibili. |
| T09 | TL-R01/R02 | Aprire l’URL pubblico senza sessione GitHub dopo il rilascio. | HTTPS, entrambe le lingue, risorse e canali di contatto funzionano. |

I casi definiscono esiti attesi. Gli esiti reali saranno registrati per commit.
