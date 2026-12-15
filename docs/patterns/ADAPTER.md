# Adapter · Telefono, WhatsApp ed email

| Campo | Valore |
|---|---|
| Riferimento | TL-DPD-ADP-ver1.1.0 |
| Documento | Design pattern Adapter |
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



**Problema.** Una richiesta contiene dati neutrali al canale. Telefono, WhatsApp ed email utilizzano sintassi e informazioni differenti. Concatenare direttamente i valori al link può spezzare il destinatario o i parametri, ad esempio in presenza di caratteri accentati, `&`, apostrofi o righe multiple.

| Adapter | Ingresso | Risultato |
|---|---|---|
| PhoneAdapter | Numero aziendale configurato | `tel:+393509234138`. |
| WhatsAppAdapter | Numero aziendale e testo | URL HTTPS `wa.me` con sole cifre nel destinatario e testo codificato. |
| EmailAdapter | Casella, oggetto e corpo | `mailto:taxilux@gmail.com` con oggetto e corpo codificati come componenti separati. |

**Interazione.** L'Adapter riceve il testo già localizzato dalla Facade e usa un destinatario fisso del progetto. I dati della richiesta non possono ridefinire protocollo, dominio o numero. Il telefono conserva soltanto il numero. I canali con testo lasciano visibile ciò che la persona può ancora modificare prima di inviarlo.

**Conseguenze.** Aggiungere un Adapter non richiede modificare le schede. Evitare gerarchie generaliste: sono sufficienti tre funzioni con un contratto coerente. La disponibilità dell'app dipende dal dispositivo; le alternative di contatto restano visibili.

**Verifica.** Confrontare destinazione e contenuto decodificato per italiano, inglese e caratteri speciali. Il test non spedisce messaggi. [TC-TL-03/04/12](../test/TCS.md), [SD-TL-02](../diagrams/README.md), TL-R02 e TL-R07.
