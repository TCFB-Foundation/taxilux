"use strict";

const bookingLinks = (() => {
  const phone = "393509234138";
  const email = "taxilux@gmail.com";
  const copy = {
    it: {
      subject: "Richiesta transfer TaxiLux",
      greeting: "Buongiorno, vorrei richiedere un transfer con TaxiLux.",
      fields: ["Modello preferito", "Data e orario", "Partenza", "Destinazione", "Numero di passeggeri", "Esigenze particolari"],
      request: {
        greeting: ["Buongiorno,", "", "vorrei richiedere un transfer."], pickup: "Partenza", destination: "Destinazione", vehicleClass: "Classe",
        price: "Prezzo del transfer", deposit: "Acconto", balance: "Saldo", from: "da", estimate: "indicativo, classe, auto e prezzo confermati dall’operatore",
        model: "Modello preferito", when: "Data e orario", passengers: "Numero di passeggeri", dates: "it-IT", thanks: "Grazie.",
      },
    },
    en: {
      subject: "TaxiLux transfer request",
      greeting: "Hello, I would like to request a transfer with TaxiLux.",
      fields: ["Preferred vehicle", "Date and time", "Pickup", "Destination", "Number of passengers", "Special requirements"],
      request: {
        greeting: ["Hello,", "", "I would like to request a transfer."], pickup: "Pickup", destination: "Destination", vehicleClass: "Class",
        price: "Transfer price", deposit: "Deposit", balance: "Remaining balance", from: "from", estimate: "estimate, class, car and price confirmed by the operator",
        model: "Preferred vehicle", when: "Date and time", passengers: "Number of passengers", dates: "en-GB", thanks: "Thank you.",
      },
    },
  };
  const adapters = {
    phone: () => `tel:+${phone}`,
    whatsapp: ({ body }) => `https://wa.me/${phone}?text=${encodeURIComponent(body)}`,
    email: ({ subject, body }) => `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  };

  // TL-35: richiesta con meta e prezzo. `fare` arriva già calcolato da pricing.js ({ total, deposit, balance } in
  // centesimi); qui si compone solo il testo. Con `estimate` (classe indifferente) il prezzo è «da» e niente saldo.
  // TL-49: data, orario e passeggeri già scelti entrano nel testo; le voci vuote restano da completare nell'app.
  function requestBody(text, { pickup, destination, vehicleClass, model, date, time, passengers, fare, estimate, locale }) {
    const day = date ? new Date(`${date}T00:00:00Z`).toLocaleDateString(text.dates, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : "";
    const field = (label, value) => `${label}:${value ? " " + value : ""}`;
    const money = cents => pricing.formatFare(cents, locale);
    const price = estimate ? `${text.from} ${money(fare.total)} (${text.estimate})` : money(fare.total);
    return [
      ...text.greeting, "",
      `${text.pickup}: ${pickup}`, `${text.destination}: ${destination}`, `${text.vehicleClass}: ${vehicleClass}`, ...(model ? [`${text.model}: ${model}`] : []), "",
      `${text.price}: ${price}`, `${text.deposit}: ${money(fare.deposit)}`, ...(estimate ? [] : [`${text.balance}: ${money(fare.balance)}`]), "",
      field(text.when, [day, time].filter(Boolean).join(", ")), field(text.passengers, passengers), "", text.thanks,
    ].join("\n");
  }

  // Senza `fare` resta il modulo generico (TL-11): contatti, schede dei modelli.
  function build(channel, { locale = "it", model = "", pickup = "", destination = "", price = "", vehicleClass = "", fare = null, estimate = false, date = "", time = "", passengers = "" } = {}) {
    if (!Object.hasOwn(adapters, channel)) return null;
    const lang = locale === "en" ? "en" : "it";
    const text = copy[lang];
    if (fare && destination.trim()) {
      const subject = `${text.subject} — ${[destination.trim(), model.trim() || vehicleClass.trim()].filter(Boolean).join(", ")}`;
      return adapters[channel]({ subject, body: requestBody(text.request, { pickup: pickup.trim(), destination: destination.trim(), vehicleClass: vehicleClass.trim(), model: model.trim(), date, time, passengers, fare, estimate, locale: lang }) });
    }
    const preferred = model.trim();
    const place = destination.trim();
    const shown = /^€\d+$/.test(price) ? price : "";
    const values = [preferred, "", pickup.trim(), place && shown ? `${place} — ${shown}` : place, "", ""];
    const details = text.fields.map((field, index) => `${field}:${values[index] ? " " + values[index] : ""}`);
    const topic = [place, preferred].filter(Boolean).join(", ");
    const subject = topic ? `${text.subject} — ${topic}` : text.subject;
    return adapters[channel]({ subject, body: [text.greeting, "", ...details].join("\n") });
  }

  return Object.freeze({ build });
})();
