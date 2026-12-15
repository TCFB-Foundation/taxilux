# Proxy · Accesso alle foto

| Campo | Valore |
|---|---|
| Riferimento | TL-DPD-PRX-ver1.2.1 |
| Documento | Design pattern Proxy |
| Progetto | TaxiLux Torino |
| Versione | 1.2.1 |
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
| 15/12/2026 | 1.2.0 | Struttura del pattern (definizione, nel progetto, passi, vantaggi, conclusione), diagramma PD e allineamento al codice (TL-D4). | Denis7Kom (DK) |
| 15/12/2026 | 1.2.1 | Ruolo di DK aggiornato secondo il Team Contract firmato. | Denis7Kom (DK) |

## Team members

| Nome | Ruolo nel progetto | Acronimo | Contatto |
|---|---|---|---|
| Denis7Kom | Project Manager, Scrum Master, Sviluppatore | DK | GitHub: Denis7Kom |
| Taxilux Torino | Product Owner | TT | taxilux@gmail.com |
| GodFobos | Scrum Master, Sviluppatore, Revisore | GF | GitHub: GodFobos |
| OnImInI-Aizen | Sviluppatore | OA | GitHub: OnImInI-Aizen |

## Sommario

- [Definizione](#definizione)
- [Nel progetto](#nel-progetto)
- [Passi](#passi)
- [Vantaggi](#vantaggi)
- [Conclusione](#conclusione)
- [Diagramma](#diagramma)
- [Verifica](#verifica)

## Definizione

Il **Proxy** (rappresentante) sta davanti a un oggetto e ne controlla l'accesso. Il proxy *virtuale* ritarda o regola un'operazione costosa, come un'anteprima che si mostra al posto del file pesante.

## Nel progetto

Il catalogo usa foto di sorgenti esterne, con tempi e disponibilità variabili. `mountFleetImage(image, primary, alternate, credit)` in `images.js` sta davanti al caricamento del browser:

- imposta la sorgente primaria;
- su errore prova **una sola** sorgente di riserva, se esiste e se è diversa;
- se anche questa fallisce, o non c'è riserva, nasconde la foto (e il credito, se c'è) e smette di ascoltare l'errore.

La scheda resta utilizzabile: nome, capienza e collegamento di richiesta non dipendono dalla foto, e il contenitore `.car-photo` conserva il rapporto d'aspetto. Le foto del catalogo sono caricate in modo ritardato (`loading="lazy"` nel template); la foto del primo schermo è locale (`assets/hero-s-class.jpg`) con priorità alta.

## Passi

1. `createCar` crea la scheda e chiama `mountFleetImage`.
2. Il Proxy imposta la sorgente primaria e ascolta l'evento `error`.
3. Al primo errore, se esiste una riserva diversa, la imposta; altrimenti nasconde la foto.
4. Al secondo errore nasconde la foto.
5. Se la foto del primo schermo è già fallita prima dell'esecuzione dello script, l'errore è riconosciuto all'avvio.

## Vantaggi

- Un provider che non risponde non impedisce di vedere il modello né di richiederlo.
- Nessun ciclo di tentativi.
- La logica di errore è in un solo posto invece che in ogni scheda.
- Il layout resta stabile.

## Conclusione

È una variante semplificata del proxy virtuale: non espone la stessa interfaccia di un soggetto reale ma applica una politica di accesso (una riserva, poi foto nascosta). È lato client: non maschera il referente HTTP, non aggira restrizioni dei provider, non usa service worker e non traccia il visitatore.

## Diagramma

[PD-TL-03](../diagrams/PD-TL-03.md) · sequenza [SD-TL-03](../diagrams/SD-TL-03.md) · stati [SCD-TL-02](../diagrams/SCD-TL-02.md).

## Verifica

TL-R06 e TL-R08; [TC-TL-10](../test/TCS.md); `tests/images.test.mjs` (primaria valida, primaria fallita con riserva valida, entrambe fallite, foto già fallita).
