"use strict";

// Movimento del redesign v2 (TL-12). Un solo momento orchestrato: le linee della mappa si disegnano
// una volta all'apertura, in meno di 3 s, poi restano ferme (WCAG 2.2.2). In più, una breve
// risposta quando il visitatore filtra la flotta. Senza GSAP, con «riduci movimento» o con la mappa
// nascosta (tabellone su telefono) l'adattatore è nullo e la pagina resta statica e completa.
function setupMotion(root, { gsap, reducedMotion = false, mapVisible = true } = {}) {
  const none = Object.freeze({ animated: false, duration: 0, reveal() {}, stop() {} });
  if (!root || !gsap || reducedMotion) return none;

  const reveal = items => {
    const list = [...items];
    if (list.length === 0) return;
    gsap.fromTo(list, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.24, stagger: 0.02, ease: "power1.out", clearProps: "opacity,transform" });
  };

  const paths = mapVisible ? [...root.querySelectorAll(".route-lines path")] : [];
  if (paths.length === 0) return Object.freeze({ animated: false, duration: 0, reveal, stop() {} });

  // I percorsi hanno pathLength="1": 1 = linea nascosta, 0 = linea completa.
  const hub = root.querySelector(".route-hub");
  const timeline = gsap.timeline({ defaults: { ease: "power2.inOut" } });
  timeline.fromTo(paths, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, stagger: 0.25 });
  if (hub) timeline.fromTo(hub, { scale: 0.4, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.4, ease: "back.out(2)" }, 0);

  return Object.freeze({
    animated: true,
    duration: timeline.duration(),
    reveal,
    stop() { timeline.progress(1); timeline.kill(); },
  });
}
