"use strict";

// Cielo notturno della prima schermata (TL-21): luci di traffico lontane e linee di una strada che convergono
// verso l'orizzonte, disegnate dalla scheda grafica dietro la mappa delle tariffe.
// - WebGPU con shader WGSL dove il browser lo offre; altrimenti WebGL2 con lo stesso shader in GLSL ES 3.0;
//   altrimenti nessuna tela: resta lo sfondo CSS della pagina.
// - Il punto di fuga segue appena il puntatore (solo mouse).
// - Disegna solo con la prima schermata visibile e la scheda del browser in primo piano, al massimo 30 fotogrammi
//   al secondo e con densità di pixel fino a 1,5. Sotto 900 px e con l'interruttore «Animazioni» spento disegna un
//   solo fotogramma fermo: niente movimento che parta da solo (WCAG 2.2.2).
// - La luminosità finale è limitata (SKY.ceiling) perché il testo sopra mantenga il contrasto 4,5:1.
const SKY = Object.freeze({ fps: 30, maxDpr: 1.5, ceiling: 0.16, still: 7.5, wide: "(min-width: 900px)" });

// Un solo algoritmo, scritto due volte: WGSL per WebGPU e GLSL per WebGL2. Le costanti devono restare uguali.
const SKY_WGSL = /* wgsl */ `
struct U { res: vec2f, pointer: vec2f, time: f32, ceiling: f32, pad: vec2f };
@group(0) @binding(0) var<uniform> u: U;

@vertex fn vs(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  let p = array<vec2f, 3>(vec2f(-1.0, -3.0), vec2f(-1.0, 1.0), vec2f(3.0, 1.0));
  return vec4f(p[i], 0.0, 1.0);
}

fn hash(n: f32) -> f32 { return fract(sin(n * 127.1) * 43758.5453); }

@fragment fn fs(@builtin(position) frag: vec4f) -> @location(0) vec4f {
  let uv = vec2f(frag.x / u.res.x, 1.0 - frag.y / u.res.y);
  let aspect = u.res.x / u.res.y;
  let horizon = 0.58;
  let vanish = vec2f(0.62 + (u.pointer.x - 0.5) * 0.06, horizon + (u.pointer.y - 0.5) * 0.03);
  var col = mix(vec3f(0.059, 0.067, 0.082), vec3f(0.085, 0.09, 0.105), smoothstep(0.0, horizon, uv.y) * smoothstep(1.0, horizon, uv.y));
  // Linee della strada verso il punto di fuga.
  if (uv.y < vanish.y) {
    let depth = (vanish.y - uv.y) / vanish.y;
    for (var k = -2; k <= 2; k = k + 1) {
      let x = vanish.x + f32(k) * 0.22 * depth;
      let d = abs(uv.x - x) * aspect;
      col += vec3f(0.035, 0.032, 0.02) * smoothstep(0.004 * depth + 0.0008, 0.0, d) * depth;
    }
  }
  // Luci del traffico lontano sull'orizzonte: tre corsie, fari bianchi verso sinistra, taxi gialli e fanali rossi verso destra.
  for (var lane = 0; lane < 3; lane = lane + 1) {
    let fl = f32(lane);
    let y = horizon - 0.012 - fl * 0.016;
    let dir = select(-1.0, 1.0, lane == 1);
    let speed = 0.018 + fl * 0.007;
    for (var i = 0; i < 9; i = i + 1) {
      let seed = fl * 31.0 + f32(i);
      let x = fract(hash(seed) + dir * u.time * speed);
      let d = vec2f((uv.x - x) * aspect, (uv.y - y) * 4.0);
      let glow = exp(-dot(d, d) * 9000.0) + 0.25 * exp(-dot(d, d) * 600.0);
      var tint = vec3f(1.0, 0.95, 0.85);
      if (lane == 1) { tint = select(vec3f(1.0, 0.25, 0.2), vec3f(1.0, 0.8, 0.0), hash(seed + 5.0) > 0.55); }
      col += tint * glow * (0.35 + 0.4 * hash(seed + 9.0));
    }
  }
  // Alone del puntatore sull'orizzonte.
  let pd = vec2f((uv.x - u.pointer.x) * aspect, uv.y - u.pointer.y);
  col += vec3f(0.06, 0.048, 0.0) * exp(-dot(pd, pd) * 6.0);
  return vec4f(min(col, vec3f(u.ceiling)), 1.0);
}`;

const SKY_GLSL_VERTEX = `#version 300 es
void main() {
  vec2 p = vec2(gl_VertexID == 2 ? 3.0 : -1.0, gl_VertexID == 0 ? -3.0 : 1.0);
  gl_Position = vec4(p, 0.0, 1.0);
}`;

const SKY_GLSL_FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 res;
uniform vec2 pointer;
uniform float time;
uniform float ceiling;
out vec4 outColor;

float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }

void main() {
  vec2 uv = gl_FragCoord.xy / res;
  float aspect = res.x / res.y;
  float horizon = 0.58;
  vec2 vanish = vec2(0.62 + (pointer.x - 0.5) * 0.06, horizon + (pointer.y - 0.5) * 0.03);
  vec3 col = mix(vec3(0.059, 0.067, 0.082), vec3(0.085, 0.09, 0.105), smoothstep(0.0, horizon, uv.y) * smoothstep(1.0, horizon, uv.y));
  if (uv.y < vanish.y) {
    float depth = (vanish.y - uv.y) / vanish.y;
    for (int k = -2; k <= 2; k++) {
      float x = vanish.x + float(k) * 0.22 * depth;
      float d = abs(uv.x - x) * aspect;
      col += vec3(0.035, 0.032, 0.02) * smoothstep(0.004 * depth + 0.0008, 0.0, d) * depth;
    }
  }
  for (int lane = 0; lane < 3; lane++) {
    float fl = float(lane);
    float y = horizon - 0.012 - fl * 0.016;
    float dir = lane == 1 ? 1.0 : -1.0;
    float speed = 0.018 + fl * 0.007;
    for (int i = 0; i < 9; i++) {
      float seed = fl * 31.0 + float(i);
      float x = fract(hash(seed) + dir * time * speed);
      vec2 d = vec2((uv.x - x) * aspect, (uv.y - y) * 4.0);
      float glow = exp(-dot(d, d) * 9000.0) + 0.25 * exp(-dot(d, d) * 600.0);
      vec3 tint = vec3(1.0, 0.95, 0.85);
      if (lane == 1) tint = hash(seed + 5.0) > 0.55 ? vec3(1.0, 0.8, 0.0) : vec3(1.0, 0.25, 0.2);
      col += tint * glow * (0.35 + 0.4 * hash(seed + 9.0));
    }
  }
  vec2 pd = vec2((uv.x - pointer.x) * aspect, uv.y - pointer.y);
  col += vec3(0.06, 0.048, 0.0) * exp(-dot(pd, pd) * 6.0);
  outColor = vec4(min(col, vec3(ceiling)), 1.0);
}`;

/** WebGPU: restituisce una funzione draw(state) oppure null se non disponibile. */
async function createWebGpuSky(canvas, gpu = globalThis.navigator?.gpu) {
  if (!gpu) return null;
  const adapter = await gpu.requestAdapter().catch(() => null);
  if (!adapter) return null;
  const device = await adapter.requestDevice().catch(() => null);
  const context = device && canvas.getContext("webgpu");
  if (!context) return null;
  const format = gpu.getPreferredCanvasFormat();
  context.configure({ device, format, alphaMode: "opaque" });
  const module = device.createShaderModule({ code: SKY_WGSL });
  const pipeline = device.createRenderPipeline({
    layout: "auto",
    vertex: { module, entryPoint: "vs" },
    fragment: { module, entryPoint: "fs", targets: [{ format }] },
    primitive: { topology: "triangle-list" },
  });
  const uniforms = device.createBuffer({ size: 32, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
  const group = device.createBindGroup({ layout: pipeline.getBindGroupLayout(0), entries: [{ binding: 0, resource: { buffer: uniforms } }] });
  const data = new Float32Array(8);
  return state => {
    data.set([canvas.width, canvas.height, state.pointer[0], state.pointer[1], state.time, SKY.ceiling, 0, 0]);
    device.queue.writeBuffer(uniforms, 0, data);
    const encoder = device.createCommandEncoder();
    const pass = encoder.beginRenderPass({ colorAttachments: [{ view: context.getCurrentTexture().createView(), loadOp: "clear", storeOp: "store", clearValue: { r: 0, g: 0, b: 0, a: 1 } }] });
    pass.setPipeline(pipeline);
    pass.setBindGroup(0, group);
    pass.draw(3);
    pass.end();
    device.queue.submit([encoder.finish()]);
  };
}

/** WebGL2 con GLSL ES 3.0: restituisce draw(state) oppure null. */
function createWebGlSky(canvas) {
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, preserveDrawingBuffer: false });
  if (!gl) return null;
  const compile = (type, source) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
  };
  const vertex = compile(gl.VERTEX_SHADER, SKY_GLSL_VERTEX);
  const fragment = compile(gl.FRAGMENT_SHADER, SKY_GLSL_FRAGMENT);
  if (!vertex || !fragment) return null;
  const program = gl.createProgram();
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  const at = name => gl.getUniformLocation(program, name);
  const uniforms = { res: at("res"), pointer: at("pointer"), time: at("time"), ceiling: at("ceiling") };
  gl.bindVertexArray(gl.createVertexArray());
  return state => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(program);
    gl.uniform2f(uniforms.res, canvas.width, canvas.height);
    gl.uniform2f(uniforms.pointer, state.pointer[0], state.pointer[1]);
    gl.uniform1f(uniforms.time, state.time);
    gl.uniform1f(uniforms.ceiling, SKY.ceiling);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

/**
 * Avvia il cielo sulla tela. Restituisce { renderer, setReduced } subito; renderer diventa "webgpu", "webgl2"
 * oppure "none" quando la scelta è fatta (ready è la promessa che lo conferma).
 */
function setupSky(canvas, {
  reduced: startReduced = false,
  wide = () => globalThis.matchMedia?.(SKY.wide).matches ?? false,
  frame = globalThis.requestAnimationFrame?.bind(globalThis),
  now = () => globalThis.performance?.now() ?? 0,
  observe = (element, callback) => {
    if (!globalThis.IntersectionObserver) return;
    new IntersectionObserver(entries => callback(entries[entries.length - 1].isIntersecting)).observe(element);
  },
  doc = globalThis.document,
  gpu = globalThis.navigator?.gpu,
} = {}) {
  let reduced = Boolean(startReduced);
  let draw = null;
  let renderer = "pending";
  let visible = true;
  let looping = false;
  let last = -Infinity;
  const state = { time: SKY.still, pointer: [0.6, 0.55] };

  const moving = () => Boolean(draw) && !reduced && visible && !doc?.hidden && wide();
  function resize() {
    if (!canvas) return;
    const dpr = Math.min(globalThis.devicePixelRatio || 1, SKY.maxDpr);
    const width = Math.max(1, Math.round(canvas.clientWidth * dpr));
    const height = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height; }
  }
  function paintStill() { if (!draw) return; resize(); state.time = SKY.still; draw(state); }
  function loop(t) {
    if (!moving()) { looping = false; return; }
    if (t - last >= 1000 / SKY.fps) { last = t; resize(); state.time = t / 1000; draw(state); }
    frame(loop);
  }
  function update() {
    if (!draw) return;
    if (moving()) { if (!looping && frame) { looping = true; frame(loop); } }
    else paintStill();
  }

  const ready = (async () => {
    if (!canvas) { renderer = "none"; return renderer; }
    // Una tela non può passare da un contesto all'altro: per WebGL2 se ne usa una nuova al posto della prima.
    draw = await createWebGpuSky(canvas, gpu).catch(() => null);
    if (draw) renderer = "webgpu";
    else {
      const fresh = canvas.cloneNode(false);
      canvas.replaceWith?.(fresh);
      canvas = fresh;
      draw = createWebGlSky(canvas);
      renderer = draw ? "webgl2" : "none";
    }
    if (canvas) canvas.dataset.renderer = renderer;
    if (draw) canvas.classList.add("is-on");
    // Si osserva la tela definitiva: per WebGL2 è quella nuova.
    observe(canvas, isVisible => { visible = isVisible; update(); });
    update();
    return renderer;
  })();

  doc?.addEventListener?.("visibilitychange", update);
  globalThis.addEventListener?.("resize", () => { if (!moving()) paintStill(); });
  doc?.addEventListener?.("pointermove", event => {
    if (event.pointerType !== "mouse" || !canvas) return;
    const box = canvas.getBoundingClientRect();
    state.pointer = [(event.clientX - box.left) / box.width, 1 - (event.clientY - box.top) / box.height];
  }, { passive: true });

  return Object.freeze({
    ready,
    get renderer() { return renderer; },
    get moving() { return moving(); },
    setReduced(value) { reduced = Boolean(value); update(); },
  });
}
