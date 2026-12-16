"use strict";

// Sistema tariffario (TL-35). Unica fonte di tariffe base, coefficienti di classe, prezzo minimo, acconto,
// calcolo del prezzo, divisione in acconto e saldo e formato degli importi. Non legge il DOM: lo usano la
// mappa delle mete, la richiesta in tre passi, il biglietto, «Prima di partire» e i messaggi.
//
// Prezzo per veicolo e per viaggio, mai per passeggero. Business Class è la classe base (100 %).
// Tutto in centesimi interi: prezzo = arrotondamento all'euro (0,5 verso l'alto) di base × coefficiente,
// mai sotto il minimo. L'acconto è fisso e fa parte del prezzo. Il calcolo nel browser è informativo:
// il prezzo vale solo dopo la conferma dell'operatore.
const pricing = (() => {
  const MINIMUM_FARE_CENTS = 6548;
  const DEPOSIT_CENTS = 6548;

  // Tariffe base Business Class dall'aeroporto di Torino. `id` stabile: i nomi tradotti non sono chiavi.
  const routes = Object.freeze([
    Object.freeze({ id: "torino", baseCents: 10000, it: "Torino", en: "Turin" }),
    Object.freeze({ id: "sauze", baseCents: 27700, it: "Sauze d’Oulx", en: "Sauze d’Oulx" }),
    Object.freeze({ id: "sestriere", baseCents: 33500, it: "Sestriere", en: "Sestriere" }),
    Object.freeze({ id: "cervinia", baseCents: 33500, it: "Breuil-Cervinia", en: "Breuil-Cervinia" }),
    Object.freeze({ id: "montgenevre", baseCents: 35200, it: "Montgenèvre", en: "Montgenèvre" }),
    Object.freeze({ id: "serre", baseCents: 48100, it: "Serre Chevalier", en: "Serre Chevalier" }),
  ]);

  // Coefficienti in percentuale intera (Business = 100). Cambiare un valore qui aggiorna tutto il sito.
  // Signature Class è prevista dal modello tariffario ma non ha ancora modelli: non compare finché fleet.js
  // non le assegna veicoli.
  const multipliers = Object.freeze({ comfort: 90, business: 100, first: 140, signature: 190, lounge: 135, special: 170 });
  const classOrder = Object.freeze(["comfort", "business", "first", "signature", "lounge", "special"]);

  const isWholeCents = value => typeof value === "number" && Number.isSafeInteger(value) && value >= 0;

  function getClassMultiplier(classId) {
    if (typeof classId !== "string" || !Object.hasOwn(multipliers, classId)) throw new RangeError(`Classe sconosciuta: ${String(classId)}`);
    return multipliers[classId];
  }

  // Il minimo non dipende dalla meta; il parametro resta per chi un giorno volesse minimi per tratta.
  function getMinimumFare(baseFareCents) {
    if (baseFareCents !== undefined && !isWholeCents(baseFareCents)) throw new RangeError("Tariffa base non valida");
    return MINIMUM_FARE_CENTS;
  }

  function calculateFare(baseFareCents, classId) {
    if (!isWholeCents(baseFareCents) || baseFareCents === 0) throw new RangeError("Tariffa base non valida");
    const percent = getClassMultiplier(classId);
    // base × percent / 100 sono centesimi; /100 ancora per gli euro; +5000 arrotonda 0,5 verso l'alto.
    const roundedCents = Math.floor((baseFareCents * percent + 5000) / 10000) * 100;
    return Math.max(getMinimumFare(baseFareCents), roundedCents);
  }

  function calculatePaymentSplit(finalFareCents) {
    if (!isWholeCents(finalFareCents) || finalFareCents < MINIMUM_FARE_CENTS) throw new RangeError("Prezzo non valido");
    return Object.freeze({ total: finalFareCents, deposit: DEPOSIT_CENTS, balance: Math.max(0, finalFareCents - DEPOSIT_CENTS) });
  }

  function getRoute(routeId) {
    const route = routes.find(item => item.id === routeId);
    if (!route) throw new RangeError(`Meta sconosciuta: ${String(routeId)}`);
    return route;
  }

  const getRouteFare = (routeId, classId) => calculateFare(getRoute(routeId).baseCents, classId);

  // Classi prenotabili: previste dalle tariffe, presenti nelle classi del sito e con almeno un modello.
  function availableClasses(vehicleClasses, fleet) {
    const known = new Set((vehicleClasses ?? []).map(item => item.id));
    const used = new Set((fleet ?? []).map(car => car.category));
    return classOrder.filter(id => known.has(id) && used.has(id));
  }

  // Prezzo «da» di una meta: la classe prenotabile più economica.
  function getFromFare(routeId, classIds) {
    if (!Array.isArray(classIds) || classIds.length === 0) throw new RangeError("Nessuna classe prenotabile");
    return Math.min(...classIds.map(classId => getRouteFare(routeId, classId)));
  }

  // €469, €65,48 (it) o €65.48 (en). Gli importi interi restano senza decimali, come nel resto del sito.
  function formatFare(fareCents, locale = "it") {
    if (!isWholeCents(fareCents)) throw new RangeError("Importo non valido");
    const euros = Math.floor(fareCents / 100);
    const cents = fareCents % 100;
    if (cents === 0) return `€${euros}`;
    return `€${euros}${locale === "en" ? "." : ","}${String(cents).padStart(2, "0")}`;
  }

  return Object.freeze({
    MINIMUM_FARE_CENTS, DEPOSIT_CENTS, routes, multipliers, classOrder,
    getClassMultiplier, getMinimumFare, calculateFare, calculatePaymentSplit,
    getRoute, getRouteFare, availableClasses, getFromFare, formatFare,
  });
})();
