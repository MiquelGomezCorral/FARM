// Screenshots and measured checks of the deck through Chrome DevTools (Node 22, no packages, headless).
//   node checks/shoot.mjs              everything: every slide and click state, running pointers and recordings, speaker view, PDF
//   node checks/shoot.mjs 7 11 13      only these slides (their click states and measurements)
//   node checks/shoot.mjs --part farm-a        one part alone: preview-farm-a.html (python3 assemble.py farm-a),
//                                              screenshots and report in checks/farm-a/; add slide numbers of the
//                                              preview to take only those
//   --wait 3500                                add to any of these: wait that long after each click (default 750)
//   --query ex=siren                           add to any of these: that in the address; screenshots and report in a
//                                              folder of its own, checks/ex-siren/, and no thumbnails
// A slide with data-shot-t="6000" is photographed with its animations frozen at that millisecond.
import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync, rmSync, readdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const partAt = args.indexOf("--part");
const part = partAt >= 0 ? args.splice(partAt, 2)[1] : "";
// Milliseconds to wait after each click before the photograph: a slow chain or a fade needs 3500, a quick look 750.
const waitAt = args.indexOf("--wait");
const wait = waitAt >= 0 ? Number(args.splice(waitAt, 2)[1]) : 750;
const queryAt = args.indexOf("--query");
const query = queryAt >= 0 ? args.splice(queryAt, 2)[1] : "";
const deckFile = part ? `preview-${part}.html` : "index.html";
const deck = pathToFileURL(resolve(here, "..", deckFile)).href;
const out = resolve(part ? resolve(here, part) : here, query.replace(/\W+/g, "-"));
mkdirSync(out, { recursive: true });
const profile = `/tmp/reveal-deck-scratch/chrome-profile${part ? `-${part}` : ""}`;
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
const only = args.map(Number);

rmSync(profile, { recursive: true, force: true });
mkdirSync(profile, { recursive: true });
const chrome = spawn("google-chrome", ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`,
  "--window-size=1280,720", "--hide-scrollbars", "--autoplay-policy=no-user-gesture-required", "--disable-popup-blocking", "about:blank"]);
const port = await new Promise((done, fail) => {
  chrome.stderr.on("data", (data) => {
    const found = String(data).match(/ws:\/\/127\.0\.0\.1:(\d+)\//);
    if (found) done(found[1]);
  });
  setTimeout(() => fail(new Error("Chrome did not start")), 20000);
});

const logs = [];
const requests = new Set();
let where = "";

// One DevTools connection to one page.
async function connect(url) {
  const socket = new WebSocket(url);
  await new Promise((done) => socket.addEventListener("open", done));
  let id = 0;
  const waiting = new Map();
  socket.addEventListener("message", (message) => {
    const data = JSON.parse(message.data);
    if (data.id) return waiting.get(data.id)?.(data);
    if (data.method === "Runtime.exceptionThrown") logs.push(`${where} Uncaught ${data.params.exceptionDetails.exception?.description}`);
    if (data.method === "Runtime.consoleAPICalled" && ["error", "warning"].includes(data.params.type)) logs.push(`${where} console.${data.params.type} ${data.params.args.map((a) => a.value ?? a.description).join(" ")}`);
    if (data.method === "Log.entryAdded" && ["error", "warning"].includes(data.params.entry.level)) logs.push(`${where} log ${data.params.entry.text} ${data.params.entry.url ?? ""}`);
    if (data.method === "Network.requestWillBeSent") requests.add(data.params.request.url.split(/[?#]/)[0]);
    if (data.method === "Network.loadingFailed" && !data.params.canceled) logs.push(`${where} loading failed ${data.params.errorText}`);
  });
  const send = (method, params = {}) => new Promise((done, fail) => {
    const mine = ++id;
    const timer = setTimeout(() => fail(new Error(`timeout: ${method} at ${where}`)), 60000);
    waiting.set(mine, (data) => {
      clearTimeout(timer);
      waiting.delete(mine);
      if (data.error) fail(new Error(`${method}: ${data.error.message}`));
      else done(data.result);
    });
    socket.send(JSON.stringify({ id: mine, method, params }));
  });
  const evaluate = async (expression) => {
    const out = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true, userGesture: true });
    if (out.exceptionDetails) throw new Error(`${out.exceptionDetails.exception?.description} at ${where}`);
    return out.result.value;
  };
  const shot = async (file) => {
    const { data } = await send("Page.captureScreenshot", { format: "png" });
    writeFileSync(resolve(out, file), Buffer.from(data, "base64"));
  };
  return { send, evaluate, shot, socket };
}

const targets = async () => (await fetch(`http://127.0.0.1:${port}/json`)).json();
const page = await connect((await targets()).find((t) => t.type === "page").webSocketDebuggerUrl);
for (const domain of ["Page", "Runtime", "Log", "Network"]) await page.send(`${domain}.enable`);
await page.send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false });

async function until(expression) {
  for (let i = 0; i < 150; i++) {
    if (await page.evaluate(expression).catch(() => false)) return;
    await sleep(100);
  }
  throw new Error(`never true: ${expression} at ${where}`);
}

async function open(query = "", hash = "") {
  where = `${deckFile}${query}${hash}`;
  await page.send("Page.navigate", { url: "about:blank" });
  await page.send("Page.navigate", { url: `${deck}${query}${hash}` });
  await until("typeof Reveal !== 'undefined' && Reveal.isReady()");
  await page.evaluate("document.fonts.ready.then(() => Promise.all([...document.images].map((i) => i.decode().catch(() => 0)))).then(() => true)");
  await sleep(500);
}

// Runs in the page: smallest text, text outside the slide, overlapping text, how far down and left content reaches.
const MEASURE = `(() => {
  const slide = Reveal.getCurrentSlide();
  const visible = (el) => {
    for (let node = el; node && node !== document.body; node = node.parentElement) {
      const style = getComputedStyle(node);
      if (style.display === "none" || style.visibility === "hidden" || Number(style.opacity) === 0) return false;
      if (node.classList.contains("katex-mathml") || node.tagName === "ASIDE") return false;
      if (node.classList.contains("view") && node.closest("section") && Number(style.opacity) === 0) return false;
    }
    return true;
  };
  const name = (el) => (el.textContent || el.tagName).trim().replace(/\\s+/g, " ").slice(0, 34);
  const texts = [];
  for (const root of [slide, document.querySelector(".reveal .slides > .chrome")]) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const el = node.parentElement;
      if (!node.textContent.trim() || !visible(el)) continue;
      if (el.closest("h2") && getComputedStyle(el.closest("h2")).position === "absolute") continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      const scale = el instanceof SVGElement ? Math.hypot(el.getScreenCTM().a, el.getScreenCTM().b) : 1;
      const size = parseFloat(getComputedStyle(el).fontSize) * scale;
      const sub = !!el.closest(".katex, sub, .sub[font-size], tspan.sub");
      for (const r of range.getClientRects()) {
        if (r.width > 1) texts.push({ el, owner: el.closest("text, .katex, p, li, td, th, h1, h2, h3, figcaption, span") ?? el, r, size, text: name(el), sub });
      }
    }
  }
  const small = texts.filter((t) => t.size < 21.9 && !t.sub).map((t) => t.text + " " + t.size.toFixed(1) + "px");
  const outside = texts.filter((t) => t.r.left < 12 || t.r.right > 1280.5 || t.r.top < -1 || t.r.bottom > 721).map((t) => t.text);
  const overlap = [];
  for (let i = 0; i < texts.length; i++) {
    for (let j = i + 1; j < texts.length; j++) {
      const a = texts[i], b = texts[j];
      if (a.owner === b.owner || a.owner.contains(b.owner) || b.owner.contains(a.owner)) continue;
      if (a.el.closest(".katex") && a.el.closest(".katex") === b.el.closest(".katex")) continue;
      if (a.el.closest("text") && a.el.closest("text") === b.el.closest("text")) continue;
      const w = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
      const h = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
      if (w > 3 && h > 8) overlap.push(a.text + " / " + b.text + " (" + Math.round(w) + "x" + Math.round(h) + ")");
    }
  }
  const boxes = [...slide.querySelectorAll("p, li, table, video, img, svg.drawing, svg.chart, figcaption, .ph, .card, .cell")].filter(visible).map((el) => el.getBoundingClientRect()).filter((r) => r.width > 1);
  const lowest = Math.round(Math.max(0, ...boxes.map((r) => r.bottom), ...texts.map((t) => t.r.bottom).filter((b) => b < 706)));
  const rightmost = Math.round(Math.max(0, ...boxes.map((r) => r.right)));
  const leftmost = Math.round(Math.min(1280, ...boxes.map((r) => r.left)));
  return { small: [...new Set(small)], outside: [...new Set(outside)], overlap: [...new Set(overlap)], lowest, leftmost, rightmost };
})()`;

const report = [];
await open();
// Reveal.getSlides() leaves out the uncounted backups, so read the DOM.
const info = await page.evaluate(`[...document.querySelectorAll(".reveal .slides > section")].map((s, i) => ({
  n: i + 1,
  states: new Set([...s.querySelectorAll(".fragment")].map((f) => f.getAttribute("data-fragment-index"))).size,
  timing: Number(s.dataset.timing), shotT: s.dataset.shotT ?? "", backup: s.classList.contains("backup"), notes: !!s.querySelector("aside.notes"),
}))`);
const sum = info.reduce((total, s) => total + s.timing, 0);
report.push(`slides: ${info.length} (${info.filter((s) => !s.backup).length} main, ${info.filter((s) => s.backup).length} backup); with notes: ${info.filter((s) => s.notes).length}`);
report.push(`data-timing: ${info.filter((s) => s.timing).map((s) => s.timing).join("+")} = ${sum} s on ${info.filter((s) => s.timing).length} slides`);

mkdirSync(resolve(here, "../media/thumbs"), { recursive: true });
for (const file of readdirSync(out)) {
  const slide = /^(\d\d)-c\d\.png$/.exec(file)?.[1];
  if (slide && (!only.length || only.includes(Number(slide)))) rmSync(resolve(out, file));
}

for (const { n, states, shotT } of info) {
  if (only.length && !only.includes(n)) continue;
  const nn = String(n).padStart(2, "0");
  // The pointers of a slide are frozen at the moment its data-shot-t names.
  const asked = [query, shotT && `t=${shotT}`].filter(Boolean).join("&");
  await open(asked ? `?${asked}` : "", `#/${n}`);
  for (let click = 0; click <= states; click++) {
    await page.evaluate(`Reveal.slide(${n - 1}, 0, ${click - 1})`);
    await sleep(wait);
    where = `slide ${n} click ${click}`;
    const found = await page.evaluate(MEASURE);
    await page.shot(`${nn}-c${click}.png`);
    // The final state is also the thumbnail of overview.html.
    if (click === states && !part && !query) await page.shot(`../media/thumbs/${nn}.png`);
    const problems = ["small", "outside", "overlap"].filter((k) => found[k].length).map((k) => `${k}: ${found[k].join("; ")}`);
    report.push(`${nn} click ${click}/${states} x=${found.leftmost}..${found.rightmost} lowest=${found.lowest}${problems.length ? "\n    " + problems.join("\n    ") : " ok"}`);
  }
}

if (!only.length && !part) {
  // Running slides, found in the DOM: every main slide whose drawing has a pointer must move it, and every slide with a
  // recording must play it.
  const running = await page.evaluate(`[...document.querySelectorAll(".reveal .slides > section")].flatMap((s, i) => (s.querySelector(".drawing .token") || s.querySelector("video[src]")) && !s.classList.contains("backup") ? [i + 1] : [])`);
  for (const n of running) {
    await open("", `#/${n}`);
    // Every click done: a pointer or a video may sit in a view that only a click brings.
    await page.evaluate(`Reveal.slide(${n - 1}, 0, 99)`);
    const at = () => page.evaluate(`[...Reveal.getCurrentSlide().querySelectorAll(".drawing .token")].map((t) => Math.round(t.getAttribute("cx")) + "," + Math.round(t.getAttribute("cy"))).join(" ")`);
    const moves = new Set([await at()]);
    // A pointer may rest at its start for a few seconds: look for one change within a cycle.
    for (let i = 0; i < (moves.has("") ? 1 : 14) && moves.size < 2; i++) { await sleep(1000); moves.add(await at()); }
    const tokens = moves.has("") && moves.size === 1 ? "no pointer" : `pointers ${moves.size > 1 ? "move" : "DO NOT MOVE"}`;
    const playing = await page.evaluate("(() => { const v = [...Reveal.getCurrentSlide().querySelectorAll('video[src]')]; return v.length ? v.every((x) => !x.paused && x.currentTime > 0) : null; })()");
    report.push(`slide ${n}: ${tokens}; recordings ${playing === null ? "none" : playing ? "playing" : "NOT PLAYING"}`);
  }

  // Speaker view from disk: key S opens a second window.
  await open("", "#/8");
  await page.send("Input.dispatchKeyEvent", { type: "keyDown", key: "s", code: "KeyS", text: "s", windowsVirtualKeyCode: 83 });
  await page.send("Input.dispatchKeyEvent", { type: "keyUp", key: "s", code: "KeyS", windowsVirtualKeyCode: 83 });
  await sleep(4000);
  const popup = (await targets()).find((t) => t.type === "page" && !t.url.includes("index.html#/8"));
  if (popup) {
    const speaker = await connect(popup.webSocketDebuggerUrl);
    where = "speaker view";
    for (const domain of ["Page", "Runtime", "Log"]) await speaker.send(`${domain}.enable`);
    await speaker.send("Emulation.setDeviceMetricsOverride", { width: 1200, height: 800, deviceScaleFactor: 1, mobile: false });
    await sleep(2500);
    report.push(`speaker view: ${await speaker.evaluate("(document.querySelector('.speaker-controls-notes .value')?.innerText ?? 'no notes').replace(/\\n+/g, ' | ').slice(0, 130)")}`);
    report.push(`speaker pacing: ${await speaker.evaluate("(document.querySelector('.speaker-controls-time')?.innerText ?? 'none').replace(/\\n+/g, ' ')")}`);
    await speaker.shot("speaker-view.png");
    speaker.socket.close();
  } else {
    report.push("speaker view: no second window opened");
  }

  where = "print";
  await page.send("Page.navigate", { url: "about:blank" });
  await page.send("Page.navigate", { url: `${deck}?print-pdf` });
  await until("document.querySelectorAll('.pdf-page .chrome').length > 0");
  await page.evaluate("document.fonts.ready.then(() => true)");
  await sleep(2500);
  report.push(`pdf: ${await page.evaluate("document.querySelectorAll('.pdf-page').length")} pages in the DOM (one per click state)`);
  const { data } = await page.send("Page.printToPDF", { printBackground: true, preferCSSPageSize: true });
  writeFileSync(resolve(here, "deck.pdf"), Buffer.from(data, "base64"));
}

const network = [...requests].filter((url) => !/^(file|data|about|blob):/.test(url));
report.push(`network addresses requested: ${network.length ? network.join(" ") : "none"}`);
report.push(`console: ${logs.length ? "\n    " + [...new Set(logs)].join("\n    ") : "clean"}`);
console.log(report.join("\n"));
writeFileSync(resolve(out, only.length ? "last-partial.txt" : "report.txt"), report.join("\n") + "\n");
page.socket.close();
chrome.kill();
process.exit(0);
