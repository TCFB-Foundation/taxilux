# Accessibilità

TaxiLux si impegna a rendere utilizzabili le pagine italiane e inglesi con tastiera, dispositivi e dimensioni dello schermo differenti, con un interruttore «Animazioni» nella testata. L'obiettivo è WCAG 2.2 livello AA.

## Cosa fa il sito

- Tutte le funzioni si usano da tastiera, con un anello di focus di 3 px: giallo sui fondi scuri, scuro sui cartelli gialli. Nella richiesta in tre passi il focus segue il passo ed Esc chiude il pannello.
- Le tariffe sono testo della pagina: si leggono anche senza JavaScript. Le linee della mappa sono decorative e nascoste ai lettori di schermo.
- Un solo movimento parte da solo: il disegno delle linee della mappa all'apertura, su schermi da 900 px in su, una volta e in meno di 3 secondi. Le altre animazioni rispondono a un'azione e durano al massimo 1,2 secondi.
- L'interruttore «Animazioni» («Animations»), cartello giallo accanto al cartello della lingua, fuori dal menu (`role="switch"`, acceso di serie), spegne ogni animazione e il browser ricorda la scelta. Spento diventa grigio con un segno piatto. Sul telefono mostra solo l'onda; il nome è letto dagli screen reader. La preferenza di sistema «riduci movimento» non si applica da sola: è una scelta del progetto ([registro decisioni](docs/DECISIONI.md)), per cui il criterio WCAG 2.3.3 (livello AAA) non è soddisfatto. Con la levetta accesa si muovono da soli anche il nastro della flotta, che si ferma con il mouse sopra, con il fuoco o al tocco (WCAG 2.2.2), la luce che segue il mouse, decorativa e senza clic, il cielo della prima schermata (fermo sotto 900 px) e gli oggetti del bagagliaio, che cadono una volta e si fermano in circa 3 s; il bagagliaio ha i comandi «Scuoti» e «Ricomincia» anche da tastiera ed è nascosto agli screen reader perché decorativo. Senza JavaScript la pagina è statica.
- Contrasti del testo ≥ 4,5:1 e dei bordi dei controlli ≥ 3:1, verificati da `tests/design.test.mjs`.

## Verifiche documentate

Il [Test Report](docs/test/TEST_REPORT.md), sezione 9, e il [TIRT](docs/test/TIRT.md), esecuzione 5, registrano le verifiche del 16 dicembre 2026 sul commit `914407e` (redesign v2) con Chromium su Linux: tastiera, movimento ridotto, larghezze da 320 a 1440 px, richiesta in tre passi e movimento. L'interruttore «Animazioni» è verificato nell'esecuzione 7 (Test Report, sezione 11). Non costituiscono una valutazione completa di conformità WCAG: non sono stati usati lettori di schermo né dispositivi mobili reali.

## Segnalare una barriera

Per un problema di accessibilità aprire una [segnalazione di difetto](https://github.com/TCFB-Foundation/taxilux/issues/new/choose) indicando pagina, dispositivo, browser, tecnologia assistiva se utilizzata e passi per riprodurlo. Per richieste private scrivere a taxilux@gmail.com. Non pubblicare dati personali o credenziali.
