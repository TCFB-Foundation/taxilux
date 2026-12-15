# Proxy · Accesso alle foto

| Campo | Valore |
|---|---|
| Riferimento | TL-DPD-PRX-ver1.1.0 |
| Documento | Design pattern Proxy |
| Progetto | TaxiLux Torino |
| Versione | 1.1.0 |
| Data | 2026-12-15 |
| Destinatario | Referente TaxiLux |
| Presentato da | Den |
| Approvato da | [DA COMPLETARE] |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| [DA COMPLETARE] | 1.0.0 | Versione precedente senza intestazione. | [DA COMPLETARE] |
| 2026-12-15 | 1.1.0 | Intestazione, Revision History, team e Sommario secondo lo standard di documento (TL-D2). | Den |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Den | [DA COMPLETARE] | Den | GitHub: Denis7Kom |
| [DA COMPLETARE] | [DA COMPLETARE] | [DA COMPLETARE] | [DA COMPLETARE] |

## Sommario



**Problema.** Il catalogo usa sorgenti esterne con tempi e disponibilità variabili. Far dipendere l'intera scheda dal download impedirebbe al cliente di vedere il modello o inviare la richiesta quando un provider non risponde.

**Soluzione.** Un proxy virtuale espone la medesima operazione di montaggio del visual della sorgente reale. Per le immagini del catalogo delega al caricamento ritardato del browser e, su errore, prova al massimo una sorgente di riserva. Se falliscono entrambe, il contenitore mantiene dimensioni e nome adiacente. Il visual principale, se incluso nel primo schermo, parte subito.

| Partecipante | Responsabilità |
|---|---|
| CardBoundary | Riserva spazio, rende nome, fotografia e azione di richiesta indipendenti. |
| ImagePort | Contratto di montaggio con sorgenti, testo alternativo e politica eager/lazy. |
| FleetImageProxy | Applica la priorità e fa un solo tentativo di riserva. |
| BrowserImage | Imposta le risorse sul nodo immagine e osserva eventi del browser. |

**Limiti.** Il proxy è lato client. Non maschera il referente di una richiesta HTTP e non aggira restrizioni di accesso del provider. Non è un proxy di autenticazione, non installa service worker e non introduce tracciamento. Un'immagine di proprietà ospitata insieme al sito riduce comunque la dipendenza esterna.

**Verifica.** Primaria valida, primaria fallita con riserva valida, entrambe fallite. Nessun loop, scorrimento stabile e richiesta sempre raggiungibile. [TC-TL-10](../test/TCS.md), [SD-TL-03](../diagrams/README.md), TL-R06 e TL-R08.
