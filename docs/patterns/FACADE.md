# Facade · Richiesta di viaggio

**Problema.** Le schede, le tariffe e i contatti partono da dati diversi. Se ogni sezione formatta da sola testo, destinatario e condizioni, la scelta della lingua e del veicolo può andare persa. Il codice di presentazione finisce per conoscere le peculiarità di ogni canale.

**Soluzione.** La boundary passa alla Facade un oggetto richiesta e il canale. La Facade normalizza gli spazi e preserva i campi sconosciuti come mancanti, valida lingua e canale, completa solo i dati stabiliti dal contesto e chiama l'Adapter. Restituisce una destinazione pronta da aprire o un motivo gestibile dalla boundary. Non invia niente e non calcola disponibilità o prezzo.

| Partecipante | Responsabilità |
|---|---|
| Catalogo, tariffe, contatti | Compongono i dati visibili alla persona e invocano la Facade. |
| BookingFacade | Coordina normalizzazione, scelta del traduttore e selezione dell'Adapter. |
| BookingRequest | Contiene lingua, modello, volo, partenza, destinazione, data e passeggeri, se disponibili. |
| ChannelAdapter | Restituisce un URL del canale senza effettuare la navigazione. |

**Interazione.** Una richiesta dalla card Mercedes-Benz Sprinter porta il nome esatto del veicolo e lascia aperti data, volo e passeggeri. La Facade sceglie la lingua della pagina, passa il testo all'Adapter email e consegna un link. È la boundary ad aprirlo su azione dell'utente.

**Alternativa.** Costruire i link direttamente nella vista è sufficiente con un solo canale. Con tre canali e due lingue, la Facade riduce divergenze. Deve restare piccola, senza dipendenze DOM né logiche commerciali.

**Verifica.** [TC-TL-03/04/12](../test/TCS.md), [diagramma SD-TL-02](../diagrams/README.md), requisiti TL-R02 e TL-R07. La Facade non deve aprire un link in caso di canale non previsto.
