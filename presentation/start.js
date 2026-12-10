// Loaded last: draws every animation once, then starts reveal.js.
let frame = 0;
const draw = (animation, t) => {
  try { animation.render(t); } catch (error) { console.error(error); }
};

for (const animation of ANIMATIONS) {
  draw(animation, frozen !== null ? Number(frozen) % animation.cycle : printing ? animation.still : 0);
}

// Animations run only while their slide is shown. A frozen moment and the PDF get one still picture.
function play(slide) {
  cancelAnimationFrame(frame);
  const active = ANIMATIONS.filter(({ view }) => slide.contains(view));
  if (!active.length || frozen !== null || printing) return;
  const start = performance.now();
  const tick = (now) => {
    const elapsed = Math.max(now - start, 0);
    for (const animation of active) draw(animation, elapsed % animation.cycle);
    frame = requestAnimationFrame(tick);
  };
  tick(start);
}

// ---- reveal.js
const liveChrome = newChrome();

function onSlide({ currentSlide }) {
  fillChrome(liveChrome, currentSlide);
  play(currentSlide);
}

Reveal.on("ready", (event) => {
  decorateBackgrounds();
  if (!printing) document.querySelector(".reveal .slides").append(liveChrome);
  onSlide(event);
});
Reveal.on("slidechanged", onSlide);
// An animation starts again when the click that brings its view arrives.
Reveal.on("fragmentshown", ({ fragment }) => {
  if (ANIMATIONS.some(({ view }) => fragment === view || fragment.contains(view))) play(Reveal.getCurrentSlide());
});
Reveal.on("pdf-ready", () => {
  decorateBackgrounds();
  for (const slide of document.querySelectorAll(".pdf-page section")) {
    const chrome = newChrome();
    fillChrome(chrome, slide);
    slide.append(chrome);
  }
});

Reveal.initialize({
  width: 1280,
  height: 720,
  margin: 0,
  center: false,
  hash: true,
  hashOneBasedIndex: true, // "#/5" is slide 5
  fragmentInURL: true,
  // The speaker view ignores data-timing unless defaultTiming (or totalTime) is set.
  defaultTiming: 40,
  controls: false,
  progress: false,
  slideNumber: false, // drawn by the chrome, which counts only the main slides
  transition: "fade",
  transitionSpeed: "fast",
  backgroundTransition: "none", // two slides of one part keep one still background
  plugins: [RevealNotes, RevealMath.KaTeX],
  katex: { local: "vendor/katex" },
});
