// Slides of the part "intro": the loop of slide 3, the two drawings of slide 4 and, on slide 5, the recording
// of the box and door level with its RM; slides 3 and 5 also light their tuple's symbols. Does nothing when its slides
// are absent.
(() => {
  const span = (t, from, to) => Math.min(Math.max((t - from) / (to - from), 0), 1);
  // 0 to 1 and back to 0 between two moments, 0 outside them.
  const bump = (t, from, to) => (t > from && t < to ? Math.sin((Math.PI * (t - from)) / (to - from)) : 0);
  const lerp = (a, b, p) => a + (b - a) * p;
  const fadeEnds = (t, cycle) => Math.min(Math.min(t, cycle - t) / 300, 1);
  // The symbols of a tuple by their data-s, and whether each one is lit (intro.css colours it).
  const lighter = (selector) => {
    const cells = [...document.querySelectorAll(`${selector} .cell`)];
    return (name, on) => cells.filter((cell) => cell.dataset.s === name).forEach((cell) => cell.classList.toggle("lit", on));
  };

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

    const lightMdp = lighter(".rl .tuple");

    function renderLoop(t) {
      const lap = t % LAP;
      // The tuple lights with the loop: A while the action rides, P while the environment pulses, S and R while the
      // state and the reward ride back.
      const riding = ({ from, to }) => lap > from && lap < to;
      lightMdp("A", riding(rides[0]));
      lightMdp("P", lap > 1500 && lap < 2300);
      lightMdp("S", riding(rides[1]));
      lightMdp("R", riding(rides[2]));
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

  // ---- Slide 4: a dot rides the cycle of trial and error, and a token walks the two episodes of the second point, the plus
  // and minus marks flashing when they are paid.
  const ways = document.querySelector(".why-hard .ways");
  if (ways) {
    const CYCLE = 9000;
    const [trial, d] = [".way-t", ".way-d"].map((name) => ways.querySelector(name));
    const token = (svg) => svg.querySelector(".p-token");
    const light = (svg, id, from, t) => svg.querySelector(`[data-p="${id}"]`).classList.toggle("gain", t >= from && t < from + 900);
    // (t) The three arrows in turn, round once quickly (500 to 2600) and once slowly (3300 to 7200): each thickens as the
    // dot enters it, holds while the dot rides it and lets go half a second after. The dot fades in and out at the ends of
    // its arrow. At 7800 everything rests again, which is the still picture.
    const links = [...trial.querySelectorAll(".link")].map((link) => ({ link, arrow: link.querySelector(".arrow") }));
    const LAPS = [{ from: 500, each: 700 }, { from: 3300, each: 1300 }];

    function renderTrial(t) {
      let ride = null;
      links.forEach(({ link, arrow }, i) => {
        let glow = 0;
        for (const { from, each } of LAPS) {
          const [start, end] = [from + i * each, from + (i + 1) * each];
          glow = Math.max(glow, span(t, start, start + 150) * (1 - span(t, end, end + 500)));
          if (t >= start && t < end) ride = { arrow, p: span(t, start, end) };
        }
        link.style.setProperty("--glow", glow);
      });
      const dot = token(trial);
      if (!ride) return dot.setAttribute("opacity", 0);
      const point = ride.arrow.getPointAtLength(ease(ride.p) * ride.arrow.getTotalLength());
      dot.setAttribute("cx", point.x);
      dot.setAttribute("cy", point.y);
      dot.setAttribute("opacity", Math.min(1, ride.p / 0.12, (1 - ride.p) / 0.12));
    }

    function renderWays(t) {
      const fade = fadeEnds(t, CYCLE);
      renderTrial(t);
      // (d) two episodes with the same end: first key then goal; then the key is lost and picked up again on the way
      const second = t >= 4000;
      const legs = second
        ? [[4500, 5200, [92, 102]], [5400, 5900, [160, 102]], [6100, 6600, [228, 102]], [6800, 7600, [285, 70]]]
        : [[600, 1600, [160, 30]], [1900, 2900, [285, 70]]];
      let [dx, dy] = [30, 70];
      for (const [from, to, [toX, toY]] of legs) {
        const p = ease(span(t, from, to));
        [dx, dy] = [lerp(dx, toX, p), lerp(dy, toY, p)];
      }
      token(d).setAttribute("cx", dx);
      token(d).setAttribute("cy", dy);
      // Between the two episodes the token leaves the goal and shows again at the start.
      token(d).setAttribute("opacity", fade * (second ? span(t, 4100, 4400) : 1 - span(t, 3600, 3900)));
      light(d, "d1", 2900, t); light(d, "d2", 7600, t);
    }
    const SLOW = 1.25; // the times above are played this much slower
    ANIMATIONS.push({ view: ways, render: (t) => renderWays(t / SLOW), cycle: CYCLE * SLOW, still: 7800 * SLOW });
  }

  // ---- Slide 5: the recording of the box and door level and its RM. The video is the only clock: the pointer, the
  // flash of each edge and loop and the reset when it loops all read video.currentTime, so they follow the video.
  const recording = document.querySelector(".rm-intro .pair video");
  if (recording) {
    const svg = document.querySelector(".rm-intro .rm-graph");
    // The states that a step with no event of the task leaves where it is, each with its loop.
    const STAYS = ["u0", "u1", "u2"];
    const rm = Graph.draw(svg, {
      r: 26, size: 25, token: "u0",
      states: {
        u0: { x: 60, y: 80, start: "left" },
        u1: { x: 295, y: 80 },
        u2: { x: 530, y: 80 },
        u3: { x: 765, y: 80, mark: "goal", note: "Goal", noteBelow: true },
      },
      edges: [
        ...STAYS.map((id) => ({ id: `stay-${id}`, from: id, to: id, size: 34, label: "otherwise 0" })),
        { id: "box", from: "u0", to: "u1", label: "box picked up +1" },
        { id: "door", from: "u1", to: "u2", label: "door opened +1" },
        { id: "exit", from: "u2", to: "u3", label: "exit reached +11" },
      ],
    });
    // The 0 of a loop takes the colour of rewards (the helper colours only signed numbers).
    const loops = STAYS.map((id) => {
      const { path, label } = rm.edges[`stay-${id}`];
      path.classList.add("rm-loop");
      label.classList.add("rm-loop");
      const zero = document.createElementNS(SVG_NS, "tspan");
      zero.setAttribute("class", "g-pays");
      zero.textContent = "0";
      label.firstChild.textContent = "otherwise ";
      label.firstChild.append(zero);
      return { id, path, label };
    });
    // The ring of the first click, round u2 and outside it, so that the state's letter and the pointer inside stay clear,
    // and open at the top, where the state's loop passes. It sits just under the pointer in the drawing and lives in the
    // drawing, so it follows the layout (intro.css).
    const [cx, cy, r] = ["cx", "cy", "r"].map((name) => Number(rm.states.u2.circle.getAttribute(name)));
    const [wide, open] = [r + 8, (32 * Math.PI) / 180]; // the ring's radius and half its opening
    const [x, y] = [wide * Math.sin(open), cy - wide * Math.cos(open)];
    const ring = document.createElementNS(SVG_NS, "path");
    ring.setAttribute("class", "rm-ring");
    ring.setAttribute("d", `M${cx + x},${y} A${wide},${wide} 0 1 1 ${cx - x},${y}`);
    svg.querySelector(".token").before(ring);
    // One beat per step of the recording, 16 steps of STEP ms (media/rec-box-door.cues.json). At a step with an event:
    // the edge, its label, δu and δr light together for GLOW and go out together (0.2 s fade: intro.css), the reward
    // rises for RISE, the pointer crosses in HOP, and F and u3 light as it arrives and stay until the loop restarts.
    // At any other step the loop of the current state lights for TICK, half a step.
    const [STEP, STEPS, TICK] = [540, 16, 270];
    const [HOP, GLOW, RISE, RISE_FROM] = [230, 500, 1000, 46];
    // The three RM events of the cues file (steps 4, 10 and 16), in ms: the frame that shows each event comes on screen
    // at "at". Everything starts on that frame and nothing before it: the pointer sets off, the edge lights and the
    // reward rises. (A pointer that left earlier read as the RM moving a step before the agent acts; an edge that lit
    // only on arrival read as a step late.)
    const EVENTS = [
      { at: 2160, from: "u0", to: "u1", edge: "box", reward: 1 },
      { at: 5400, from: "u1", to: "u2", edge: "door", reward: 1 },
      { at: 8640, from: "u2", to: "u3", edge: "exit", reward: 11 },
    ];
    const pop = document.createElementNS("http://www.w3.org/2000/svg", "text");
    pop.setAttribute("class", "pop gain");
    pop.setAttribute("opacity", 0);
    svg.append(pop);
    const LENGTH = 10620; // the video, last frame held included
    const still = frozen !== null || printing;

    // A frozen moment or the PDF shows the video paused at t, so the picture and the RM agree.
    if (still) recording.removeAttribute("data-autoplay");

    const lightRm = lighter(".rm-intro .rm-tuple");

    function renderPair(t) {
      if (still && t < LENGTH) recording.currentTime = t / 1000;
      const time = still ? t : recording.currentTime * 1000;
      const token = moveToken(svg, rm.docks, "u0", EVENTS, time, HOP);
      token.setAttribute("opacity", Math.min(span(time, 0, 300), 1 - span(time, LENGTH - 300, LENGTH)));
      const taken = EVENTS.findLast((event) => event.at <= time);
      const since = taken ? time - taken.at : Infinity;
      const lit = since < GLOW;
      const arrived = time >= EVENTS.at(-1).at + HOP;
      mark(svg, lit ? taken.edge : null, "gain");
      const step = Math.floor(time / STEP);
      const plain = step >= 1 && step <= STEPS && time - step * STEP < TICK && !EVENTS.some((event) => event.at === step * STEP);
      for (const { id, path, label } of loops) {
        const on = plain && id === (taken?.to ?? "u0");
        path.classList.toggle("g-lit", on);
        label.classList.toggle("lit", on);
      }
      // The tuple lights with the RM: u0 while the pointer sits on the start state, δu and δr while an edge is lit, F
      // (with u3 itself) once the pointer is on the final state.
      lightRm("u0", time < EVENTS[0].at);
      lightRm("du", lit);
      lightRm("dr", lit);
      lightRm("F", arrived);
      rm.states.u3.circle.classList.toggle("g-lit", arrived);
      if (since < RISE && !printing) {
        const path = rm.edges[taken.edge].path;
        const middle = path.getPointAtLength(path.getTotalLength() / 2);
        const p = since / RISE;
        pop.textContent = `+${taken.reward}`;
        pop.setAttribute("x", middle.x);
        pop.setAttribute("y", middle.y - RISE_FROM - 16 * p);
        pop.setAttribute("opacity", (1 - p) ** 2);
      } else {
        pop.setAttribute("opacity", 0);
      }
    }
    const STILL = 9000; // the exit edge is lit, as the still picture always showed it
    ANIMATIONS.push({ view: recording.closest(".pair"), render: renderPair, cycle: LENGTH, still: STILL });
    // The PDF copies the slide for each click state, and a copied video falls back to its first frame.
    if (printing) document.addEventListener("pdf-ready", () => document.querySelectorAll(".rm-intro .pair video").forEach((copy) => { copy.currentTime = STILL / 1000; }));
  }
})();
