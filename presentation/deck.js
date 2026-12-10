// Shared by every part: part name and slide number, background shapes, pointer helpers, the list of animations, the joined automaton, slow recordings.
// Loaded first; then src/<part>.js; start.js last.
const PARTS = { intro: "Introduction", farm: "FARM", exp: "Experiments", concl: "Conclusion" };
const printing = /print-pdf/.test(location.search);
const SVG_NS = "http://www.w3.org/2000/svg";

// ---- Slides know their part (a class, so reveal copies it to the background) and their number (print pages are clones).
const slides = [...document.querySelectorAll(".reveal .slides > section")];
const mainSlides = slides.filter((slide) => slide.dataset.visibility !== "uncounted");
mainSlides.forEach((slide, i) => (slide.dataset.num = i + 1));
for (const slide of slides) {
  if (slide.dataset.part) slide.classList.add(`part-${slide.dataset.part}`);
}

// ---- A recording with data-rate="0.6" plays at that speed: set when it is ready and again each time it plays, since
// reveal's autoplay starts it again on every visit. Cue times stay in the video's own time (video.currentTime).
for (const video of document.querySelectorAll("video[data-rate]")) {
  const slow = () => { video.playbackRate = Number(video.dataset.rate); };
  video.addEventListener("loadedmetadata", slow);
  video.addEventListener("play", slow);
}

// ---- Part name and slide number.
function fillChrome(chrome, slide) {
  const part = slide.dataset.part;
  chrome.className = `chrome ${part ? `part-${part}` : "no-part"} ${slide.dataset.num === "1" ? "on-title" : ""}`;
  chrome.querySelector(".chrome-part").textContent = PARTS[part] ?? "";
  chrome.querySelector(".chrome-num").textContent = slide.dataset.num ? `${slide.dataset.num} / ${mainSlides.length}` : "Backup";
}

const newChrome = () => document.getElementById("chrome").content.firstElementChild.cloneNode(true);

// ---- The soft shape of each part, drawn into reveal's background elements: large top right with the pale UPV
// emblem inside, small bottom left.
function decorateBackgrounds() {
  for (const background of document.querySelectorAll(".slide-background")) {
    const part = Object.keys(PARTS).find((name) => background.classList.contains(`part-${name}`));
    const content = background.querySelector(".slide-background-content");
    if (!part || content.querySelector("svg")) continue;
    for (const place of ["bg-shape", "bg-shape corner"]) {
      const svg = document.createElementNS(SVG_NS, "svg");
      svg.setAttribute("class", place);
      svg.setAttribute("aria-hidden", "true");
      const use = document.createElementNS(SVG_NS, "use");
      use.setAttribute("href", `#shape-${part}`);
      svg.append(use);
      content.append(svg);
    }
    content.insertAdjacentHTML("beforeend", '<i class="bg-mark" aria-hidden="true"></i>');
  }
}

// ---- Pointers. Every picture is a pure function of the time in its cycle, so any moment can be shown with
// "?t=<milliseconds>" before the "#" of the address.
const MOVE = 600;
const FLASH = 900;
const ease = (p) => (p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2);

// Moves the token of one drawing: it rests at the dock of its state and rides on the edge while it travels.
function moveToken(svg, docks, startState, steps, t, move = MOVE) {
  const moving = steps.findLast((step) => step.at <= t);
  let [x, y] = docks[startState];
  if (moving) {
    const path = svg.querySelector(`[data-edge="${moving.edge}"]`);
    const length = path.getTotalLength();
    const p = ease(Math.min((t - moving.at) / move, 1));
    const [from, to] = [path.getPointAtLength(0), path.getPointAtLength(length)];
    const here = path.getPointAtLength(p * length);
    const lift = 1 - Math.sin(Math.PI * p);
    const dx = (docks[moving.from][0] - from.x) * (1 - p) + (docks[moving.to][0] - to.x) * p;
    const dy = (docks[moving.from][1] - from.y) * (1 - p) + (docks[moving.to][1] - to.y) * p;
    [x, y] = [here.x + dx * lift, here.y + dy * lift];
  }
  const token = svg.querySelector(".token");
  token.setAttribute("cx", x);
  token.setAttribute("cy", y);
  return token;
}

// The step that has just arrived, while its flash lasts.
const flashing = (steps, t) => {
  const arrived = steps.findLast((step) => step.at + MOVE <= t);
  return arrived && t < arrived.at + MOVE + FLASH ? arrived : null;
};

const mark = (svg, edge, cls) => {
  for (const element of svg.querySelectorAll("[data-edge], [data-label]")) {
    element.classList.toggle(cls, (element.dataset.edge ?? element.dataset.label) === edge);
  }
};


// ---- Animations. A part script (src/<part>.js) adds { view, render(t), cycle, still } here: "view" is the element
// the animation lives in, "render" draws the moment t (milliseconds into the cycle), "still" is the moment for the
// PDF. start.js plays the ones on the shown slide.
const ANIMATIONS = [];
const frozen = new URLSearchParams(location.search).get("t");

// ---- The joined automaton of the example (slide 11). viewBox 460 x 160; the two loops that lose the key are the red
// ones. `size` is the state-name size in viewBox units: a slide that shows the drawing enlarged passes a smaller one.
function drawJoined(svg, panel, size = 22) {
  const loop = (id, state, side, label) => ({ id, from: state, to: state, loop: side, label });
  const joined = Graph.draw(svg, {
    size, r: 22, panel,
    states: { p1: { x: 90, y: 82, label: "p1", start: "left" }, p2: { x: 370, y: 82, label: "p2", accept: true } },
    edges: [
      loop("kept1", "p1", 90, "key kept"), loop("lost1", "p1", 270, "key lost"),
      loop("kept2", "p2", 90, "key kept"), loop("lost2", "p2", 270, "key lost"),
      { id: "goal", from: "p1", to: "p2", label: "goal reached" },
    ],
  });
  for (const id of ["lost1", "lost2"]) {
    joined.edges[id].path.classList.add("brk");
    joined.edges[id].label.classList.add("brk");
  }
  return joined;
}
