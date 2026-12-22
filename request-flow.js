"use strict";

// Richiesta in tre passi: Meta → Auto → Invio (TL-11).
// `next(state, action)` è una funzione pura: non legge il DOM e non invia nulla. Usa pricing.js (TL-35).
// Un'azione non valida restituisce lo stesso oggetto stato, così chi chiama sa che non è cambiato niente.
const requestFlow = (() => {
  const steps = Object.freeze(["meta", "auto", "invio"]);
  // TL-35: le classi sono quelle del sistema tariffario più «any» (indifferente, prezzo «da» confermato dall'operatore).
  const classes = Object.freeze([...pricing.classOrder, "any"]);
  // TL-49: `open` dice se il pannello è aperto; `model` è il modello scelto da una scheda della flotta.
  const initial = Object.freeze({ open: false, step: "meta", route: "", vehicleClass: "", model: "", date: "", time: "", passengers: "" });

  const freeze = state => Object.freeze({ ...state });
  const isRoute = value => typeof value === "string" && pricing.routes.some(route => route.id === value);

  // Dettagli facoltativi (TL-49): stringa vuota oppure data AAAA-MM-GG esistente, orario HH:MM, passeggeri 1–12.
  const isDate = value => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const date = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
  };
  const details = {
    date: isDate,
    time: value => /^([01]\d|2[0-3]):[0-5]\d$/.test(value),
    passengers: value => /^([1-9]|1[0-2])$/.test(value),
  };

  // Lo stato conserva solo le scelte: il prezzo si ricalcola sempre da pricing.js, così non può restare
  // un importo vecchio dopo un cambio di meta o di classe.
  function next(state, action) {
    if (!action || typeof action.type !== "string") return state;
    switch (action.type) {
      case "start": {
        // TL-54: dal calcolo del prezzo arrivano meta e classe già scelte, si passa subito a Invio.
        if (action.route !== undefined) {
          if (!isRoute(action.route) || !pricing.classOrder.includes(action.vehicleClass)) return state;
          return freeze({ ...state, open: true, step: "invio", route: action.route, vehicleClass: action.vehicleClass, model: "", passengers: "" });
        }
        // Senza modello riprende da dove si era; con un modello serve anche la sua classe.
        if (action.model === undefined) return state.open ? state : freeze({ ...state, open: true });
        if (typeof action.model !== "string" || !action.model.trim() || !pricing.classOrder.includes(action.vehicleClass)) return state;
        return freeze({ ...state, open: true, step: state.route ? "invio" : "meta", model: action.model.trim(), vehicleClass: action.vehicleClass, passengers: "" });
      }
      case "chooseDestination":
        if (!isRoute(action.route)) return state;
        return freeze({ ...state, open: true, step: state.model ? "invio" : "auto", route: action.route });
      case "chooseClass":
        if (state.step === "meta" || !classes.includes(action.vehicleClass)) return state;
        // Un'altra classe toglie il modello e i passeggeri, che dipendono dalla capienza.
        if (action.vehicleClass === state.vehicleClass) return freeze({ ...state, step: "invio" });
        return freeze({ ...state, step: "invio", vehicleClass: action.vehicleClass, model: "", passengers: "" });
      case "setDetails": {
        if (state.step !== "invio") return state;
        const change = {};
        for (const [name, valid] of Object.entries(details)) {
          const value = action[name];
          if (value === undefined) continue;
          if (typeof value !== "string" || (value !== "" && !valid(value))) return state;
          change[name] = value;
        }
        return freeze({ ...state, ...change });
      }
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
