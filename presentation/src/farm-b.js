// Slides of the part "farm-b" with a drawing of graph.js (small states, thin grey edges, soft flashes that fade).
// Slide 12: the automaton of the running example, before it has rewards. Slide 13: that example with its rewards, the
// soft and the hard version side by side, then a task with steps as an RM (a pointer plays a good episode and a bad one).
// Does nothing when its slides are absent.
(() => {
  // Slide 15: how the boxes that FARM adds are marked, "?mark=badge|fill|dim" in the address (farm-b.css).
  const whole = document.querySelector("section.whole:not(.backup)");
  if (whole) {
    const asked = new URLSearchParams(location.search).get("mark");
    whole.dataset.mark = ["fill", "dim"].includes(asked) ? asked : "badge";
  }

  const skeleton = document.querySelector("[data-skeleton]");
  const twinView = document.querySelector("[data-twins]");
  const seqView = document.querySelector("[data-seq]");
  if (!skeleton && !twinView && !seqView) return;
  if (typeof Graph === "undefined") throw new Error("farm-b: graph.js is not loaded");

  const SIZE = 22; // label size of every drawing; the drawings are shown at scale 1 or more
  const signed = (value) => (value > 0 ? `+${value}` : value < 0 ? `−${-value}` : "0");
  const step = (at, from, to, edge, reward, pop) => ({ at, from, to, edge, reward, pop });
  const make = (parent, tag, attributes) => {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
    parent.append(node);
    return node;
  };
  const text = (svg, cls, x, y) => make(svg, "text", { class: cls, x, y });

  // The events keep the colours of the clauses on the slides before: the goal blue, the key orange. In a label they are
  // written between backticks (graph.js makes a tspan of each); the rest of the label stays plain.
  // The steps of the example have a colour each too: key picked up, door opened and goal reached (slide 13, click 4).
  const EVENT_CLASS = { "goal reached": "ev-goal", "key lost": "ev-key", "key picked up": "ev-pick", "door opened": "ev-door" };
  const tint = (handle) => {
    for (const word of handle.svg.querySelectorAll("tspan.tt")) {
      const name = EVENT_CLASS[word.textContent];
      if (name) word.classList.add(name);
    }
    return handle;
  };

  // ---- Slide 12: the automaton of the running example as Step 2 leaves it, the same as on slide 11 (drawJoined,
  // deck.js). No reward on any edge. Only the points that can be seen on it have a mark: 1 and 4.
  if (skeleton) {
    drawJoined(skeleton, false);
    // 1 under the edge that reaches the goal; 4 beside the "key lost" loop of the start state.
    for (const [number, x, y] of [[1, 230, 103], [4, 137, 125]]) {
      const group = make(skeleton, "g", { class: "mk" });
      make(group, "circle", { cx: x, cy: y, r: 11 });
      make(group, "text", { x, y: y + 1 }).textContent = number;
    }
  }

  // One step of an episode: the pointer rides the edge, the edge flashes (in at once, out softly: graph.css), and a small
  // sign rises beside it and fades.
  function play(handle, steps, t) {
    const svg = handle.svg;
    const token = moveToken(svg, handle.docks, handle.spec.token, steps, t);
    const now = flashing(steps, t);
    mark(svg, now && now.reward > 0 ? now.edge : null, "gain");
    mark(svg, now && now.reward < 0 ? now.edge : null, "cost");
    const pop = svg.querySelector(".pop");
    if (now && !printing) {
      const path = handle.edges[now.edge].path;
      const p = (t - now.at - MOVE) / FLASH;
      const middle = path.getPointAtLength(path.getTotalLength() / 2);
      const [x, y] = now.pop ?? [middle.x, middle.y - 26]; // where the sign rises: above the edge unless the step says otherwise
      pop.textContent = signed(now.reward);
      pop.setAttribute("x", x);
      pop.setAttribute("y", y - 16 * p);
      pop.setAttribute("class", `pop ${now.reward > 0 ? "gain" : "cost"}`);
      pop.setAttribute("opacity", (1 - p) ** 2);
    } else {
      pop.setAttribute("opacity", 0);
    }
    return token;
  }

  const total = (steps, t) => steps.filter((s) => s.at + MOVE <= t).reduce((sum, s) => sum + s.reward, 0);
  const show = (node, value) => {
    node.textContent = signed(value);
    node.classList.toggle("gain", value > 0);
    node.classList.toggle("cost", value < 0);
  };

  // ---- The RM of the example in its soft and hard versions (viewBox 540 x 250), each with a pointer and a running total.
  // The rewards are the compiler's (thesis figure rm-careful-key), one edge per pair of states: soft, key lost -1 (the
  // loop) and goal reached +11 (the compiler's third edge, goal reached in the very step the key is lost, +10, is left
  // out); hard, goal reached +11 and key lost -10 into task failed (the compiler's two edges into task failed, "key
  // lost" and "goal reached, key lost", are one).
  const SOFT = {
    r: 22, size: SIZE, token: "u0",
    states: { u0: { x: 90, y: 75, start: "left" }, u1: { x: 450, y: 75, mark: "goal", note: "Goal", noteBelow: true } },
    edges: [
      { id: "lost", from: "u0", to: "u0", loop: 270, label: "`key lost` −1" },
      { id: "goal", from: "u0", to: "u1", label: "`goal reached` +11" },
    ],
  };
  const HARD = {
    r: 22, size: SIZE, token: "u0",
    states: {
      u0: { x: 80, y: 75, start: "left" },
      u1: { x: 460, y: 75, mark: "goal", note: "Goal" },
      u2: { x: 270, y: 175, mark: "failed", note: "Task failed", noteBelow: true },
    },
    edges: [
      { id: "goal", from: "u0", to: "u1", label: "`goal reached` +11" },
      { id: "lost", from: "u0", to: "u2", label: "`key lost` −10", side: "right", gap: 6 },
    ],
  };
  // The episode of the example: the key is lost once, then the goal is reached (+10); with the hard rule it ends at once (−10).
  const SOFT_STEPS = [step(1000, "u0", "u0", "lost", -1, [90, 33]), step(3000, "u0", "u1", "goal", 11, [270, 29])];
  const HARD_STEPS = [step(1000, "u0", "u2", "lost", -10, [224, 112])];
  const EPISODE = 8000;

  const withTotal = (svg) => {
    text(svg, "pop", 0, 0);
    text(svg, "total-name", 404, 232).textContent = "Total";
    return text(svg, "total-value", 484, 232);
  };
  const episode = (handle, steps, value, t) => {
    play(handle, steps, t).setAttribute("opacity", Math.min(t, EPISODE - t, 300) / 300);
    show(value, total(steps, t));
  };

  // ---- Slide 13, click 4: a task with several steps, to show progress. A good episode, then a bad one.
  if (seqView) {
    const svg = seqView.querySelector("svg");
    const handle = Graph.draw(svg, {
      r: 22, size: SIZE, token: "u0",
      // One break edge per state, as in the thesis drawing (ex1-rm), with no count: from u0 -10 (the compiler's four
      // transitions: a door opened before the key, a goal reached before the door or the key), from u1 -11 (a goal
      // reached with the door closed). Every one of them means the same, a step done in the wrong order. The thesis
      // skip edges (+2, +13, +12) are not drawn.
      states: {
        u0: { x: 150, y: 255, start: "left" },
        u1: { x: 350, y: 255 },
        u3: { x: 550, y: 255 },
        u4: { x: 750, y: 255, mark: "goal", note: "Goal" },
        u2: { x: 250, y: 112, mark: "failed", note: "Task failed" },
      },
      edges: [
        { id: "u0-u1", from: "u0", to: "u1", label: "`key picked up` +1", side: "right", dy: 22 },
        { id: "u1-u3", from: "u1", to: "u3", label: "`door opened` +1", side: "right", dy: 22 },
        { id: "u3-u4", from: "u3", to: "u4", label: "`goal reached` +11", side: "right", dy: 22 },
        { id: "u0-u2", from: "u0", to: "u2", label: "wrong order −10", side: "left", gap: 8 },
        { id: "u1-u2", from: "u1", to: "u2", label: "wrong order −11", side: "right", gap: 8 },
      ],
    });
    tint(handle);
    text(svg, "pop", 0, 0);
    text(svg, "total-name", 800, 34).textContent = "Total";
    const value = text(svg, "total-value", 800, 80);
    const which = text(svg, "total-name", 800, 124);

    const GOOD = [step(1000, "u0", "u1", "u0-u1", 1), step(2800, "u1", "u3", "u1-u3", 1), step(4600, "u3", "u4", "u3-u4", 11)];
    const BAD = [step(8600, "u0", "u1", "u0-u1", 1), step(10400, "u1", "u2", "u1-u2", -11, [262, 205])];
    const SECOND = 7600;
    const CYCLE = 13600;
    ANIMATIONS.push({
      view: seqView,
      cycle: CYCLE,
      still: 5600,
      render(t) {
        const second = t >= SECOND;
        const steps = second ? BAD : GOOD;
        const token = play(handle, steps, t);
        token.setAttribute("opacity", Math.min(Math.abs(t - SECOND), t, CYCLE - t, 300) / 300);
        show(value, total(steps, t));
        which.textContent = second ? "Bad episode" : "Good episode";
      },
    });
  }

  // ---- Slide 13, clicks 2 and 3: the same rule, soft and then hard, both on one clock.
  if (twinView) {
    const softSvg = twinView.querySelector('[data-twin="soft"]');
    const hardSvg = twinView.querySelector('[data-twin="hard"]');
    const soft = tint(Graph.draw(softSvg, SOFT));
    const hard = tint(Graph.draw(hardSvg, HARD));
    const softValue = withTotal(softSvg);
    const hardValue = withTotal(hardSvg);
    ANIMATIONS.push({
      view: twinView,
      cycle: EPISODE,
      still: 4000,
      render(t) {
        episode(soft, SOFT_STEPS, softValue, t);
        episode(hard, HARD_STEPS, hardValue, t);
      },
    });
  }
})();
