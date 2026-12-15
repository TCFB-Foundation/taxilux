const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const { createServer } = require("node:http");
if (!process.argv[2]) throw new Error("Usage: node scripts/audit-preview.cjs <packaged-site-directory>");
const edge = process.env.EDGE_PATH || "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const profile = path.join(require("node:os").tmpdir(), "taxilux-edge-" + process.pid);
fs.mkdirSync(profile, { recursive: true });
const portFile = path.join(profile, "DevToolsActivePort");
const browser = spawn(edge, ["--headless=new", "--disable-gpu", "--no-first-run",
  "--remote-debugging-port=0", "--user-data-dir=" + profile, "about:blank"], {
  stdio: "ignore", windowsHide: true,
});
const pause = (ms) => new Promise(resolve => setTimeout(resolve, ms));
let ws;
let server;

async function run() {
  for (let attempt = 0; attempt < 75 && !fs.existsSync(portFile); attempt++) await pause(100);
  const port = fs.readFileSync(portFile, "utf8").split("\n")[0];
  const tabs = await (await fetch("http://127.0.0.1:" + port + "/json/list")).json();
  ws = new WebSocket(tabs.find(tab => tab.type === "page").webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve, { once: true });
    ws.addEventListener("error", reject, { once: true });
  });
  let id = 0;
  const pending = new Map();
  ws.addEventListener("message", event => {
    const data = JSON.parse(event.data);
    if (!pending.has(data.id)) return;
    const { resolve, reject } = pending.get(data.id);
    pending.delete(data.id);
    if (data.error) reject(data.error);
    else resolve(data.result);
  });
  function call(method, params = {}) {
    return new Promise((resolve, reject) => {
      pending.set(++id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async function evaluate(expression) {
    const result = await call("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description);
    return result.result.value;
  }
  async function viewport(width, height) {
    await call("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: width < 600 });
  }
  const root = path.resolve(process.argv[2]);
  server = createServer((request, response) => {
    const location = new URL(request.url, "http://localhost").pathname;
    if (!location.startsWith("/taxilux/")) return response.writeHead(404).end();
    const file = path.resolve(root, location.slice("/taxilux/".length) + (location.endsWith("/") ? "index.html" : ""));
    if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) return response.writeHead(404).end();
    const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png" };
    response.setHeader("Content-Type", types[path.extname(file)] || "application/octet-stream");
    fs.createReadStream(file).pipe(response);
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  await viewport(390, 844);
  for (const [locale, suffix] of [["it", ""], ["en", "en/"]]) {
    await call("Page.navigate", { url: `http://127.0.0.1:${server.address().port}/taxilux/${suffix}` });
    for (let i = 0; i < 80 && await evaluate("document.documentElement.lang + ':' + document.querySelectorAll('.car').length") !== locale + ":29"; i++) await pause(100);
    assert.equal(await evaluate("document.documentElement.lang + ':' + document.querySelectorAll('.car').length"), locale + ":29");
    const metrics = await evaluate(`(async () => {
      const layout = [];
      let largestPaint = null;
      const paint = new PerformanceObserver(list => {
        for (const entry of list.getEntries()) largestPaint = entry.startTime;
      });
      const shift = new PerformanceObserver(list => {
        for (const entry of list.getEntries()) if (!entry.hadRecentInput) layout.push(entry.value);
      });
      paint.observe({ type: "largest-contentful-paint", buffered: true });
      shift.observe({ type: "layout-shift", buffered: true });
      await new Promise(resolve => setTimeout(resolve, 1800));
      paint.disconnect();
      shift.disconnect();
      return { largestPaint, layoutShiftSum: layout.reduce((a, b) => a + b, 0), heroLoaded: document.querySelector('#hero-photo').naturalWidth > 0 };
    })()`);
    const planned = await evaluate(`Array.from(document.querySelectorAll('a[href], button, summary')).filter(x => x.getClientRects().length).map((x, i) => { x.dataset.auditIndex = i; return i; })`);
    const visited = [];
    for (let i = 0; i < planned.length; i++) {
      await call("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
      await call("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
      const focus = await evaluate(`({ id: +document.activeElement.dataset.auditIndex, visible: document.activeElement.matches(':focus-visible'), outline: parseFloat(getComputedStyle(document.activeElement).outlineWidth) })`);
      assert.ok(focus.visible && focus.outline >= 2, `${locale}: focus at tab ${i + 1}`);
      visited.push(focus.id);
    }
    assert.deepEqual(visited, planned, `${locale}: reachable focus in document order`);
    const contrast = await evaluate(`(() => {
      const luminance = rgb => rgb.slice(0,3).map(n => { n /= 255; return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4; }).reduce((n, c, i) => n + c * [0.2126, 0.7152, 0.0722][i], 0);
      const numbers = value => value.match(/[\\d.]+/g).map(Number);
      return [".top nav a", ".services .need p", ".car-capacity", ".tariff p", ".fare-details p", ".contact .button-yellow"].map(selector => {
        const element = document.querySelector(selector);
        let parent = element;
        while (numbers(getComputedStyle(parent).backgroundColor)[3] === 0) parent = parent.parentElement;
        const a = luminance(numbers(getComputedStyle(element).color));
        const b = luminance(numbers(getComputedStyle(parent).backgroundColor));
        return [selector, +((Math.max(a,b) + 0.05) / (Math.min(a,b) + 0.05)).toFixed(2)];
      });
    })()`);
    assert.ok(contrast.every(([, ratio]) => ratio >= 4.5), JSON.stringify(contrast));
    console.log(JSON.stringify({ locale, controls: visited.length, contrast, metrics }));
    if (locale === "en") {
      const media = await evaluate(`(async () => {
        const photos = Array.from(document.querySelectorAll('.car-photo img'));
        for (const img of photos) {
          img.loading = 'eager';
          img.decode().catch(() => {});
        }
        await new Promise(resolve => setTimeout(resolve, 8000));
        return {
          decoded: photos.filter(x => x.naturalWidth > 0).length,
          missing: photos.filter(x => !x.naturalWidth).map(x => ({
            name: x.closest('.car').querySelector('h3').textContent,
            state: x.hidden ? 'failed' : 'pending'
          }))
        };
      })()`);
      console.log(JSON.stringify({ media }));
    }
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
}).finally(() => {
  ws?.close();
  server?.close();
  browser.kill();
});
