# Proxy · Accesso alle foto

| Campo | Valore |
|---|---|
| Riferimento | TL-DPD-PRX-ver1.1.1 |
| Documento | Design pattern Proxy |
| Progetto | TaxiLux Torino |
| Versione | 1.1.1 |
| Data | 15/12/2026 |
| Destinatario | Referente TaxiLux |
| Presentato da | Denis7Kom (DK) |
| Approvato da | [DA COMPLETARE] |

## Revision History

| Data | Versione | Descrizione | Autori |
|---|---|---|---|
| 15/12/2026 | 1.0.0 | Versione precedente senza intestazione. | [DA COMPLETARE] |
| 15/12/2026 | 1.1.0 | Intestazione, Revision History, team e Sommario secondo lo standard di documento (TL-D2). | Denis7Kom (DK) |
| 15/12/2026 | 1.1.1 | Team members aggiornato. | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Product Owner, Scrum Master, Sviluppatore, Revisore | DK | GitHub: Denis7Kom |
| Taxilux Torino | Product Owner | TT | [DA COMPLETARE] |
| GodFobos | Scrum Master, Sviluppatore, Revisore | GF | GitHub: GodFobos |
| OnImInI-Aizen | Sviluppatore | OA | GitHub: OnImInI-Aizen |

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
