"use strict";

// Classi di servizio (TL-24): nomi e limiti di passeggeri in fleet.js.
const classes = Object.fromEntries(vehicleClasses.map(item => [item.id, document.documentElement.lang === "en" ? item.en : item.it]));
const filters = document.querySelector("#filters");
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
  // TL-40: le foto non sono tutte di auto nere, quindi il testo alternativo dice solo il modello.
  image.alt = car.name;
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
  // TL-39: le foto fornite dal PM stanno in assets/fleet/; dalla pagina inglese il percorso parte da «../».
  const local = source => source && !/^https:/.test(source.image) ? { ...source, image: (english ? "../" : "") + source.image } : source;
  // TL-47: `focus` e `zoom` di ogni foto portano l'auto al centro della cella; la riserva ha un'altra inquadratura.
  const aim = (photo, { focus = "", zoom = "" } = {}) => {
    photo.style.objectPosition = focus;
    photo.style.transformOrigin = focus;
    photo.style.scale = String(zoom);
  };
  aim(image, car);
  image.addEventListener("error", () => aim(image), { once: true });
  mountFleetImage(image, local(car), local(car.alternate));
  // TL-47: le foto in più stanno nella stessa cella e si alternano in dissolvenza (3 s ciascuna, style.css). Sono
  // decorative: se una non si carica esce dal giro e data-photos dice quante ne restano.
  const frame = image.parentElement;
  const extras = (car.photos ?? []).map(source => {
    const photo = image.cloneNode();
    photo.alt = "";
    photo.className = "car-photo-more";
    aim(photo, source);
    photo.addEventListener("error", () => { photo.remove(); countPhotos(); });
    frame.append(photo);
    return [photo, source];
  });
  const countPhotos = () => { frame.dataset.photos = String(frame.querySelectorAll("img").length); };
  countPhotos();
  for (const [photo, source] of extras) mountFleetImage(photo, local(source));
  return article;
}

function selectClass(category, { animate = true } = {}) {
  for (const button of filters.children) {
    button.setAttribute("aria-pressed", String(button.dataset.class === category));
  }
  // TL-40: nessun conteggio dei modelli a schermo; il filtro scelto si legge da aria-pressed.
  for (const card of grid.querySelectorAll(".car:not([data-copy])")) {
    card.hidden = category !== "all" && card.dataset.class !== category;
  }
  marquee?.refresh();
  if (animate) motion.reveal([...grid.children].filter(card => !card.hidden && !card.hasAttribute("data-copy")));
}

// TL-34: ordine mescolato tra le classi, nuovo a ogni apertura della pagina (fleet.js, mixedOrder).
grid.append(...mixedOrder(fleet).map(index => createCar(fleet[index], index)));
// TL-36: ogni modello ha il suo stallo nella rimessa (P01…), che resta lo stesso con i filtri.
[...grid.children].forEach((card, position) => { card.dataset.bay = `P${String(position + 1).padStart(2, "0")}`; });
for (const [category, label] of Object.entries({ all: english ? "All" : "Tutti", ...classes })) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.class = category;
  // TL-40: la segnaletica dei filtri mostra solo la classe, senza il numero di modelli.
  button.textContent = label;
  button.addEventListener("click", () => selectClass(category));
  filters.append(button);
}
selectClass("all", { animate: false });
// Le copie dell'anello si creano come le schede vere, così anche le loro foto hanno le fonti di riserva.
marquee = setupMarquee(grid, {
  reduced: document.documentElement.dataset.motion === "reduce",
  copy: card => {
    const copy = createCar(fleet[Number(card.dataset.index)], Number(card.dataset.index));
    copy.dataset.bay = card.dataset.bay;
    return copy;
  },
  // TL-41: il nastro scorre senza soste e si ferma solo al passaggio del mouse, al tocco o con il fuoco
  // (prima, dal TL-36, sostava 1,4 s a ogni stallo). La modalità `bays` resta in motion.js ma non si usa.
});
mountFleetImage(hero, { image: hero.getAttribute("src"), page: heroReference.page }, heroReference);

for (const link of document.querySelectorAll(".top-cta, .contact-actions a, .tariffs-action")) {
  const existing = link.getAttribute("href");
  const channel = existing.startsWith("tel:") ? "phone" : existing.startsWith("mailto:") ? "email" : "whatsapp";
  const pickup = link.classList.contains("tariffs-action") ? (english ? "Turin Airport" : "Aeroporto di Torino") : "";
  link.href = bookingLinks.build(channel, { locale, pickup });
}

// TL-35: prezzi per meta e classe da pricing.js. Classi prenotabili: con tariffa e con almeno un modello.
const bookable = pricing.availableClasses(vehicleClasses, fleet);
const money = cents => pricing.formatFare(cents, locale);
const routeName = routeId => pricing.getRoute(routeId)[english ? "en" : "it"];
const fromWord = english ? "from" : "da";
const fromFare = routeId => pricing.getFromFare(routeId, bookable);
const seatsText = classId => {
  const cars = fleet.filter(car => car.category === classId);
  const min = Math.min(...cars.map(car => car.passengers[0]));
  const max = Math.max(...cars.map(car => car.passengers[1]));
  return `${min}–${max} ${english ? "passengers" : "passeggeri"}`;
};
// Aggiorna un importo; se cambia e il movimento è acceso, un breve passaggio lo segnala (CSS .price-tick).
function setPrice(element, text) {
  if (!element || element.textContent === text) return;
  element.textContent = text;
  if (document.documentElement.dataset.motion === "reduce") return;
  element.classList.remove("price-tick");
  void element.offsetWidth;
  element.classList.add("price-tick");
}

// Mappa delle mete: il prezzo «da» è quello della classe prenotabile più economica.
for (const tariff of document.querySelectorAll(".tariff[data-route]")) {
  tariff.querySelector("p").textContent = `${fromWord} ${money(fromFare(tariff.dataset.route))}`;
}

// Richiesta in tre passi (TL-11, prezzi per classe TL-35). Lo stato tiene meta e classe; il prezzo si ricalcola.
const request = document.querySelector("#request");
if (request) {
  const stops = [...document.querySelectorAll(".route .tariff[data-route]")];
  const summary = request.querySelector("#request-summary");
  const classGroup = request.querySelector(".request-classes");
  const sendLinks = [...request.querySelectorAll(".request-send a")];
  const pickup = english ? "Turin Airport" : "Aeroporto di Torino";
  const board = request.querySelector(".flap-board");
  const ticket = request.querySelector(".ticket");
  const ticketNote = request.querySelector("#ticket-note");
  const ticketField = name => ticket?.querySelector(`[data-ticket="${name}"]`);
  const fareField = name => request.querySelector(`[data-fare="${name}"]`);
  const anyLabel = english ? "Any class" : "Indifferente";
  const anyNote = english ? "Class, car and fare confirmed by the operator" : "Classe, auto e prezzo confermati dall’operatore";
  const toConfirm = english ? "to be confirmed" : "da confermare";
  let state = requestFlow.initial;

  // Pulsanti delle classi: nome, descrizione, capienza e prezzo, creati da pricing.js e fleet.js.
  const classButtons = [...bookable, "any"].map(classId => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.class = classId;
    button.setAttribute("aria-pressed", "false");
    const name = document.createElement("span");
    name.className = "class-name";
    name.textContent = classId === "any" ? anyLabel : classes[classId];
    const detail = document.createElement("span");
    detail.className = "class-detail";
    const note = vehicleClasses.find(item => item.id === classId)?.note;
    detail.textContent = classId === "any" ? anyNote : [note, seatsText(classId)].filter(Boolean).join(" · ");
    const price = document.createElement("b");
    price.className = "class-price";
    button.append(name, detail, price);
    button.addEventListener("click", () => dispatch({ type: "chooseClass", vehicleClass: classId }));
    classGroup.append(button);
    return button;
  });

  const stopButtons = stops.map(stop => {
    const route = stop.dataset.route;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "stop-select";
    button.dataset.route = route;
    button.setAttribute("aria-label", `${english ? "Choose" : "Scegli"} ${routeName(route)}, ${fromWord} ${money(fromFare(route))}`);
    button.addEventListener("click", () => dispatch({ type: "chooseDestination", route }));
    stop.append(button);
    // TL-14: la linea della fermata resta accesa al passaggio del puntatore o del focus.
    const index = stops.indexOf(stop);
    stop.addEventListener("pointerenter", () => motion.highlight(index));
    stop.addEventListener("pointerleave", () => motion.highlight(null));
    stop.addEventListener("focusin", () => motion.highlight(index));
    stop.addEventListener("focusout", () => motion.highlight(null));
    return button;
  });

  // Prezzo della richiesta corrente: per una classe precisa il prezzo con acconto e saldo; per «any» il «da».
  function currentFare() {
    if (!state.route) return null;
    if (state.vehicleClass && state.vehicleClass !== "any") {
      return { estimate: false, ...pricing.calculatePaymentSplit(pricing.getRouteFare(state.route, state.vehicleClass)) };
    }
    return { estimate: true, ...pricing.calculatePaymentSplit(fromFare(state.route)) };
  }

  function render(previous) {
    request.hidden = state.step === "meta";
    for (const button of stopButtons) {
      const chosen = state.step !== "meta" && button.dataset.route === state.route;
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
    for (const button of classButtons) {
      const classId = button.dataset.class;
      button.setAttribute("aria-pressed", String(classId === state.vehicleClass));
      if (state.route) {
        setPrice(button.querySelector(".class-price"), classId === "any" ? `${fromWord} ${money(fromFare(state.route))}` : money(pricing.getRouteFare(state.route, classId)));
      }
    }
    const fare = currentFare();
    const chosenClass = state.vehicleClass ? (state.vehicleClass === "any" ? anyLabel : classes[state.vehicleClass]) : "";
    const priceText = fare ? (fare.estimate ? `${fromWord} ${money(fare.total)}` : money(fare.total)) : "";
    const place = state.route ? routeName(state.route) : "";
    summary.textContent = state.route
      ? [`${pickup} → ${place}`, chosenClass, state.vehicleClass ? priceText : `${fromWord} ${money(fromFare(state.route))}`].filter(Boolean).join(" · ")
      : "";
    if (fare && state.step === "invio") {
      setPrice(fareField("total"), priceText);
      setPrice(fareField("deposit"), money(fare.deposit));
      setPrice(fareField("balance"), fare.estimate ? toConfirm : money(fare.balance));
    }
    for (const link of sendLinks) {
      link.href = link.dataset.channel === "phone" || !fare || !state.vehicleClass
        ? bookingLinks.build(link.dataset.channel, { locale, pickup })
        : bookingLinks.build(link.dataset.channel, { locale, pickup, destination: place, vehicleClass: fare.estimate ? `${anyLabel} (${toConfirm})` : chosenClass, fare, estimate: fare.estimate });
    }
    // TL-14: movimento in risposta alla scelta (taxi, tabellone, biglietto). Il testo resta nel riepilogo.
    const chosenIndex = stopButtons.findIndex(b => b.getAttribute("aria-pressed") === "true");
    if (state.route !== previous.route || (previous.step === "meta" && state.step === "auto")) {
      motion.ride(chosenIndex < 0 ? null : chosenIndex);
      if (chosenIndex >= 0) motion.flap(board, [place, `${fromWord} ${money(fromFare(state.route))}`]);
    }
    if (state.step === "meta") motion.ride(null);
    if (state.step === "invio" && ticket) {
      ticketField("destination").textContent = place;
      ticketField("price").textContent = priceText;
      ticketField("class").textContent = chosenClass;
      if (previous.step !== "invio") {
        ticketNote.textContent = "";
        motion.ticket(ticket);
      }
    }
    // Il focus segue il passo, così tastiera e lettori di schermo restano nel punto giusto.
    if (state.step === "auto" && previous.step !== "auto") (classButtons.find(b => b.dataset.class === state.vehicleClass) ?? classButtons[0]).focus();
    if (state.step === "invio" && previous.step !== "invio") sendLinks[0].focus();
    if (state.step === "meta" && previous.step !== "meta") {
      (stopButtons.find(b => b.dataset.route === previous.route) ?? stopButtons[0]).focus();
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

  request.querySelector(".request-back").addEventListener("click", () => dispatch({ type: "back" }));
  request.querySelector(".request-reset").addEventListener("click", () => dispatch({ type: "reset" }));
  request.addEventListener("keydown", event => { if (event.key === "Escape") dispatch({ type: "reset" }); });
}

// «Prima di partire» (TL-25, classi TL-35): meta e classe danno il prezzo da pricing.js, diviso in acconto e
// saldo; le scelte mostrano il prezzo di ogni meta per la classe scelta e di ogni classe per la meta scelta.
// Senza JavaScript resta visibile tutto, con Torino e Business Class come esempio.
const planner = document.querySelector(".planner");
if (planner) {
  const field = name => planner.querySelector(`[data-split="${name}"]`);
  const request = document.querySelector(".planner-request");
  const requestLabel = english ? "Request a transfer to " : "Richiedi un transfer per ";
  // Classi senza modelli non si offrono.
  for (const input of planner.querySelectorAll('input[name="planner-class"]')) {
    if (!bookable.includes(input.value)) input.closest(".chip").hidden = true;
  }
  function showFare() {
    const routeInput = planner.querySelector('input[name="planner-destination"]:checked');
    const classInput = planner.querySelector('input[name="planner-class"]:checked');
    if (!routeInput || !classInput) return;
    const route = routeInput.value;
    const classId = classInput.value;
    const split = pricing.calculatePaymentSplit(pricing.getRouteFare(route, classId));
    setPrice(field("deposit"), money(split.deposit));
    setPrice(field("balance"), money(split.balance));
    setPrice(field("total"), money(split.total));
    planner.querySelector(".split-deposit").style.setProperty("--share", (split.deposit / split.total * 100).toFixed(2) + "%");
    for (const price of planner.querySelectorAll("[data-route-price]")) setPrice(price, money(pricing.getRouteFare(price.dataset.routePrice, classId)));
    for (const price of planner.querySelectorAll("[data-class-price]")) setPrice(price, money(pricing.getRouteFare(route, price.dataset.classPrice)));
    if (request) {
      request.textContent = requestLabel + routeName(route);
      request.href = bookingLinks.build("email", { locale, pickup: english ? "Turin Airport" : "Aeroporto di Torino", destination: routeName(route), vehicleClass: classes[classId], fare: split });
    }
  }
  planner.addEventListener("change", event => { if (event.target.name === "planner-destination" || event.target.name === "planner-class") showFare(); });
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

// TL-42: app installabile e consultabile senza rete. Un solo service worker per IT ed EN, nella radice del sito;
// se il browser non lo supporta o la registrazione fallisce, il sito funziona come prima.
if ("serviceWorker" in navigator) {
  addEventListener("load", () => {
    navigator.serviceWorker.register(english ? "../sw.js" : "sw.js", { scope: english ? "../" : "./" }).catch(() => {});
  });
}
