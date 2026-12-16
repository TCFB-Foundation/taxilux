"use strict";

// Classi di servizio (TL-24): nomi e limiti di passeggeri in fleet.js.
const classes = Object.fromEntries(vehicleClasses.map(item => [item.id, document.documentElement.lang === "en" ? item.en : item.it]));
const filters = document.querySelector("#filters");
const count = document.querySelector("#count");
const grid = document.querySelector("#cars");
const template = document.querySelector("#car-card");
const hero = document.querySelector("#hero-photo");
const english = document.documentElement.lang === "en";
// TL-15: il movimento si spegne solo con il pulsante «Riduci movimento» (decisione del PM, 16/12/2026).
// La scelta è già letta dallo script in testa, che imposta data-motion="reduce" sull'elemento html.
const reducedByChoice = document.documentElement.dataset.motion === "reduce";
const motion = setupMotion(document.querySelector(".hero"), {
  gsap: window.gsap,
  reducedMotion: reducedByChoice,
  mapVisible: document.documentElement.classList.contains("motion"),
  mapMode: () => matchMedia("(min-width: 900px)").matches,
});
const locale = english ? "en" : "it";

// Nastro della flotta (TL-17): creato dopo le schede, più sotto.
let marquee = null;
// Racconto a scorrimento (TL-20): sezioni nuove, cifre e schema delle città.
const scrollStory = setupScrollStory(document, { reduced: document.documentElement.dataset.motion === "reduce" });
// Cielo della prima schermata su GPU (TL-21).
const sky = setupSky(document.querySelector(".hero-sky"), { reduced: document.documentElement.dataset.motion === "reduce" });
// Bagagliaio con la fisica (TL-22): Rapier si carica solo quando la sezione è vicina.
const trunk = setupTrunk(document.querySelector(".trunk-canvas"), { reduced: document.documentElement.dataset.motion === "reduce" });
document.querySelector(".trunk-shake")?.addEventListener("click", () => trunk.shake());
document.querySelector(".trunk-reset")?.addEventListener("click", () => trunk.reset());
// Luce del cursore (TL-18).
const cursorGlow = setupCursorGlow(document.querySelector(".cursor-glow"), { reduced: document.documentElement.dataset.motion === "reduce" });

// TL-30: il cartello della lingua fa scorrere il riquadro bianco e poi apre l'altra pagina.
const LANG_SWITCH_MS = 320;
const langPlate = document.querySelector(".plate-lang");
langPlate?.querySelector("a[hreflang]")?.addEventListener("click", event => {
  if (document.documentElement.dataset.motion === "reduce") return;
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const link = event.currentTarget;
  langPlate.style.setProperty("--to", link === langPlate.lastElementChild ? "100%" : "0%");
  langPlate.classList.add("is-switching");
  setTimeout(() => { location.href = link.href; }, LANG_SWITCH_MS);
});
// Tornando indietro la pagina può uscire dalla cache del browser con il cartello ancora a metà.
addEventListener("pageshow", event => { if (event.persisted) langPlate?.classList.remove("is-switching"); });

const motionToggle = document.querySelector("#motion-toggle");
if (motionToggle) {
  const page = document.documentElement;
  const apply = reduce => {
    motionToggle.setAttribute("aria-checked", String(!reduce));
    if (reduce) { page.dataset.motion = "reduce"; page.classList.remove("motion"); } else delete page.dataset.motion;
    motion.setReduced(reduce);
    marquee?.setReduced(reduce);
    cursorGlow.setReduced(reduce);
    scrollStory.setReduced(reduce);
    sky.setReduced(reduce);
    trunk.setReduced(reduce);
  };
  apply(reducedByChoice);
  motionToggle.addEventListener("click", () => {
    const reduce = motionToggle.getAttribute("aria-checked") === "true";
    apply(reduce);
    try {
      if (reduce) localStorage.setItem("taxilux-motion", "reduce"); else localStorage.removeItem("taxilux-motion");
    } catch (error) {
      // Archivio non disponibile (navigazione privata, permessi): la scelta vale per questa pagina.
    }
  });
}

// Scheda «targa» (TL-24, variante C del PM): classe, posti, nome, capienza su una riga, «Richiedi» e WhatsApp.
function createCar(car, index) {
  const article = template.content.firstElementChild.cloneNode(true);
  article.dataset.class = car.category;
  article.dataset.index = String(index);
  const image = article.querySelector("img");
  image.alt = car.name + (english ? " in black" : " in nero");
  article.querySelector(".car-class").textContent = classes[car.category];
  const [min, max] = car.passengers;
  const seats = article.querySelector(".car-seats");
  seats.replaceChildren(...Array.from({ length: Math.min(max, 12) }, () => document.createElement("i")));
  article.querySelector("h3").textContent = car.name;
  article.querySelector(".car-capacity-text").textContent = (english ? "Capacity: " : "Capienza: ") + min + "–" + max + (english ? " passengers" : " passeggeri");
  if (car.wheelchairAvailable) {
    const accessible = document.createElement("p");
    accessible.className = "car-access";
    accessible.textContent = english ? "Wheelchair accessible" : "Accessibile in sedia a rotelle";
    article.querySelector(".car-capacity").after(accessible);
  }
  const email = article.querySelector(".car-request");
  email.href = bookingLinks.build("email", { locale, model: car.name });
  email.setAttribute("aria-label", (english ? "Request " : "Richiedi ") + car.name + (english ? " by email" : " via email"));
  const whatsapp = article.querySelector(".car-whatsapp");
  whatsapp.href = bookingLinks.build("whatsapp", { locale, model: car.name });
  whatsapp.setAttribute("aria-label", (english ? "Request " : "Richiedi ") + car.name + " via WhatsApp");
  mountFleetImage(image, car, car.alternate);
  return article;
}

function selectClass(category, { animate = true } = {}) {
  for (const button of filters.children) {
    button.setAttribute("aria-pressed", String(button.dataset.class === category));
  }
  let visible = 0;
  for (const card of grid.querySelectorAll(".car:not([data-copy])")) {
    card.hidden = category !== "all" && card.dataset.class !== category;
    if (!card.hidden) visible++;
  }
  const unit = english ? (visible === 1 ? "model" : "models") : (visible === 1 ? "modello" : "modelli");
  count.textContent = visible + " " + unit;
  marquee?.refresh();
  if (animate) motion.reveal([...grid.children].filter(card => !card.hidden && !card.hasAttribute("data-copy")));
}

// TL-34: ordine mescolato tra le classi, nuovo a ogni apertura della pagina (fleet.js, mixedOrder).
grid.append(...mixedOrder(fleet).map(index => createCar(fleet[index], index)));
for (const [category, label] of Object.entries({ all: english ? "All" : "Tutti", ...classes })) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.class = category;
  button.textContent = label;
  button.addEventListener("click", () => selectClass(category));
  filters.append(button);
}
selectClass("all", { animate: false });
// Le copie dell'anello si creano come le schede vere, così anche le loro foto hanno le fonti di riserva.
marquee = setupMarquee(grid, {
  reduced: document.documentElement.dataset.motion === "reduce",
  copy: card => createCar(fleet[Number(card.dataset.index)], Number(card.dataset.index)),
});
for (const arrow of document.querySelectorAll(".fleet-arrow")) {
  arrow.addEventListener("click", () => marquee.step(Number(arrow.dataset.step)));
}
mountFleetImage(hero, { image: hero.getAttribute("src"), page: heroReference.page }, heroReference);

for (const link of document.querySelectorAll(".top-cta, .contact-actions a, .tariffs-action")) {
  const existing = link.getAttribute("href");
  const channel = existing.startsWith("tel:") ? "phone" : existing.startsWith("mailto:") ? "email" : "whatsapp";
  const pickup = link.classList.contains("tariffs-action") ? (english ? "Turin Airport" : "Aeroporto di Torino") : "";
  link.href = bookingLinks.build(channel, { locale, pickup });
}

// Richiesta in tre passi (TL-11). Le tariffe restano HTML: meta e prezzo si leggono dalla fermata scelta.
const request = document.querySelector("#request");
if (request) {
  const stops = [...document.querySelectorAll(".route .tariff")];
  const summary = request.querySelector("#request-summary");
  const classButtons = [...request.querySelectorAll(".request-classes button")];
  const sendLinks = [...request.querySelectorAll(".request-send a")];
  const pickup = english ? "Turin Airport" : "Aeroporto di Torino";
  const board = request.querySelector(".flap-board");
  const ticket = request.querySelector(".ticket");
  const ticketNote = request.querySelector("#ticket-note");
  const ticketField = name => ticket?.querySelector(`[data-ticket="${name}"]`);
  const classLabel = value => value === "any" ? "" : classes[value];
  let state = requestFlow.initial;

  const stopButtons = stops.map(stop => {
    const name = stop.querySelector("h3").textContent.replace(/\s+/g, " ").trim();
    const price = stop.querySelector("p").textContent.trim();
    const button = document.createElement("button");
    button.type = "button";
    button.className = "stop-select";
    button.dataset.destination = name;
    button.setAttribute("aria-label", (english ? "Choose " : "Scegli ") + name + ", " + price);
    button.addEventListener("click", () => dispatch({ type: "chooseDestination", destination: name, price }));
    stop.append(button);
    // TL-14: la linea della fermata resta accesa al passaggio del puntatore o del focus.
    const index = stops.indexOf(stop);
    stop.addEventListener("pointerenter", () => motion.highlight(index));
    stop.addEventListener("pointerleave", () => motion.highlight(null));
    stop.addEventListener("focusin", () => motion.highlight(index));
    stop.addEventListener("focusout", () => motion.highlight(null));
    return button;
  });

  function render(previous) {
    request.hidden = state.step === "meta";
    for (const button of stopButtons) {
      const chosen = state.step !== "meta" && button.dataset.destination === state.destination;
      button.setAttribute("aria-pressed", String(chosen));
      button.closest(".tariff").toggleAttribute("data-chosen", chosen);
    }
    for (const item of request.querySelectorAll(".request-steps li")) {
      const index = requestFlow.steps.indexOf(item.dataset.step);
      const current = requestFlow.steps.indexOf(state.step);
      if (index === current) item.setAttribute("aria-current", "step"); else item.removeAttribute("aria-current");
      item.toggleAttribute("data-done", index < current);
    }
    for (const panel of request.querySelectorAll("[data-step-panel]")) panel.hidden = panel.dataset.stepPanel !== state.step;
    for (const button of classButtons) button.setAttribute("aria-pressed", String(button.dataset.class === state.vehicleClass));
    const chosenClass = state.vehicleClass ? (state.vehicleClass === "any" ? request.querySelector('[data-class="any"]').textContent : classes[state.vehicleClass]) : "";
    summary.textContent = state.destination
      ? [state.destination, state.price + (english ? " from Turin Airport" : " dall’aeroporto di Torino"), chosenClass].filter(Boolean).join(" · ")
      : "";
    for (const link of sendLinks) {
      link.href = bookingLinks.build(link.dataset.channel, {
        locale, pickup, destination: state.destination, price: state.price, model: state.vehicleClass ? classLabel(state.vehicleClass) : "",
      });
    }
    // TL-14: movimento in risposta alla scelta (taxi, tabellone, biglietto). Il testo resta nel riepilogo.
    const chosenIndex = stopButtons.findIndex(b => b.getAttribute("aria-pressed") === "true");
    if (state.destination !== previous.destination || (previous.step === "meta" && state.step === "auto")) {
      motion.ride(chosenIndex < 0 ? null : chosenIndex);
      if (chosenIndex >= 0) motion.flap(board, [state.destination, state.price]);
    }
    if (state.step === "meta") motion.ride(null);
    if (state.step === "invio" && previous.step !== "invio" && ticket) {
      ticketField("destination").textContent = state.destination;
      ticketField("price").textContent = state.price;
      ticketField("class").textContent = chosenClass;
      ticketNote.textContent = "";
      motion.ticket(ticket);
    }
    // Il focus segue il passo, così tastiera e lettori di schermo restano nel punto giusto.
    if (state.step === "auto" && previous.step !== "auto") (classButtons.find(b => b.dataset.class === state.vehicleClass) ?? classButtons[0]).focus();
    if (state.step === "invio") sendLinks[0].focus();
    if (state.step === "meta" && previous.step !== "meta") {
      (stopButtons.find(b => b.dataset.destination === previous.destination) ?? stopButtons[0]).focus();
    }
  }

  function dispatch(action) {
    const previous = state;
    state = requestFlow.next(state, action);
    if (state !== previous) render(previous);
  }

  for (const link of sendLinks) {
    link.addEventListener("click", () => {
      motion.tear(ticket);
      ticketNote.textContent = english
        ? `Request prepared in ${link.textContent.trim()}: complete it and send it yourself.`
        : `Richiesta preparata in ${link.textContent.trim()}: completala e inviala tu.`;
    });
  }
  // TL-14: cinque clic sull'aeroporto entro due secondi fanno decollare un aereo.
  let hubClicks = [];
  document.querySelector(".route-origin")?.addEventListener("click", () => {
    const now = performance.now();
    hubClicks = [...hubClicks.filter(time => now - time < 2000), now];
    if (hubClicks.length >= 5) { hubClicks = []; motion.takeOff(); }
  });

  for (const button of classButtons) button.addEventListener("click", () => dispatch({ type: "chooseClass", vehicleClass: button.dataset.class }));
  request.querySelector(".request-back").addEventListener("click", () => dispatch({ type: "back" }));
  request.querySelector(".request-reset").addEventListener("click", () => dispatch({ type: "reset" }));
  request.addEventListener("keydown", event => { if (event.key === "Escape") dispatch({ type: "reset" }); });
}

// «Prima di partire» (TL-25): la meta scelta divide il prezzo in acconto e saldo, apre e chiude le condizioni
// da concordare e segna il modo di pagamento. Senza JavaScript resta visibile tutto, con Torino come esempio.
const planner = document.querySelector(".planner");
if (planner) {
  const money = cents => "€" + (cents % 100 === 0 ? String(cents / 100) : (cents / 100).toFixed(2).replace(".", english ? "." : ","));
  const field = name => planner.querySelector(`[data-split="${name}"]`);
  const request = document.querySelector(".planner-request");
  const requestLabel = english ? "Request a transfer to " : "Richiedi un transfer per ";
  function showFare() {
    const chosen = planner.querySelector('input[name="planner-destination"]:checked');
    if (!chosen) return;
    const split = splitFare(Number(chosen.dataset.cents));
    field("deposit").textContent = money(split.deposit);
    field("balance").textContent = money(split.balance);
    field("total").textContent = money(split.total);
    planner.querySelector(".split-deposit").style.setProperty("--share", (split.deposit / split.total * 100).toFixed(2) + "%");
    if (request) {
      request.textContent = requestLabel + chosen.value;
      request.href = bookingLinks.build("email", { locale, pickup: english ? "Turin Airport" : "Aeroporto di Torino", destination: chosen.value, price: money(split.total) });
    }
  }
  planner.addEventListener("change", event => { if (event.target.name === "planner-destination") showFare(); });
  for (const toggle of planner.querySelectorAll(".toggle")) {
    const panel = document.getElementById(toggle.getAttribute("aria-controls"));
    toggle.setAttribute("aria-expanded", "false");
    panel.hidden = true;
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      panel.hidden = !open;
    });
  }
  const pays = [...planner.querySelectorAll(".pay")];
  for (const pay of pays) pay.addEventListener("click", () => { for (const other of pays) other.setAttribute("aria-pressed", String(other === pay)); });
  showFare();
}
