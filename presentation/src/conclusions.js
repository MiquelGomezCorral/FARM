// Slides of the part "conclusions": two calm loops on the future-work slide, and one recording shared by slides 24 and 25.
// The recording is one video on each slide, with data-id "rec-shop" so that reveal's auto-animate glides it from its place on 24
// to its place on 25. Reveal starts a video again from 0 on every visit, so the moment it had reached goes with it here, both ways.
Reveal.on("slidechanged", ({ previousSlide, currentSlide }) => {
  const from = previousSlide?.querySelector('video[data-id="rec-shop"]');
  const to = currentSlide?.querySelector('video[data-id="rec-shop"]');
  if (!from || !to) return;
  to.currentTime = from.currentTime;
  to.play()?.catch(() => {});
});

// Does nothing below when the slides of the future work are absent.
(() => {
  const sizes = document.querySelector(".future-work .sizes");
  const ltlf = document.querySelector(".future-work .ltlf");
  if (!sizes || !ltlf) return;

  const span = (t, from, to) => Math.min(Math.max((t - from) / (to - from), 0), 1);
  const lerp = (a, b, p) => a + (b - a) * p;
  const fadeEnds = (t, cycle) => Math.min(Math.min(t, cycle - t) / 300, 1);
  const point = (path, p) => {
    const spot = path.getPointAtLength(p * path.getTotalLength());
    return [spot.x, spot.y];
  };

  // ---- The same task as an RM of 8 states and as an RM of 4: a token takes the three steps in both.
  const CUES = [1200, 2400, 3600];
  const CYCLE_SIZES = 5600;
  const big = [[15, 75], [90, 20], [165, 20], [240, 75]];
  const small = [[415, 75], [485, 75], [555, 75], [625, 75]];
  const bigToken = sizes.querySelector(".big-token");
  const smallToken = sizes.querySelector(".small-token");
  const walk = (token, stops, t) => {
    const leg = CUES.findLastIndex((at) => at <= t);
    const [x, y] = leg < 0 ? stops[0] : [0, 1].map((k) => lerp(stops[leg][k], stops[leg + 1][k], ease(span(t, CUES[leg], CUES[leg] + MOVE))));
    token.setAttribute("cx", x);
    token.setAttribute("cy", y);
    token.setAttribute("opacity", fadeEnds(t, CYCLE_SIZES));
  };
  ANIMATIONS.push({
    view: sizes,
    cycle: CYCLE_SIZES,
    still: 2000,
    render(t) {
      walk(bigToken, big, t);
      walk(smallToken, small, t);
    },
  });

  // ---- The language model writes the formula itself: a token goes round the templates.
  const CYCLE_LTLF = 5600;
  const bypass = ltlf.querySelector('[data-path="bypass"]');
  const token = ltlf.querySelector(".ltlf-token");
  ANIMATIONS.push({
    view: ltlf,
    cycle: CYCLE_LTLF,
    still: 3000,
    render(t) {
      // The token goes into the model along the arrow and a new one comes out over the top, never over a word.
      let spot;
      let shown;
      if (t < 2150) {
        spot = [lerp(102, 124, ease(span(t, 500, 1300))), 128];
        shown = Math.min(span(t, 300, 500), 1 - span(t, 1100, 1300));
      } else {
        spot = point(bypass, ease(span(t, 2350, 3750)));
        shown = Math.min(span(t, 2150, 2350), 1 - span(t, 3750, 4000));
      }
      token.setAttribute("cx", spot[0]);
      token.setAttribute("cy", spot[1]);
      token.setAttribute("opacity", shown);
    },
  });
})();
