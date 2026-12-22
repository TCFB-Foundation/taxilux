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
const menuMotion = document.querySelector(".menu-motion");
if (motionToggle) {
  const page = document.documentElement;
  const apply = reduce => {
    motionToggle.setAttribute("aria-checked", String(!reduce));
    menuMotion?.setAttribute("aria-checked", String(!reduce));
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

// Apre la richiesta guidata (TL-49); la funzione vera arriva più sotto, insieme al pannello.
let startRequest = () => {};

// TL-51: da una copia dell'anello il fuoco, alla chiusura, torna alla scheda vera.
const realCard = index => grid.querySelector(`.car:not([data-copy])[data-index="${index}"]`);

const passengersText = ({ passengers: [min, max] }) => `${min}–${max} ${english ? "passengers" : "passeggeri"}`;
const luggageText = ({ luggage: [large, cabin] }) => english
  ? `${large} large + ${cabin} cabin ${cabin === 1 ? "bag" : "bags"}`
  : `${large} valigie + ${cabin} a mano`;

// TL-55: contrassegni veri per tutte le versioni del modello (FLOTTA.md), con la spiegazione per «Dettagli».
const badges = [
  { id: "electric", line: "M13 3 5 13.5h6L10.5 21 19 10.5h-6.2Z", has: car => car.electric, it: ["Elettrica", "motore solo elettrico, viaggio silenzioso"], en: ["Electric", "electric motor only, a quiet ride"] },
  { id: "awd", word: "4×4", has: car => car.awd, it: ["Trazione integrale", "utile sulle strade di montagna in inverno"], en: ["All-wheel drive", "useful on mountain roads in winter"] },
  { id: "access", line: "M12.6 4.4a1.6 1.6 0 1 0 3.2 0 1.6 1.6 0 1 0-3.2 0M13.8 8l-2.2 5.6h4.8l1.6 5.4M13.4 9 9.6 8.2 7 10.6M8.6 12.4a4.8 4.8 0 1 0 5.6 6.2", has: car => car.wheelchairAvailable, it: ["Accessibile in sedia a rotelle", "l’operatore conferma l’allestimento"], en: ["Wheelchair accessible", "the operator confirms the fittings"] },
];
const badgesOf = car => badges.filter(badge => badge.has(car)).map(({ id, line, word, [locale]: [label, note] }) => ({ id, line, word, label, note }));
// TL-61: simbolo a linee come passeggeri e bagagli; la trazione integrale è la sigla «4×4». Il nome lo dicono il testo
// accanto o quello per i lettori di schermo.
const badgeSymbol = ({ line, word }) => {
  if (word) {
    const text = document.createElement("span");
    text.className = "badge-word";
    text.setAttribute("aria-hidden", "true");
    text.textContent = word;
    return text;
  }
  const make = (name, attributes) => {
    const node = document.createElementNS("http://www.w3.org/2000/svg", name);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    return node;
  };
  const svg = make("svg", { class: "line-icon", viewBox: "0 0 24 24", width: 22, height: 22, "aria-hidden": "true", focusable: "false" });
  svg.append(make("path", { d: line }));
  return svg;
};

// TL-55: finestra «Dettagli», una sola per tutte le schede. Il prezzo «da» della classe sta solo qui.
const carDetails = document.querySelector("#car-details");
let detailsIndex = null;
function openDetails(index) {
  const car = fleet[index];
  const detail = name => carDetails.querySelector(`[data-detail="${name}"]`);
  detailsIndex = index;
  carDetails.querySelector(".car-class").textContent = classes[car.category];
  carDetails.querySelector("h2").textContent = car.name;
  carDetails.querySelector(".car-details-use").textContent = vehicleUses[car.use][locale];
  detail("passengers").textContent = car.passengers.join("–");
  detail("luggage").textContent = luggageText(car);
  const [cheapest] = [...pricing.routes].sort((a, b) => a.baseCents - b.baseCents);
  const price = pricing.formatFare(pricing.getRouteFare(cheapest.id, car.category), locale);
  detail("price").textContent = english
    ? `from ${price} per vehicle (airport → ${cheapest.en})`
    : `da ${price} per veicolo (aeroporto → ${cheapest.it})`;
  carDetails.querySelector(".car-details-badges").replaceChildren(...badgesOf(car).map(badge => {
    const item = document.createElement("li");
    const text = document.createElement("span");
    const name = document.createElement("strong");
    name.textContent = badge.label;
    text.append(name, `: ${badge.note}.`);
    item.append(badgeSymbol(badge), text);
    return item;
  }));
  carDetails.querySelector(".car-whatsapp").href = bookingLinks.build("whatsapp", { locale, model: car.name });
  carDetails.showModal();
  carDetails.scrollTop = 0;
  carDetails.querySelector("h2").focus({ preventScroll: true });
}
carDetails.querySelector(".request-close").addEventListener("click", () => carDetails.close());
carDetails.addEventListener("click", event => { if (event.target === carDetails) carDetails.close(); });
carDetails.addEventListener("close", () => {
  if (detailsIndex !== null) realCard(detailsIndex).querySelector(".car-more").focus({ preventScroll: true });
  detailsIndex = null;
});
carDetails.querySelector(".car-request").addEventListener("click", () => {
  const index = detailsIndex;
  detailsIndex = null;
  carDetails.close();
  startRequest(realCard(index).querySelector(".car-request"), { model: fleet[index].name, vehicleClass: fleet[index].category });
});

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
  // TL-61: i nomi lunghi si stringono e restano su una riga (style.css).
  if (car.name.length > 25) article.querySelector("h3").dataset.name = car.name.length > 30 ? "longest" : "long";
  // TL-61: una riga sola di icone: numeri brevi da vedere, frase intera al passaggio del mouse e per i lettori di schermo.
  const describe = (item, name, short) => {
    const full = document.createElement("span");
    item.title = name;
    full.className = "visually-hidden";
    full.textContent = name;
    if (short) {
      const text = document.createElement("span");
      text.setAttribute("aria-hidden", "true");
      text.textContent = short;
      item.append(text);
    }
    item.append(full);
    return item;
  };
  describe(article.querySelector(".car-capacity"), passengersText(car), `${min}–${max}`);
  describe(article.querySelector(".car-luggage"), luggageText(car), car.luggage.join("+"));
  article.querySelector(".car-spec").append(...badgesOf(car).map(badge => {
    const item = document.createElement("li");
    item.dataset.badge = badge.id;
    item.append(badgeSymbol(badge));
    return describe(item, badge.label);
  }));
  const more = article.querySelector(".car-more");
  more.setAttribute("aria-label", more.textContent + ": " + car.name);
  more.addEventListener("click", () => openDetails(index));
  // TL-49: «Richiedi» apre la richiesta guidata con questo modello già scelto.
  const start = article.querySelector(".car-request");
  start.setAttribute("aria-label", (english ? "Request " : "Richiedi ") + car.name);
  start.addEventListener("click", () => {
    startRequest(realCard(index).querySelector(".car-request"), { model: car.name, vehicleClass: car.category });
  });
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

// TL-51: le dissolvenze partono tutte dall'inizio della pagina, così scheda e copia mostrano la stessa foto quando
// l'anello ricomincia, anche dopo un filtro o una foto mancante; la fase di ogni stallo resta in --photo-delay.
grid.addEventListener("animationstart", event => {
  if (!event.animationName.startsWith("photo-")) return;
  for (const animation of event.target.getAnimations()) if (animation.animationName === event.animationName) animation.startTime = 0;
});

// TL-34: ordine mescolato tra le classi, nuovo a ogni apertura della pagina (fleet.js, mixedOrder).
grid.append(...mixedOrder(fleet).map(index => createCar(fleet[index], index)));
// TL-36: ogni modello ha il suo stallo nella rimessa (P01…), che resta lo stesso con i filtri.
[...grid.children].forEach((card, position) => {
  card.dataset.bay = `P${String(position + 1).padStart(2, "0")}`;
  // TL-51: ogni stallo ha la sua fase (0,7 s dal precedente), così le foto non cambiano tutte insieme.
  card.style.setProperty("--photo-delay", `-${((position * 0.7) % 9 + 0.8).toFixed(1)}s`);
});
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
    copy.style.setProperty("--photo-delay", card.style.getPropertyValue("--photo-delay"));
    return copy;
  },
  // TL-41: il nastro scorre senza soste e si ferma solo al passaggio del mouse, al tocco o con il fuoco
  // (prima, dal TL-36, sostava 1,4 s a ogni stallo). La modalità `bays` resta in motion.js ma non si usa.
});
mountFleetImage(hero, { image: hero.getAttribute("src"), page: heroReference.page }, heroReference);

for (const link of document.querySelectorAll(".top-cta, .offline-note a, .contact-actions a, .tariffs-action, .quick-bar a[href^='tel:']")) {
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
// TL-53: la classe dichiara il suo massimo anche se un modello ne porta di più (Traverse); quel numero si
// sceglie solo con il modello.
const classMax = (classId, cars) => {
  const rule = vehicleClasses.find(item => item.id === classId);
  return Math.min(rule?.max ?? Infinity, Math.max(...cars.map(car => car.passengers[1])));
};
const seatsText = classId => {
  const cars = fleet.filter(car => car.category === classId);
  const min = Math.min(...cars.map(car => car.passengers[0]));
  const max = classMax(classId, cars);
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
  const classGroup = request.querySelector("[data-step-panel=\"auto\"] .request-classes");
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
  const details = request.querySelector(".request-details");
  const detailsError = request.querySelector(".request-error");
  const passengers = details.querySelector("select");
  const wide = matchMedia("(min-width: 900px)");
  let state = requestFlow.initial;
  // Da dove è partita la richiesta: lì torna il fuoco alla chiusura (TL-49).
  let opener = null;
  let beside = true;

  // Passo Meta del pannello: le stesse sei mete della mappa.
  const destinationButtons = stops.map(({ dataset: { route } }) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.route = route;
    const name = document.createElement("span");
    name.className = "class-name";
    name.textContent = routeName(route);
    const price = document.createElement("b");
    price.className = "class-price";
    button.append(name, price);
    button.addEventListener("click", () => dispatch({ type: "chooseDestination", route }));
    request.querySelector(".request-destinations").append(button);
    return button;
  });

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
    button.addEventListener("click", () => openFrom(button, true, { type: "chooseDestination", route }));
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

  // Il pannello è un <dialog>: modale (a tutto schermo) sul telefono e quando parte da una scheda, accanto alla
  // mappa quando parte dal primo schermo su schermi larghi.
  function showPanel() {
    const modal = !wide.matches || !beside;
    if (request.open && request.matches(":modal") === modal) return;
    if (request.open) request.close();
    if (modal) request.showModal(); else request.show();
  }

  // Passeggeri: da 1 al massimo del modello o della classe; con «Indifferente» il massimo della flotta.
  function renderDetails() {
    const cars = fleet.filter(car => state.model ? car.name === state.model : state.vehicleClass === "any" || car.category === state.vehicleClass);
    const max = String(classMax(state.model ? "" : state.vehicleClass, cars));
    if (passengers.dataset.max !== max) {
      passengers.dataset.max = max;
      passengers.replaceChildren(passengers.options[0], ...Array.from({ length: Number(max) }, (_, i) => new Option(String(i + 1))));
    }
    passengers.value = state.passengers;
  }

  function render(previous) {
    if (state.open) showPanel(); else request.close();
    for (const button of stopButtons) {
      const chosen = state.open && state.step !== "meta" && button.dataset.route === state.route;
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
    // Con un modello scelto il prezzo di ogni meta è già quello della sua classe.
    for (const button of destinationButtons) {
      const route = button.dataset.route;
      button.setAttribute("aria-pressed", String(route === state.route));
      button.querySelector(".class-price").textContent = state.model ? money(pricing.getRouteFare(route, state.vehicleClass)) : `${fromWord} ${money(fromFare(route))}`;
    }
    request.querySelector(".request-back").hidden = state.step === "meta";
    request.querySelector(".request-other").href = bookingLinks.build("whatsapp", { locale, model: state.model });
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
    summary.textContent = state.step === "meta" ? state.model : state.route
      ? [`${pickup} → ${place}`, state.model || chosenClass, state.vehicleClass ? priceText : `${fromWord} ${money(fromFare(state.route))}`].filter(Boolean).join(" · ")
      : "";
    // Al passo Invio il prezzo è quello della classe scelta: il tabellone con il prezzo «da» sparisce (TL-49).
    board.hidden = state.step !== "auto";
    if (state.step === "invio") renderDetails();
    if (fare && state.step === "invio") {
      setPrice(fareField("total"), priceText);
      setPrice(fareField("deposit"), money(fare.deposit));
      setPrice(fareField("balance"), fare.estimate ? toConfirm : money(fare.balance));
    }
    for (const link of sendLinks) {
      link.href = link.dataset.channel === "phone" || !fare || !state.vehicleClass
        ? bookingLinks.build(link.dataset.channel, { locale, pickup })
        : bookingLinks.build(link.dataset.channel, { locale, pickup, destination: place, vehicleClass: fare.estimate ? `${anyLabel} (${toConfirm})` : chosenClass, model: state.model, date: state.date, time: state.time, passengers: state.passengers, fare, estimate: fare.estimate });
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
      ticketField("class").textContent = state.model || chosenClass;
      if (previous.step !== "invio") {
        ticketNote.textContent = "";
        motion.ticket(ticket);
      }
    }
    // Il focus segue il passo, così tastiera e lettori di schermo restano nel punto giusto.
    if (state.step === "auto" && previous.step !== "auto") (classButtons.find(b => b.dataset.class === state.vehicleClass) ?? classButtons[0]).focus({ preventScroll: true });
    if (state.step === "invio" && previous.step !== "invio") sendLinks[0].focus({ preventScroll: true });
    if (state.open && state.step === "meta" && (!previous.open || previous.step !== "meta" || previous.model !== state.model)) request.querySelector("#request-heading").focus({ preventScroll: true });
    // Ogni passo si legge dall'inizio: nella finestra e, accanto alla mappa, nella pagina.
    if (state.open && (!previous.open || state.step !== previous.step)) {
      if (request.matches(":modal")) request.scrollTop = 0; else request.scrollIntoView({ block: "start" });
    }
    if (!state.open) {
      for (const input of details.querySelectorAll("input")) input.value = "";
      detailsError.textContent = "";
      opener?.focus({ preventScroll: true });
    }
  }

  function dispatch(action) {
    const previous = state;
    state = requestFlow.next(state, action);
    if (state !== previous) render(previous);
  }

  function openFrom(element, fromHero, action) {
    opener = element;
    beside = fromHero;
    dispatch(action);
  }
  startRequest = (element, { model, vehicleClass, route } = {}) => openFrom(element, element.dataset.request === "hero", { type: "start", model, vehicleClass, route });
  for (const link of document.querySelectorAll("[data-request]")) {
    link.addEventListener("click", event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      startRequest(link);
    });
  }

  // TL-50: la scorciatoia dell'icona apre la pagina con #request. L'ancora si toglie, così una ricarica non riapre il pannello.
  const openFromShortcut = () => {
    if (location.hash !== "#request") return;
    history.replaceState(null, "", location.pathname + location.search);
    startRequest(document.querySelector('[data-request="hero"]'));
  };
  addEventListener("hashchange", openFromShortcut);
  openFromShortcut();

  // Data, orario e passeggeri restano nella pagina e nel messaggio (TL-49): niente archivio e niente invio.
  details.addEventListener("input", event => {
    const field = event.target;
    if (field.name === "date") {
      const now = new Date();
      field.min = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(part => String(part).padStart(2, "0")).join("-");
      const past = field.value !== "" && field.value < field.min;
      detailsError.textContent = past ? (english ? "Choose a date from today onwards." : "Scegli una data da oggi in poi.") : "";
      field.setAttribute("aria-invalid", String(past));
      dispatch({ type: "setDetails", date: past ? "" : field.value });
    } else dispatch({ type: "setDetails", [field.name]: field.value });
  });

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
  request.querySelector(".request-close").addEventListener("click", () => dispatch({ type: "reset" }));
  request.addEventListener("keydown", event => { if (event.key === "Escape") dispatch({ type: "reset" }); });
  // Esc del browser e gesto «indietro» del telefono chiudono la finestra passando dallo stesso stato.
  request.addEventListener("cancel", event => { event.preventDefault(); dispatch({ type: "reset" }); });
}

// «Quanto costa» (TL-25, classi TL-35): meta e classe danno il prezzo da pricing.js, diviso in acconto e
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
  // TL-54: il pulsante apre la richiesta guidata con meta e classe scelte qui; senza JavaScript resta l'email.
  request?.addEventListener("click", event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const chosen = name => planner.querySelector(`input[name="planner-${name}"]:checked`).value;
    startRequest(request, { route: chosen("destination"), vehicleClass: chosen("class") });
  });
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

// TL-50: riquadro «TaxiLux sul telefono». Compare solo se il browser permette l'installazione; su iPhone e iPad, dove
// il pulsante non esiste, mostra i passi. La finestra del browser si apre solo dopo il tocco.
const install = document.querySelector("#app");
if (install) {
  const button = install.querySelector(".install-button");
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const installed = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  let invite = null;
  if (ios && !installed) {
    install.querySelector(".install-ios").hidden = false;
    install.hidden = false;
  }
  addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    invite = event;
    button.hidden = false;
    install.hidden = false;
  });
  addEventListener("appinstalled", () => { install.hidden = true; });
  button.addEventListener("click", async () => {
    if (!invite) return;
    const current = invite;
    invite = null;
    try { await current.prompt(); await current.userChoice; } catch (error) { /* Finestra non disponibile: resta il menu del browser. */ }
    install.hidden = true;
  });
}

// TL-57: sul telefono il menu si apre dal basso. Contiene le sezioni che non stanno nella barra, le animazioni,
// l'installazione (solo quando il riquadro «TaxiLux sul telefono» è disponibile) e la politica.
const menu = document.querySelector("#menu");
if (menu) {
  const menuInstall = menu.querySelector(".menu-install");
  document.querySelector(".tab-menu").addEventListener("click", () => {
    menuInstall.hidden = !install || install.hidden;
    menu.showModal();
  });
  menu.addEventListener("click", event => {
    if (event.target === menu || event.target.closest("a, .request-close")) menu.close();
  });
  menuMotion.addEventListener("click", () => motionToggle.click());
  menuInstall.addEventListener("click", event => {
    const button = install.querySelector(".install-button");
    if (button.hidden) return;
    event.preventDefault();
    button.click();
  });
}

// TL-57: testi secondari che sul telefono si aprono con un tocco. Il foglio di stile li chiude solo sotto 720 px;
// senza JavaScript restano aperti.
for (const button of document.querySelectorAll(".more")) {
  const panel = document.getElementById(button.getAttribute("aria-controls"));
  const show = open => {
    button.setAttribute("aria-expanded", String(open));
    panel.classList.toggle("is-closed", !open);
  };
  show(false);
  button.addEventListener("click", () => show(button.getAttribute("aria-expanded") !== "true"));
}

// TL-58: una riga che scorre di lato e non contiene comandi si raggiunge con Tab, così le frecce la fanno scorrere.
if ("ResizeObserver" in globalThis) {
  const rows = new ResizeObserver(entries => {
    for (const { target: row } of entries) {
      if (row.scrollWidth > row.clientWidth) row.tabIndex = 0; else row.removeAttribute("tabindex");
    }
  });
  for (const row of document.querySelectorAll(".figures-list, .included .needs-grid, .journey-list, .drivers-grid, .reviews-grid")) rows.observe(row);
}

// TL-50: avviso senza rete, con il telefono che funziona anche senza dati.
const offlineNote = document.querySelector(".offline-note p");
if (offlineNote) {
  const showConnection = () => { offlineNote.hidden = navigator.onLine; };
  addEventListener("online", showConnection);
  addEventListener("offline", showConnection);
  showConnection();
}

// TL-42: app installabile e consultabile senza rete. Un solo service worker per IT ed EN, nella radice del sito;
// se il browser non lo supporta o la registrazione fallisce, il sito funziona come prima.
if ("serviceWorker" in navigator) {
  addEventListener("load", () => {
    navigator.serviceWorker.register(english ? "../sw.js" : "sw.js", { scope: english ? "../" : "./" }).catch(() => {});
    // TL-56: nell'app installata la prima foto di ogni modello si salva subito, una alla volta, così la flotta si vede
    // anche senza rete. Non con il risparmio dati; dal browser si salvano solo le foto già viste.
    const app = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
    if (!app || navigator.connection?.saveData) return;
    navigator.serviceWorker.ready.then(async () => {
      for (const { image } of fleet) {
        if (!image.startsWith("https:")) continue;
        const photo = new Image();
        photo.referrerPolicy = "no-referrer";
        photo.src = image;
        await photo.decode().catch(() => {});
      }
    });
  });
}
