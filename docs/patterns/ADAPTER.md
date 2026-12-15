# Adapter · Telefono, WhatsApp ed email

| Campo | Valore |
|---|---|
| Riferimento | TL-DPD-ADP-ver1.2.1 |
| Documento | Design pattern Adapter |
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

L'**Adapter** (adattatore) traduce un'interfaccia in quella che il destinatario si aspetta. Come una presa da viaggio: la spina resta la stessa, cambia il formato della presa a muro.

## Nel progetto

Una richiesta ha dati neutrali rispetto al canale: oggetto e corpo del messaggio. Telefono, WhatsApp ed email usano sintassi diverse. Nell'oggetto `adapters` di `booking.js` ci sono tre funzioni, una per canale:

| Adapter | Ingresso | Risultato |
|---|---|---|
| `phone` | nessun testo | `tel:+393509234138` |
| `whatsapp` | corpo del messaggio | `https://wa.me/393509234138?text=…` con il testo codificato |
| `email` | oggetto e corpo | `mailto:taxilux@gmail.com?subject=…&body=…` con i due testi codificati |

Il destinatario è una costante del file: i dati della richiesta non possono cambiare numero, indirizzo o protocollo.

## Passi

1. La Facade verifica che il canale esista tra gli Adapter (`Object.hasOwn`).
2. Passa all'Adapter oggetto e corpo già localizzati.
3. L'Adapter codifica ogni testo con `encodeURIComponent` e costruisce l'URL.
4. L'URL torna alla Facade.

## Vantaggi

- Accenti, `&`, apostrofi e righe multiple non rompono il collegamento.
- Il numero e l'email sono definiti una sola volta.
- Aggiungere un canale non modifica le schede.
- Il telefono mantiene soltanto il numero; i canali con testo lasciano visibile ciò che la persona può ancora modificare prima di inviarlo.

## Conclusione

Sono sufficienti tre funzioni con lo stesso contratto: una gerarchia di classi non servirebbe. La disponibilità dell'app dipende dal dispositivo, quindi numero ed email sono scritti anche nella pagina.

## Diagramma

[PD-TL-02](../diagrams/PD-TL-02.md) · sequenza [SD-TL-02](../diagrams/SD-TL-02.md).

## Verifica

TL-R02 e TL-R07; [TC-TL-03/04/12](../test/TCS.md); `tests/booking.test.mjs` confronta destinazione e contenuto decodificato in italiano, inglese e con caratteri speciali. Nessun messaggio viene spedito.
