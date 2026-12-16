# TaxiLux — istruzioni del repository

Regole per chi lavora nel repository con un agente. Sono regole, non un riassunto della documentazione.

## 1. Stack e versioni

- HTML, CSS e JavaScript statici, senza build e senza dipendenze npm. Node.js 24 (versione in `.nvmrc`) e Deno 2 servono solo per controlli e test.
- GSAP 3.15.1 è copiato in `vendor/gsap/`: il nucleo e il plugin ScrollTrigger (TL-20), della stessa versione. Non si modificano i file e non si caricano versioni da CDN. Motion non si usa (decisione del PM del 16/12/2026).
- `sky.js` scrive a mano gli shader in WGSL (WebGPU) e in GLSL ES 3.0 (WebGL2), senza librerie: le costanti dei due shader devono restare uguali (`tests/sky.test.mjs`).
- Rapier 2D 0.21.0 (`@dimforge/rapier2d-compat`, Apache 2.0) è copiato in `vendor/rapier/` e si carica solo con `import()` da `trunk.js`, mai con un tag `<script>`.
- Non fidarti della memoria su versioni e API: leggi `package.json`, `.nvmrc`, `vendor/gsap/README.md` e la documentazione della versione indicata.

## 2. Cosa leggere

- Prima di modificare: [README](README.md), [CONTRIBUTING](CONTRIBUTING.md) e la scheda nella [mappa](docs/MAPPA_CARD.md).
- Il [RAD](docs/RAD.md) governa i contenuti, l'[SDD](docs/SDD.md) e il [DPD](docs/DPD.md) i moduli, il [TCS](docs/test/TCS.md) i risultati attesi. I nomi di moduli, funzioni e sezioni vengono da questi documenti: non inventarne di nuovi.

## 3. Rami e PR

- Un'issue, un ramo da `origin/main` aggiornato, un PR verso `main`: `feat/tl-11-richiesta-tre-passi`, `fix/tl-xx-descrizione`, `docs/tl-xx-descrizione`, `chore/tl-xx-descrizione`.
- Mai push diretti su `main`, force push, riscrittura della storia, merge o chiusure senza autorizzazione esplicita.
- Nel PR: perimetro, requisito, documenti usati, test e limiti. `Closes #N` se la scheda è completa, `Refs #N` se è parziale. Spunta solo le verifiche eseguite.

## 4. Piano prima del codice

Proponi l'elenco di file e funzioni da toccare e attendi «approvato, procedi». Senza approvazione non si scrive codice.

## 5. Limiti

- Parità IT/EN, percorsi relativi, funzionamento senza JavaScript per i contenuti essenziali.
- Nessuna dipendenza, tracker o script esterno senza conferma del Project Manager.
- Documenti aggiornati nello stesso PR del codice.

## 6. Verifiche

Esegui solo i comandi del progetto: `npm run check`, `npm test`, `deno test --allow-read tests/`, poi i casi TCS della scheda. Nel PR indica cosa non hai potuto verificare (browser, lettori di schermo, sito pubblico, misure).

## 7. Dati e segreti

Conserva i dati verificati. Non includere credenziali, chiavi, `.env`, dati di clienti o documenti di viaggio. Per vulnerabilità e dati sensibili usa [SECURITY](SECURITY.md). Non inviare richieste reali come prova.

## 8. Quando fermarsi

Se due documenti sono in contrasto, se manca un'informazione o se un test esistente sembra sbagliato, fermati e chiedi. Non inventare dati, nomi o risultati.
