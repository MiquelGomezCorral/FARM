// Slides of the part "intro": the loop of slide 3, the three small drawings of slide 4 and, on slide 5, the recording
// of the key level with its RM. Does nothing when its slides are absent.
(() => {
  const span = (t, from, to) => Math.min(Math.max((t - from) / (to - from), 0), 1);
  // 0 to 1 and back to 0 between two moments, 0 outside them.
  const bump = (t, from, to) => (t > from && t < to ? Math.sin((Math.PI * (t - from)) / (to - from)) : 0);
  const lerp = (a, b, p) => a + (b - a) * p;
  const fadeEnds = (t, cycle) => Math.min(Math.min(t, cycle - t) / 300, 1);

  // ---- Slide 3: a dot leaves the agent as "action", the environment answers, the dot returns as observation and reward, the agent learns.
  const loop = document.querySelector(".rl .loop");
  if (loop) {
    const path = (name) => loop.querySelector(`[data-path="${name}"]`);
    // One lap ends as the reward arrives, so the next action leaves 0.3 s later.
    const LAP = 3500;
    const rides = [
      { dot: loop.querySelector(".dot-action"), path: path("action"), from: 300, to: 1500 },
      { dot: loop.querySelector(".dot-observation"), path: path("observation"), from: 2300, to: LAP },
      { dot: loop.querySelector(".dot-reward"), path: path("reward"), from: 2300, to: LAP },
    ];
    const [agent, environment] = [".agent", ".environment"].map((name) => {
      const group = loop.querySelector(`${name} .pulse`);
      return { group, box: group.querySelector(".box"), note: group.querySelector(".note"), cx: Number(group.dataset.cx), cy: Number(group.dataset.cy) };
    });

    // A block at the peak of its pulse takes a little of the part colour, in its fill and its border.
    const pulse = (node, k) => {
      node.group.setAttribute("transform", `translate(${node.cx} ${node.cy}) scale(${1 + 0.05 * k}) translate(${-node.cx} ${-node.cy})`);
      node.box.style.fill = `color-mix(in srgb, var(--part) ${Math.round(k * 14)}%, var(--text-data))`;
      node.box.style.stroke = `color-mix(in srgb, var(--part) ${Math.round(k * 70)}%, #a9a9a9)`;
      node.note.setAttribute("opacity", Math.min(1, 2 * k)); // full for about 0.5 s of the pulse, long enough to read
    };

    // Each word (30 px, baseline y) has its icon (25 px high, drawn on 22) 7 px before it, the pair centred on the arrow's
    // middle: the icon runs from 2.7 px under the baseline to 22.3 px over it. A word is measured only on a slide that is
    // laid out (length 0 on a hidden one), so this runs when a slide shows, when the font arrives and for the PDF's copies.
    const ICON = 25 / 22;
    const placeTags = () => {
      for (const tag of document.querySelectorAll(".rl .loop .tag")) {
        const [icon, word] = [tag.querySelector(".icon"), tag.querySelector("text")];
        const [width, y, length] = [Number(icon.dataset.w) * ICON, Number(tag.dataset.y), word.getComputedTextLength()];
        if (!length) continue;
        const left = Number(tag.dataset.cx) - (width + 7 + length) / 2;
        icon.setAttribute("transform", `translate(${left} ${y - 22.3}) scale(${ICON})`);
        word.setAttribute("x", left + width + 7);
        tag.setAttribute("data-placed", "");
      }
    };
    for (const event of ["ready", "slidechanged", "pdf-ready"]) Reveal.on(event, placeTags);
    document.fonts?.ready.then(placeTags);

    function renderLoop(t) {
      const lap = t % LAP;
      for (const { dot, path: edge, from, to } of rides) {
        const p = span(lap, from, to);
        const point = edge.getPointAtLength(ease(p) * edge.getTotalLength());
        dot.setAttribute("cx", point.x);
        dot.setAttribute("cy", point.y);
        dot.setAttribute("opacity", p <= 0 || p >= 1 ? 0 : Math.min(1, p / 0.12, (1 - p) / 0.12));
      }
      pulse(environment, bump(lap, 1500, 2300));
      // The agent learns after each arrival of the reward, never before the first one.
      pulse(agent, t < LAP ? 0 : bump(lap, 0, 700));
    }
    // An endless cycle: the first lap differs from the others, so the lap is taken here.
    ANIMATIONS.push({ view: loop, render: renderLoop, cycle: Infinity, still: 2900 });
  }

  // ---- Slide 4: a token walks each drawing and the plus marks flash when it is paid.
  const ways = document.querySelector(".why-hard .ways");
  if (ways) {
    const CYCLE = 9000;
    const [a, b, c] = [".way-a", ".way-b", ".way-c"].map((name) => ways.querySelector(name));
    const token = (svg) => svg.querySelector(".p-token");
    const light = (svg, id, from, t) => svg.querySelector(`[data-p="${id}"]`).classList.toggle("gain", t >= from && t < from + 900);
    const loopPath = c.querySelector('[data-path="loop"]');
    const KEY_CENTRE = [110, 100];

    function renderWays(t) {
      const fade = fadeEnds(t, CYCLE);
      // (a) only at the end
      token(a).setAttribute("cx", 30 + 255 * ease(span(t, 600, 4200)));
      token(a).setAttribute("opacity", fade);
      light(a, "a", 4200, t);
      // (b) on the way
      const xb = t < 2400 ? lerp(30, 110, ease(span(t, 600, 1600))) : t < 4200 ? lerp(110, 195, ease(span(t, 2400, 3400))) : lerp(195, 285, ease(span(t, 4200, 5200)));
      token(b).setAttribute("cx", xb);
      token(b).setAttribute("opacity", fade);
      light(b, "b1", 1600, t); light(b, "b2", 3400, t); light(b, "b3", 5200, t);
      // (c) a loop that pays on every lap
      const lap = Math.min(Math.max(Math.floor((t - 2200) / 1800), 0), 2);
      const q = span(t, 2200 + 1800 * lap, 4000 + 1800 * lap);
      const onLoop = t >= 2200 && q < 1;
      let [x, y] = [lerp(30, 110, ease(span(t, 600, 1600))), 100];
      if (t >= 1600) [x, y] = KEY_CENTRE;
      if (onLoop) {
        const point = loopPath.getPointAtLength(ease(q) * loopPath.getTotalLength());
        const w = Math.max(0, 0.12 - q) / 0.12 + Math.max(0, q - 0.88) / 0.12;
        [x, y] = [lerp(point.x, KEY_CENTRE[0], w), lerp(point.y, KEY_CENTRE[1], w)];
      }
      token(c).setAttribute("cx", x);
      token(c).setAttribute("cy", y);
      token(c).setAttribute("opacity", fade);
      light(c, "c1", 4000, t); light(c, "c2", 5800, t); light(c, "c3", 7600, t);
    }
    const SLOW = 1.25; // the times above are played this much slower
    ANIMATIONS.push({ view: ways, render: (t) => renderWays(t / SLOW), cycle: CYCLE * SLOW, still: 5400 * SLOW });
  }

  // ---- Slide 5: the recording of the key level and its RM. The video is the only clock: the pointer, the flash of
  // each edge and the reset when it loops all read video.currentTime, so they follow the video at any speed.
  const recording = document.querySelector(".rm-intro .pair video");
  if (recording) {
    const svg = document.querySelector(".rm-intro .rm-graph");
    // The main path of the sequence RM of the FARM part (farm-b.js): the same events, wording and rewards.
    const rm = Graph.draw(svg, {
      r: 26, size: 25, token: "u0",
      states: {
        u0: { x: 60, y: 80, start: "left" },
        u1: { x: 295, y: 80 },
        u2: { x: 530, y: 80 },
        u3: { x: 765, y: 80, mark: "goal", note: "Goal", noteBelow: true },
      },
      edges: [
        { id: "key", from: "u0", to: "u1", label: "key picked up +1" },
        { id: "door", from: "u1", to: "u2", label: "door opened +1" },
        { id: "goal", from: "u2", to: "u3", label: "goal reached +11" },
      ],
    });
    // The pointer crosses in a third of the deck's time and the edge stays lit briefly (it then fades in 0.3 s: intro.css);
    // the reward rises above the label for the deck's usual FLASH.
    const [HOP, GLOW, RISE_FROM] = [200, 350, 46];
    // The three RM events of media/rec-doorkey.cues.json (steps 5, 11 and 18, 0.18 s a step), in the video's own time: the
    // frame that shows each event comes on screen at "at". Everything starts on that frame and nothing before it: the
    // pointer sets off, the edge lights and the reward rises. (A pointer that left earlier read as the RM moving a step
    // before the agent acts; an edge that lit only on arrival read as a step late.)
    const EVENTS = [
      { at: 900, from: "u0", to: "u1", edge: "key", reward: 1 },
      { at: 1980, from: "u1", to: "u2", edge: "door", reward: 1 },
      { at: 3240, from: "u2", to: "u3", edge: "goal", reward: 11 },
    ];
    const pop = document.createElementNS("http://www.w3.org/2000/svg", "text");
    pop.setAttribute("class", "pop gain");
    pop.setAttribute("opacity", 0);
    svg.append(pop);
    const LENGTH = 4860; // the video, last frame held included
    const still = frozen !== null || printing;

    // A frozen moment or the PDF shows the video paused at t, so the picture and the RM agree.
    if (still) recording.removeAttribute("data-autoplay");

    function renderPair(t) {
      if (still && t < LENGTH) recording.currentTime = t / 1000;
      const time = still ? t : recording.currentTime * 1000;
      const token = moveToken(svg, rm.docks, "u0", EVENTS, time, HOP);
      token.setAttribute("opacity", Math.min(span(time, 0, 300), 1 - span(time, LENGTH - 300, LENGTH)));
      const taken = EVENTS.findLast((event) => event.at <= time);
      const since = taken ? time - taken.at : Infinity;
      mark(svg, since < GLOW ? taken.edge : null, "gain");
      if (since < FLASH && !printing) {
        const path = rm.edges[taken.edge].path;
        const middle = path.getPointAtLength(path.getTotalLength() / 2);
        const p = since / FLASH;
        pop.textContent = `+${taken.reward}`;
        pop.setAttribute("x", middle.x);
        pop.setAttribute("y", middle.y - RISE_FROM - 16 * p);
        pop.setAttribute("opacity", (1 - p) ** 2);
      } else {
        pop.setAttribute("opacity", 0);
      }
    }
    const STILL = 3500; // the goal edge is lit, as the still picture always showed it
    ANIMATIONS.push({ view: recording.closest(".pair"), render: renderPair, cycle: LENGTH, still: STILL });
    // The PDF copies the slide for each click state, and a copied video falls back to its first frame.
    if (printing) document.addEventListener("pdf-ready", () => document.querySelectorAll(".rm-intro .pair video").forEach((copy) => { copy.currentTime = STILL / 1000; }));
  }
})();
