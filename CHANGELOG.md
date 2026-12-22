# Changelog

Le modifiche significative sono registrate qui. Il sito non ha ancora numeri di versione: ogni merge su `main` viene pubblicato su GitHub Pages, quindi le voci di «Non rilasciato» sono già online. Per la cronologia precedente consultare la cronologia Git e i documenti di progetto.

## Non rilasciato

### Sito

- Fondamenta del redesign v2 «Segnaletica»: token di colore, caratteri Barlow locali, anello di focus, contrasti verificati (TL-09).
- Nuova home: mappa delle linee con le tariffe e tabellone su telefono, «Come si prenota», cartello «Inclusi», flotta a binario, «Prima di partire», cartello contatti (TL-10).
- Richiesta in tre passi (Meta → Auto → Invio) dalla mappa, con meta e prezzo già nel messaggio; nessun invio automatico (TL-11).
- Disegno unico delle linee della mappa con GSAP 3.15.1 locale e risposta breve al filtro della flotta; statico con «riduci movimento» (TL-12).
- Animazioni in risposta alle azioni: fermate che si accendono con la linea, linea evidenziata, taxi verso la meta, tabellone a palette, biglietto con timbro e matrice da strappare, aereo nascosto; la griglia delle fermate non copre più «Aeroporto di Torino» (TL-14).
- Pulsante «Riduci movimento» nella testata: spegne ogni animazione e il browser ricorda la scelta; la preferenza di sistema non si applica più da sola. Testata su due righe sotto 1100 px (TL-15).
- Il pulsante «Riduci movimento» diventa la levetta «Animazioni» nel menu: gialla accesa, grigia spenta, sul telefono senza testo visibile. Testata di nuovo su una riga da 961 px (TL-16).
- Le schede della flotta scorrono da sole come un nastro; si fermano con il mouse sopra e la scheda indicata si ingrandisce. Barra di scorrimento grigia tolta, frecce ‹ › accanto al conteggio (TL-17).
- Un alone giallo tenue segue il mouse sui dispositivi con puntatore preciso; spento con la levetta «Animazioni» (TL-18).
- Pagina più lunga: «Dall'atterraggio alla meta», «In numeri», «Torino e Milano» e «Domande frequenti», con i soli fatti già confermati (TL-19).
- Racconto a scorrimento con GSAP ScrollTrigger: «Dall'atterraggio alla meta» resta fissa e si compie con la rotella, le cifre contano, lo schema delle città si disegna (TL-20).
- Cielo notturno dietro la prima schermata, disegnato dalla scheda grafica con WebGPU o WebGL2; luci lontane in movimento e punto di fuga che segue il mouse (TL-21).
- In «Inclusi» un bagagliaio con la fisica (Rapier 2D): gli oggetti dei servizi cadono e si possono lanciare col mouse o toccare; «Scuoti» e «Ricomincia» da tastiera (TL-22).
- Lingua e animazioni diventano due cartelli stradali accanto al menu: «IT | EN» bianco e «Animazioni» giallo; sul telefono la testata torna su due righe anche a 320 px (TL-23).
- Cinque classi di servizio (First, Business, Comfort, Lounge, Special One) con capienza minima e massima su una riga; schede «targa» con «Richiedi» e WhatsApp; nastro a 70 px/s; tolti la nota sulle foto e il credito della foto d'apertura (TL-24).
- «Prima di partire» interattivo: scegli la meta e vedi acconto e saldo su una barra; condizioni apribili; modi di pagamento da scegliere; richiesta email con la meta (TL-25).
- Gli autisti arrivano come un timbro, i servizi cadono e rimbalzano, gli inclusi si accendono uno dopo l'altro (TL-26).
- Controllo di nessun testo sovrapposto a sette larghezze; corretto «dal 2011» a 320 px e lo scorrimento laterale causato dal timbro degli autisti (TL-27).
- Test: escaping completo dei selettori CSS in `design.test.mjs`, come per l'alert CodeQL #2 (TL-28).
- Il cartello IT/EN fa scorrere il riquadro bianco verso la lingua scelta; la pagina cambia con una dissolvenza nei browser che la supportano (TL-30).
- «Chiama» nella testata diventa giallo pieno con l'icona del telefono, squilla e pulsa ogni 4 s; sul telefono resta come pulsante rotondo invece di sparire (TL-31).
- Lo schema «Torino e Milano, giorno e notte» si compone in modo fluido: linea, fermate, rami, ramo tratteggiato e scritte in sequenza; anche le linee della mappa iniziale ora si disegnano gradualmente invece di comparire di colpo (TL-32).
- Nessuna barra di scorrimento orizzontale della pagina, anche quando un'animazione sporge per un istante e nei browser senza `overflow: clip` (TL-33).
- Catalogo: tolti Chevrolet Captiva e Chevrolet Impala, aggiunta BMW 7 Series (First Class), «Ford Fusion»; Comfort e Business riassegnate dal PM; nuova foto della Classe V; in «Tutti» le classi sono mescolate (TL-34).
- Tariffe per meta e classe calcolate in `pricing.js` (Business Class base, Comfort −10 %, First +40 %, Signature +90 %, Lounge +35 %, Special One +70 %): mappa con prezzi «da», classi con prezzo nella richiesta, prezzo, acconto e saldo al passo Invio e nel biglietto, scelta della classe in «Prima di partire», messaggi WhatsApp ed email con classe e prezzo calcolato (TL-35).
- La flotta è una rimessa di notte (direzione A scelta dal PM): stalli numerati P01… con linee a terra e fermaruota, filtri come segnaletica a terra con il numero di modelli, uscita «Richiedi un transfer»; il nastro avanza da uno stallo al successivo e sosta 1,4 s (TL-36).
- Mappa delle mete con più spazio tra nome, fermata e prezzo e senza la nota «non in scala»; foto fornite dal PM per Volkswagen Crafter, Mercedes-Benz Sprinter, Chevrolet Traverse e BYD Han; rimessa senza frecce e con l'uscita «Contattaci» / «Contact us» (TL-39).
- Foto di 20 modelli da Wikimedia Commons scelte dal PM, con la foto di prima come riserva; Li Auto L7 e L9 alternano due foto in dissolvenza, 3 s ciascuna; i filtri della flotta non mostrano più il numero di modelli e «Contattaci» in fondo alla rimessa diventa una fascia zebrata decorativa; testo alternativo delle foto senza colore (TL-40).
- Nella mappa il prezzo di Montgenèvre si sposta di 16 px a destra e non tocca più la linea verso Serre Chevalier; il nastro della flotta scorre continuo a 70 px/s e si ferma solo al passaggio del mouse, al tocco o con il fuoco (TL-41).
- Il sito diventa una PWA: manifest IT ed EN con icone (192, 512, maskable, Apple 180), service worker unico nella radice con cache dei file del sito, rete prima e copia salvata senza rete; le richieste verso altri siti restano fuori dalla cache (TL-42).
- Piè di pagina con «© 2026 TaxiLux Torino. Tutti i diritti riservati.» e collegamento alla nuova sezione «Politica aziendale e note legali» (IT `#politica`, EN `#policy`): 13 capitoli apribili su prenotazione, pagamenti, cancellazione e recesso, attesa, sicurezza e bagagli, comportamento a bordo, privacy (art. 13 GDPR), cookie e dati tecnici, accessibilità, proprietà intellettuale, reclami e controversie, modifiche; testo approvato dal PM, da rivedere con un legale (TL-43).
- Nuova sezione «Cosa dicono i passeggeri» (EN «What passengers say», ancore `#recensioni` / `#reviews`) prima delle domande frequenti: sei recensioni d’esempio con stelle, citazione, nome, tratta, classe e mese, cartello «Esempi» / «Examples» (TL-44).
- Il piè di pagina è centrato su una colonna (logo, luogo, copyright e collegamento alla politica) invece di distribuire gli elementi ai bordi (TL-45).
- Nelle foto della flotta le auto sono tutte nere; ogni modello ha tre foto che si alternano in dissolvenza, 3 s ciascuna, con l'auto al centro della scheda (BYD Destroyer 05 e Volkswagen Crafter ne hanno una); in «Tutti» compaiono prima First Class e Business Class mescolate, poi le altre classi (TL-47).
- In First Class e Business Class sono ammesse anche auto tutte bianche: Bentley Flying Spur torna bianca, con tre foto dello stesso colore (TL-48).
- Sul telefono la prima schermata mostra subito la Classe S nera e una barra in fondo tiene «Richiedi un transfer» e «Chiama»; «Richiedi un transfer» e «Richiedi» sulle schede aprono la richiesta guidata, che ora raccoglie data, orario, passeggeri e modello (TL-49).
- App: riquadro «TaxiLux sul telefono» con «Installa l'app» (su iPhone i passi), avviso «Sei senza rete» con il telefono, scorciatoie dell'icona per richiesta e flotta, schermate nella finestra di installazione, area sicura dello schermo (TL-50).
- Flotta: le foto delle schede cambiano in momenti diversi; il nastro si trascina con il mouse e i pulsanti rispondono su tutto l'anello; tolti Changan CS95 e BYD Destroyer 05 (26 modelli) e la foto di un vecchio Ford Econoline; Audi A7 passa in Business Class (TL-51).
- Flotta: nove modelli nuovi (35 in tutto). In Business Class Mercedes-Benz Classe E, Genesis G80, Range Rover Sport e Tesla Model X; in Comfort Class Mercedes-Benz Classe C, Škoda Superb, Tesla Model 3, BYD Seal e Lexus ES (TL-52).
- Flotta: Hongqi H5 ed EXEED VX passano in Comfort Class, Lexus ES in Business Class; Chevrolet Traverse porta fino a 6 passeggeri; tolta BMW iX (34 modelli, TL-53).
- Politica aziendale e note legali su una pagina propria (`politica.html`, `en/policy.html`) come documento con indice e articoli numerati; home riordinata con auto e prezzo in alto, «Prima di partire» diventa «Quanto costa» e il suo pulsante apre la richiesta già compilata (TL-54).

### Documenti e test

- Documenti allineati a `main` dopo TL-45: esecuzioni 14…19 in TSR, TIR, TEST_REPORT e TIRT, tutte accettate dal PM; 140 test; schede TL-45 e TL-46 in MAPPA_CARD e SCRUM; manuali, RELEASE e VERIFICA_FINALE aggiornati; screenshot TL-MU-03 rifatto (TL-46).
- Tariffe per classe approvate dal Product Owner; barra orizzontale confermata assente dal PM su dispositivo reale (TL-38).
- Esecuzioni 11, 12 e 13 accettate dal PM; BMW 7 Series confermata in First Class; nessun credito fotografico sul sito per decisione del PM (TL-37).
- Progetto chiuso dal Project Manager il 16/12/2026: tutte le schede completate, esecuzione 10 accettata, limiti noti nello SCRUM §6 (TL-29).
- Documenti e test allineati al redesign, esecuzione 5 dei casi di test accettata: 19 PASS, 1 PARZIALE (TL-13).
- File del repository aggiornati: README, AGENTS, CONTRIBUTING, ACCESSIBILITY, SECURITY, modelli di GitHub, `.nvmrc`; la CI usa `npm run check` (TL-RP).

### Repository

- Licenza GNU AGPL v3 per il codice; materiali di terzi con le proprie licenze.
- CODEOWNERS, Dependabot per le GitHub Actions, documenti di accessibilità e supporto, modulo per segnalazioni private di vulnerabilità.
