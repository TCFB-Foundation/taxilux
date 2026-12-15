# Preparazione e verifica del rilascio

## Pacchetto di anteprima

Il job Site quality crea un artefatto `taxilux-preview` dopo i controlli. Include le due pagine, il catalogo, script, CSS e asset selezionati. I documenti interni e le configurazioni GitHub restano fuori dal pacchetto. Il workflow prepara un'anteprima scaricabile e non modifica il sito attivo.

La foto di apertura è inclusa come `assets/hero-s-class.jpg` e caricata dall'host del sito in entrambe le lingue. La fotografia e il credito restano quelli della pagina originale, registrati in `fleet.js`. Le immagini del catalogo mantengono le proprie sorgenti e riserve.

Con Node 24, eseguire `node scripts/package-site.mjs <directory-nuova>`. Il comando rifiuta una directory già esistente e controlla che gli asset previsti siano presenti. Servire la directory via HTTP in locale o in un ambiente di anteprima autorizzato. Aprire `/` e `/en/` sotto lo stesso percorso di progetto.

## Prerequisiti e collaudo

Prima di pubblicare l'incremento, verificare disponibilità e idoneità dell'host per il servizio TaxiLux. Riesaminare identità del fornitore e contenuti sui conducenti, secondo il [registro decisioni](DECISIONI.md). In anteprima eseguire il [TP](test/TP.md), incluse foto e prestazioni. Per il collaudo pubblico aprire l'URL HTTPS senza autenticazione, provare cambio lingua, link e media. Non inviare richieste reali come test. Registrare revisione, URL, orario e risultati nel [Test Report](test/TEST_REPORT.md).

## Ripristino

Se il collaudo fallisce, aprire un'issue con evidenza e individuare l'ultima versione verificata. Usare il meccanismo di rollback dell'host o una modifica revisionata su GitHub. Ripetere i test sul risultato pubblico e aggiornare il report.
