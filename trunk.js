"use strict";

// Bagagliaio con la fisica (TL-22): nella sezione «Inclusi, senza supplemento» gli oggetti dei servizi
// (valigie, seggiolino, sci, trasportino, acqua, caricabatterie) cadono in un bagagliaio stilizzato e si
// possono prendere e lanciare col mouse; sul telefono un tocco li fa saltare. È un gioco decorativo: non dice
// quanti bagagli entrano in un veicolo (per quello: quantità e dimensioni nella richiesta).
// Motore: Rapier 2D (Apache-2.0), caricato con import() solo quando la sezione è vicina, mai con l'interruttore
// «Animazioni» spento. Gli oggetti cadono una volta all'ingresso e si fermano in pochi secondi (WCAG 2.2.2);
// dopo si muovono solo se il visitatore li tocca.
const TRUNK = Object.freeze({ scale: 60, step: 1 / 60, gravity: 18, nearby: "600px 0px", throwGain: 12, maxSpeed: 14 });

// Oggetti in pixel: larghezza, altezza, forma ("box" o "ball"). Nell'ordine in cui cadono.
const TRUNK_ITEMS = Object.freeze([
  { kind: "suitcase", w: 96, h: 66, shape: "box" },
  { kind: "seat", w: 62, h: 74, shape: "box" },
  { kind: "skis", w: 150, h: 14, shape: "box" },
  { kind: "carrier", w: 84, h: 56, shape: "box" },
  { kind: "suitcase", w: 78, h: 56, shape: "box" },
  { kind: "water", w: 22, h: 58, shape: "box" },
  { kind: "charger", w: 30, h: 30, shape: "ball" },
  { kind: "skis", w: 132, h: 14, shape: "box" },
]);

/** Disegna un oggetto centrato in (0, 0), con il tratto dei pittogrammi della pagina. */
function drawTrunkItem(ctx, item, ink, paper) {
  const { w, h } = item;
  ctx.lineWidth = 3;
  ctx.strokeStyle = ink;
  ctx.fillStyle = paper;
  const box = (x, y, bw, bh, r) => { ctx.beginPath(); ctx.roundRect(x, y, bw, bh, r); ctx.fill(); ctx.stroke(); };
  if (item.kind === "suitcase") {
    box(-w / 2, -h / 2, w, h, 8);
    ctx.beginPath(); ctx.moveTo(-w / 6, -h / 2); ctx.lineTo(-w / 6, -h / 2 - 9); ctx.lineTo(w / 6, -h / 2 - 9); ctx.lineTo(w / 6, -h / 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.lineTo(w / 2, 0); ctx.stroke();
  } else if (item.kind === "seat") {
    box(-w / 2, -h / 2, w, h, 14);
    ctx.beginPath(); ctx.moveTo(-w / 2 + 10, h / 6); ctx.lineTo(w / 2 - 10, h / 6); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -h / 5, 8, 0, Math.PI * 2); ctx.stroke();
  } else if (item.kind === "skis") {
    box(-w / 2, -h / 2, w, h, h / 2);
    ctx.beginPath(); ctx.moveTo(-w / 8, -h / 2); ctx.lineTo(-w / 8, h / 2); ctx.moveTo(w / 8, -h / 2); ctx.lineTo(w / 8, h / 2); ctx.stroke();
  } else if (item.kind === "carrier") {
    box(-w / 2, -h / 2, w, h, 10);
    ctx.beginPath();
    for (let x = -w / 2 + 16; x < w / 2 - 8; x += 12) { ctx.moveTo(x, -h / 2 + 12); ctx.lineTo(x, h / 2 - 12); }
    ctx.stroke();
  } else if (item.kind === "water") {
    box(-w / 2, -h / 2 + 10, w, h - 10, 6);
    box(-w / 4, -h / 2, w / 2, 12, 3);
  } else {
    ctx.beginPath(); ctx.arc(0, 0, w / 2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-3, -7); ctx.lineTo(3, -1); ctx.lineTo(-3, 1); ctx.lineTo(3, 7); ctx.stroke();
  }
}

/**
 * Avvia il bagagliaio. load() restituisce il modulo Rapier; per i test si passa un finto modulo.
 * Restituisce { ready, state, setReduced, shake, reset }.
 */
function setupTrunk(canvas, {
  reduced: startReduced = false,
  load = () => import(new URL(canvas?.dataset.engine ?? "vendor/rapier/rapier2d-compat.mjs", globalThis.location?.href)),
  frame = globalThis.requestAnimationFrame?.bind(globalThis),
  observe = (element, callback) => {
    if (!globalThis.IntersectionObserver) { callback(true); return; }
    new IntersectionObserver(entries => callback(entries[entries.length - 1].isIntersecting), { rootMargin: TRUNK.nearby }).observe(element);
  },
  fine = () => globalThis.matchMedia?.("(hover: hover) and (pointer: fine)").matches ?? false,
  colors = () => ({ ink: "#0f1115", paper: "#ffcc00" }),
} = {}) {
  let reduced = Boolean(startReduced);
  let RAPIER = null;
  let world = null;
  let bodies = [];
  let held = null;
  let pointer = null;
  let running = false;
  let near = false;
  let state = "idle";
  let readyResolve;
  const ready = new Promise(resolve => { readyResolve = resolve; });

  const size = () => ({ w: canvas.clientWidth || canvas.width, h: canvas.clientHeight || canvas.height });
  const toWorld = px => px / TRUNK.scale;

  function build() {
    world?.free?.();
    const { w, h } = size();
    world = new RAPIER.World({ x: 0, y: TRUNK.gravity });
    world.timestep = TRUNK.step;
    // Pareti del bagagliaio: fondo e due lati, aperto in alto.
    const wall = (x, y, hx, hy) => world.createCollider(RAPIER.ColliderDesc.cuboid(toWorld(hx), toWorld(hy)).setTranslation(toWorld(x), toWorld(y)).setFriction(0.8));
    wall(w / 2, h + 20, w, 20);
    wall(-20, h / 2 - h, 20, h * 2);
    wall(w + 20, h / 2 - h, 20, h * 2);
    bodies = TRUNK_ITEMS.map((item, index) => {
      const x = w * (0.18 + 0.64 * ((index * 0.37) % 1));
      const y = -40 - index * 34;
      const body = world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(toWorld(x), toWorld(y)).setRotation((index % 3 - 1) * 0.4).setLinearDamping(0.6).setAngularDamping(1.2));
      const desc = item.shape === "ball" ? RAPIER.ColliderDesc.ball(toWorld(item.w / 2)) : RAPIER.ColliderDesc.roundCuboid(toWorld(item.w / 2 - 3), toWorld(item.h / 2 - 3), toWorld(3));
      world.createCollider(desc.setRestitution(0.1).setFriction(0.8).setDensity(1), body);
      return { item, body };
    });
  }

  function draw() {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(globalThis.devicePixelRatio || 1, 2);
    const { w, h } = size();
    if (canvas.width !== Math.round(w * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const { ink, paper } = colors();
    for (const { item, body } of bodies) {
      const p = body.translation();
      ctx.save();
      ctx.translate(p.x * TRUNK.scale, p.y * TRUNK.scale);
      ctx.rotate(body.rotation());
      drawTrunkItem(ctx, item, ink, paper);
      ctx.restore();
    }
  }

  const sleeping = () => bodies.every(({ body }) => body.isSleeping?.() ?? false);
  function tick() {
    running = false;
    if (!world || reduced || !near) return;
    if (held && pointer) {
      const p = held.translation();
      const vx = Math.max(-TRUNK.maxSpeed, Math.min(TRUNK.maxSpeed, (pointer.x - p.x) * TRUNK.throwGain));
      const vy = Math.max(-TRUNK.maxSpeed, Math.min(TRUNK.maxSpeed, (pointer.y - p.y) * TRUNK.throwGain));
      held.setLinvel({ x: vx, y: vy }, true);
    }
    world.step();
    draw();
    if (held || !sleeping()) schedule();
    else state = "resting";
  }
  function schedule() { if (!running && frame) { running = true; state = "moving"; frame(tick); } }

  function pick(event) {
    const box = canvas.getBoundingClientRect();
    const x = toWorld(event.clientX - box.left);
    const y = toWorld(event.clientY - box.top);
    // Controllo semplice: il più vicino entro metà della diagonale dell'oggetto.
    let best = null;
    let bestDistance = Infinity;
    for (const { item, body } of bodies) {
      const p = body.translation();
      const d = Math.hypot(p.x - x, p.y - y);
      if (d < toWorld(Math.hypot(item.w, item.h) / 2) && d < bestDistance) { best = body; bestDistance = d; }
    }
    return { best, point: { x, y } };
  }

  canvas?.addEventListener?.("pointerdown", event => {
    if (!world || reduced) return;
    const { best, point } = pick(event);
    if (!best) return;
    if (event.pointerType === "mouse" && fine()) {
      held = best;
      pointer = point;
      canvas.setPointerCapture?.(event.pointerId);
      canvas.classList.add("is-grabbing");
    } else {
      best.applyImpulse({ x: (Math.random() - 0.5) * 2, y: -6 * best.mass() }, true);
    }
    schedule();
  });
  canvas?.addEventListener?.("pointermove", event => {
    if (!held) return;
    const box = canvas.getBoundingClientRect();
    pointer = { x: toWorld(event.clientX - box.left), y: toWorld(event.clientY - box.top) };
  });
  const release = () => { held = null; pointer = null; canvas?.classList.remove("is-grabbing"); schedule(); };
  canvas?.addEventListener?.("pointerup", release);
  canvas?.addEventListener?.("pointercancel", release);

  async function start() {
    if (reduced || state === "loading" || !canvas) return;
    if (!RAPIER) {
      state = "loading";
      try {
        const module = await load();
        RAPIER = module.default ?? module;
        await RAPIER.init?.();
      } catch {
        state = "unavailable";
        canvas.closest(".trunk")?.setAttribute("hidden", "");
        readyResolve(state);
        return;
      }
    }
    if (reduced) { state = "idle"; readyResolve(state); return; }
    build();
    canvas.closest(".trunk")?.classList.add("is-on");
    draw();
    schedule();
    readyResolve(state);
  }

  observe(canvas, isNear => { near = isNear; if (near && !world) start(); else if (near) schedule(); });

  return Object.freeze({
    ready,
    get state() { return state; },
    /** Tastiera e telefono: una spinta verso l'alto a tutti gli oggetti. */
    shake() {
      if (!world || reduced) return;
      for (const { body } of bodies) body.applyImpulse({ x: (Math.random() - 0.5) * 3 * body.mass(), y: -8 * body.mass() }, true);
      schedule();
    },
    /** Rimette gli oggetti in cima e li lascia cadere di nuovo. */
    reset() { if (!RAPIER || reduced) return; build(); schedule(); },
    setReduced(value) {
      reduced = Boolean(value);
      if (reduced) { world?.free?.(); world = null; bodies = []; held = null; canvas?.closest(".trunk")?.classList.remove("is-on"); state = "idle"; }
      else if (near) start();
    },
  });
}
