"use strict";

const classes = {
  signature: "Signature",
  business: "Business",
  suv: "SUV",
  van: "Van",
};
const filters = document.querySelector("#filters");
const count = document.querySelector("#count");
const grid = document.querySelector("#cars");
const template = document.querySelector("#car-card");
const hero = document.querySelector("#hero-photo");
const heroCredit = document.querySelector("#hero-credit");
const english = document.documentElement.lang === "en";
const motion = setupMotion(document.querySelector(".hero"), {
  gsap: window.gsap,
  reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
  mapVisible: document.documentElement.classList.contains("motion"),
});
const locale = english ? "en" : "it";

function createCar(car) {
  const article = template.content.firstElementChild.cloneNode(true);
  article.dataset.class = car.category;
  const image = article.querySelector("img");
  image.alt = car.name + (english ? " in black" : " in nero");
  article.querySelector(".car-class").textContent = classes[car.category];
  article.querySelector("h3").textContent = car.name;
  const capacity = document.createElement("p");
  capacity.className = "car-capacity";
  capacity.textContent = car.referenceSeats
    ? (english ? "Reference capacity: " : "Capienza indicativa: ") + (car.referenceSeats - 1) + (english ? " passengers" : " passeggeri")
    : (english ? "Capacity confirmed by the operator" : "Capienza da confermare con l’operatore");
  article.querySelector(".car-info > div").append(capacity);
  if (car.wheelchairAvailable) {
    const accessible = document.createElement("p");
    accessible.className = "car-capacity";
    accessible.textContent = english ? "Wheelchair-accessible vehicle available" : "Veicolo accessibile in sedia a rotelle";
    capacity.after(accessible);
  }
  const link = article.querySelector(".car-link");
  link.href = bookingLinks.build("email", { locale, model: car.name });
  link.setAttribute("aria-label", (english ? "Request " : "Richiedi ") + car.name + " via email");
  mountFleetImage(image, car, car.alternate);
  return article;
}

function selectClass(category, { animate = true } = {}) {
  for (const button of filters.children) {
    button.setAttribute("aria-pressed", String(button.dataset.class === category));
  }
  let visible = 0;
  for (const card of grid.children) {
    card.hidden = category !== "all" && card.dataset.class !== category;
    if (!card.hidden) visible++;
  }
  const unit = english ? (visible === 1 ? "model" : "models") : (visible === 1 ? "modello" : "modelli");
  count.textContent = visible + " " + unit;
  if (animate) motion.reveal([...grid.children].filter(card => !card.hidden));
}

grid.append(...fleet.map(createCar));
for (const [category, label] of Object.entries({ all: english ? "All" : "Tutti", ...classes })) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.class = category;
  button.textContent = label;
  button.addEventListener("click", () => selectClass(category));
  filters.append(button);
}
selectClass("all", { animate: false });
mountFleetImage(hero, { image: hero.getAttribute("src"), page: heroReference.page }, heroReference, heroCredit);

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
  const classLabel = value => value === "any" ? "" : (english ? classes[value] + " class" : "Classe " + classes[value]);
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

  for (const button of classButtons) button.addEventListener("click", () => dispatch({ type: "chooseClass", vehicleClass: button.dataset.class }));
  request.querySelector(".request-back").addEventListener("click", () => dispatch({ type: "back" }));
  request.querySelector(".request-reset").addEventListener("click", () => dispatch({ type: "reset" }));
  request.addEventListener("keydown", event => { if (event.key === "Escape") dispatch({ type: "reset" }); });
}
