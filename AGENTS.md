# TaxiLux — istruzioni del repository

- Prima di modificare il sito, leggere [README](README.md), [CONTRIBUTING](CONTRIBUTING.md) e la scheda nella [mappa](docs/MAPPA_CARD.md). Il [RAD](docs/RAD.md) governa i contenuti, il [TCS](docs/test/TCS.md) governa i risultati attesi.
- Usare un ramo per issue a partire da `origin/main`: `feat/tl-01-home-bilingue`, `fix/tl-xx-descrizione` o `chore/tl-ci-qualita`. Aprire un PR verso `main`. Mai usare push diretti, force push, merge o chiusure manuali senza autorizzazione.
- Nel PR indicare perimetro, requisito, test ed eventuali limiti. Se il PR completa l'issue, usare `Closes #N`. Se la copre in parte, usare `Refs #N`. Spuntare soltanto verifiche eseguite.
- Mantenere HTML, CSS e JavaScript statici, percorsi relativi e parità IT/EN. Non introdurre dipendenze, tracker o script esterni senza conferma.
- Eseguire `node --check fleet.js`, `node --check site.js`, `node scripts/check-site.mjs` e `npm test`, poi i casi TCS della scheda. Segnalare misure e test non eseguiti.
- Conservare i dati verificati. Non includere credenziali, dati di clienti o documenti di viaggio. Usare [SECURITY](SECURITY.md) per vulnerabilità e dati sensibili. Non attivare il rilascio pubblico senza la relativa approvazione.
