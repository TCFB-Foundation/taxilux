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
      intro.fromTo(line, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: t.line, ease: "none" }, t.lineStart + i * t.stagger);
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
