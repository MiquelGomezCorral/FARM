// Slide 7 of the part "farm-a": the shop example, its recording and its RM. The task is in the HTML; the recording,
// its events and the RM are here. The RM is the compiler's (plans/slide7-example-20261216/v1-food-cook-serve), with its
// own state names: u2 food in hand, u3 cooked, u4 final, u1 rejecting. Slides 7 and 13 draw it simpler than backup
// "The shop example in full" does (SLIDE_RM and FULL_RM below).
// The video is the only clock of the pointer.
(() => {
  const section = document.querySelector("section.farm-intro");
  // ---- The recording: all that depends on it is here. Times are those of the video, whatever its speed.
  // Events and rewards: media/rec-shop-cook.cues.json. It is a scripted episode, not a trained agent: the actions are
  // written by hand and played in the real 5 x 5 shop (reset seed 2000008), steps 18 to 43 of its 43 (0.36 s a step, the
  // client present from the first frame): the agent gets the food (t 0.72 s), cooks it at the stove (3.24 s), the siren
  // starts (3.96 s), the agent switches it off (6.12 s) and serves the client (9 s). The video ends 1.5 s after that.
  const REC = {
    name: "rec-shop-cook", // media/<name>.mp4 and .png
    rate: 1, // playback speed
    length: 10800, // ms of video, the held frame included
    // "glow": how long the arrow stays lit; "rise": how long its reward rises. The first move is the hardest to see in the
    // recording, so it stays longest; the cooking one is over before the siren starts.
    events: [
      { at: 720, from: "u0", to: "u2", reward: 1, glow: 1500, rise: 1900 }, // step 20, holding food
      { at: 3240, from: "u2", to: "u3", reward: 1, glow: 700, rise: 720 }, // step 27, food prepared
      { at: 9000, from: "u3", to: "u4", reward: 11, glow: 1000, rise: 1500 }, // step 43, order served
    ],
    ring: [3960, 6120], // the siren rings (step 29) until the switch is toggled (step 35): the RM does not move
  };

  // ---- The RM of slides 7 and 13. "part" colours an arrow (farm-a.css): goal, order, preference, or "break" into the
  // rejecting state. One label and one reward per arrow, one case each; u3 to u4 has two arrows, the clean serve and
  // the serve while the siren rings (bent under it). Not drawn here: the arrows that need two events on one step
  // (u0 to u3, u2 to u4, u0 to u4) and the loops of −1 (served_while_ringing without a serve, which the shop never
  // gives). The main path is one line from left to right, the rejecting u1 below, apart. "pop" is where the reward of a
  // followed arrow rises from, clear of the labels.
  const at = (x, y, more) => ({ x, y, ...more });
  const edge = (from, to, part, label, more) => ({ id: `${from}-${to}`, from, to, part, label, ...more });
  const GOAL = { mark: "goal", note: "Goal" };
  const FAILED = { mark: "failed", note: "Task failed", noteBelow: true };
  const SLIDE_RM = {
    r: 26, size: 27.5, token: "u0",
    states: {
      u0: at(150, 74, { start: "left" }),
      u2: at(440, 74),
      u3: at(720, 74),
      u4: at(1070, 74, GOAL),
      u1: at(295, 228, FAILED),
    },
    edges: [
      edge("u0", "u2", "order", "food picked up +1", { pop: [295, 126] }),
      edge("u2", "u3", "order", "food cooked +1", { pop: [580, 112] }),
      edge("u3", "u4", "goal", "served +11", { pop: [895, 108] }),
      edge("u3", "u4", "pref", "served while the siren rings +10", { id: "u3-u4-ring", bend: -30, pop: [895, 108] }),
      edge("u2", "u1", "break", "served uncooked −11", { pop: [295, 140] }),
      edge("u0", "u1", "break", "cooked or served\nwithout food −10", { side: "right" }),
    ],
  };

  // ---- The same RM in full, for the backup slide: every state and every arrow of the file, and every case of an arrow
  // with its reward ("ringing": the same step with served_while_ringing true too). Arrows with the same source and
  // destination are one. u0, u2 and u4 make a triangle with u3 inside and u1 outside, so no arrow crosses another.
  const FULL_RM = {
    r: 26, size: 25,
    states: {
      u0: at(220, 310, { start: "left" }),
      u1: at(220, 62, { mark: "failed", note: "Task failed" }),
      u2: at(610, 62),
      u3: at(610, 200),
      u4: at(1000, 310, { mark: "goal", note: "Goal", noteBelow: true }),
    },
    edges: [
      edge("u0", "u0", "pref", "ringing only −1", { loop: 230 }),
      edge("u0", "u1", "break", "cooked or served\nwithout food −10"),
      edge("u0", "u2", "order", "food picked up +1\nringing 0", { bend: 18, t: 0.6, side: "left", anchor: "end" }),
      edge("u0", "u3", "order", "picked up, cooked +2\nringing +1", { side: "right", anchor: "start" }),
      edge("u0", "u4", "goal", "picked up, cooked, served +13\nringing +12", { side: "right" }),
      edge("u2", "u1", "break", "served uncooked −11", { side: "right" }),
      edge("u2", "u2", "pref", "ringing only −1", { loop: 25 }),
      edge("u2", "u3", "order", "food cooked +1\nringing 0", { t: 0.6, side: "right", anchor: "end" }),
      edge("u2", "u4", "goal", "cooked and served +12\nringing +11", { anchor: "start" }),
      edge("u3", "u3", "pref", "ringing only −1", { loop: 0 }),
      edge("u3", "u4", "goal", "served +11\nringing +10", { side: "right", anchor: "end" }),
    ],
  };

  // Draws an RM spec and gives every arrow and label the class of its part (p-goal, p-order, p-pref, p-break); an arrow
  // not in the set "main" (when one is given) and its label get "rm-faint".
  const drawRm = (target, spec, main) => {
    target.setAttribute("aria-label", "Reward Machine of the shop example");
    const drawn = Graph.draw(target, spec);
    for (const { id, part } of spec.edges) {
      for (const node of [drawn.edges[id].path, drawn.edges[id].label]) {
        node?.classList.add(`p-${part}`);
        if (main && !main.has(id)) node?.classList.add("rm-faint");
      }
    }
    return drawn;
  };
  // Slide 13 (farm-b.js, click 4) plays its example on this very RM: it takes the description and the drawing from
  // here, so the states, arrows, labels and rewards, and the arrows left out, have one owner. This file loads first.
  globalThis.ShopRm = { spec: SLIDE_RM, draw: drawRm };
  if (!section) return;

  const video = section.querySelector("video");
  const svg = section.querySelector("svg.fi-rm");
  const still = frozen !== null || printing;
  video.src = `media/${REC.name}.mp4`;
  video.poster = `media/${REC.name}.png`;
  video.defaultPlaybackRate = video.playbackRate = REC.rate;
  // A frozen moment or the PDF shows the video paused at t, so the picture and the RM agree.
  if (still) video.removeAttribute("data-autoplay");

  // The arrows the recording takes are the main path. On slide 7 they stay strong and every other arrow, with its label,
  // is faint (class "rm-faint", farm-a.css), so that the eye follows what the pointer follows.
  const MAIN = new Set(REC.events.map(({ from, to }) => `${from}-${to}`));
  const rm = drawRm(svg, SLIDE_RM, MAIN);
  svg.querySelector(".token").setAttribute("r", 9);
  // The backup slide of the example shows the whole RM, still, with no pointer, every arrow strong.
  const full = document.querySelector("section.shop-full svg.se-rm");
  if (full) {
    drawRm(full, FULL_RM);
    const legend = document.createElementNS(SVG_NS, "text");
    for (const [attr, value] of Object.entries({ x: 1135, y: 84, class: "g-note end" })) legend.setAttribute(attr, value);
    legend.textContent = "Ringing: the event served while ringing";
    full.append(legend);
  }

  // Click 3 of slide 7 names three parts of the RM: a soft band behind each, with its name in it. "box" is x, y, width,
  // height. They are drawn first, so the arrows, labels and the pointer stay over them; farm-a.css brings them with the
  // click.
  const PARTS = [
    { key: "steps", name: "The steps of the task", box: [86, 6, 1026, 102], text: [598, 24] },
    { key: "pref", name: "Preference broken: less reward", box: [696, 114, 410, 84], text: [901, 180] },
    { key: "wrong", name: "Wrong order", box: [42, 114, 560, 184], text: [470, 268] },
  ];
  const parts = document.createElementNS(SVG_NS, "g");
  parts.setAttribute("class", "rm-parts");
  for (const { key, name, box: [x, y, width, height], text: [tx, ty] } of PARTS) {
    const group = document.createElementNS(SVG_NS, "g");
    group.setAttribute("class", `rm-part rm-part-${key}`);
    const shape = document.createElementNS(SVG_NS, "rect");
    for (const [attr, value] of Object.entries({ x, y, width, height, rx: 36 })) shape.setAttribute(attr, value);
    const label = document.createElementNS(SVG_NS, "text");
    for (const [attr, value] of Object.entries({ x: tx, y: ty })) label.setAttribute(attr, value);
    label.textContent = name;
    group.append(shape, label);
    parts.append(group);
  }
  svg.prepend(parts);

  // The pointer crosses well before the next event can come, and every reward rises from its own arrow. While the siren
  // rings, the arrow of the broken preference is lit and the clean serve arrow is faint: what serving then would take.
  const HOP = 200;
  const steps = REC.events.map((event) => ({ ...event, edge: `${event.from}-${event.to}` }));
  const nodesOf = (id) => [rm.edges[id].path, rm.edges[id].label];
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
    const time = still ? t : video.currentTime * 1000;
    const token = moveToken(svg, rm.docks, SLIDE_RM.token, steps, time, HOP);
    token.setAttribute("opacity", Math.min(span(time, 0, 300), 1 - span(time, REC.length - 300, REC.length)));
    const taken = steps.findLast((step) => step.at <= time);
    const lit = taken && time - taken.at < taken.glow ? taken : null;
    mark(svg, lit && lit.reward > 0 ? lit.edge : null, "gain");
    mark(svg, lit && lit.reward < 0 ? lit.edge : null, "cost");
    const ringing = time >= REC.ring[0] && time < REC.ring[1];
    for (const node of nodesOf("u3-u4-ring")) {
      node.classList.toggle("rm-ring", ringing);
      node.classList.toggle("rm-faint", !ringing);
    }
    for (const node of nodesOf("u3-u4")) node.classList.toggle("rm-faint", ringing);
    steps.forEach((step, i) => {
      const p = (time - step.at) / step.rise;
      if (p < 0 || p >= 1 || printing) {
        pops[i].setAttribute("opacity", 0);
        return;
      }
      const [x, y] = SLIDE_RM.edges.find(({ id }) => id === step.edge).pop;
      pops[i].setAttribute("x", x);
      pops[i].setAttribute("y", y - 16 * p);
      pops[i].setAttribute("opacity", 1 - span(p, 0.6, 1));
    });
  }
  const STILL = REC.events.at(-1).at + 200; // the last edge lit
  ANIMATIONS.push({ view: section.querySelector(".fi-example"), render, cycle: REC.length, still: STILL });
  // The recording starts again when the click that shows it, or its RM, arrives (clicks 1 and 2; click 3 names the parts
  // of the RM while it plays on, and the later ones leave it).
  Reveal.on("fragmentshown", ({ fragment }) => {
    if (!still && section.contains(fragment) && Number(fragment.dataset.st) < 3) video.currentTime = 0;
  });
  // The PDF copies the slide for each click state, and a copied video falls back to its first frame.
  if (printing) document.addEventListener("pdf-ready", () => document.querySelectorAll(".farm-intro video").forEach((copy) => { copy.currentTime = STILL / 1000; }));
})();

// Slide 8: the two templates the example uses glide into its table (farm-a.css). Each pair of cells gets the way between
// them; offsets are layout pixels, so neither the deck's scale nor a glide under way changes them.
(() => {
  const views = document.querySelector(".s1-views");
  if (!views) return;
  const from = views.querySelectorAll(".tmpl .mv");
  const to = views.querySelectorAll(".ex-table .mv");
  const place = (node) => { // left end, vertical middle
    let x = 0, y = node.offsetHeight / 2;
    for (let n = node; n && n !== views; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
    return [x, y];
  };
  const measure = () => from.forEach((cell, i) => {
    if (!cell.offsetParent) return; // the slide is not laid out
    const [a, b] = [place(cell), place(to[i])];
    for (const node of [cell, to[i]]) {
      node.style.setProperty("--dx", `${b[0] - a[0]}px`);
      node.style.setProperty("--dy", `${b[1] - a[1]}px`);
    }
  });
  for (const event of ["ready", "slidechanged", "fragmentshown"]) Reveal.on(event, measure);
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
