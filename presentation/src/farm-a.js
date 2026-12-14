// Slide 7 of the part "farm-a": the shop example, its recording and its RM. The task is in the HTML; the recording,
// its events and the two RMs are here. The RMs are the compiler's, every state and arrow of their reward_machine.txt
// (plans/presentation-20261207/demo-example/flat/demo-v0, and demo-v1 with the siren, "?ex=siren" in the address);
// arrows with the same source and destination are one. The video is the only clock of the pointer.
(() => {
  const section = document.querySelector("section.farm-intro");
  if (!section) return;
  const siren = new URLSearchParams(location.search).get("ex") === "siren";
  section.dataset.ex = siren ? "siren" : "food";

  // ---- The recording: all that depends on it is here. Times are those of the video, whatever its speed.
  // Events and rewards: media/rec-shop-demo.cues.json (demo-v0; with the siren the state names differ and no pointer
  // runs). 0.36 s a step, steps 0 to 15: the agent takes the order (4), gets the food (7), cooks it (10), the food falls
  // (11), is picked up (12) and served (15); ordering and cooking move no state of this RM.
  const REC = {
    name: "rec-shop-demo", // media/<name>.mp4 and .png
    rate: 1, // playback speed
    length: 7200, // ms of video, the held frame included
    events: [
      { at: 2520, from: "u0", to: "u2", reward: 1 }, // step 7, holding food
      { at: 3960, from: "u2", to: "u5", reward: -1 }, // step 11, food fell
      { at: 4320, from: "u5", to: "u2", reward: 1 }, // step 12, holding food
      { at: 5400, from: "u2", to: "u3", reward: 11 }, // step 15, order served
    ],
  };

  // ---- The RMs. "part" colours an arrow (farm-a.css): goal, order, preference, rule, or "break" into the rejecting state.
  const at = (x, y, more) => ({ x, y, ...more });
  const edge = (from, to, part, label, more) => ({ id: `${from}-${to}`, from, to, part, label, ...more });
  // Example: 6 states, 11 arrows (17 transitions). viewBox 1140 x 298, no two arrows cross. "pop" is where the reward
  // of a followed arrow rises from, clear of the labels; those of the fall and the pick-up are far apart.
  const FOOD = {
    r: 22, size: 22, token: "u0",
    states: {
      u0: at(80, 176, { start: "left" }),
      u2: at(470, 176),
      u3: at(1070, 176, { mark: "goal" }),
      u5: at(600, 46),
      u1: at(80, 272, { mark: "failed" }),
      u4: at(470, 272),
    },
    edges: [
      edge("u0", "u1", "break", "order served,\nno food −10", { t: 0.66, gap: 8 }),
      edge("u0", "u2", "order", "holding food +1", { pop: [275, 134] }),
      edge("u0", "u3", "goal", "holding food, order served +12", { bend: 35, t: 0.28, anchor: "end" }),
      edge("u0", "u4", "pref", "food fell −1", { t: 0.45 }),
      edge("u2", "u3", "goal", "order served +11\nserved as food falls +6", { side: "right", pop: [940, 216] }),
      edge("u2", "u5", "pref", "food fell −1", { bend: 16, pop: [400, 98] }),
      edge("u5", "u2", "pref", "holding food +1", { bend: 16, pop: [645, 108] }),
      edge("u4", "u1", "break", "order served, no food −10"),
      edge("u4", "u2", "pref", "holding food +2", { side: "right", gap: 8 }),
      edge("u4", "u3", "goal", "holding food, order served +13", { bend: -16, t: 0.7, anchor: "start" }),
      edge("u5", "u3", "goal", "served, no food +7\nserved with food +12", { side: "right", t: 0.6, anchor: "end" }),
    ],
  };

  // With the siren: 12 states, 56 arrows (102 transitions). viewBox 1140 x 300. Columns are how far the food has got,
  // the upper row is the siren quiet and the lower one ringing. Labels only where they can be read.
  const SERVED = ["u5", "u6", "u11"];
  const FOOD_STAGE = { u0: 0, u1: 0, u3: 1, u4: 1, u7: 2, u8: 2, u9: 3, u10: 3 };
  const sirenPart = (from, to) => {
    if (to === "u2") return "break";
    if (SERVED.includes(to)) return !SERVED.includes(from) ? "goal" : to === "u5" ? "rule" : "pref";
    if (FOOD_STAGE[from] === FOOD_STAGE[to]) return "rule"; // only the siren changes
    return FOOD_STAGE[from] === 0 && FOOD_STAGE[to] === 1 ? "order" : "pref";
  };
  const arrow = (from, to, label, more) => edge(from, to, sirenPart(from, to), label, more);
  const [UP, DOWN] = [88, 226];
  const SIREN = {
    r: 19, size: 19,
    states: {
      u7: at(110, UP), u0: at(330, UP, { start: "above" }), u3: at(560, UP), u9: at(790, UP), u5: at(1080, UP, { mark: "goal" }),
      u8: at(110, DOWN), u1: at(330, DOWN), u4: at(560, DOWN), u10: at(790, DOWN), u11: at(935, DOWN), u6: at(1080, DOWN),
      u2: at(220, 157, { mark: "failed" }),
    },
    edges: [
      // The siren starts or is switched off: up and down in each column, and the last switch into the final state.
      arrow("u0", "u1", "siren −1", { bend: 12, t: 0.28 }),
      arrow("u1", "u0", "switch +1", { bend: 12, t: 0.72 }),
      arrow("u3", "u4", "siren −1", { bend: 12, t: 0.28 }),
      arrow("u4", "u3", "switch +1", { bend: 12, t: 0.72 }),
      arrow("u7", "u8", "siren −1", { bend: 12, t: 0.28 }),
      arrow("u8", "u7", "switch +1", { bend: 12, t: 0.72 }),
      arrow("u9", "u10", "siren −1", { bend: 12, t: 0.28 }),
      arrow("u10", "u9", "switch +1", { bend: 12, t: 0.72 }),
      arrow("u6", "u5", "switch +11, +6", { t: 0.75 }),
      arrow("u11", "u5", "switch +7, +12", { t: 0.3, anchor: "end" }),
      // Served before holding the food, ever: one label over u2 and one under it, between the two arrows that carry it.
      arrow("u0", "u2"), arrow("u1", "u2"),
      arrow("u7", "u2", "served −10", { dx: 52, anchor: "middle" }),
      arrow("u8", "u2", "served −10", { dx: 52, dy: 7, anchor: "middle" }),
      // Next column: the food is held, falls or is picked up.
      arrow("u0", "u3", "holding food +1"),
      arrow("u1", "u4", "holding food +1", { side: "right" }),
      arrow("u0", "u7", "food fell −1", { side: "right" }),
      arrow("u1", "u8", "food fell −1"),
      arrow("u3", "u9", "food fell −1", { bend: 9, t: 0.38 }),
      arrow("u9", "u3", "holding food +1", { bend: 9, t: 0.34 }),
      arrow("u4", "u10", "food fell −1", { bend: 9 }),
      arrow("u10", "u4", "holding food +1", { bend: 9 }),
      arrow("u10", "u11", "served +1", { side: "right" }),
      arrow("u11", "u6", "food +1", { bend: 14 }),
      arrow("u6", "u11", "fell −1", { bend: 14 }),
      arrow("u9", "u5", "served +7, +12"),
      // Long ones, above the upper row and below the lower one.
      arrow("u7", "u3", "holding food +2", { bend: 15, t: 0.76 }),
      arrow("u3", "u5", "served +11, +6", { bend: 14, t: 0.3 }),
      arrow("u0", "u5", "food, served +12", { bend: 15, t: 0.4 }),
      arrow("u7", "u5", "food, served +13", { bend: 16, t: 0.17 }),
      arrow("u8", "u4", "holding food +2", { bend: -14, t: 0.76 }),
      arrow("u4", "u6", "served +1", { bend: -10, t: 0.62 }),
      arrow("u1", "u6", "food, served +2", { bend: -13, t: 0.44 }),
      arrow("u8", "u6", "food, served +3", { bend: -14, t: 0.17 }),
      // Across the two rows.
      arrow("u0", "u4"), arrow("u1", "u3"), arrow("u0", "u8"), arrow("u1", "u7"), arrow("u7", "u4"), arrow("u8", "u3"),
      arrow("u3", "u10"), arrow("u4", "u9"), arrow("u9", "u4"), arrow("u10", "u3"),
      arrow("u0", "u6"), arrow("u1", "u5"), arrow("u3", "u6"), arrow("u4", "u5"), arrow("u7", "u6", undefined, { bend: 4 }),
      arrow("u8", "u5"), arrow("u3", "u11"), arrow("u4", "u11", undefined, { bend: -10 }), arrow("u9", "u6"),
      arrow("u9", "u11"), arrow("u10", "u5"), arrow("u10", "u6", undefined, { bend: -24 }),
    ],
  };

  const video = section.querySelector("video");
  const svg = section.querySelector("svg.fi-rm");
  const still = frozen !== null || printing;
  video.src = `media/${REC.name}.mp4`;
  video.poster = `media/${REC.name}.png`;
  video.defaultPlaybackRate = video.playbackRate = REC.rate;
  // A frozen moment or the PDF shows the video paused at t, so the picture and the RM agree.
  if (still) video.removeAttribute("data-autoplay");

  const spec = siren ? SIREN : FOOD;
  if (siren) {
    svg.setAttribute("viewBox", "0 0 1140 300");
    svg.setAttribute("height", 300);
  }
  svg.setAttribute("aria-label", "Reward Machine of the shop example");
  const rm = Graph.draw(svg, spec);
  for (const { id, part } of spec.edges) {
    rm.edges[id].path.classList.add(`p-${part}`);
    rm.edges[id].label?.classList.add(`p-${part}`);
  }

  // The pointer crosses well before the next event can come (the fall and the pick-up are one step, 360 ms, apart), so it
  // rests on u5 before it goes back. The lit edge goes out soon and every reward rises from its own edge and stays
  // readable for a while, so two that come close can both be read. With the siren there is no pointer.
  const [HOP, GLOW, POP] = [200, 340, 1100];
  const steps = siren ? [] : REC.events.map((event) => ({ ...event, edge: `${event.from}-${event.to}` }));
  const pops = steps.map((step) => {
    const pop = document.createElementNS(SVG_NS, "text");
    pop.setAttribute("class", `pop ${step.reward > 0 ? "gain" : "cost"}`);
    pop.setAttribute("opacity", 0);
    pop.textContent = step.reward > 0 ? `+${step.reward}` : `−${-step.reward}`;
    svg.append(pop);
    return pop;
  });
  const span = (t, from, to) => Math.min(Math.max((t - from) / (to - from), 0), 1);

  function render(t) {
    if (still && t < REC.length) video.currentTime = t / 1000;
    if (siren) return;
    const time = still ? t : video.currentTime * 1000;
    const token = moveToken(svg, rm.docks, spec.token, steps, time, HOP);
    token.setAttribute("opacity", Math.min(span(time, 0, 300), 1 - span(time, REC.length - 300, REC.length)));
    const taken = steps.findLast((step) => step.at <= time);
    const lit = taken && time - taken.at < GLOW ? taken : null;
    mark(svg, lit && lit.reward > 0 ? lit.edge : null, "gain");
    mark(svg, lit && lit.reward < 0 ? lit.edge : null, "cost");
    steps.forEach((step, i) => {
      const p = (time - step.at) / POP;
      if (p < 0 || p >= 1 || printing) {
        pops[i].setAttribute("opacity", 0);
        return;
      }
      const [x, y] = spec.edges.find(({ id }) => id === step.edge).pop;
      pops[i].setAttribute("x", x);
      pops[i].setAttribute("y", y - 16 * p);
      pops[i].setAttribute("opacity", 1 - span(p, 0.6, 1));
    });
  }
  const STILL = REC.events.at(-1).at + 200; // the last edge lit
  ANIMATIONS.push({ view: section.querySelector(".fi-example"), render, cycle: REC.length, still: STILL });
  // The recording starts again when the click that shows it, or its RM, arrives.
  Reveal.on("fragmentshown", ({ fragment }) => {
    if (!still && section.contains(fragment) && fragment.dataset.st !== "3") video.currentTime = 0;
  });
  // The PDF copies the slide for each click state, and a copied video falls back to its first frame.
  if (printing) document.addEventListener("pdf-ready", () => document.querySelectorAll(".farm-intro video").forEach((copy) => { copy.currentTime = STILL / 1000; }));
})();

// Slides 10 and 11 of the part "farm-a": the automata of the careful key (Existence(goal) hard, Absence(key lost) soft)
// and the Absence automaton of slide 11 that is prepared in front of the audience. Drawn with graph.js; every picture
// is a pure function of the time.
(() => {
  const exist9 = document.getElementById("a9-existence");
  const absence10 = document.getElementById("p-absence");
  if (!exist9 && !absence10) return;

  const SIZE = 22;
  const RED = "#c5392f";
  const ramp = (t, from, to) => Math.min(Math.max((t - from) / (to - from), 0), 1);
  const tag = (handle, ids, cls) => {
    for (const id of ids) {
      handle.edges[id].path.classList.add(cls);
      handle.edges[id].label?.classList.add(cls);
    }
  };

  // ---- The two automata of the example. Same layout as the thesis (Figure of the DFAs), the events written in words.
  const existence = (y) => ({
    size: SIZE, panel: true,
    states: { S1: { x: 100, y, start: "left" }, S2: { x: 290, y, accept: true } },
    edges: [
      { id: "e11", from: "S1", to: "S1", loop: 90, label: "goal not reached" },
      { id: "e12", from: "S1", to: "S2", label: "goal reached" },
      { id: "e22", from: "S2", to: "S2", loop: 90, label: "anything" },
    ],
  });
  const absence = () => ({
    size: SIZE, panel: true,
    states: { S1: { x: 100, y: 38, start: "left" }, S2: { x: 100, y: 148, accept: true }, S3: { x: 298, y: 106 } },
    edges: [
      { id: "e12", from: "S1", to: "S2", label: "key kept", side: "right" },
      { id: "e13", from: "S1", to: "S3", label: "key lost", gap: 9 }, // slanted edges: the default gap leaves the text on the line
      { id: "e23", from: "S2", to: "S3", bend: -10, label: "key lost", side: "right", gap: 8 },
      { id: "e22", from: "S2", to: "S2", loop: 270, label: "key kept" },
      { id: "top", from: "S3", to: "S3", loop: 90, label: "anything" },
    ],
  });

  // The intersection of those two as they are. q1: both at their start; q2: waiting, key kept; q3: goal reached,
  // key kept; q4: waiting, key lost; q5: goal reached, key lost. q4 and q5 mirror q2 and q3 about q1.
  const both = () => {
    const at = (x, y, more) => ({ x, y, ...more });
    return {
      size: 20, r: 24, panel: true,
      states: {
        q1: at(80, 208, { label: "q1", start: "left" }),
        q2: at(320, 128, { label: "q2" }), q3: at(630, 128, { label: "q3", accept: true }),
        q4: at(320, 288, { label: "q4" }), q5: at(630, 288, { label: "q5" }),
      },
      edges: [
        // "anchor: end": centred on a slanted edge, the text would sit on the line. "t" keeps it clear of the arc.
        { id: "q12", from: "q1", to: "q2", anchor: "end", t: 0.76, label: "nothing happens" },
        { id: "q13", from: "q1", to: "q3", bend: 49, label: "goal reached" },
        { id: "q14", from: "q1", to: "q4", side: "right", anchor: "end", label: "key lost" },
        { id: "q15", from: "q1", to: "q5", bend: -49, label: "goal reached, key lost" },
        { id: "q22", from: "q2", to: "q2", loop: 90, size: 30, label: "nothing happens" }, // short loops: clear of the arcs
        { id: "q23", from: "q2", to: "q3", label: "goal reached" },
        { id: "q24", from: "q2", to: "q4", side: "right", label: "key lost" },
        { id: "q25", from: "q2", to: "q5", side: "right", t: 0.58, label: "goal reached,\nkey lost" },
        { id: "q33", from: "q3", to: "q3", loop: 0, label: "key kept" },
        { id: "q35", from: "q3", to: "q5", label: "key lost" },
        { id: "q44", from: "q4", to: "q4", loop: 270, size: 30, label: "goal not reached" },
        { id: "q45", from: "q4", to: "q5", side: "right", label: "goal reached" },
        { id: "q55", from: "q5", to: "q5", loop: 0, label: "anything" },
      ],
    };
  };

  // ---- Slide 10: the two automata that MONA gives, as the tool gives them, then their intersection.
  if (exist9) {
    Graph.draw(exist9, existence(84));
    const absence9 = Graph.draw(document.getElementById("a9-absence"), absence());
    tag(absence9, ["e13", "e23"], "brk");
    tag(Graph.draw(document.getElementById("a9-both"), both()), ["q14", "q15", "q24", "q25", "q35"], "brk");
  }
  if (!absence10) return;

  // ---- Slide 11, joined automaton: Existence(goal) and the prepared Absence(key lost), the intersection.
  Graph.draw(document.getElementById("p-exist"), existence(95));
  const join = drawJoined(document.getElementById("p-join"), true); // deck.js

  // ---- Slide 11, the Absence automaton: S1 merges into S2, FARM adds two edges at S3, S3 merges into S2. What stays
  // never moves or fades: S2 and S3 keep their place, an edge that stays keeps its side, only what goes fades, and the
  // one start arrow rides with S1 onto S2. Each step plays once when its click arrives and rests on its end; the
  // picture of a moment is drawRule(t), t in ms of the old 14 s walk.
  const FIRST = 350; // the automaton as the tool leaves it
  const FADE = 300; // what a click takes away or brings
  const settled = frozen !== null || printing;
  // For each number of clicked steps: [where its walk starts, where it rests]. Click 4 (the join) keeps step 3's end.
  const PLAY = [[FIRST, FIRST], [1600, 4100], [5400, 7900], [8400, 10900]];
  const full = {
    size: SIZE, panel: true,
    states: { S1: { x: 150, y: 40 }, S2: { x: 150, y: 150, accept: true }, S3: { x: 330, y: 95 } },
    edges: [
      { id: "e12", from: "S1", to: "S2", label: "key kept", side: "right" },
      { id: "e13", from: "S1", to: "S3", label: "key lost", gap: 9 }, // slanted edges: the default gap leaves the text on the line
      { id: "e22", from: "S2", to: "S2", loop: 270, label: "key kept" },
      // Its label sits under its line: above, the folding "S1 to S3" would sweep through it.
      { id: "e23", from: "S2", to: "S3", bend: 18, label: "key lost", side: "right", t: 0.65, gap: 9 },
      { id: "e32", from: "S3", to: "S2", bend: 18, label: "key kept", t: 0.65, gap: 7 },
      { id: "e33", from: "S3", to: "S3", loop: 90, label: "key lost" },
    ],
  };
  // The "after" specs carry the size too: a loop's shape depends on it, and S2's loop must not change.
  const two = {
    size: SIZE,
    states: { S2: full.states.S2, S3: full.states.S3 },
    edges: full.edges.slice(2),
    mergeInto: { S1: "S2" },
    into: { e12: "e22", e13: "e23" },
  };
  // S3's loop stays and rides with S3 onto S2.
  const one = {
    size: SIZE,
    states: { S2: full.states.S2 },
    edges: [full.edges[2], { ...full.edges[5], from: "S2", to: "S2" }],
    mergeInto: { S3: "S2" },
    into: { e32: "e22", e23: "e33" },
  };
  const clicked = () => Boolean(document.querySelector(".auto2 .join.visible"));
  const rule = Graph.draw(absence10, full);
  tag(rule, ["e13", "e23", "e33"], "brk");
  // One start arrow for the whole walk, outside S1's group so that it does not fade with S1.
  const arrow = document.createElementNS(SVG_NS, "path");
  arrow.setAttribute("class", "edge g-start");
  arrow.setAttribute("d", `M${full.states.S1.x - 46},${full.states.S1.y} H${full.states.S1.x - 22.5}`);
  absence10.insertBefore(arrow, rule.states.S1.group);
  const steps = document.querySelectorAll(".auto2 .steps li");
  const drawRule = (t) => {
    // drawIn comes after mergeState: both set a label's opacity and the added edges' labels wait for their edge.
    if (t < 8400) {
      const p = ramp(t, 2600, 4100);
      Graph.mergeState(rule, two, p, t >= 1600);
      // "key kept" crosses S2 on its way to the loop below, so both leaving labels are out before it gets there.
      for (const id of ["e12", "e13"]) rule.edges[id].label.style.opacity = 1 - ramp(p, 0, 1 / 3);
      Graph.drawIn(rule.edges.e32.path, ramp(t, 5400, 6400), 1 - ramp(t, 7300, 7900));
      Graph.drawIn(rule.edges.e33.path, ramp(t, 6400, 7300), 1 - ramp(t, 7300, 7900), { color: RED });
    } else {
      // Drawn and settled: this also puts out the glowing copy, wherever the loop was.
      for (const { path } of [rule.edges.e32, rule.edges.e33]) Graph.drawIn(path, 1, 0);
      Graph.mergeState(rule, two, 1);
      Graph.mergeState(rule, one, ramp(t, 9400, 10900), true, two);
    }
    arrow.setAttribute("transform", rule.states.S1.group.getAttribute("transform")); // glued to S1
    absence10.style.opacity = 1; // startFade reads it
  };

  // A click back, or a jump, goes to the picture at rest of its step with one short fade from the picture on screen to
  // the other one: what only the old one holds fades out where it is, what only the new one holds fades in, what both
  // hold is not touched. S2 is in both and never fades; the start arrow is in both and glides.
  const s2 = rule.states.S2;
  const shiftOf = (node) => (node.getAttribute("transform")?.match(/-?[\d.]+/g) ?? [0, 0]).map(Number);
  let fade = null; // the one under way
  const endFade = () => {
    fade?.gone.remove();
    s2.circle.style.transition = "";
    fade = null;
  };
  const startFade = (t) => {
    const parts = () => [...absence10.children].filter((node) => !node.matches(".g-panel, .g-start, .g-gone") && node !== s2.group);
    const before = parts().map((node) => node.cloneNode(true));
    const gone = document.createElementNS(SVG_NS, "g");
    gone.setAttribute("class", "g-gone");
    const opacity = Number(absence10.style.opacity);
    const arrowFrom = shiftOf(arrow);
    s2.circle.style.transition = "none";
    // The dashed ring of "these two behave alike" leaves S2 as a copy of its own.
    if (s2.circle.classList.contains("g-alike")) {
      const ring = s2.circle.cloneNode();
      ring.style.fill = "none";
      gone.append(ring);
    }
    drawRule(t);
    const come = [];
    parts().forEach((node, i) => {
      if (node.outerHTML === before[i].outerHTML) return;
      gone.append(before[i]);
      come.push([node, Number(node.style.opacity || 1)]);
    });
    const earlier = absence10.querySelector(":scope > .g-gone"); // a second click before the first fade ended
    if (earlier) gone.append(earlier);
    absence10.append(gone);
    fade = { at: performance.now(), gone, come, opacity, arrowFrom };
  };
  const stepFade = () => {
    const p = ramp(performance.now() - fade.at, 0, FADE);
    const whole = fade.opacity + (1 - fade.opacity) * p;
    absence10.style.opacity = whole;
    fade.gone.style.opacity = whole && (fade.opacity * (1 - p)) / whole;
    for (const [node, opacity] of fade.come) node.style.opacity = opacity * p;
    const to = shiftOf(arrow);
    const [x, y] = fade.arrowFrom.map((from, i) => from + (to[i] - from) * ease(p));
    arrow.setAttribute("transform", `translate(${x},${y})`);
    if (p === 1) endFade();
  };

  const stepNow = () => (printing ? 3 : document.querySelectorAll(".auto2 .steps li.visible").length);
  let step = null; // the step on screen; null: a new visit, with nothing to play or fade from
  let playedAt = -Infinity; // when the walk of the step on screen began
  const renderRule = () => {
    const now = performance.now();
    const k = stepNow();
    const moved = step !== null && k !== step;
    const walks = moved && k === step + 1 && !settled; // one click forward: play it
    if (walks) {
      endFade();
      playedAt = now;
    } else if (moved || step === null) {
      playedAt = -Infinity; // back, a jump, a new visit: the picture at rest
    }
    step = k;
    const t = Math.min(PLAY[k][0] + (now - playedAt), PLAY[k][1]);
    if (moved && !walks && !settled) startFade(t);
    else drawRule(t);
    if (fade) stepFade();
    steps.forEach((li, i) => li.classList.toggle("on", !printing && i === k - 1 && !clicked()));
    absence10.classList.toggle("alone", k === 3 && t >= PLAY[3][1]); // only S2 is left: its panel may narrow
  };
  ANIMATIONS.push({ view: absence10, cycle: 1000, still: 0, render: renderRule });
  // Registered before start.js does the same, so a new visit is reset before its first frame.
  for (const event of ["ready", "slidechanged"]) {
    Reveal.on(event, () => {
      endFade();
      step = null;
    });
  }

  // ---- The joined automaton draws itself in after the click, on its own clock (the Absence automaton rests).
  let joinedAt = null;
  let lastUp = -Infinity;
  const edgeOrder = [["kept1", 1300], ["kept2", 1700], ["goal", 2300], ["lost1", 3100], ["lost2", 3500]];
  const renderJoin = () => {
    let u = -1;
    if (printing || clicked()) { // the PDF copies the drawing before any click: draw it whole
      joinedAt ??= performance.now();
      lastUp = performance.now();
      u = settled ? 1e9 : performance.now() - joinedAt;
    } else if (!settled && performance.now() - lastUp < FADE) return; // going back, the row fades as it is
    else joinedAt = null;
    const at = (from, to) => ramp(u, from, to);
    Graph.drawIn(join.states.p1.circle, at(400, 900), 1 - at(900, 1700));
    Graph.drawIn(join.states.p2.circle, at(800, 1300), 1 - at(1300, 2100));
    join.svg.querySelector(".g-start").style.opacity = at(600, 1000);
    for (const [id, from] of edgeOrder) {
      const red = join.edges[id].path.classList.contains("brk");
      Graph.drawIn(join.edges[id].path, at(from, from + 700), 1 - at(from + 700, from + 1500), red ? { color: RED } : undefined);
    }
  };
  ANIMATIONS.push({ view: absence10, cycle: 1000, still: 0, render: renderJoin });
  // A still deck (PDF, ?t=) does not run: draw both again when the click arrives or goes.
  if (settled) {
    for (const event of ["fragmentshown", "fragmenthidden"]) Reveal.on(event, () => setTimeout(() => { renderRule(); renderJoin(); }));
  }
})();
