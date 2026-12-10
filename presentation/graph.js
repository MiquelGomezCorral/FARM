// Automata and Reward Machines drawn from a short description; the highlight that keeps its arrowhead and fades
// out; an edge or state that draws itself in; a state that merges into another. Loaded after deck.js, styled by
// graph.css, shown in effects-demo.html. Coordinates are SVG units of the drawing's own viewBox.
const Graph = (() => {
  const make = (tag, attributes = {}, parent) => {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
    parent?.append(node);
    return node;
  };
  const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
  const mul = (a, k) => [a[0] * k, a[1] * k];
  const mix = (a, b, p) => add(mul(a, 1 - p), mul(b, p));
  const turn = ([x, y], a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
  const unit = ([x, y]) => mul([x, y], 1 / (Math.hypot(x, y) || 1));
  const clamp = (v) => Math.min(Math.max(v, 0), 1);
  const RAD = Math.PI / 180;

  // ---- Geometry. An edge is a cubic curve [start, control, control, end]; "bend" and "loop" as in TikZ.
  const radius = (spec, id) => spec.states[id].r ?? spec.r ?? 22;
  // The events on the edges are written smaller than the names of the states, but a small drawing keeps its size:
  // under 16 they stop being readable from the back of a room.
  const eventSize = (spec) => { const size = spec.size ?? 20; return Math.max(size * 0.8, Math.min(size, 16)); };

  function curve(spec, edge) {
    const A = [spec.states[edge.from].x, spec.states[edge.from].y];
    const B = [spec.states[edge.to].x, spec.states[edge.to].y];
    const rA = radius(spec, edge.from);
    const rB = radius(spec, edge.to) + 0.5;
    if (edge.from === edge.to) {
      // A loop is as wide as it is tall whatever its size: a fixed opening angle made the small ones flat.
      const side = (edge.loop ?? 90) * RAD;
      const out = [Math.cos(side), -Math.sin(side)];
      const left = [-Math.sin(side), -Math.cos(side)];
      // The loop grows by the room its smaller label frees, so the far edge of the label stays where the layout put it.
      const freed = ((spec.size ?? 20) - eventSize(spec)) * 1.18;
      const top = (rA + (edge.size ?? rA * 1.8)) * 0.809 + freed / 0.75; // how far out the curve is pulled; its tip sits at 3/4 of it
      const half = 0.375 * (top - rA); // half the width = half the height above the state
      const foot = Math.min(Math.max(half / 1.5, rA * 0.17), rA * 0.41); // feet between 10 and 24 degrees apart from the axis
      const pull = Math.max((half - 0.48 * foot) / 0.29, foot); // sideways pull that gives a cubic curve that half width
      const at = (along, sideways) => add(A, add(mul(out, along), mul(left, sideways)));
      const rise = (r) => Math.sqrt(r * r - foot * foot);
      return [at(rise(rA), foot), at(top, pull), at(top, -pull), at(rise(rB), -foot)];
    }
    const u = unit(add(B, mul(A, -1)));
    const bend = (edge.bend ?? 0) * RAD;
    const out = turn(u, -bend);
    const into = turn(mul(u, -1), bend);
    const start = add(A, mul(out, rA));
    const end = add(B, mul(into, rB));
    const reach = 0.3915 * Math.hypot(end[0] - start[0], end[1] - start[1]);
    return [start, add(start, mul(out, reach)), add(end, mul(into, reach)), end];
  }

  const pathOf = ([a, b, c, d]) => `M${a} C${b} ${c} ${d}`;

  // Where the label of an edge goes: beside the point "t" of the curve, on its left unless side is "right".
  function spot(points, edge, size) {
    const t = edge.t ?? 0.5;
    const s = 1 - t;
    const [a, b, c, d] = points;
    const here = [0, 1].map((i) => s * s * s * a[i] + 3 * s * s * t * b[i] + 3 * s * t * t * c[i] + t * t * t * d[i]);
    const tangent = unit([0, 1].map((i) => s * s * (b[i] - a[i]) + 2 * s * t * (c[i] - b[i]) + t * t * (d[i] - c[i])));
    let normal = [tangent[1], -tangent[0]];
    if ((edge.side ?? (edge.bend < 0 ? "right" : "left")) === "right") normal = mul(normal, -1);
    const gap = edge.gap ?? 5;
    const line = size * 1.18;
    const height = line * String(edge.label ?? "").split("\n").length;
    let y = here[1] + normal[1] * gap - height / 2 + line / 2;
    if (normal[1] < -0.55) y = here[1] - gap - height + line / 2;
    if (normal[1] > 0.55) y = here[1] + gap + line / 2;
    const anchor = edge.anchor ?? (normal[0] > 0.45 ? "start" : normal[0] < -0.45 ? "end" : "middle");
    return { x: here[0] + normal[0] * gap + (edge.dx ?? 0), y: y + (edge.dy ?? 0), anchor, line };
  }

  // ---- Text. "\n" breaks a line, `name` is typewriter, +n is green and −n red, u_0 is an italic u with a subscript.
  function writeLines(node, label, x, line) {
    node.textContent = "";
    String(label).split("\n").forEach((row, i) => {
      const holder = make("tspan", { x, dy: i ? line : 0 }, node);
      const state = row.match(/^([a-zA-Z])_(\w+)$/);
      if (state) {
        make("tspan", { class: "g-var" }, holder).textContent = state[1];
        make("tspan", { class: "sub", dy: 4, "font-size": "70%" }, holder).textContent = state[2];
        return;
      }
      for (const piece of row.split(/(`[^`]*`|(?<![\w])[+−]\d+(?:\.\d+)?)/)) {
        if (!piece) continue;
        if (piece.startsWith("`")) make("tspan", { class: "tt" }, holder).textContent = piece.slice(1, -1);
        else if (/^[+−]\d/.test(piece)) make("tspan", { class: piece[0] === "+" ? "g-pays" : "g-costs" }, holder).textContent = piece;
        else holder.append(piece);
      }
    });
  }

  function moveLabel(node, { x, y, anchor }) {
    node.setAttribute("x", x);
    node.setAttribute("y", y);
    node.classList.toggle("start", anchor === "start");
    node.classList.toggle("end", anchor === "end");
    for (const row of node.children) if (row.hasAttribute("x")) row.setAttribute("x", x);
  }

  // ---- draw(svg, spec)
  // spec = { r, size, panel, token,
  //   states: { u0: { x, y, label, r, start: "left" | "above", accept, mark: "goal" | "failed", note, noteBelow } },
  // A state shows only its name unless asked: accept = double circle; mark (RMs only) = soft green or red tint.
  //   edges: [ { id, from, to, bend, loop, size, label, side, t, gap, dx, dy, anchor } ] }
  function draw(svg, spec) {
    svg.textContent = "";
    svg.classList.add("drawing", "g-calm");
    const size = spec.size ?? 20;
    svg.style.setProperty("--g-label", `${size}px`);
    svg.style.setProperty("--g-event", `${eventSize(spec)}px`);
    if (spec.panel) {
      const [x, y, width, height] = svg.getAttribute("viewBox").split(/[ ,]+/).map(Number);
      make("rect", { class: "g-panel", x, y, width, height, rx: 14 }, svg);
      svg.classList.add("g-on-panel");
    }
    const handle = { svg, spec, edges: {}, states: {}, docks: {} };

    for (const [index, edge] of spec.edges.entries()) {
      const id = edge.id ?? `e${index}`;
      const points = curve(spec, edge);
      const path = make("path", { class: "edge", "data-edge": id, d: pathOf(points) }, svg);
      handle.edges[id] = { edge, points, path };
    }

    for (const [id, state] of Object.entries(spec.states)) {
      const r = radius(spec, id);
      const group = make("g", { "data-state-group": id }, svg);
      if (state.start) {
        const reach = r + (spec.startLength ?? 24);
        const d = state.start === "above" ? `M${state.x},${state.y - reach} V${state.y - r - 0.5}` : `M${state.x - reach},${state.y} H${state.x - r - 0.5}`;
        make("path", { class: "edge g-start", d }, group);
      }
      const circle = make("circle", { class: "state", "data-state": id, cx: state.x, cy: state.y, r }, group);
      if (state.mark) circle.classList.add(`g-${state.mark}`);
      if (state.accept || state.mark === "goal") make("circle", { class: "state inner", cx: state.x, cy: state.y, r: r - 3.5 }, group);
      const name = make("text", { "data-state-label": id, x: state.x, y: state.y }, group);
      writeLines(name, state.label ?? id.replace(/^([a-z])(\w+)$/, "$1_$2"), state.x, size);
      if (state.note) {
        const y = state.y + (state.noteBelow ? 1 : -1) * (r + size * 0.8);
        writeLines(make("text", { class: "g-note", x: state.x, y }, group), state.note, state.x, size);
      }
      handle.states[id] = { state, group, circle };
      handle.docks[id] = [state.x, state.y + r * 0.62];
    }

    // Labels last, so that no edge or state covers them.
    for (const [id, item] of Object.entries(handle.edges)) {
      if (!item.edge.label) continue;
      const at = spot(item.points, item.edge, eventSize(spec));
      item.label = make("text", { "data-label": id }, svg);
      writeLines(item.label, item.edge.label, at.x, at.line);
      moveLabel(item.label, at);
    }

    if (spec.token) {
      const [cx, cy] = handle.docks[spec.token];
      make("circle", { class: "token", r: 6, cx, cy }, svg);
    }
    return handle;
  }

  // ---- The overlay of a highlighted or drawing edge: the line stops inside a head that grows with the stroke.
  function overlayOf(element, kind) {
    for (let next = element.nextElementSibling; next?.classList.contains("g-over"); next = next.nextElementSibling) {
      if (next.classList.contains(kind)) return next;
    }
    return null;
  }

  function newOverlay(element, kind) {
    const group = make("g", { class: `g-over ${kind}`, "aria-hidden": "true" });
    const line = make(element.tagName, { class: "g-line" }, group);
    for (const name of ["d", "x1", "y1", "x2", "y2", "points", "cx", "cy", "r", "transform"]) {
      if (element.hasAttribute(name)) line.setAttribute(name, element.getAttribute(name));
    }
    make("polygon", { class: "g-head" }, group);
    element.after(group);
    return group;
  }

  function paint(group, element, { width, color, filter = "none", grow = 1, head = true }) {
    const [line, tip] = group.children;
    for (const name of ["d", "x1", "y1", "x2", "y2", "points"]) {
      if (element.hasAttribute(name)) line.setAttribute(name, element.getAttribute(name));
    }
    const length = element.getTotalLength();
    const headLength = 6 + 2.4 * width;
    const drawn = head && grow >= 1 ? Math.max(length - headLength * 0.8, 0) : grow * length;
    line.style.stroke = color;
    line.style.strokeWidth = `${width}px`;
    line.style.strokeDasharray = `${drawn} ${length + 20}`;
    group.style.filter = filter === "none" ? "" : filter;
    tip.style.display = head && grow >= 1 ? "" : "none";
    if (!head) return;
    const end = element.getPointAtLength(length);
    const back = element.getPointAtLength(Math.max(length - headLength, 0));
    const [dx, dy] = unit([end.x - back.x, end.y - back.y]);
    const half = headLength * 0.42;
    const base = [end.x - dx * headLength, end.y - dy * headLength];
    tip.setAttribute("points", `${end.x + dx},${end.y + dy} ${base[0] - dy * half},${base[1] + dx * half} ${base[0] + dy * half},${base[1] - dx * half}`);
    tip.style.fill = color;
  }

  // ---- The highlight. Any ".drawing .edge" that a class or a fragment makes thicker than HIGHLIGHT gets a
  // coloured copy with a proper head on top. The edge under it keeps its normal look the whole time, so when the
  // copy has faded out nothing else changes. Every caller keeps its code: it only sets or removes its class.
  const HIGHLIGHT = 2.2;
  const looks = new WeakMap(); // each edge as it is while nothing highlights it

  // An empty computed width (print mode can give one) counts as not lit.
  const isLit = (style) => parseFloat(style.strokeWidth) >= HIGHLIGHT && style.markerEnd !== "none" && style.stroke !== "none" && style.strokeOpacity !== "0";
  const lookOf = ({ stroke, strokeWidth, markerEnd, filter }) => ({ stroke, width: strokeWidth, head: markerEnd, filter });

  // For an edge first met already lit (print view, "?t="): a twin with the classes added last taken off again.
  function restingLook(element) {
    const twin = element.cloneNode();
    element.before(twin);
    while (twin.classList.length > 1 && isLit(getComputedStyle(twin))) twin.classList.remove(twin.classList[twin.classList.length - 1]);
    const look = lookOf(getComputedStyle(twin));
    twin.remove();
    return look;
  }

  function syncEdge(element) {
    if (element.classList.contains("plain") || element.hasAttribute("data-drawing")) return;
    element.removeAttribute("data-hl");
    const style = getComputedStyle(element);
    let copy = overlayOf(element, "g-flash");
    if (!isLit(style)) {
      if (style.strokeWidth) looks.set(element, lookOf(style));
      copy?.classList.remove("g-on");
      return;
    }
    if (!element.getTotalLength?.()) return;
    copy ??= newOverlay(element, "g-flash");
    paint(copy, element, { width: parseFloat(style.strokeWidth), color: style.stroke, filter: style.filter });
    copy.classList.add("g-on");
    if (!looks.has(element)) looks.set(element, restingLook(element));
    for (const [name, value] of Object.entries(looks.get(element))) element.style.setProperty(`--g-rest-${name}`, value);
    element.setAttribute("data-hl", "");
  }

  const scan = (scope = document.body) => scope.querySelectorAll(".drawing .edge").forEach(syncEdge);

  new MutationObserver((records) => {
    const scopes = new Set();
    for (const { target } of records) {
      // A removed element needs no scan: that is the twin of restingLook.
      if (target.isConnected && !target.classList.contains("g-over")) scopes.add(target.closest("section") ?? document.body);
    }
    scopes.forEach(scan);
  }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ["class"] });
  for (const event of ["ready", "slidechanged", "fragmentshown", "fragmenthidden", "pdf-ready"]) {
    document.addEventListener(event, () => setTimeout(scan));
  }
  window.addEventListener("load", () => scan());

  // ---- drawIn(element, grow, glow): an added edge or state. A pure function of "grow" (0 to 1, the line growing
  // from its start; the head or the label arrives at the end) and "glow" (1 to 0, the highlight settling).
  function drawIn(element, grow, glow = 1, { color = "var(--part)", width = 2.8 } = {}) {
    const isState = element.tagName === "circle";
    const copy = overlayOf(element, "g-draw") ?? newOverlay(element, "g-draw");
    const shown = clamp(grow);
    element.toggleAttribute("data-drawing", shown < 1);
    if (shown < 1) element.removeAttribute("data-hl");
    paint(copy, element, { width, color, grow: shown, head: !isState, filter: `drop-shadow(0 0 3px ${color === "var(--part)" ? "color-mix(in srgb, var(--part) 55%, transparent)" : color})` });
    if (isState) copy.firstChild.setAttribute("transform", `rotate(-90 ${element.getAttribute("cx")} ${element.getAttribute("cy")})`);
    copy.style.opacity = shown > 0 ? clamp(glow) : 0;
    const key = isState ? `[data-state-label="${element.dataset.state}"]` : `[data-label="${element.dataset.edge}"]`;
    const label = element.ownerSVGElement.querySelector(key);
    if (label) label.style.opacity = clamp(shown * 2.5 - 1.5);
  }

  // ---- mergeState(handle, after, p, marked, before): a state that is removed. p goes from 0 (before) to 1
  // (after); "marked" shows the two states that behave alike. after = a spec like the one drawn, plus
  // mergeInto: { removedState: keptState } and into: { removedEdge: edgeThatStays }. Edges keep their ids.
  // For a second merge in the same drawing, "before" is the "after" of the first: call the first one (p = 1) and
  // then this one. What the first removed is left alone.
  function mergeState(handle, after, p, marked = false, before) {
    const move = clamp(p);
    const e = move < 0.5 ? 4 * move ** 3 : 1 - (2 - 2 * move) ** 3 / 2;
    const size = eventSize(handle.spec);
    for (const [id, item] of Object.entries(handle.edges)) {
      const was = before ? before.edges.find((edge) => edge.id === id) : item.edge;
      if (!was) continue;
      const origin = before ? curve(before, was) : item.points;
      const stays = after.edges.find((edge) => edge.id === id) ?? after.edges.find((edge) => edge.id === after.into?.[id]);
      const leaving = !after.edges.some((edge) => edge.id === id);
      item.path.style.opacity = leaving ? 1 - clamp((e - 0.6) / 0.35) : 1;
      // The label that doubles another one fades early, so the two never sit half on top of each other.
      if (item.label) item.label.style.opacity = leaving ? 1 - clamp((e - 0.1) / 0.35) : 1;
      if (!stays) continue;
      const target = curve(after, stays);
      const points = origin.map((point, i) => mix(point, target[i], e));
      item.path.setAttribute("d", pathOf(points));
      if (item.label) {
        const from = spot(origin, was, size);
        const to = spot(target, stays, size);
        const [x, y] = mix([from.x, from.y], [to.x, to.y], e);
        moveLabel(item.label, { x, y, anchor: e < 0.5 ? from.anchor : to.anchor });
      }
    }
    for (const [id, { state, group, circle }] of Object.entries(handle.states)) {
      const at = before ? before.states[id] : state;
      if (!at) continue;
      const goes = after.mergeInto?.[id];
      const to = after.states[goes ?? id];
      if (to) group.setAttribute("transform", `translate(${at.x - state.x + (to.x - at.x) * e},${at.y - state.y + (to.y - at.y) * e})`);
      group.style.opacity = goes ? 1 - clamp((e - 0.65) / 0.3) : 1;
      const alike = goes || Object.values(after.mergeInto ?? {}).includes(id);
      circle.classList.toggle("g-alike", Boolean(marked && alike && move < 1));
    }
  }

  // Descriptions written in the slide: <script type="application/json" data-graph="id of an <svg>">.
  for (const script of document.querySelectorAll('script[type="application/json"][data-graph]')) {
    draw(document.getElementById(script.dataset.graph), JSON.parse(script.textContent));
  }

  const defs = make("svg", { class: "defs", width: 0, height: 0, "aria-hidden": "true" }, document.body);
  const marker = make("marker", { id: "g-tip", markerWidth: 9, markerHeight: 7, refX: 8.5, refY: 3.5, markerUnits: "userSpaceOnUse", orient: "auto" }, make("defs", {}, defs));
  make("path", { d: "M0,0 L9,3.5 L0,7 z", fill: "context-stroke" }, marker);

  return { draw, drawIn, mergeState, scan };
})();
