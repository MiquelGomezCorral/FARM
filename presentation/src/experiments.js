// Slides of the part "experiments" (15 to 19): the video slots and the two redrawn plots. Does nothing when its
// slides are absent.
(() => {
  // ---- Video slots. A slot named in RECORDED plays media/<name>.mp4 with the poster media/<name>.png. The names:
  // "rec-lanes-norm-gap1" and "rec-lanes-farm-gap1" (slide 18, side by side), "rec-shop" (slide 19).
  const RECORDED = ["rec-lanes-farm-gap1", "rec-lanes-norm-gap1", "rec-shop"];

  for (const slot of document.querySelectorAll("[data-rec]")) {
    if (!RECORDED.includes(slot.dataset.rec)) continue;
    const video = slot.querySelector("video");
    video.preload = "auto";
    video.src = `media/${slot.dataset.rec}.mp4`;
    video.poster = `media/${slot.dataset.rec}.png`;
    if (!slot.closest(".x-pair")) video.setAttribute("data-autoplay", ""); // slide 18 starts its pair below
  }

  // Slide 18: the two clips are one picture. Both start from the first frame each time the slide is shown, and when the
  // first one ends both start again, so they never drift apart. Reveal itself pauses them when the slide is left.
  const pair = [...document.querySelectorAll(".x-pair video")];
  if (pair.length && !printing) {
    const restart = () => pair.forEach((clip) => {
      clip.currentTime = 0;
      clip.play().catch(() => {});
    });
    for (const clip of pair) clip.addEventListener("ended", restart);
    const shown = ({ currentSlide }) => {
      if (currentSlide.classList.contains("x-lanes")) restart();
    };
    Reveal.on("ready", shown);
    Reveal.on("slidechanged", shown);
  }

  // Slide 16, the step back from click 5: the example and the fourth point leave before the three earlier points return.
  // Their transition is the one they have when they first come, which CSS cannot tell from a return, so from that step to the
  // next one the slide carries "x-back" and experiments.css gives them the later delay.
  const builtSlide = document.querySelector(".x-built");
  const lastPoint = builtSlide?.querySelector(".x-focus > li:last-child");
  if (lastPoint) {
    Reveal.on("fragmenthidden", ({ fragments }) => { if (fragments.includes(lastPoint)) builtSlide.classList.add("x-back"); });
    Reveal.on("fragmentshown", () => builtSlide.classList.remove("x-back"));
    Reveal.on("slidechanged", () => builtSlide.classList.remove("x-back"));
  }

  // Slide 18, the No RM clip: the zombie that gets through the top lane. [time in s, its head's centre as a share of the
  // picture's width], measured on the recording's frames (the black outline of the head). It jumps one cell every 3
  // frames, so each place holds until the next one. At GONE it has left (the red flash) and the label takes over.
  const THROUGH = [[7.44, 0.8576], [7.62, 0.7667], [7.80, 0.6757], [7.98, 0.5847], [8.16, 0.4944], [8.34, 0.4028], [8.52, 0.3118], [8.70, 0.2215], [8.88, 0.1306]];
  const GONE = 9.06;
  const through = document.querySelector(".x-through");
  if (through) {
    const clip = through.parentElement.querySelector("video");
    const arrow = through.querySelector(".x-arrow");
    const label = through.querySelector(".x-gone");
    const mark = () => {
      const time = clip.currentTime;
      const place = THROUGH.findLast(([from]) => from <= time);
      if (place) arrow.style.left = `${100 * place[1]}%`;
      arrow.classList.toggle("on", !!place && time < GONE);
      label.classList.toggle("on", time >= GONE);
    };
    let next = 0;
    const follow = () => {
      mark();
      cancelAnimationFrame(next);
      if (!clip.paused) next = requestAnimationFrame(follow); // Reveal pauses the clip when the slide is left
    };
    clip.addEventListener("playing", follow);
    clip.addEventListener("seeked", mark);
  }

  const builtChart = document.querySelector('[data-chart="built"]');
  const roundsChart = document.querySelector('[data-chart="built-rounds"]');
  const learnedChart = document.querySelector('[data-chart="learned"]');
  if (!builtChart && !roundsChart && !learnedChart) return;

  // The methods always come in this order: no RM, ARM-FM, FARM. The hatch patterns live in the always-present defs.
  const METHODS = [["norm", "No RM", "#808080"], ["arm", "ARM-FM", "#932693"], ["farm", "FARM", "#3e8aab"]];

  document.querySelector(".defs defs").insertAdjacentHTML("beforeend", METHODS.map(([key, , colour]) =>
    `<pattern id="x-hatch-${key}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" stroke="${colour}" stroke-width="3"/></pattern>`).join(""));

  const text = (cls, x, y, content) => `<text class="${cls}" x="${x}" y="${y}">${content}</text>`;
  const rect = (cls, x, y, width, height, extra = "") => `<rect class="${cls}" x="${x}" y="${y}" width="${width}" height="${height}" ${extra}/>`;
  const hatch = (key) => `fill="url(#x-hatch-${key})"`;
  // Pieces that enter together when the slide opens; experiments.css animates the class after `delay` seconds.
  const enter = (cls, delay, content) => `<g class="${cls}" style="--d: ${delay}s">${content}</g>`;

  // One coding on every chart of the part (slides 16 and 17 and the backup of the rounds): solid in the method's colour is
  // what was made (built, learned); hatched is "trained, not learned"; white with a thin outline is what was not built.

  // Slide 16, from fig-res-built.tex: RMs built, of 266 asked per method, the total only. No RM uses none, so it has no row.
  // The split by round, the percentages and the intervals are in the backup (drawBuiltRounds).
  function drawBuilt(chart) {
    const left = 122;
    const unit = (1136 - left) / 274;
    const x = (value) => left + value * unit;
    const bar = (cls, y, from, to) => rect(cls, x(from), y, (to - from) * unit, 52);

    let out = rect("bar-learned m-arm", 431, 4, 17, 24) + rect("bar-learned m-farm", 448, 4, 17, 24) + text("start", 477, 17, "Built");
    out += rect("bar-open m-arm", 641, 4, 17, 24) + rect("bar-open m-farm", 658, 4, 17, 24) + text("start", 687, 17, "Not built");
    out += text("end", left - 12, 88, "ARM-FM") + text("end", left - 12, 172, "FARM");

    // The rows grow one after the other (ARM-FM, FARM), then their numbers appear. FARM's one unbuilt RM is a sliver: its
    // number stands beside the end of the bar.
    out += enter("x-grow-right", 0, bar("bar-learned m-arm", 62, 0, 152) + bar("bar-open m-arm", 62, 152, 266));
    out += enter("x-grow-right", 0.35, bar("bar-learned m-farm", 146, 0, 265) + bar("bar-open m-farm", 146, 265, 266));
    out += enter("x-late", 0.9, text("on-bar", x(76), 89, "152") + text("", x(209), 89, "114") + text("on-bar", x(132.5), 173, "265") + text("start", x(266) + 10, 173, "1"));

    out += `<path class="axis" d="M${left},46 V226 H${x(274)}"/>`;
    for (const tick of [0, 50, 100, 150, 200, 250, 266]) {
      out += `<path class="axis x-tick" d="M${x(tick)},226 v6"/>` + text("x-tick", x(tick), 254, tick);
    }
    out += text("x-tick", x(137), 298, "RMs built, of 266 asked per method");
    chart.innerHTML = out;
  }

  // The backup of slide 16: the same figure with the built RMs split by round, the share built and its interval. Not built
  // is white with an outline, as on the main slides.
  function drawBuiltRounds(chart) {
    const left = 122;
    const unit = (1136 - left) / 274;
    const x = (value) => left + value * unit;
    const bar = (cls, y, from, to, extra) => rect(cls, x(from), y, (to - from) * unit, 34, extra);
    const whisker = (y, low, high, at) =>
      `<path class="whisker" d="M${x(low)},${y} H${x(high)} M${x(low)},${y - 6} V${y + 6} M${x(high)},${y - 6} V${y + 6}"/><circle cx="${x(at)}" cy="${y}" r="3.5"/>`;

    let out = rect("bar-learned m-arm", 190, 3, 15, 18) + rect("bar-learned m-farm", 205, 3, 15, 18) + text("start", 228, 12, "Built at the first round");
    out += rect("bar-light m-arm", 490, 3, 15, 18) + rect("bar-light m-farm", 505, 3, 15, 18) + text("start", 528, 12, "Built after a further round");
    out += rect("bar-open m-arm", 822, 3, 15, 18) + rect("bar-open m-farm", 837, 3, 15, 18) + text("start", 860, 12, "Not built");

    // The heights keep the legend, the plot, the tick numbers and the axis title about 10px apart when the plot is shrunk.
    out += text("end", left - 12, 51, "No RM") + text("end", left - 12, 93, "ARM-FM") + text("end", left - 12, 187, "FARM");

    // The rows grow one after the other (no RM, ARM-FM, FARM), then their numbers and built rates appear.
    out += enter("x-grow-right", 0, text("start note", left + 14, 51, "Uses no RM, so there is nothing to build"));
    out += enter("x-grow-right", 0.35, bar("bar-learned m-arm", 76, 0, 132) + bar("bar-light m-arm", 76, 132, 152) + bar("bar-open m-arm", 76, 152, 266));
    out += enter("x-grow-right", 0.7, bar("bar-learned m-farm", 170, 0, 262) + bar("bar-light m-farm", 170, 262, 265) + bar("bar-open m-farm", 170, 265, 266));

    let numbers = text("on-bar", x(66), 94, "132") + text("", x(142), 94, "20");
    numbers += text("", x(209), 94, "114");
    numbers += whisker(129, 136.0211, 167.4379, 152) + text("end", x(134), 130, "57.1% built [51.1%, 62.9%]");
    numbers += text("end on-bar", x(258), 188, "262") + text("end", x(250) + 10, 153, "3 after a further round, 1 not built");
    numbers += `<path class="axis" d="M${x(250) + 16},153 L${x(263.5)},169"/>`;
    numbers += whisker(223, 260.4183, 265.8234, 265) + text("end", x(257.4), 224, "99.6% built [97.9%, 99.9%]");
    out += enter("x-late", 1.2, numbers);

    out += `<path class="axis" d="M${left},64 V240 H${x(274)}"/>`;
    for (const tick of [0, 50, 100, 150, 200, 250, 266]) {
      out += `<path class="axis" d="M${x(tick)},240 v6"/>` + text("", x(tick), 259, tick);
    }
    out += text("", x(137), 303, "RMs built, of 266 asked per method");
    chart.innerHTML = out;
  }

  // fig-res-learned.tex, per group and method (no RM, ARM-FM, FARM): [learned %, top of "trained, not learned" %,
  // whisker low, high, tasks learned]; above is "RM not built".
  const GROUPS = [
    { key: "all", name: "All tasks", n: 60, bars: [[38.33, 100, 27.09, 50.98, 23], [48.33, 55, 36.18, 60.69, 29], [71.67, 100, 59.23, 81.49, 43]] },
    { key: "step", name: "Step-by-step", n: 11, bars: [[27.27, 100, 9.75, 56.56, 3], [72.73, 90.91, 43.44, 90.25, 8], [100, 100, 74.12, 100, 11]] },
    { key: "nogoal", name: "No goal", n: 15, bars: [[60, 100, 35.75, 80.18, 9], [26.67, 26.67, 10.9, 51.95, 4], [93.33, 100, 70.18, 98.81, 14]] },
    { key: "goal", name: "With a goal", n: 23, bars: [[43.48, 100, 25.63, 63.19, 10], [73.91, 82.61, 53.53, 87.45, 17], [65.22, 100, 44.89, 81.19, 15]] },
    { key: "shop", name: "The shop", n: 11, bars: [[9.09, 100, 1.62, 37.74, 1], [0, 0, 0, 25.88, 0], [27.27, 100, 9.75, 56.56, 3]] },
  ];

  function drawLearned(chart) {
    const left = 96;
    const right = 1135;
    const top = 70;
    const bottom = 403;
    const unit = (right - left) / 5.1; // x axis of the thesis figure: 0.45 to 5.55
    const x = (value) => left + (value - 0.45) * unit;
    const y = (percent) => bottom - (percent / 116) * (bottom - top);
    const bar = (cls, x0, from, to, extra) => (to > from ? rect(cls, x0, y(to), 0.24 * unit, y(from) - y(to), extra) : "");

    let out = "";
    for (const tick of [0, 20, 40, 60, 80, 100]) {
      out += `<line class="gridline" x1="${left}" y1="${y(tick)}" x2="${right}" y2="${y(tick)}"/>`;
      out += text("end", left - 10, y(tick), `${tick}%`);
    }
    out += `<path class="axis" d="M${left},${top} V${bottom} H${right}"/>`;
    out += `<text transform="translate(16 ${(top + bottom) / 2}) rotate(-90)">Tasks learned</text>`;

    // The bars grow group by group from the left, then the intervals and counts appear.
    GROUPS.forEach((group, g) => {
      let bars = "";
      let counts = "";
      group.bars.forEach(([learned, trained, low, high, count], m) => {
        const key = METHODS[m][0];
        const mid = x(g + 1 + 0.28 * (m - 1));
        const x0 = mid - 0.12 * unit;
        bars += bar(`bar-learned m-${key}`, x0, 0, learned) + bar(`bar-hatch m-${key}`, x0, learned, trained, hatch(key)) + bar(`bar-open m-${key}`, x0, trained, 100);
        counts += `<path class="whisker" d="M${mid},${y(low)} V${y(high)} M${mid - 8},${y(low)} H${mid + 8} M${mid - 8},${y(high)} H${mid + 8}"/>`;
        counts += text("", mid, y(106.5), count);
      });
      out += `<g class="x-grp g-${group.key}">` + enter("x-grow-up", g * 0.2, bars) + enter("x-late", 1.5, counts);
      out += text("", x(g + 1), bottom + 22, group.name) + text("", x(g + 1), bottom + 49, `(n=${group.n})`) + "</g>";
    });

    // Both legend rows share three columns: a 48px swatch, then its text (26px, to read from the back of the room). The
    // second row draws each coding once per method, in the order of the stack: solid, hatched, white with an outline.
    const columns = [210, 430, 800];
    METHODS.forEach(([key, label], m) => {
      out += rect(`bar-learned m-${key}`, columns[m], 2, 48, 26) + text("start legend", columns[m] + 60, 16, label);
    });
    [["bar-learned", "Learned"], ["bar-hatch", "Trained, not learned"], ["bar-open", "RM not built"]].forEach(([cls, label], c) => {
      out += METHODS.map(([key], m) => rect(`${cls} m-${key}`, columns[c] + m * 16, 36, 16, 26, cls === "bar-hatch" ? hatch(key) : "")).join("");
      out += text("start legend", columns[c] + 60, 50, label);
    });
    chart.innerHTML = out;
  }

  if (builtChart) drawBuilt(builtChart);
  if (roundsChart) drawBuiltRounds(roundsChart);
  if (learnedChart) drawLearned(learnedChart);
})();
