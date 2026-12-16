# Contribuire a TaxiLux

Grazie per il contributo. Per struttura, avvio e verifiche vedi il [README](README.md); per lavorare con un agente vedi [AGENTS](AGENTS.md).

## Flusso di lavoro

1. Il Project Manager apre l'issue dal modello «Scheda di lavoro», con requisito del RAD, documenti di riferimento, perimetro e casi TCS.
2. Aggiorna `main` e crea un ramo per l'issue.
3. Proponi il piano (file e funzioni) e attendi «approvato, procedi».
4. Implementa, poi verifica a mano nel browser e con i comandi del progetto.
5. Apri il PR dal modello e chiedi la revisione.
6. Il Project Manager fa il merge con CI verde e revisione completata.

## Rami

Un ramo per issue, sempre da `main` aggiornato, mai da un altro ramo:

```sh
git switch main
git pull
git switch -c feat/tl-11-richiesta-tre-passi
```

Prefissi: `feat/` funzione, `fix/` difetto, `docs/` documenti, `chore/` repository e pipeline. Dopo il prefisso: ID della scheda e poche parole.

## Commit

Commit piccoli, uno per passo logico, con l'ID della scheda: `TL-11: passi della richiesta in request-flow.js`. Controlla `git status` prima di `git add` e non aggiungere file generati, segreti o dati personali.

## Prima della pull request

```sh
npm run check
npm test
deno test --allow-read tests/
```

Poi esegui i casi TCS della scheda. Per un cambiamento visivo servono catture a desktop e telefono, focus visibile e controllo con il pulsante «Riduci movimento».

## Pull request

- Titolo con l'ID: `TL-11 · Richiesta in tre passi dalla mappa`.
- Compila il modello: problema e risultato, documenti usati, file modificati, casi e frame coperti, limiti.
- Un PR per scheda, piccolo; `Closes #N` se completa la scheda, `Refs #N` se la copre in parte.
- Revisione di un'altra persona (revisore designato: GodFobos). L'autore non approva il proprio PR.

## Regole del codice

- Nomi di moduli, funzioni e sezioni dal RAD, dall'SDD e dal DPD.
- Parità IT/EN: stessi ID, stesse sezioni, stessi importi. Prezzi, condizioni e contatti cambiano in entrambe le lingue e nei documenti.
- Nessuna dipendenza, tracker o script esterno senza conferma del Project Manager. `vendor/` non si modifica.
- I test seguono il TCS: l'esito atteso viene dai documenti, non dal codice. Un test che fallisce si corregge nel codice; se il test è sbagliato, decide il Project Manager.
- Documenti aggiornati nello stesso PR, con versione e Revision History.
- Nessun segreto nel repository; segnalazioni riservate secondo [SECURITY](SECURITY.md).

## Segnalare un bug

Apri una [segnalazione di difetto](https://github.com/TCFB-Foundation/taxilux/issues/new/choose) con pagina, dispositivo, browser, lingua e passi per riprodurre il problema. Per barriere di accessibilità vedi [ACCESSIBILITY](ACCESSIBILITY.md). Non inserire dati personali o credenziali.
