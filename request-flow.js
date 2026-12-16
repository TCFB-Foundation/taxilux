"use strict";

// Richiesta in tre passi: Meta → Auto → Invio (TL-11).
// `next(state, action)` è una funzione pura: non legge il DOM e non invia nulla.
// Un'azione non valida restituisce lo stesso oggetto stato, così chi chiama sa che non è cambiato niente.
const requestFlow = (() => {
  const steps = Object.freeze(["meta", "auto", "invio"]);
  const classes = Object.freeze(["first", "business", "comfort", "lounge", "special", "any"]);
  const initial = Object.freeze({ step: "meta", destination: "", price: "", vehicleClass: "" });

  const freeze = state => Object.freeze({ ...state });
  const isDestination = value => typeof value === "string" && value.trim().length > 0 && value.trim().length <= 80;
  const isPrice = value => typeof value === "string" && /^€\d{1,4}$/.test(value);

  function next(state, action) {
    if (!action || typeof action.type !== "string") return state;
    switch (action.type) {
      case "chooseDestination":
        if (!isDestination(action.destination) || !isPrice(action.price)) return state;
        return freeze({ ...state, step: "auto", destination: action.destination.trim(), price: action.price });
      case "chooseClass":
        if (state.step === "meta" || !classes.includes(action.vehicleClass)) return state;
        return freeze({ ...state, step: "invio", vehicleClass: action.vehicleClass });
      case "back":
        if (state.step === "invio") return freeze({ ...state, step: "auto" });
        if (state.step === "auto") return freeze({ ...state, step: "meta" });
        return state;
      case "reset":
        return state === initial ? state : initial;
      default:
        return state;
    }
  }

  return Object.freeze({ steps, classes, initial, next });
})();

// «Prima di partire» (TL-25): divide un prezzo fisso in acconto alla prenotazione e saldo dopo il viaggio.
// Lavora in centesimi per non perdere arrotondamenti. Acconto €65,48 e prezzo minimo €65,48 (RAD TL-R03).
const DEPOSIT_CENTS = 6548;
function splitFare(totalCents, depositCents = DEPOSIT_CENTS) {
  const total = Math.max(Math.round(totalCents), depositCents);
  return Object.freeze({ total, deposit: depositCents, balance: total - depositCents });
}
