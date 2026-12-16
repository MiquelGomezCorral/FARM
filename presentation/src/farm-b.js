// Slides of the part "farm-b" with a drawing of graph.js (small states, thin grey edges, soft flashes that fade).
// Slide 12: the automaton of the running example, before it has rewards. Slide 13: that example with its rewards, the
// soft and the hard version side by side, then the shop example as the RM of slide 7 (a pointer plays a good episode and
// a bad one).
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
  const EVENT_CLASS = { "goal reached": "ev-goal", "key lost": "ev-key" };
  const tint = (handle) => {
    for (const word of handle.svg.querySelectorAll("tspan.tt")) {
      const name = EVENT_CLASS[word.textContent];
      if (name) word.classList.add(name);
    }
    return handle;
  };

  // ---- Slide 12: the automaton of the running example as Step 2 leaves it, the same as on slide 11 (drawJoined,
  // deck.js). No reward on any edge: at click 2 every label gets a "?" where its reward will be.
  if (skeleton) {
    const { edges } = drawJoined(skeleton, false);
    for (const { label } of Object.values(edges)) {
      const row = label.firstChild;
      // The same "? " hidden before the words keeps them centred where graph.js put them.
      const spacer = make(row, "tspan", { class: "q spacer" });
      spacer.textContent = "? ";
      row.prepend(spacer);
      make(row, "tspan", { class: "q g-pays" }).textContent = " ?";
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

  // ---- Slide 13, click 4: the shop example of slide 7, on the same RM, to show progress. A good episode, then a bad one.
  // The RM comes from farm-a.js (ShopRm: its states, arrows, labels, rewards, the arrows slide 7 leaves out); this slide
  // only adds the marks beside the final and the rejecting state. The happy path is strong and every other arrow faint;
  // while an episode plays, its own arrows are strong too.
  if (seqView) {
    if (typeof ShopRm === "undefined") throw new Error("farm-b: farm-a.js is not loaded");
    const svg = seqView.querySelector("svg");
    const { spec, draw } = ShopRm;
    const HAPPY = new Set(["u0-u3", "u3-u5"]);
    const marked = { u5: { note: "Goal" }, u2: { note: "Task failed" } };
    const states = Object.fromEntries(Object.entries(spec.states).map(([id, state]) => [id, { ...state, ...marked[id] }]));
    const handle = draw(svg, { ...spec, states }, HAPPY);
    text(svg, "pop", 0, 0);
    // The Total block sits under the final state, where the RM leaves room (viewBox units; the sizes are in farm-b.css).
    text(svg, "total-name", 1050, 204).textContent = "Total";
    const value = text(svg, "total-value", 1050, 250);
    const which = text(svg, "total-name", 1050, 290);

    // The reward of an arrow is the number that ends its label ("order served +11", "served without food −10").
    const arrow = Object.fromEntries(spec.edges.map((edge) => [edge.id, edge]));
    const rewardOf = ({ label }) => Number(label.match(/[+−]?\d+$/)[0].replace("−", "-"));
    // The episodes, one after the other on one clock: each is the arrows it takes, written from-to as in the RM. A
    // third one is one more line here.
    const EPISODES = [
      { name: "Good episode", route: ["u0-u3", "u3-u5"] },
      { name: "Bad episode", route: ["u0-u2"] },
    ];
    const [FIRST, GAP, REST] = [1000, 1800, 2400]; // ms: before the first step of an episode, between two steps, after the last
    let begin = 0;
    const timeline = EPISODES.map(({ name, route }) => {
      const steps = route.map((id, i) => step(begin + FIRST + i * GAP, arrow[id].from, arrow[id].to, id, rewardOf(arrow[id]), arrow[id].pop));
      const episode = { name, begin, steps, route: new Set(route) };
      begin = steps.at(-1).at + MOVE + REST;
      return episode;
    });
    const CYCLE = begin;
    ANIMATIONS.push({
      view: seqView,
      cycle: CYCLE,
      still: timeline[0].steps.at(-1).at + MOVE + 400, // the good episode done
      render(t) {
        const now = timeline.findLast(({ begin }) => begin <= t);
        const token = play(handle, now.steps, t);
        token.setAttribute("opacity", Math.min(...timeline.map(({ begin }) => Math.abs(t - begin)), t, CYCLE - t, 300) / 300);
        show(value, total(now.steps, t));
        which.textContent = now.name;
        for (const [id, { path, label }] of Object.entries(handle.edges)) {
          for (const node of [path, label]) node.classList.toggle("rm-faint", !HAPPY.has(id) && !now.route.has(id));
        }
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
