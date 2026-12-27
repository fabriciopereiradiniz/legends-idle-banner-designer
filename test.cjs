// Exercise the shipped painting functions against a deterministic 64 x 64 canvas.
const fs = require("node:fs"),
  assert = require("node:assert/strict"),
  vm = require("node:vm");
const s = fs.readFileSync("extension/panel.js", "utf8");
const from = s.indexOf("function readPixels"),
  to = s.indexOf('$("stop").onclick', from);
assert(from > 0 && to > from);

const window = {},
  MouseEvent = class {
    constructor(t, o) {
      Object.assign(this, o);
      this.type = t;
    }
  },
  PointerEvent = MouseEvent;
const colors = [
    { rgb: [12, 22, 3], el: 0 },
    { rgb: [33, 44, 55], el: 1 },
  ],
  bar = {},
  pixels = new Uint8ClampedArray(16384);
const disposed = false;
let k,
  events,
  stop = false,
  mode,
  size,
  tool,
  usage,
  allowed;
const tools = {},
  btn = (name) =>
    (tools[name] ??= {
      name,
      isConnected: true,
      click() {
        if (name.includes("px")) size = parseInt(name);
        else tool = name;
      },
    });
const active = (b) =>
  typeof b === "number" ? b === k : b.name === tool || b.name === size + " px";
const document = { hidden: false },
  check = () => {},
  guard = () => assert(size === 1 && tool === "Lápis"),
  wait = async () => {},
  choose = async (n) => {
    if (typeof n === "number") k = n;
    else n.click();
  };
const c = {
  isConnected: true,
  focus() {},
  getContext: () => ({ getImageData: () => ({ data: pixels.slice() }) }),
  getBoundingClientRect: () => ({ left: 0, top: 0, width: 64, height: 64 }),
  dispatchEvent(e) {
    events++;
    if (e.type !== "pointerdown" && !(e.buttons && e.type === "pointermove"))
      return;
    if (tool === "Balde") {
      usage.bucket++;
      for (let i = 0; i < 4096; i++) pixels.set([...colors[k].rgb, 255], 4 * i);
      return;
    }
    usage[size]++;
    const n = mode === "unsupported" ? 1 : size,
      offset =
        mode === "left" ? 0 : mode === "right" ? n - 1 : Math.floor(n / 2);
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        const X = Math.floor(e.clientX) + x - offset,
          Y = Math.floor(e.clientY) + y - offset;
        assert(X >= 0 && Y >= 0 && X < 64 && Y < 64);
        const i = X + Y * 64;
        assert.equal(allowed[i], k);
        pixels.set([...colors[k].rgb, 255], i * 4);
      }
  },
};

const { smartPass, fast, matches } = vm.runInNewContext(
  s.slice(from, to) + ";({smartPass,fast,matches})",
  {
    window,
    MouseEvent,
    PointerEvent,
    colors,
    bar,
    disposed,
    stop,
    btn,
    active,
    document,
    check,
    guard,
    wait,
    choose,
    c,
    performance,
  },
);
(async () => {
  for (mode of ["center", "left", "right", "unsupported"]) {
    for (const [name, fn] of Object.entries({
      solid: () => 0,
      halves: (x, y) => (y < 32 ? 0 : 1),
      stripes: (x, y) => Math.floor(y / 3) % 2,
      transparent: (x, y) => (x < 6 || x > 56 ? null : y < 32 ? 0 : 1),
      checker: (x, y) => (x + y) % 2,
      dominant: (x, y) => (x < 48 ? 0 : 1),
    })) {
      allowed = Array.from({ length: 4096 }, (_, i) => fn(i % 64, i >> 6));
      const list = allowed
        .map((k, i) => [k, ((i % 64) + 0.5) / 64, ((i >> 6) + 0.5) / 64])
        .filter((t) => t[0] != null)
        .sort((a, b) => a[0] - b[0]);
      size = 1;
      tool = "Lápis";
      usage = { 1: 0, 2: 0, 4: 0, bucket: 0 };
      events = 0;
      pixels.fill(0);
      await smartPass(list);
      guard();
      await fast(list);
      assert(list.every((p) => matches(pixels, p)));
      if (name === "solid") assert.equal(usage.bucket, 1);
      if (name === "halves" && mode === "center") assert(usage[4] > 0);
      if (name === "transparent") assert(!usage.bucket);
      if (name === "stripes" && mode === "center") assert(usage[2] > 0);
      const before = events;
      await smartPass(list);
      await fast(list);
      assert.equal(events, before);
    }
  }
  console.log("24 cases passed");
})();
