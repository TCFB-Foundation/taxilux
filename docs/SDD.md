# SDD · Architettura

## 1. Introduzione

Il disegno traduce il [RAD](RAD.md) in una struttura implementabile senza aggiungere una piattaforma di prenotazione. Obiettivi: indipendenza del catalogo dalla rete, coerenza IT/EN, carico iniziale contenuto e manutenzione senza compilazione obbligatoria.

| Scelta | Beneficio | Costo e mitigazione |
|---|---|---|
| Due URL HTML statici | Contenuto leggibile senza JS e lingua identificabile dal browser. | Possibile disallineamento. Dati del catalogo condivisi e test di parità dei contenuti. |
| Canali esterni | L'operatore usa strumenti già scelti. | L'app può mancare sul dispositivo. Rendere raggiungibili sempre gli altri canali. |
| Foto locali o con fallback | Primo schermo più prevedibile e catalogo fruibile. | Gestione delle autorizzazioni e del peso. Tracciare le fonti e fissare dimensioni. |

Glossario: **DOM** modello dei nodi HTML nel browser, **HTTPS** trasporto protetto, **Facade/Proxy/Adapter** contratti nel [DPD](DPD.md). Struttura di riferimento: copia locale FantaD `SDD (6).docx`.

## 2. Architettura corrente

La pagina principale contiene contenuti italiani, appoggia i controlli in `site.js`, carica i dati da `fleet.js` e condivide gli stili in `style.css`. Il flusso di conferma non appartiene al browser.

## 3. Architettura proposta

La base esistente usa HTML, CSS e JavaScript statici. La prima iterazione mantiene questo stack e gli URL relativi per funzionare anche da una sottocartella dell’host.

| File | Responsabilità proposta |
|---|---|
| `index.html`, `en/index.html` | Pagine con contenuti leggibili senza JavaScript, navigazione per lingua, servizi e condizioni. |
| `style.css` | Stili condivisi, griglie, focus e regole per movimento ridotto. |
| `fleet.js` | Dati dei 29 modelli, fonti visive e in seguito capienze documentate. |
| `site.js` | Filtri, etichette delle schede, collegamenti di richiesta, immagini di riserva. |

La lingua della pagina governa le etichette e il messaggio preparato. La prenotazione resta esterna al sito. Le informazioni inserite in eventuali controlli locali servono a comporre la richiesta e non vengono salvate in un database. Nessun segreto o dato di pagamento entra nel repository.

### 3.1 Decomposizione e confini

| Sottosistema | Fornisce | Dipendenze |
|---|---|---|
| Presentazione | Home, servizi, condizioni, contatti e cambio lingua. | HTML IT/EN e CSS. |
| Catalogo | Categoria, modello, capacità di riferimento, riserve visuali. | Dati flotta e proxy immagine. |
| Richiesta | Messaggio localizzato, destinatario fisso, apertura intenzionale del canale. | Facade e Adapter del DPD. |
| Asset e distribuzione | Logo e media, URL relativi, anteprima e disponibilità HTTPS. | Host statico e fonti autorizzate. |

### 3.2 Mappatura hardware/software e deployment

Il browser del cliente esegue il codice e carica le risorse dall'host statico. I canali terzi operano solo quando richiesti dal visitatore. Il sito non dispone di servizi server né di un database. Il [diagramma DD-TL-01](diagrams/README.md) distingue host, browser, fonti media e operatore.

## 4. Gestione dei dati persistenti

Versionare esclusivamente dati editoriali e fonti. I prezzi usano centesimi interi nel modello, con formattazione per lingua. Una configurazione flotta con capienza incerta è distinta da un valore documentato. Non memorizzare nel browser riferimenti a viaggi, email o numeri dei clienti. L'operatore gestisce i contatti fuori dall'applicazione.

## 5. Errori, packaging e riferimenti

I guasti di una foto non incidono su tariffe e link. Un problema di sintassi deve fallire la verifica prima del rilascio. Entrambi gli URL devono funzionare da percorso di progetto. Vedi [test](test/TP.md), [traceability](MATRICE_TRACCIABILITA.md) e [design](DESIGN.md).

Usare asset autorizzati con dimensioni previste nel layout. Per la prossima iterazione valutare un’immagine principale servita insieme al sito, con fallback leggibile e risorse del catalogo caricate quando servono. La scelta dell’host di produzione è registrata in [DECISIONI](DECISIONI.md).
