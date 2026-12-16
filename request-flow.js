"use strict";

// Richiesta in tre passi: Meta → Auto → Invio (TL-11).
// `next(state, action)` è una funzione pura: non legge il DOM e non invia nulla. Usa pricing.js (TL-35).
// Un'azione non valida restituisce lo stesso oggetto stato, così chi chiama sa che non è cambiato niente.
const requestFlow = (() => {
  const steps = Object.freeze(["meta", "auto", "invio"]);
  // TL-35: le classi sono quelle del sistema tariffario più «any» (indifferente, prezzo «da» confermato dall'operatore).
  const classes = Object.freeze([...pricing.classOrder, "any"]);
  const initial = Object.freeze({ step: "meta", route: "", vehicleClass: "" });

  const freeze = state => Object.freeze({ ...state });
  const isRoute = value => typeof value === "string" && pricing.routes.some(route => route.id === value);

  // Lo stato conserva solo meta e classe: il prezzo si ricalcola sempre da pricing.js, così non può restare
  // un importo vecchio dopo un cambio di meta o di classe.
  function next(state, action) {
    if (!action || typeof action.type !== "string") return state;
    switch (action.type) {
      case "chooseDestination":
        if (!isRoute(action.route)) return state;
        return freeze({ ...state, step: "auto", route: action.route });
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
