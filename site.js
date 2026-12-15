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
const email = "taxilux@gmail.com";
const english = document.documentElement.lang === "en";

function requestLink(model) {
  if (english) {
    const subject = encodeURIComponent("TaxiLux transfer request — " + model);
    const body = encodeURIComponent(
      "Hello, I would like to request a transfer.\n\nPreferred vehicle: " + model +
      "\nDate and time:\nPickup:\nDestination:\nNumber of passengers:\n\nThank you."
    );
    return "mailto:" + email + "?subject=" + subject + "&body=" + body;
  }
  const subject = encodeURIComponent("Richiesta transfer TaxiLux — " + model);
  const body = encodeURIComponent(
    "Buongiorno, vorrei richiedere un transfer.\n\nModello preferito: " + model +
    "\nData e orario:\nPartenza:\nDestinazione:\nNumero di passeggeri:\n\nGrazie."
  );
  return "mailto:" + email + "?subject=" + subject + "&body=" + body;
}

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
  const link = article.querySelector(".car-link");
  link.href = requestLink(car.name);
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
