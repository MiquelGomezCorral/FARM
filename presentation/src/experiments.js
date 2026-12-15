// Slides of the part "experiments" (16 to 22): the video slots and the two redrawn plots. Does nothing when its
// slides are absent.
(() => {
  // ---- Video slots. A slot named in RECORDED plays media/<name>.mp4 with the poster media/<name>.png. The names:
  // "rec-lanes-norm-gap1" and "rec-lanes-farm-gap1" (slide 20, side by side), "rec-box-100" and "rec-box-hard" (slide 21),
  // "rec-shop" (slide 22).
  const RECORDED = ["rec-box-100", "rec-box-hard", "rec-lanes-farm-gap1", "rec-lanes-norm-gap1", "rec-shop"];

  for (const slot of document.querySelectorAll("[data-rec]")) {
    if (!RECORDED.includes(slot.dataset.rec)) continue;
    const video = slot.querySelector("video");
    video.preload = "auto";
    video.src = `media/${slot.dataset.rec}.mp4`;
    video.poster = `media/${slot.dataset.rec}.png`;
    if (!slot.closest(".x-pair, .x-clips")) video.setAttribute("data-autoplay", ""); // slide 20 and 21 start theirs below
  }

  // Slide 20: the two clips are one picture. Both start from the first frame each time the slide is shown, and when the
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

  // Slide 21: two recordings in one stack (the markup, experiments.css). On entry "rec-box-100", the task done, plays from its
  // first frame and a strip of its three events follows the video's own clock (currentTime, so it is right at any playback
  // rate). The first click starts "rec-box-hard" from its first frame while the stack glides right (experiments.css); the click
  // back starts "rec-box-100" again. The cues are the video seconds of media/rec-box-100.cues.json: box_fell 0.54, holding_box
  // 0.72 and at_exit 2.16 (the file cannot be fetched from disk). Reveal starts none of them: both lack data-autoplay.
  const box = document.querySelector(".x-box");
  if (box) {
    const [first, hard] = ["x-first", "x-hard"].map((name) => box.querySelector(`.${name} video`));
    const table = box.querySelector(".x-row > figure.fragment");
    const soft = box.querySelector(".x-list li.x-at2");
    const steps = [...box.querySelectorAll(".x-steps li:not([aria-hidden])")];
    const CUES = [0.54, 0.72, 2.16];
    const GLIDE = 700; // ms: the glide and the fade end at 0.5s
    const BACK = 300; // ms: back, the table leaves for this long before the glide starts
    let timers = [];
    let frame = 0;
    const later = (ms, job) => timers.push(setTimeout(job, ms));
    const clear = () => { timers.forEach(clearTimeout); timers = []; };
    const play = (clip) => { clip.currentTime = 0; clip.play().catch(() => {}); };
    const park = (clip) => { clip.pause(); clip.currentTime = 0; };
    // A frozen moment ("?t=ms") shows rec-box-100 stopped at that time of its own clock; the PDF shows the first frames.
    const still = frozen !== null || printing;
    if (frozen !== null) first.addEventListener("loadedmetadata", () => { first.currentTime = Number(frozen) / 1000; });

    const follow = () => {
      steps.forEach((step, i) => step.classList.toggle("on", first.currentTime >= CUES[i]));
      frame = requestAnimationFrame(follow);
    };
    // Reveal shows the fragments after "slidechanged" when it arrives from behind, so the state is read one tick later.
    const enter = () => {
      clear();
      cancelAnimationFrame(frame);
      if (printing) return;
      if (frozen !== null) return follow();
      later(0, () => {
        play(first);
        if (table.classList.contains("visible")) play(hard); else park(hard);
      });
      follow();
    };
    const leave = () => { clear(); cancelAnimationFrame(frame); };
    Reveal.on("ready", ({ currentSlide }) => { if (currentSlide === box) enter(); });
    Reveal.on("slidechanged", ({ currentSlide }) => (currentSlide === box ? enter() : leave()));
    // The second click (the exit ends the episode only with the box) shows rec-box-100 again from its first frame while
    // rec-box-hard fades out and plays on, unseen; the click back plays rec-box-hard from its first frame.
    Reveal.on("fragmentshown", ({ fragments }) => {
      if (still) return;
      // A jump over both clicks at once brings the two together: then both clips play.
      if (fragments.includes(table)) {
        clear();
        play(hard); // rec-box-100 plays on, under rec-box-hard
      }
      if (fragments.includes(soft)) {
        clear();
        play(first);
      }
    });
    Reveal.on("fragmenthidden", ({ fragments }) => {
      if (still) return;
      if (fragments.includes(table)) {
        clear();
        later(BACK, () => play(first));
        later(GLIDE + BACK, () => park(hard));
      } else if (fragments.includes(soft)) {
        clear();
        play(hard);
      }
    });
  }

  const builtChart = document.querySelector('[data-chart="built"]');
  const learnedChart = document.querySelector('[data-chart="learned"]');
  if (!builtChart && !learnedChart) return;

  // The methods always come in this order: no RM, ARM-FM, FARM. The hatch patterns live in the always-present defs.
  const METHODS = [["norm", "No RM", "#808080"], ["arm", "ARM-FM", "#932693"], ["farm", "FARM", "#3e8aab"]];

  document.querySelector(".defs defs").insertAdjacentHTML("beforeend", METHODS.map(([key, , colour]) =>
    `<pattern id="x-hatch-${key}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" stroke="${colour}" stroke-width="3"/></pattern>`).join(""));

  const text = (cls, x, y, content) => `<text class="${cls}" x="${x}" y="${y}">${content}</text>`;
  const rect = (cls, x, y, width, height, extra = "") => `<rect class="${cls}" x="${x}" y="${y}" width="${width}" height="${height}" ${extra}/>`;
  const hatch = (key) => `fill="url(#x-hatch-${key})"`;
  // Pieces that enter together when the slide opens; experiments.css animates the class after `delay` seconds.
  const enter = (cls, delay, content) => `<g class="${cls}" style="--d: ${delay}s">${content}</g>`;

  // fig-res-built.tex: RMs built, of 266 asked per method. No RM uses none, so its row has no bar.
  function drawBuilt(chart) {
    const left = 122;
    const unit = (1136 - left) / 274;
    const x = (value) => left + value * unit;
    const bar = (cls, y, from, to, extra) => rect(cls, x(from), y, (to - from) * unit, 34, extra);
    const whisker = (y, low, high, at) =>
      `<path class="whisker" d="M${x(low)},${y} H${x(high)} M${x(low)},${y - 6} V${y + 6} M${x(high)},${y - 6} V${y + 6}"/><circle cx="${x(at)}" cy="${y}" r="3.5"/>`;

    let out = rect("bar-learned m-arm", 190, 3, 15, 18) + rect("bar-learned m-farm", 205, 3, 15, 18) + text("start", 228, 12, "Built at the first round");
    out += rect("bar-light m-arm", 490, 3, 15, 18) + rect("bar-light m-farm", 505, 3, 15, 18) + text("start", 528, 12, "Built after a further round");
    out += rect("bar-unbuilt m-arm", 822, 3, 15, 18, hatch("arm")) + rect("bar-unbuilt m-farm", 837, 3, 15, 18, hatch("farm")) + text("start", 860, 12, "Not built");

    // The heights keep the legend, the plot, the tick numbers and the axis title about 10px apart when the plot is shrunk.
    out += text("end", left - 12, 51, "No RM") + text("end", left - 12, 93, "ARM-FM") + text("end", left - 12, 187, "FARM");

    // The rows grow one after the other (no RM, ARM-FM, FARM), then their numbers and built rates appear.
    out += enter("x-grow-right", 0, text("start note", left + 14, 51, "Uses no RM, so there is nothing to build"));
    out += enter("x-grow-right", 0.35, bar("bar-learned m-arm", 76, 0, 132) + bar("bar-light m-arm", 76, 132, 152) + bar("bar-unbuilt m-arm", 76, 152, 266, hatch("arm")));
    out += enter("x-grow-right", 0.7, bar("bar-learned m-farm", 170, 0, 262) + bar("bar-light m-farm", 170, 262, 265) + bar("bar-unbuilt m-farm", 170, 265, 266, hatch("farm")));

    let numbers = text("on-bar", x(66), 94, "132") + text("", x(142), 94, "20");
    numbers += `<rect x="${x(209) - 24}" y="82" width="48" height="22" fill="#fff"/>` + text("", x(209), 94, "114");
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
        bars += bar(`bar-learned m-${key}`, x0, 0, learned) + bar(`bar-open m-${key}`, x0, learned, trained) + bar(`bar-unbuilt m-${key}`, x0, trained, 100, hatch(key));
        counts += `<path class="whisker" d="M${mid},${y(low)} V${y(high)} M${mid - 8},${y(low)} H${mid + 8} M${mid - 8},${y(high)} H${mid + 8}"/>`;
        counts += text("", mid, y(106.5), count);
      });
      out += `<g class="x-grp g-${group.key}">` + enter("x-grow-up", g * 0.2, bars) + enter("x-late", 1.5, counts);
      out += text("", x(g + 1), bottom + 22, group.name) + text("", x(g + 1), bottom + 49, `(n=${group.n})`) + "</g>";
    });

    // Both legend rows share three columns: a 39px swatch, then its text.
    const columns = [285, 500, 790];
    METHODS.forEach(([key, label], m) => {
      out += rect(`bar-learned m-${key}`, columns[m], 5, 39, 18) + text("start", columns[m] + 49, 14, label);
    });
    [["bar-learned", "Learned"], ["bar-open", "Trained, not learned"], ["bar-unbuilt", "RM not built"]].forEach(([cls, label], c) => {
      out += METHODS.map(([key], m) => rect(`${cls} m-${key}`, columns[c] + m * 13, 35, 13, 18, cls === "bar-unbuilt" ? hatch(key) : "")).join("");
      out += text("start", columns[c] + 49, 44, label);
    });
    chart.innerHTML = out;
  }

  if (builtChart) drawBuilt(builtChart);
  if (learnedChart) drawLearned(learnedChart);
})();
