"use strict";

const bookingLinks = (() => {
  const phone = "393509234138";
  const email = "taxilux@gmail.com";
  const copy = {
    it: {
      subject: "Richiesta transfer TaxiLux",
      greeting: "Buongiorno, vorrei richiedere un transfer con TaxiLux.",
      fields: ["Modello preferito", "Data e orario", "Partenza", "Destinazione", "Numero di passeggeri", "Esigenze particolari"],
    },
    en: {
      subject: "TaxiLux transfer request",
      greeting: "Hello, I would like to request a transfer with TaxiLux.",
      fields: ["Preferred vehicle", "Date and time", "Pickup", "Destination", "Number of passengers", "Special requirements"],
    },
  };
  const adapters = {
    phone: () => `tel:+${phone}`,
    whatsapp: ({ body }) => `https://wa.me/${phone}?text=${encodeURIComponent(body)}`,
    email: ({ subject, body }) => `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  };

  // `destination` e `price` arrivano dalla richiesta in tre passi (TL-11): il prezzo è quello pubblicato nella pagina.
  function build(channel, { locale = "it", model = "", pickup = "", destination = "", price = "" } = {}) {
    if (!Object.hasOwn(adapters, channel)) return null;
    const text = copy[locale === "en" ? "en" : "it"];
    const preferred = model.trim();
    const place = destination.trim();
    const fare = /^€\d+$/.test(price) ? price : "";
    const values = [preferred, "", pickup.trim(), place && fare ? `${place} — ${fare}` : place, "", ""];
    const details = text.fields.map((field, index) => `${field}:${values[index] ? " " + values[index] : ""}`);
    const topic = [place, preferred].filter(Boolean).join(", ");
    const subject = topic ? `${text.subject} — ${topic}` : text.subject;
    return adapters[channel]({ subject, body: [text.greeting, "", ...details].join("\n") });
  }

  return Object.freeze({ build });
})();
