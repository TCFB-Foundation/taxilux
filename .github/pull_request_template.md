## Scheda

<!-- ID e titolo, es. TL-11 · Richiesta in tre passi. Closes #N se la scheda è completa, altrimenti Refs #N. -->

## Problema e risultato

<!-- Cosa cambia per visitatori o manutentori. Requisiti del RAD (TL-Rnn, TL-NFnn). -->

## Documenti usati come specifica

<!-- RAD, SDD, DPD, TCS, Figma… con sezione. -->

## File modificati

<!-- Elenco dei file e motivo di ciascuna modifica. Documenti aggiornati con versione. -->

## Casi e frame coperti

<!-- TC-TL-nn e frame del TP §11; test automatici aggiunti o modificati. -->

## Agente e tentativi

<!-- Se è stato usato un agente: piano approvato, tentativi falliti, punti in cui si è fermato. -->

## Limiti e verifiche non eseguite

<!-- Browser, lettori di schermo, sito pubblico, misure: cosa non è stato verificato. -->

## Checklist dell'autore

- [ ] Piano approvato prima del codice («approvato, procedi»)
- [ ] Un ramo da `main` aggiornato per questa sola scheda
- [ ] Nomi da RAD, SDD e DPD; nessun nome inventato
- [ ] `npm run check` superato
- [ ] `npm test` superato
- [ ] `deno test --allow-read tests/` superato
- [ ] Casi TCS applicabili eseguiti o limiti documentati
- [ ] Parità IT/EN: stessi ID, sezioni, importi
- [ ] Per modifiche visive: catture desktop e telefono, focus, pulsante «Riduci movimento»
- [ ] Nessuna dipendenza, tracker o script esterno senza conferma del Project Manager
- [ ] Nessun segreto, `.env` o dato personale
- [ ] Documenti aggiornati nello stesso PR, con Revision History

## Checklist del revisore

- [ ] Perimetro conforme alla scheda: solo i file previsti
- [ ] Esiti attesi presi dai documenti, non dal codice
- [ ] Un test per ogni frame dichiarato
- [ ] CI verde
- [ ] Evidenze e limiti verificati
- [ ] Testi IT/EN e documenti coerenti
