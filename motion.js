"use strict";

// Movimento del redesign v2 (TL-12, TL-14).
// Un solo momento parte da solo: all'apertura le linee della mappa si disegnano e ogni fermata si accende
// quando la linea la raggiunge, in meno di 3 s, poi tutto resta fermo (WCAG 2.2.2, TL-NF06).
// Il resto risponde a un'azione del visitatore e dura al massimo 1,2 s.
// Senza GSAP o con il pulsante «Riduci movimento» ogni metodo mostra subito lo stato finale (TL-15).

// Tempi e curve in un solo posto. Curve GSAP equivalenti a easings.net:
// power3.out = easeOutQuart, power2.inOut = easeInOutCubic, expo.out = easeOutExpo, back.out(1.7) = easeOutBack.
const TIMING = Object.freeze({
  intro: Object.freeze({ hub: 0.4, lineStart: 0.1, line: 1.6, stagger: 0.25, stop: 0.28 }),
  ride: Object.freeze({ min: 0.6, max: 1.2, fade: 0.2 }),
  flap: Object.freeze({ flip: 0.12, stagger: 0.06, flips: 6 }),
  ticket: 0.35,
  stamp: 0.28,
  tear: 0.6,
  reveal: 0.24,
  plane: 1.6,
});
const EASE = Object.freeze({ out: "power3.out", travel: "power2.inOut", panel: "expo.out", pop: "back.out(1.7)" });

// Coordinate delle fermate nella viewBox 820 × 560, nell'ordine delle tariffe in HTML (vedi style.css).
const STOP_POINTS = Object.freeze([[740, 440], [460, 340], [310, 340], [240, 120], [160, 340], [100, 500]]);
// Centro del pallino di ogni fermata dentro la sua etichetta: origine della trasformazione.
const STOP_ORIGINS = Object.freeze(["50% 11px", "50% 45px", "50% 45px", "50% 81px", "50% 45px", "11px 50%"]);
const FLAP_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

/** Per ogni fermata: linea su cui si trova, distanza lungo la linea e lunghezza della linea. */
function locateStops(lines) {
  return STOP_POINTS.map(([x, y]) => {
    let best = { line: 0, at: 0, total: 1, distance: Infinity };
    lines.forEach((line, index) => {
      const total = line.getTotalLength();
      for (let i = 0; i <= 400; i++) {
        const at = (total * i) / 400;
        const point = line.getPointAtLength(at);
        const distance = (point.x - x) ** 2 + (point.y - y) ** 2;
        if (distance < best.distance) best = { line: index, at, total, distance };
      }
    });
    return best;
  });
}

function setupMotion(root, { gsap, reducedMotion = false, mapVisible = true, mapMode = () => mapVisible } = {}) {
  let reduced = Boolean(reducedMotion);
  const animate = () => Boolean(root && gsap && !reduced);
  const lines = root ? [...root.querySelectorAll(".route-lines .line-branch, .route-lines .line-main")] : [];
  const stops = root ? [...root.querySelectorAll(".route .tariff")] : [];
  const trail = root?.querySelector(".ride-trail");
  const taxi = root?.querySelector(".ride-taxi");
  const boardTaxi = root?.querySelector(".board-taxi");
  const plane = root?.querySelector(".plane");
  let places = null;
  const place = index => (places ??= locateStops(lines))[index];
  let rideTween = null;
  let flapTimeline = null;

  // ---------- Apertura (un solo momento, ≤ 3 s) ----------
  let intro = null;
  if (animate() && mapVisible && lines.length > 0) {
    const t = TIMING.intro;
    const hub = root.querySelector(".route-hub");
    intro = gsap.timeline();
    if (hub) intro.fromTo(hub, { scale: 0.3, transformOrigin: "50% 50%" }, { scale: 1, duration: t.hub, ease: EASE.pop }, 0);
    lines.forEach((line, i) => {
      intro.fromTo(line, { strokeDashoffset: 1 }, { strokeDashoffset: 0, autoRound: false, duration: t.line, ease: "none" }, t.lineStart + i * t.stagger);
    });
    stops.forEach((stop, i) => {
      const p = place(i);
      const when = t.lineStart + p.line * t.stagger + (p.at / p.total) * t.line - 0.05;
      intro.fromTo(stop, { opacity: 0, scale: 0.6, transformOrigin: STOP_ORIGINS[i] }, { opacity: 1, scale: 1, duration: t.stop, ease: EASE.pop, clearProps: "transform" }, when);
    });
  }

  // ---------- Risposta al filtro della flotta ----------
  function reveal(items) {
    const list = [...items];
    if (!animate() || list.length === 0) return;
    gsap.fromTo(list, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: TIMING.reveal, stagger: 0.02, ease: EASE.out, clearProps: "opacity,transform" });
  }

  // ---------- Linea della fermata evidenziata (solo stato: la transizione è in CSS) ----------
  function highlight(index) {
    const route = root?.querySelector(".route");
    if (!route) return;
    const on = index != null && mapMode();
    route.toggleAttribute("data-hl", on);
    lines.forEach((line, i) => line.classList.toggle("is-hl", on && i === place(index).line));
  }

  // ---------- Taxi dall'aeroporto alla fermata scelta ----------
  function ride(index) {
    rideTween?.kill();
    if (index == null) {
      if (taxi) taxi.style.opacity = 0;
      if (boardTaxi) boardTaxi.style.opacity = 0;
      if (trail) trail.style.strokeDasharray = "0 2";
      return;
    }
    if (!mapMode()) return rideBoard(index);
    if (!trail || !taxi) return;
    const p = place(index);
    const line = lines[p.line];
    const share = p.at / p.total;
    trail.setAttribute("d", line.getAttribute("d"));
    const put = progress => {
      const at = p.at * progress;
      const a = line.getPointAtLength(at);
      const b = line.getPointAtLength(Math.min(at + 1, p.total));
      taxi.setAttribute("transform", `translate(${a.x} ${a.y}) rotate(${Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI})`);
      trail.style.strokeDasharray = `${share * progress} 2`;
    };
    if (!animate()) { put(1); taxi.style.opacity = 0; return; }
    taxi.style.opacity = 1;
    const longest = Math.max(...lines.map(l => l.getTotalLength()));
    const duration = TIMING.ride.min + (TIMING.ride.max - TIMING.ride.min) * (p.at / longest);
    const state = { progress: 0 };
    rideTween = gsap.timeline()
      .to(state, { progress: 1, duration, ease: EASE.travel, onUpdate: () => put(state.progress) })
      .to(taxi, { opacity: 0, duration: TIMING.ride.fade, ease: EASE.out });
  }

  function rideBoard(index) {
    const route = root.querySelector(".route");
    const origin = root.querySelector(".route-origin");
    if (!route || !origin || !boardTaxi) return;
    const box = route.getBoundingClientRect();
    const centre = el => { const r = el.getBoundingClientRect(); return r.top - box.top + r.height / 2; };
    const from = centre(origin);
    const to = centre(stops[index]);
    boardTaxi.style.opacity = 1;
    if (!animate()) { boardTaxi.style.transform = `translateY(${to}px)`; return; }
    rideTween = gsap.fromTo(boardTaxi, { y: from }, { y: to, duration: Math.min(TIMING.ride.min + 0.1 * index, TIMING.ride.max), ease: EASE.travel });
  }

  // ---------- Tabellone a palette ----------
  function flap(board, words) {
    if (!board) return;
    flapTimeline?.kill();
    const doc = board.ownerDocument;
    board.replaceChildren(...words.map((word, w) => {
      const row = doc.createElement("span");
      row.className = w === 0 ? "flap-row" : "flap-row flap-price";
      for (const char of word.toUpperCase()) {
        const tile = doc.createElement("span");
        tile.className = char === " " ? "flap flap-space" : "flap";
        tile.textContent = char;
        row.append(tile);
      }
      return row;
    }));
    if (!animate()) return;
    const f = TIMING.flap;
    flapTimeline = gsap.timeline();
    [...board.querySelectorAll(".flap:not(.flap-space)")].forEach((tile, i) => {
      const final = tile.textContent;
      for (let k = 0; k <= f.flips; k++) {
        const glyph = k === f.flips ? final : FLAP_GLYPHS[(i * 7 + k * 11) % FLAP_GLYPHS.length];
        flapTimeline.fromTo(tile, { rotateX: -90 }, { rotateX: 0, duration: f.flip, ease: "power1.out", onStart: () => { tile.textContent = glyph; } }, i * f.stagger + k * f.flip);
      }
    });
  }

  // ---------- Biglietto: entra e riceve il timbro; la matrice si strappa all'invio ----------
  function ticket(element) {
    if (!element) return;
    const stub = element.querySelector(".ticket-stub");
    if (stub) { delete stub.dataset.torn; stub.style.visibility = ""; }
    if (!animate()) return;
    if (stub) gsap.set(stub, { clearProps: "transform,opacity" });
    gsap.fromTo(element, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: TIMING.ticket, ease: EASE.panel, clearProps: "transform,opacity" });
    const stamp = element.querySelector(".stamp");
    if (stamp) gsap.fromTo(stamp, { scale: 1.6, opacity: 0, rotate: -18 }, { scale: 1, opacity: 1, rotate: -8, duration: TIMING.stamp, ease: EASE.pop, delay: 0.25 });
  }

  /** Strappa la matrice una sola volta. Restituisce true se l'ha strappata ora. */
  function tear(element) {
    const stub = element?.querySelector(".ticket-stub");
    if (!stub || stub.dataset.torn) return false;
    stub.dataset.torn = "1";
    if (!animate()) { stub.style.visibility = "hidden"; return true; }
    gsap.timeline()
      .to(element.querySelector(".ticket-body"), { x: -3, duration: 0.05, repeat: 3, yoyo: true, ease: "none" })
      .to(stub, { x: 46, y: 70, rotate: 22, opacity: 0, duration: TIMING.tear, ease: "power2.in" }, ">-0.05");
    return true;
  }

  // ---------- Aereo (cinque clic sull'aeroporto) ----------
  function takeOff() {
    if (!animate() || !plane || !mapMode()) return false;
    const state = { t: 0 };
    gsap.to(state, {
      t: 1, duration: TIMING.plane, ease: "power2.in",
      onStart: () => { plane.style.opacity = 1; },
      onUpdate: () => {
        const t = state.t;
        const slope = -300 * 1.4 * Math.max(t, 0.01) ** 0.4;
        plane.setAttribute("transform", `translate(${640 + 260 * t} ${220 - 300 * t ** 1.4}) rotate(${Math.atan2(slope, 260) * 180 / Math.PI}) scale(${1 + t * 0.8})`);
        plane.style.opacity = t > 0.8 ? (1 - t) * 5 : 1;
      },
    });
    return true;
  }

  return Object.freeze({
    animated: Boolean(intro),
    duration: intro ? intro.duration() : 0,
    reveal, highlight, ride, flap, ticket, tear, takeOff,
    stop() { if (intro) { intro.progress(1); intro.kill(); } },
    /** Pulsante «Riduci movimento» (TL-15): porta alla fine ciò che si muove e spegne le animazioni seguenti. */
    setReduced(value) {
      reduced = Boolean(value);
      if (!reduced) return;
      if (intro) { intro.progress(1); intro.kill(); }
      rideTween?.progress(1);
      flapTimeline?.progress(1);
    },
  });
}

// Nastro della flotta (TL-17): le schede scorrono da sole come un nastro (70 px/s da TL-24) e ricominciano senza stacco.
// Si ferma con il mouse sopra, con il fuoco su una scheda, al tocco (riparte 3 s dopo), fuori dallo schermo,
// con la scheda del browser nascosta e con l'interruttore «Animazioni» spento: così il visitatore può sempre
// fermarlo (WCAG 2.2.2). Scorre con scrollLeft e non con transform: tastiera, rotella e dito restano nativi.
// Le copie in coda servono solo all'anello: aria-hidden e fuori dal giro di Tab, ma con il mouse e il dito i loro
// pulsanti funzionano come quelli delle schede vere (TL-51).
const MARQUEE = Object.freeze({
  // TL-51: sotto questa soglia il movimento è un clic, non un trascinamento.
  dragThreshold: 5, speed: 70, touchResume: 3000, userResume: 2500, maxStep: 0.1, bays: Object.freeze({ speed: 220, dwell: 1400 }) });

function setupMarquee(track, {
  reduced: startReduced = false,
  speed = MARQUEE.speed,
  frame = globalThis.requestAnimationFrame?.bind(globalThis),
  cancelFrame = globalThis.cancelAnimationFrame?.bind(globalThis),
  setTimer = globalThis.setTimeout?.bind(globalThis),
  clearTimer = globalThis.clearTimeout?.bind(globalThis),
  observe = (element, callback) => {
    if (!globalThis.IntersectionObserver) return;
    new IntersectionObserver(entries => callback(entries[entries.length - 1].isIntersecting)).observe(element);
  },
  doc = globalThis.document,
  copy: makeCopy = card => card.cloneNode(true),
  // TL-36: rimessa. Con `bays` il nastro va da uno stallo al successivo e lì si ferma per `MARQUEE.bays.dwell` ms.
  bays = false,
} = {}) {
  if (bays) speed = MARQUEE.bays.speed;
  let reduced = Boolean(startReduced);
  let position = 0;
  let loop = 0;
  let last = null;
  let handle = null;
  let pitch = 0;
  let restUntil = 0;
  const holds = new Set();
  const timers = new Map();

  const originals = () => [...track.children].filter(card => !card.hasAttribute("data-copy") && !card.hidden);
  const clearCopies = () => { for (const copy of [...track.querySelectorAll("[data-copy]")]) copy.remove(); };

  function build() {
    clearCopies();
    loop = 0;
    position = 0;
    restUntil = 0;
    track.scrollLeft = 0;
    const cards = originals();
    pitch = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : 0;
    if (reduced || !cards.length || track.scrollWidth <= track.clientWidth + 1) return;
    for (const card of cards) {
      const copy = makeCopy(card);
      copy.setAttribute("data-copy", "");
      copy.setAttribute("aria-hidden", "true");
      for (const control of copy.querySelectorAll?.("a, button") ?? []) control.tabIndex = -1;
      // Il clic non porta il fuoco dentro una copia nascosta ai lettori di schermo.
      copy.addEventListener?.("mousedown", event => event.preventDefault());
      copy.removeAttribute("id");
      track.append(copy);
    }
    loop = track.querySelector("[data-copy]").offsetLeft - cards[0].offsetLeft;
  }

  function tick(now) {
    handle = null;
    if (!running()) { last = null; return; }
    // Il visitatore ha spostato il nastro (rotella, dito, tastiera): si riparte da lì.
    if (Math.abs(track.scrollLeft - position) > 2) position = track.scrollLeft;
    const step = last === null ? 0 : Math.min((now - last) / 1000, MARQUEE.maxStep);
    last = now;
    if (bays && now < restUntil) { handle = frame(tick); return; }
    const before = position;
    position += speed * step;
    if (bays && pitch > 0) {
      const stop = (Math.floor(before / pitch + 1e-6) + 1) * pitch;
      if (position >= stop) { position = stop; restUntil = now + MARQUEE.bays.dwell; }
    }
    if (position >= loop) position -= loop;
    track.scrollLeft = position;
    handle = frame(tick);
  }

  const running = () => !reduced && loop > 0 && holds.size === 0;
  function update() {
    if (running() && handle === null && frame) handle = frame(tick);
    if (!running() && handle !== null) { cancelFrame?.(handle); handle = null; last = null; }
  }
  function hold(reason) { holds.add(reason); update(); }
  function release(reason) { holds.delete(reason); position = track.scrollLeft; update(); }
  function holdFor(reason, ms) {
    hold(reason);
    if (timers.has(reason)) clearTimer(timers.get(reason));
    timers.set(reason, setTimer(() => { timers.delete(reason); release(reason); }, ms));
  }

  track.addEventListener("pointerenter", event => { if (event.pointerType === "mouse") hold("hover"); });
  track.addEventListener("pointerleave", event => { if (event.pointerType === "mouse") release("hover"); });
  // TL-51: con il mouse il nastro si trascina a destra e a sinistra; il dito usa lo scorrimento del browser.
  let drag = null;
  let swallowClick = false;
  function endDrag() {
    if (!drag) return;
    const { moved } = drag;
    drag = null;
    if (!moved) return;
    // Il rilascio di un trascinamento non deve premere il pulsante che stava sotto il puntatore.
    swallowClick = true;
    setTimer(() => { swallowClick = false; }, 0);
    track.removeAttribute?.("data-dragging");
    if (doc?.activeElement && track.contains(doc.activeElement)) doc.activeElement.blur();
    release("drag");
  }
  track.addEventListener("pointerdown", event => {
    if (event.pointerType !== "mouse") { hold("touch"); return; }
    if (event.button === 0) drag = { x: event.clientX, from: track.scrollLeft, id: event.pointerId, moved: false };
  });
  track.addEventListener("pointermove", event => {
    if (!drag) return;
    if (event.buttons === 0) { endDrag(); return; }
    const delta = event.clientX - drag.x;
    if (!drag.moved) {
      if (Math.abs(delta) < MARQUEE.dragThreshold) return;
      drag.moved = true;
      track.setPointerCapture?.(drag.id);
      track.setAttribute?.("data-dragging", "");
      hold("drag");
    }
    let left = drag.from - delta;
    if (loop > 0) left = ((left % loop) + loop) % loop;
    track.scrollLeft = left;
    position = left;
  });
  const touchEnd = event => {
    if (event.pointerType === "mouse") endDrag();
    else holdFor("touch", MARQUEE.touchResume);
  };
  track.addEventListener("pointerup", touchEnd);
  track.addEventListener("pointercancel", touchEnd);
  track.addEventListener("lostpointercapture", event => { if (event.pointerType === "mouse") endDrag(); });
  track.addEventListener("dragstart", event => event.preventDefault());
  track.addEventListener("click", event => {
    if (!swallowClick) return;
    swallowClick = false;
    event.preventDefault();
    event.stopPropagation();
  }, true);
  track.addEventListener("wheel", () => holdFor("user", MARQUEE.userResume), { passive: true });
  track.addEventListener("focusin", () => hold("focus"));
  track.addEventListener("focusout", event => { if (!track.contains(event.relatedTarget)) release("focus"); });
  observe(track, visible => (visible ? release("offscreen") : hold("offscreen")));
  doc?.addEventListener?.("visibilitychange", () => (doc.hidden ? hold("hidden") : release("hidden")));

  build();
  update();

  return Object.freeze({
    /** Dopo un filtro: ricostruisce l'anello sulle schede visibili e riparte dall'inizio. */
    refresh() { build(); update(); },
    /** Frecce: una scheda avanti o indietro; il nastro aspetta un attimo e poi riparte da lì. */
    step(direction) {
      const cards = originals();
      if (!cards.length) return;
      const width = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : cards[0].offsetWidth;
      holdFor("user", MARQUEE.userResume);
      let from = track.scrollLeft;
      if (loop > 0 && direction < 0 && from - width < 0) { from += loop; track.scrollLeft = from; }
      if (loop > 0 && direction > 0 && from + width >= loop * 2 - track.clientWidth) { from -= loop; track.scrollLeft = from; }
      position = from;
      track.scrollTo({ left: from + direction * width, behavior: reduced ? "auto" : "smooth" });
    },
    /** Interruttore «Animazioni»: spento ferma il nastro e toglie le copie; acceso lo fa ripartire. */
    setReduced(value) { reduced = Boolean(value); build(); update(); },
    get running() { return running(); },
    get loop() { return loop; },
    get holds() { return [...holds]; },
  });
}

// Luce del cursore (TL-18): un alone giallo tenue segue il puntatore, come un faro sulla strada di notte.
// Solo con mouse o trackpad (hover e puntatore preciso), mai sul telefono; spento con l'interruttore «Animazioni».
// Non intercetta i clic (pointer-events: none) e si muove solo con transform, un aggiornamento per fotogramma.
function setupCursorGlow(glow, {
  reduced: startReduced = false,
  fine = () => globalThis.matchMedia?.("(hover: hover) and (pointer: fine)").matches ?? false,
  frame = globalThis.requestAnimationFrame?.bind(globalThis),
  target = globalThis.document,
} = {}) {
  let reduced = Boolean(startReduced);
  let point = null;
  let queued = false;
  const enabled = () => Boolean(glow) && !reduced && fine();
  const paint = () => {
    queued = false;
    if (!point || !enabled()) return;
    glow.style.transform = `translate3d(${point.x}px, ${point.y}px, 0)`;
    glow.style.opacity = "1";
  };
  const hide = () => { if (glow) glow.style.opacity = "0"; };
  target?.addEventListener?.("pointermove", event => {
    if (event.pointerType !== "mouse" || !enabled()) return;
    point = { x: event.clientX, y: event.clientY };
    if (!queued && frame) { queued = true; frame(paint); }
  }, { passive: true });
  target?.addEventListener?.("pointerleave", hide);
  target?.documentElement?.addEventListener?.("mouseleave", hide);
  return Object.freeze({
    setReduced(value) { reduced = Boolean(value); if (reduced) hide(); },
    get enabled() { return enabled(); },
  });
}

// Racconto a scorrimento (TL-20), con GSAP ScrollTrigger.
// - «Dall'atterraggio alla meta» resta fissa mentre si scorre (solo da 900 px): la linea gialla si riempie e i quattro
//   capitoli si accendono uno dopo l'altro, legati allo scorrimento (scrub), quindi fermi quando il visitatore si ferma.
// - Le cifre di «In numeri» con data-count contano da 0 una volta, quando entrano nello schermo (1,2 s).
// - Le linee dello schema «Torino e Milano» si disegnano una volta all'ingresso (1,2 s).
// - I titoli delle sezioni salgono di 24 px una volta all'ingresso (0,6 s).
// Tutto parte da un'azione del visitatore (lo scorrimento). Senza GSAP, senza ScrollTrigger o con l'interruttore
// «Animazioni» spento la pagina resta statica e completa: lo stato finale è quello dell'HTML.
const STORY = Object.freeze({ pin: 1.6, count: 1.2, draw: 1.2, rise: 0.6, wide: "(min-width: 900px)" });
// TL-32: tempi dello schema delle città, in secondi. Tutto finisce entro 2,6 s (WCAG 2.2.2).
const COVERAGE = Object.freeze({ line: 1.1, air: 0.7, airStagger: 0.12, branchAt: 0.35, branch: 0.9, label: 0.45 });
// TL-26: tempi degli ingressi di autisti, servizi e inclusi (secondi). Ogni ingresso dura meno di 2 s.
const SECTIONS = Object.freeze({
  stamp: Object.freeze({ from: 1.35, duration: 0.45, stagger: 0.22 }),
  drop: Object.freeze({ from: -140, duration: 0.9, stagger: 0.14 }),
  light: Object.freeze({ dim: 0.35, step: 0.18, glow: 0.45 }),
});

function setupScrollStory(doc, {
  gsap = globalThis.gsap,
  ScrollTrigger = globalThis.ScrollTrigger,
  reduced: startReduced = false,
  wide = () => globalThis.matchMedia?.(STORY.wide).matches ?? false,
} = {}) {
  let reduced = Boolean(startReduced);
  let context = null;
  const available = () => Boolean(doc && gsap && ScrollTrigger);

  function buildCoverage(map) {
    const line = map.querySelector(".coverage-line");
    const airs = [...map.querySelectorAll(".coverage-air")];
    const branch = map.querySelector(".coverage-branch-mask");
    const stops = [...map.querySelectorAll(".coverage-stops circle")];
    const labels = [...map.querySelectorAll(".coverage-labels text")];
    if (!line || airs.length !== 3 || stops.length !== 7 || labels.length !== 7) return;
    const { line: lineTime, air, airStagger, branchAt, branch: branchTime, label } = COVERAGE;
    // Momento in cui la linea principale (x 70 → 540) raggiunge una fermata.
    const onLine = x => ((x - 70) / 470) * lineTime;
    const airEnd = index => lineTime + index * airStagger + air;
    const at = [onLine(70), onLine(210), lineTime, airEnd(0), airEnd(1), airEnd(2), branchAt + branchTime];
    const tl = gsap.timeline({ scrollTrigger: { trigger: map, start: "top 80%", once: true } });
    tl.fromTo(line, { strokeDashoffset: 1 }, { strokeDashoffset: 0, autoRound: false, duration: lineTime, ease: "power1.inOut" }, 0);
    airs.forEach((path, index) => tl.fromTo(path, { strokeDashoffset: 1 }, { strokeDashoffset: 0, autoRound: false, duration: air, ease: "power2.out" }, lineTime + index * airStagger));
    if (branch) tl.fromTo(branch, { strokeDashoffset: 1 }, { strokeDashoffset: 0, autoRound: false, duration: branchTime, ease: "power1.inOut" }, branchAt);
    stops.forEach((stop, index) => tl.fromTo(stop, { scale: 0, opacity: 0, transformOrigin: "50% 50%" }, { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(2)" }, Math.max(at[index] - 0.1, 0)));
    labels.forEach((text, index) => tl.fromTo(text, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: label, ease: "power2.out" }, at[index] + 0.05));
  }

  function build() {
    if (reduced || !available()) return;
    gsap.registerPlugin(ScrollTrigger);
    context = gsap.context(() => {
      const journey = doc.querySelector(".journey");
      const list = journey?.querySelector(".journey-list");
      const chapters = [...(journey?.querySelectorAll(".chapter") ?? [])];
      if (journey && list && chapters.length && wide()) {
        list.classList.add("is-story");
        journey.classList.add("is-pinned");
        const story = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: journey, start: "top top", end: `+=${STORY.pin * 100}%`, pin: true, scrub: 0.6 },
        });
        story.fromTo(list, { "--story": 0 }, { "--story": 1, duration: chapters.length });
        chapters.forEach((chapter, index) => {
          story.fromTo(chapter, { y: 16 }, { y: 0, duration: 0.5 }, index + 0.1);
          story.call(() => chapter.classList.toggle("is-reached", story.scrollTrigger.progress * chapters.length >= index), [], index);
        });
      }
      for (const value of doc.querySelectorAll(".figure-value[data-count]")) {
        const end = Number(value.dataset.count);
        const state = { n: 0 };
        value.textContent = "0";
        gsap.to(state, {
          n: end, duration: STORY.count, ease: "power3.out",
          scrollTrigger: { trigger: value, start: "top 85%", once: true },
          onUpdate: () => { value.textContent = String(Math.round(state.n)); },
          onComplete: () => { value.textContent = String(end); },
        });
      }
      // TL-32: lo schema delle città si compone come un viaggio. La linea Torino–Milano si disegna da sinistra,
      // ogni fermata si accende quando la linea la raggiunge, poi i rami verso gli aeroporti e Roma, poi le scritte.
      const map = doc.querySelector(".coverage-map");
      if (map) buildCoverage(map);
      for (const heading of doc.querySelectorAll(".journey h2, .coverage h2, .faq h2")) {
        gsap.from(heading, { y: 24, opacity: 0, duration: STORY.rise, ease: "power3.out", scrollTrigger: { trigger: heading, start: "top 90%", once: true } });
      }
      // TL-26: tre ingressi, una volta ciascuno, quando la sezione entra nello schermo.
      // Autisti: ogni scheda arriva come un timbro, grande e inclinata, e si posa con un piccolo rimbalzo.
      const drivers = [...doc.querySelectorAll(".drivers .driver")];
      if (drivers.length) {
        gsap.fromTo(drivers, { scale: SECTIONS.stamp.from, rotation: -6, opacity: 0 }, {
          scale: 1, rotation: 0, opacity: 1, duration: SECTIONS.stamp.duration, ease: "back.out(2.2)", stagger: SECTIONS.stamp.stagger,
          scrollTrigger: { trigger: drivers[0].parentElement, start: "top 80%", once: true },
        });
      }
      // Servizi: le schede cadono dall'alto e rimbalzano un poco sul fondo.
      const services = [...doc.querySelectorAll(".services .need")];
      if (services.length) {
        gsap.fromTo(services, { y: SECTIONS.drop.from, opacity: 0 }, {
          y: 0, opacity: 1, duration: SECTIONS.drop.duration, ease: "bounce.out", stagger: SECTIONS.drop.stagger,
          scrollTrigger: { trigger: services[0].parentElement, start: "top 80%", once: true },
        });
      }
      // Inclusi: si accendono una dopo l'altra, nell'ordine di lettura, come se un cursore ci passasse sopra.
      const included = [...doc.querySelectorAll(".included .need")];
      if (included.length) {
        gsap.set(included, { opacity: SECTIONS.light.dim });
        const sweep = gsap.timeline({ scrollTrigger: { trigger: included[0].parentElement, start: "top 75%", once: true } });
        included.forEach((card, index) => {
          const at = index * SECTIONS.light.step;
          sweep.to(card, { opacity: 1, duration: 0.2, ease: "power2.out" }, at);
          sweep.call(() => card.classList.add("is-lit"), [], at);
          sweep.call(() => card.classList.remove("is-lit"), [], at + SECTIONS.light.glow);
        });
      }
    });
  }

  function teardown() {
    context?.revert();
    context = null;
    doc?.querySelector(".journey-list")?.classList.remove("is-story");
    doc?.querySelector(".journey")?.classList.remove("is-pinned");
    for (const value of doc?.querySelectorAll(".figure-value[data-count]") ?? []) value.textContent = value.dataset.count;
  }

  build();
  return Object.freeze({
    setReduced(value) { reduced = Boolean(value); teardown(); build(); },
    get active() { return context !== null; },
  });
}
