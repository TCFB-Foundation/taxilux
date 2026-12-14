# SDD · Architettura

La base esistente usa HTML, CSS e JavaScript statici. La prima iterazione mantiene questo stack e gli URL relativi per funzionare anche da una sottocartella dell’host.

| File | Responsabilità proposta |
|---|---|
| `index.html`, `en/index.html` | Pagine con contenuti leggibili senza JavaScript, navigazione per lingua, servizi e condizioni. |
| `style.css` | Stili condivisi, griglie, focus e regole per movimento ridotto. |
| `fleet.js` | Dati dei 29 modelli, fonti visive e in seguito capienze documentate. |
| `site.js` | Filtri, etichette delle schede, collegamenti di richiesta, immagini di riserva. |

La lingua della pagina governa le etichette e il messaggio preparato. La prenotazione resta esterna al sito. Le informazioni inserite in eventuali controlli locali servono a comporre la richiesta e non vengono salvate in un database. Nessun segreto o dato di pagamento entra nel repository.

Usare asset autorizzati con dimensioni previste nel layout. Per la prossima iterazione valutare un’immagine principale servita insieme al sito, con fallback leggibile e risorse del catalogo caricate quando servono. La scelta dell’host di produzione è registrata in [DECISIONI](DECISIONI.md).
