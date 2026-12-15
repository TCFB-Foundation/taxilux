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
const locale = english ? "en" : "it";

function setPhoto(image, sources, credit) {
  let index = 0;
  const next = () => {
    if (index >= sources.length) {
      image.hidden = true;
      image.removeEventListener("error", next);
      return;
    }
    const source = sources[index++];
    if (credit) credit.href = source.page;
    image.src = source.image;
  };
  image.addEventListener("error", next);
  next();
}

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
  setPhoto(image, car.alternate ? [car, car.alternate] : [car]);
  return article;
}

function selectClass(category) {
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
for (const link of document.querySelectorAll(".classbar a")) {
  link.addEventListener("click", () => selectClass(link.dataset.class));
}
selectClass("all");
setPhoto(hero, [heroReference], heroCredit);

for (const link of document.querySelectorAll(".top-cta, .contact-actions a, .tariffs-action")) {
  const existing = link.getAttribute("href");
  const channel = existing.startsWith("tel:") ? "phone" : existing.startsWith("mailto:") ? "email" : "whatsapp";
  const pickup = link.classList.contains("tariffs-action") ? (english ? "Turin Airport" : "Aeroporto di Torino") : "";
  link.href = bookingLinks.build(channel, { locale, pickup });
}
