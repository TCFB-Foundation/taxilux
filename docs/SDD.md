# SDD · Architettura

| Campo | Valore |
|---|---|
| Riferimento | TL-SDD-ver1.21.1 |
| Documento | System Design Document |
| Progetto | TaxiLux Torino |
| Versione | 1.21.1 |
| Data | 15/12/2026 |
| Destinatario | Referente TaxiLux |
| Presentato da | Denis7Kom (DK) |
| Approvato da | Taxilux Torino (TT) |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| 15/12/2026 | 1.0.0 | Versione precedente senza intestazione. | Denis7Kom (DK) |
| 15/12/2026 | 1.1.0 | Intestazione, Revision History, team e Sommario secondo lo standard di documento (TL-D2). | Denis7Kom (DK) |
| 15/12/2026 | 1.2.0 | Struttura completa secondo lo standard (TL-D3), mockup, dati e team aggiornato. | Denis7Kom (DK) |
| 15/12/2026 | 1.2.1 | Dichiarata l'assenza del diagramma ER (TL-D4). | Denis7Kom (DK) |
| 15/12/2026 | 1.2.2 | Ruolo di DK aggiornato secondo il Team Contract firmato. | Denis7Kom (DK) |
| 16/12/2026 | 1.3.0 | Richiesta in tre passi e Facade con meta e prezzo (TL-11). | Denis7Kom (DK) |
| 16/12/2026 | 1.4.0 | Moduli e ordine degli script con il movimento (TL-12). | Denis7Kom (DK) |
| 16/12/2026 | 1.4.1 | Esecuzione senza barra delle classi; rimando a SD-TL-06 (TL-13). | Denis7Kom (DK) |
| 16/12/2026 | 1.4.2 | Animazioni in risposta alle azioni (TL-14). | Denis7Kom (DK) |
| 16/12/2026 | 1.4.3 | Pulsante «Riduci movimento» (TL-15). | Denis7Kom (DK) |
| 16/12/2026 | 1.4.4 | Interruttore «Animazioni» (TL-16). | Denis7Kom (DK) |
| 16/12/2026 | 1.5.0 | Nastro della flotta (TL-17). | Denis7Kom (DK) |
| 16/12/2026 | 1.5.1 | Luce del cursore (TL-18). | Denis7Kom (DK) |
| 16/12/2026 | 1.5.2 | Racconto a scorrimento (TL-20). | Denis7Kom (DK) |
| 16/12/2026 | 1.6.0 | Ordine degli script e cielo su GPU (TL-20, TL-21). | Denis7Kom (DK) |
| 16/12/2026 | 1.7.0 | Bagagliaio con Rapier (TL-22). | Denis7Kom (DK) |
| 16/12/2026 | 1.7.1 | Classi e passeggeri in fleet.js (TL-24). | Denis7Kom (DK) |
| 16/12/2026 | 1.7.2 | Ingressi di sezione (TL-26). | Denis7Kom (DK) |
| 16/12/2026 | 1.7.3 | TL-34: 28 elementi e mixedOrder. | Denis7Kom (DK) |
| 16/12/2026 | 1.8.0 | Sottosistema Tariffe (`pricing.js`, TL-35). | Denis7Kom (DK) |
| 16/12/2026 | 1.8.1 | Catalogo senza conteggio, seconda foto (TL-40). | Denis7Kom (DK) |
| 16/12/2026 | 1.9.0 | Sottosistema «App installabile» (TL-42). | Denis7Kom (DK) |
| 21/12/2026 | 1.9.1 | FleetVehicle: `photos`, `focus`, `zoom`; `premiumClasses` (TL-47). | Denis7Kom (DK) |
| 22/12/2026 | 1.10.0 | `requestFlow`: azioni `start` e `setDetails`, stato con modello, data, orario e passeggeri; pannello `<dialog>` (TL-49). | Denis7Kom (DK) |
| 22/12/2026 | 1.11.0 | App installabile: riquadro di installazione, avviso senza rete, scorciatoie e schermate (TL-50). | Denis7Kom (DK) |
| 22/12/2026 | 1.12.0 | Trascinamento del nastro e catalogo di 26 modelli (TL-51). | Denis7Kom (DK) |
| 22/12/2026 | 1.13.0 | Catalogo di 35 modelli e `mixedOrder` con classi numerose (TL-52). | Denis7Kom (DK) |
| 22/12/2026 | 1.14.0 | `classMax` e catalogo di 34 modelli (TL-53). | Denis7Kom (DK) |
| 22/12/2026 | 1.15.0 | Pagine `politica.html` e `en/policy.html`; azione `start` con meta e classe (TL-54). | Denis7Kom (DK) |
| 22/12/2026 | 1.16.0 | Finestra «Dettagli» e campi `luggage`, `use`, `electric`, `awd` del catalogo (TL-55). | Denis7Kom (DK) |
| 22/12/2026 | 1.17.0 | `sw.js`: cache `taxilux-photos-v1` e attesa di 3 secondi (TL-56). | Denis7Kom (DK) |
| 22/12/2026 | 1.18.0 | Barra, menu e testi apribili del telefono (TL-57). | Denis7Kom (DK) |
| 22/12/2026 | 1.19.0 | Foto d’apertura caricata per prima sul telefono (TL-58). | Denis7Kom (DK) |
| 22/12/2026 | 1.20.0 | `badgeSymbol`: simboli dei contrassegni (TL-60). | Denis7Kom (DK) |
| 22/12/2026 | 1.21.0 | `car-spec` e `badgeSymbol` con icone a linee (TL-61). | Denis7Kom (DK) |
| 22/12/2026 | 1.21.1 | `sw.js` chiede conferma alla rete per ogni file (TL-62). | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Scrum Master, Sviluppatore | DK | GitHub: Denis7Kom |
| Taxilux Torino | Product Owner | TT | taxilux@gmail.com |
| GodFobos | Scrum Master, Sviluppatore, Revisore | GF | GitHub: GodFobos |
| OnImInI-Aizen | Sviluppatore | OA | GitHub: OnImInI-Aizen |

## Sommario

- [1. Introduzione](#1-introduzione)
  - [1.1 Obiettivo del sistema](#11-obiettivo-del-sistema)
  - [1.2 Design Goals](#12-design-goals)
  - [1.3 Trade-off](#13-trade-off)
  - [1.4 Definizioni, acronimi, abbreviazioni](#14-definizioni-acronimi-abbreviazioni)
  - [1.5 Riferimenti](#15-riferimenti)
  - [1.6 Panoramica](#16-panoramica)
- [2. Architettura software corrente](#2-architettura-software-corrente)
- [3. Architettura software proposta](#3-architettura-software-proposta)
  - [3.1 Panoramica e tecnologie](#31-panoramica-e-tecnologie)
  - [3.2 Decomposizione in sottosistemi](#32-decomposizione-in-sottosistemi)
  - [3.3 Mappatura hardware/software](#33-mappatura-hardwaresoftware)
  - [3.4 Controllo degli accessi e sicurezza](#34-controllo-degli-accessi-e-sicurezza)
  - [3.5 Flusso di controllo globale](#35-flusso-di-controllo-globale)
  - [3.6 Condizioni eccezionali](#36-condizioni-eccezionali)
- [4. Gestione dei dati persistenti](#4-gestione-dei-dati-persistenti)
- [5. Glossario](#5-glossario)

## 1. Introduzione

### 1.1 Obiettivo del sistema

Il disegno traduce il [RAD](RAD.md) in una struttura implementabile senza aggiungere una piattaforma di prenotazione. Il sito è statico: HTML, CSS e JavaScript serviti da un host, senza server applicativo né database.

### 1.2 Design Goals

| Priorità | ID | Descrizione | Categoria | Requisito di origine |
|---|---|---|---|---|
| Alta | DG-TL-01 | I dati del catalogo viaggiano con il sito e non dipendono da un servizio esterno. | Supportabilità | TL-NF04, TL-R06 |
| Alta | DG-TL-02 | Le due pagine IT/EN espongono gli stessi contenuti e le stesse tariffe. | Affidabilità | TL-R07, TL-R03 |
| Alta | DG-TL-03 | Il guasto di una foto o di un'app esterna non impedisce di leggere e contattare. | Affidabilità | TL-NF02 |
| Alta | DG-TL-04 | Nessun segreto, dato personale o dato di pagamento entra nel sito. | Dati e pubblicazione | TL-NF05 |
| Media | DG-TL-05 | Il layout è stabile da 320 px e il carico iniziale è contenuto. | Prestazioni | TL-NF03 |
| Media | DG-TL-06 | Il sito è usabile da tastiera e il movimento si spegne con un interruttore. | Usabilità | TL-NF01, TL-R08 |
| Media | DG-TL-07 | La manutenzione non richiede compilazione e il sito funziona da una sottocartella. | Supportabilità | TL-NF04 |

### 1.3 Trade-off

| Trade-off | Descrizione | Design goal |
|---|---|---|
| Due URL HTML statici | Il contenuto è leggibile senza JS e la lingua è identificabile dal browser. Costo: possibile disallineamento, mitigato dai dati del catalogo condivisi (`fleet.js`) e dai test di parità IT/EN. | DG-TL-02, DG-TL-07 |
| Canali esterni | L'operatore usa strumenti già scelti. Costo: l'app può mancare sul dispositivo, quindi gli altri canali restano sempre raggiungibili. | DG-TL-03 |
| Foto esterne con riserva | Il catalogo mostra foto delle fonti indicate. Costo: peso e disponibilità non controllati, mitigati da dimensioni riservate e da una sola riserva per modello. Eccezione: la foto del primo schermo è locale (`assets/hero-s-class.jpg`). | DG-TL-03, DG-TL-05 |
| Prezzi nell'HTML | Le sei tariffe sono testo nelle due pagine, senza un modello dati. Costo: modifica manuale in due file, mitigata dal test che confronta le cifre con l'elenco del RAD. | DG-TL-02 |

### 1.4 Definizioni, acronimi, abbreviazioni

**DOM** è il modello dei nodi HTML nel browser. **HTTPS** è il trasporto protetto. **Facade**, **Proxy** e **Adapter** sono i contratti descritti nel [DPD](DPD.md). **COTS** sono componenti commerciali già pronti (browser, host statico, app di contatto). **Three tier** è la divisione in interfaccia, applicazione e persistenza; qui solo il primo strato è realizzato.

### 1.5 Riferimenti

[RAD](RAD.md), [DPD](DPD.md), [DESIGN](DESIGN.md), [TP](test/TP.md), [TCS](test/TCS.md), [Matrice](MATRICE_TRACCIABILITA.md), [Diagrammi](diagrams/README.md), [DECISIONI](DECISIONI.md), [RELEASE](RELEASE.md).

### 1.6 Panoramica

La sezione 2 descrive l'architettura del sito esistente. La sezione 3 descrive sottosistemi, deployment, controllo degli accessi, flusso di controllo e condizioni eccezionali. La sezione 4 descrive i dati. La sezione 5 è il glossario.

## 2. Architettura software corrente

Ogni pagina contiene i contenuti statici (`index.html` in italiano, `en/index.html` in inglese) e carica, nell'ordine e con `defer`, `fleet.js` (dati), `pricing.js` (tariffe, TL-35), `booking.js` (collegamenti di contatto), `images.js` (montaggio delle foto), `request-flow.js` (passi della richiesta, funzione pura), `vendor/gsap/gsap.min.js`, `vendor/gsap/ScrollTrigger.min.js` (TL-20), `motion.js` (movimento, TL-12), `sky.js` (cielo su GPU, TL-21), `trunk.js` (bagagliaio con la fisica, TL-22) e `site.js` (interfaccia). `trunk.js` carica `vendor/rapier/rapier2d-compat.mjs` con `import()` solo quando la sezione è vicina. Gli stili sono in `style.css`. Il flusso di conferma non appartiene al browser.

## 3. Architettura software proposta

### 3.1 Panoramica e tecnologie

Il sito resta a un solo strato di interfaccia: lo strato applicativo è il codice JavaScript eseguito nel browser e lo strato di persistenza non esiste (i dati sono file versionati).

| Tecnologia | Uso | Motivo |
|---|---|---|
| HTML, CSS, JavaScript senza framework | Pagine, stili, comportamento | Mantiene il sito leggibile senza compilazione (DG-TL-07). |
| Percorsi relativi | Risorse e link tra le due pagine | Il sito funziona da una sottocartella dell'host (DG-TL-07). |
| Node.js (script e test) | `scripts/*.mjs`, `npm test` con `node:test` | Controlli in locale e in CI senza dipendenze. Non è eseguito dal visitatore. |
| GitHub Actions | CI: sintassi, controlli, test, pacchetto di anteprima | Il problema di sintassi fallisce prima del rilascio. |

### 3.2 Decomposizione in sottosistemi

| Sottosistema | Fornisce | File | Casi d'uso |
|---|---|---|---|
| Presentazione | Home, servizi, condizioni, contatti, cambio lingua, politica aziendale su una pagina propria senza moduli JavaScript (TL-54), stili e interruttore «Animazioni»; sul telefono barra `.quick-bar`, menu `#menu` e testi `.more` apribili (TL-57). | `index.html`, `en/index.html`, `politica.html`, `en/policy.html`, `style.css` | UC-TL-03, UC-TL-04 |
| Catalogo | Categoria, modello, capacità di riferimento, bagagli, contrassegni, foto (con riserva e, per L7 e L9, seconda foto), filtri e finestra «Dettagli» (`openDetails`, TL-55). | `fleet.js`, `site.js` | UC-TL-02 |
| Richiesta | Messaggio localizzato, destinatario fisso, apertura intenzionale del canale (Facade e Adapter). | `booking.js`, collegamenti in `site.js` | UC-TL-01 |
| Tariffe | Unica fonte di tariffe base, coefficienti di classe, minimo, acconto, calcolo in centesimi, divisione acconto/saldo e formato degli importi; nessun accesso al DOM (TL-35). Funzioni: `calculateFare`, `getClassMultiplier`, `getMinimumFare`, `calculatePaymentSplit`, `formatFare`, `getRouteFare`, `availableClasses`, `getFromFare`. | `pricing.js` | UC-TL-01, UC-TL-04 |
| Foto | Montaggio con una riserva e stato finale nascosto (Proxy). | `images.js` | UC-TL-02 |
| Richiesta in tre passi | Meta → Auto → Invio: `next(state, action)` puro, lo stato tiene `open`, meta (id), classe, modello, data (`AAAA-MM-GG`), orario (`HH:MM`) e passeggeri; il prezzo si ricalcola da `pricing.js` (TL-35). Azioni: `start` (apre, con o senza modello), `chooseDestination`, `chooseClass`, `setDetails`, `back`, `reset` (TL-49). Il pannello è un `<dialog>`: modale sotto 900 px e dalle schede, accanto alla mappa altrimenti; compare solo con JavaScript e compone i collegamenti con la Facade. | `request-flow.js`, `site.js` | UC-TL-01, UC-TL-04 |
| Movimento | Un solo momento d'apertura (linee e fermate, ≤ 3 s), nastro della flotta continuo con pausa (`setupMarquee`, TL-17), luce del cursore (`setupCursorGlow`, TL-18), trascinamento con il mouse in `setupMarquee` (TL-51), racconto a scorrimento e ingressi di autisti, servizi e inclusi (`setupScrollStory` con GSAP ScrollTrigger, TL-20, TL-26), cielo della prima schermata (`setupSky` in `sky.js`: WebGPU con WGSL, riserva WebGL2 con GLSL, TL-21), bagagliaio con la fisica (`setupTrunk` in `trunk.js` con Rapier 2D, TL-22) e risposte alle azioni ≤ 1,2 s: linea evidenziata, taxi, tabellone a palette, biglietto, aereo, filtro. Stato finale immediato con l'interruttore «Animazioni» spento o senza GSAP; la preferenza di sistema non si applica da sola. | `motion.js`, `vendor/gsap/`, collegamenti in `site.js` | UC-TL-01, UC-TL-03 |
| App installabile | Manifest IT ed EN con icone; service worker unico nella radice: cache iniziale dei file del sito, rete prima e cache come riserva, con attesa massima di 3 secondi; ogni file è richiesto con `cache: "no-cache"`, così la copia di 10 minuti del browser non copre una pubblicazione nuova (TL-62); foto di Wikimedia in `taxilux-photos-v1`, prima la copia (TL-56); altri siti esclusi; registrazione in `site.js` (TL-42). Riquadro `#app` con l'evento `beforeinstallprompt` o i passi per iOS, avviso `.offline-note` con gli eventi `online` e `offline`, scorciatoia `#request` che apre la richiesta, schermate del manifest fuori dalla cache (TL-50). | `manifest.webmanifest`, `en/manifest.webmanifest`, `sw.js`, `assets/icons/`, `assets/screenshots/`, `site.js` | UC-TL-05 |
| Asset e distribuzione | Logo e media, pacchetto di anteprima, controlli. | `assets/`, `logo-torino-*.svg`, `favicon.svg`, `scripts/`, `.github/workflows/ci.yml` | tutti |

Ogni caso d'uso è associato a un sottosistema nella tabella sopra e ogni oggetto del RAD (3.4.3) in quella seguente.

| Oggetto del RAD | Sottosistema |
|---|---|
| PaginaBoundary | Presentazione |
| SchedaVeicoloBoundary, FiltroClasseBoundary, FleetVehicle | Catalogo |
| BookingFacade, ChannelAdapter, BookingRequest | Richiesta |
| FotoProxy | Foto |
| RouteFare | Tariffe (`pricing.js`; le pagine ripetono il prezzo «da» per chi non ha JavaScript, controllato da `scripts/check-site.mjs`) |

#### 3.2.1 Diagramma dei sottosistemi

Vedi [DD-TL-01](diagrams/DD-TL-01.md).

#### 3.2.2 Diagramma architetturale

Vedi [DD-TL-01](diagrams/DD-TL-01.md). Lo schema non ha uno strato Service o DAO: nel codice non esistono.

### 3.3 Mappatura hardware/software

Il browser del cliente esegue il codice e carica le risorse dall'host statico. Le foto dei modelli sono caricate dalle sorgenti indicate in `fleet.js`. I canali terzi (app di telefono, WhatsApp, email) operano solo quando il visitatore attiva un collegamento. Il sito non dispone di servizi server né di un database. L'host di produzione e il piano sono in [DECISIONI](DECISIONI.md).

| COTS | Ruolo |
|---|---|
| Browser (desktop, mobile) | Esegue HTML, CSS e JavaScript. |
| Host statico | Serve i file via HTTPS. |
| Sorgenti delle foto | Servono le immagini del catalogo. |
| App telefono, WhatsApp, email | Ricevono il collegamento e trasmettono la richiesta all'operatore. |

#### 3.3.1 Deployment Diagram

Vedi [DD-TL-01](diagrams/DD-TL-01.md).

### 3.4 Controllo degli accessi e sicurezza

| Attore | Oggetto | Accesso |
|---|---|---|
| Visitatore (anonimo) | Pagine, catalogo, collegamenti di contatto | Lettura. Nessun login. |
| Operatore | Conferma e prenotazione | Fuori dal sito: canali di contatto. |
| Mantenitore | Repository e rilascio | Modifiche tramite issue, ramo e PR con CI; il rilascio pubblico richiede approvazione. |

Regole:

- Nessun dato del visitatore è inserito dal sito né memorizzato nel browser: il messaggio è composto con testo fisso e, al massimo, il nome del modello o la partenza "Aeroporto di Torino".
- I valori che entrano nei collegamenti sono codificati con `encodeURIComponent`; un canale sconosciuto non produce collegamento.
- Telefono ed email sono costanti in `booking.js`. Nessun segreto, chiave o dato di pagamento è nel repository ([SECURITY](../SECURITY.md)).
- Le pagine dichiarano `noindex` finché la pubblicazione non è approvata.
- I controlli lato client non sono una misura di sicurezza: non esiste un server su cui duplicarli perché il sito non accetta dati.

### 3.5 Flusso di controllo globale

Il flusso è guidato dagli eventi del visitatore.

1. **Avvio.** Il browser carica la pagina e, con `defer`, gli undici script nell'ordine `fleet.js`, `pricing.js`, `booking.js`, `images.js`, `request-flow.js`, `vendor/gsap/gsap.min.js`, `vendor/gsap/ScrollTrigger.min.js`, `motion.js`, `sky.js`, `trunk.js`, `site.js`.
2. **Inizializzazione.** `site.js` costruisce le schede dal modello `fleet`, crea i pulsanti di classe, monta la foto del primo schermo e riscrive i collegamenti di contatto con la lingua della pagina.
3. **Esecuzione.** Un clic su un filtro aggiorna la visibilità delle schede; le schede visibili compaiono con una breve transizione (TL-12). Una fermata della mappa apre la richiesta in tre passi ([SD-TL-06](diagrams/SD-TL-06.md)). Un clic su un collegamento di contatto apre l'app esterna.
4. **Arresto.** Nessun processo da fermare: chiudere la pagina termina il codice.

### 3.6 Condizioni eccezionali

| Condizione | Comportamento |
|---|---|
| Foto del catalogo non caricata | `images.js` prova la sorgente alternativa una sola volta, poi nasconde la foto. Nome, capienza e collegamento restano. |
| Foto del primo schermo non caricata | La foto è nascosta; il testo resta leggibile. |
| JavaScript disattivato | Compare "Attiva JavaScript per consultare i modelli della flotta." Servizi, tariffe, esigenze e contatti restano leggibili. |
| App di contatto assente | I numeri e l'email sono scritti nella pagina; gli altri canali restano utilizzabili. |
| Canale sconosciuto | `bookingLinks.build` restituisce `null`. |
| Lingua sconosciuta | Il messaggio usa l'italiano. |
| Errore di sintassi | `node --check` e `npm test` falliscono in CI prima del pacchetto. |

## 4. Gestione dei dati persistenti

Il diagramma ER non è presente: il sito non ha database e i dati sono file versionati.

Si versionano soltanto dati editoriali e fonti. Il sito non memorizza dati del visitatore: niente cookie, database o riferimenti a viaggi, email o numeri dei clienti. L'operatore gestisce i contatti fuori dall'applicazione.

**FleetVehicle** (`fleet.js`, array `fleet`, 34 elementi; `mixedOrder(list, random)` dà l'ordine di «Tutti», TL-34, con le classi di `premiumClasses` in testa, TL-47, e al massimo due modelli di fila della stessa classe, TL-52). `*` indica un attributo facoltativo.

| Attributo | Tipo |
|---|---|
| name | String |
| category | String: `first`, `business`, `comfort`, `lounge`, `special` (classi in `vehicleClasses`, TL-24) |
| passengers | Array `[min, max]`: passeggeri ammessi dalla classe per quel veicolo |
| image | URL |
| page | URL (pagina della fonte) |
| referenceSeats* | Integer (posti inclusa guida; assente per 3 modelli) |
| wheelchairAvailable* | Boolean (solo Crafter e Sprinter) |
| luggage | Array `[grandi, a mano]`: bagagli stimati con tutti i posti occupati (TL-55, [FLOTTA](FLOTTA.md)) |
| use | String: chiave di `vehicleUses`, la frase sull’uso consigliato in IT ed EN (TL-55) |
| electric*, awd* | Boolean: solo se vale per tutte le versioni del modello (TL-55) |
| alternate* | Oggetto `{image, page}`: foto di riserva |
| photos | Array di due oggetti `{image, page, focus*, zoom*}`: foto che si alternano con `image`; vuoto se il modello ha una sola foto (TL-47) |
| focus* | String `x% y%`: punto dell'inquadratura di `image` (TL-47) |
| zoom* | Number ≥ 1: ingrandimento di `image` (TL-47) |

**heroReference** (`fleet.js`): `page` e `image` (URL) della fonte della foto del primo schermo.

**Messaggi di contatto** (`booking.js`): costanti `phone` (cifre), `email` e testi `it` e `en` con oggetto, saluto e sei campi.

**RouteFare**: non è un dato strutturato. Le sei tariffe sono testo nelle due pagine, con importi arrotondati all'euro come nel RAD (TL-R03). Il test confronta le cifre di entrambe le pagine con l'elenco del RAD.

## 5. Glossario

**Boundary** è il punto di contatto con l'utente. **Control** coordina un'operazione. **Entity** è un dato del dominio. **Fallback** è la risorsa di riserva usata quando la prima non è disponibile. **Pacchetto di anteprima** è l'insieme dei file pubblicabili prodotto dalla CI. **Rilascio** è la pubblicazione al pubblico, che richiede approvazione.
