# Preparazione e verifica del rilascio

| Campo | Valore |
|---|---|
| Riferimento | TL-REL-ver1.3.0 |
| Documento | Preparazione e verifica del rilascio |
| Progetto | TaxiLux Torino |
| Versione | 1.3.0 |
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
| 15/12/2026 | 1.2.0 | Sito pubblico: host, indirizzo, pubblicazione automatica e collaudo (TL-07). | Denis7Kom (DK) |
| 15/12/2026 | 1.2.1 | Ruolo di DK aggiornato secondo il Team Contract firmato. | Denis7Kom (DK) |
| 17/12/2026 | 1.3.0 | Pacchetto con manifest, service worker e icone; limite sulla PWA (TL-46). | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Scrum Master, Sviluppatore | DK | GitHub: Denis7Kom |
| Taxilux Torino | Product Owner | TT | taxilux@gmail.com |
| GodFobos | Scrum Master, Sviluppatore, Revisore | GF | GitHub: GodFobos |
| OnImInI-Aizen | Sviluppatore | OA | GitHub: OnImInI-Aizen |

## Sommario

- [Pacchetto di anteprima](#pacchetto-di-anteprima)
- [Prerequisiti e collaudo](#prerequisiti-e-collaudo)
- [Sito pubblico](#sito-pubblico)
- [Ripristino](#ripristino)

## Pacchetto di anteprima

Il job Site quality crea un artefatto `taxilux-preview` dopo i controlli. Include le due pagine, il catalogo, script, CSS e asset selezionati. I documenti interni e le configurazioni GitHub restano fuori dal pacchetto. Il workflow prepara un'anteprima scaricabile e non modifica il sito attivo. Dal TL-42 il pacchetto comprende anche `manifest.webmanifest`, `en/manifest.webmanifest`, `sw.js` e le icone in `assets/icons/`: 44 file in tutto. L'elenco `PRECACHE` di `sw.js` deve coincidere con i file del pacchetto (lo verifica `tests/pwa.test.mjs`); le regole per cambiarlo sono nel [manuale di manutenzione](manuali/MM.md).

La foto di apertura è inclusa come `assets/hero-s-class.jpg` e caricata dall'host del sito in entrambe le lingue. La fotografia è registrata in `fleet.js`. Le immagini del catalogo mantengono le proprie sorgenti e riserve.

Con Node 24, eseguire `node scripts/package-site.mjs <directory-nuova>`. Il comando rifiuta una directory già esistente e controlla che gli asset previsti siano presenti. Servire la directory via HTTP in locale o in un ambiente di anteprima autorizzato. Aprire `/` e `/en/` sotto lo stesso percorso di progetto.

## Prerequisiti e collaudo

Prima di pubblicare l'incremento, verificare disponibilità e idoneità dell'host per il servizio TaxiLux. Riesaminare identità del fornitore e contenuti sui conducenti, secondo il [registro decisioni](DECISIONI.md). In anteprima eseguire il [TP](test/TP.md), incluse foto e prestazioni. Per il collaudo pubblico aprire l'URL HTTPS senza autenticazione, provare cambio lingua, link e media. Non inviare richieste reali come test. Registrare revisione, URL, orario e risultati nel [Test Report](test/TEST_REPORT.md).

## Sito pubblico

| Voce | Valore |
|---|---|
| Host | GitHub Pages, servito dal ramo `main` del repository pubblico `TCFB-Foundation/taxilux` |
| Indirizzo | https://tcfb-foundation.github.io/taxilux/ (IT) e https://tcfb-foundation.github.io/taxilux/en/ (EN); nessun dominio proprio |
| Pubblicazione | Automatica a ogni merge su `main`, decisa dal Project Manager il 15/12/2026 (PIPELINE, P03). Per questo un PR entra in `main` solo con CI verde e revisione |
| Collaudo | Dopo ogni pubblicazione: TC-TL-02, TC-TL-11 e TC-TL-14 sull'indirizzo pubblico, esito nel [Test Report](test/TEST_REPORT.md) |
| Limite noto | Installazione come app e uso senza rete (TC-TL-40) provati solo in locale in Chromium: sul sito pubblico e su dispositivi reali non sono stati provati |

## Ripristino

Se il collaudo fallisce, aprire un'issue con evidenza e individuare l'ultima versione verificata. Usare il meccanismo di rollback dell'host o una modifica revisionata su GitHub. Ripetere i test sul risultato pubblico e aggiornare il report.
