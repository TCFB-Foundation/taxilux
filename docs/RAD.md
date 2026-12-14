# RAD · Requisiti e casi d’uso

| ID | Requisito |
|---|---|
| TL-R01 | Taxi e transfer 24/7 a Torino e Milano. Per le richieste immediate indicare 30 minuti per l’arrivo del veicolo, con conferma della disponibilità da parte dell’operatore. Transfer tra aeroporti, percorsi interurbani e verso Roma, viaggi lunghi o di più giorni, gruppi su più mezzi e auto con conducente per più ore. Altri aeroporti e viaggi internazionali su accordo. |
| TL-R02 | Contatti via telefono, WhatsApp ed email. Il cliente può indicare il veicolo preciso, percorso, orario, passeggeri e necessità. Il sito chiarisce che l’invio apre una richiesta e che l’operatore conferma l’ordine. |
| TL-R03 | Sei tariffe fisse dall’aeroporto di Torino, per veicolo e per viaggio entro la capienza. Torino €100, Sauze d’Oulx €277, Sestriere €335, Breuil-Cervinia €335, Montgenèvre €352, Serre Chevalier €481. Importo minimo €65,48. Acconto €65,48 alla prenotazione incluso nel prezzo, saldo dopo. Pedaggi, parcheggi e spese del conducente per più giorni da concordare. Pagamento con carta, Apple Pay, Google Pay, bonifico o fattura anche ai privati. |
| TL-R04 | Accoglienza con cartello in aeroporto, due ore d’attesa gratuita dall’arrivo effettivo anche in caso di ritardo. Alla scadenza il conducente lascia l’aeroporto. Cancellazione gratuita fino a un’ora prima. |
| TL-R05 | Seggiolini, bagagli extra, attrezzatura sportiva, trasporto in trasportino chiuso e veicolo accessibile senza supplemento. Volkswagen Crafter e Mercedes-Benz Sprinter per accessibilità, con conferma dell’allestimento. Acqua, salviette e ricarica iOS/Android inclusi. |
| TL-R06 | Catalogo per categoria e modello. Con più configurazioni documentate usare il minimo pertinente alla versione passeggeri, sottraendo il conducente solo se il dato di partenza lo include. Il valore di riferimento non sostituisce la configurazione reale del mezzo. Vedi [registro decisioni](DECISIONI.md). |
| TL-R07 | Contenuti e interfaccia in italiano e inglese. Presentare la storia dal 2011, la formazione iniziale degli autisti, l’esperienza con il servizio VIP e la collaborazione con hotel e boutique aeroportuali senza elencare nomi. Indicare italiana, inglese e spagnola tra le lingue disponibili e le altre su richiesta. |
| TL-R08 | Navigazione da tastiera, contrasto adeguato, rispetto della preferenza di movimento ridotto e flussi utilizzabili da telefono. Nessun sistema di analytics nella prima versione. |

## Casi d’uso

- **TL-UC01 · Richiesta.** Il visitatore legge servizio e condizioni, sceglie un modello o descrive il viaggio, apre il canale di contatto e invia la richiesta. L’operatore conferma disponibilità, costi e prenotazione.
- **TL-UC02 · Catalogo.** Il visitatore filtra una classe, controlla il modello e indica il numero di passeggeri. Se la capienza non è confermata, il sito rimanda alla conferma dell’operatore.
- **TL-UC03 · Lingua.** Il visitatore cambia lingua e ritrova il contenuto e il canale di contatto equivalenti.
- **TL-UC04 · Trasferimento aeroportuale.** Il visitatore legge prezzo, acconto e attesa, specifica volo e necessità, quindi contatta l’operatore.
