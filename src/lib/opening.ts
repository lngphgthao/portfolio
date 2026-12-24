/** Timings in ms. Forming starts once the code is typed and the display font is ready. */
const TYPED = 700;
const FORM = { length: 1250, stagger: 550 };
const MARKS = { from: 1650, length: 600, stagger: 250 };
const END = 2650;
const COUNT = 4600;
export const STEPS = 50;

type Target = { x: number; y: number; order: number; mark: boolean };

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const out = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * The opening: a turning cloud of points settles into the name, the way a diffusion model works from noise to a picture.
 * The accent marks land last. Points end exactly where the page draws its own letters, so the two can swap unseen.
 */
export function playOpening({ canvas, name, typed, onStep, onEnd }: { canvas: HTMLCanvasElement; name: HTMLElement; typed: boolean; onStep: (step: number) => void; onEnd: () => void }) {
  const ctx = canvas.getContext("2d")!;
  const css = getComputedStyle(document.documentElement);
  const ink = css.getPropertyValue("--ink").trim();
  const accent = css.getPropertyValue("--accent").trim();
  // The canvas, not the window: the page keeps room for a scrollbar.
  const { width, height } = canvas.getBoundingClientRect();
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  ctx.scale(ratio, ratio);

  const cloud = makeCloud();
  let targets: Target[] = [];
  let dot = 2;
  let start = 0;
  let formAt = Infinity;
  let step = -1;
  let raf = 0;
  let over = false;

  document.fonts.ready.then(() => {
    if (over) return;
    [targets, dot] = sample(name);
  });

  function draw(now: number) {
    start ||= now;
    const t = now - start + (typed ? TYPED : 0);
    if (formAt === Infinity && targets.length && t >= TYPED) formAt = t;
    const f = t - formAt;

    const turn = 0.5 + t * 0.00032;
    const [c, s] = [Math.cos(turn), Math.sin(turn)];
    const reach = Math.hypot(width, height) * 0.4;
    const shown = clamp(t / 600);

    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < COUNT; i++) {
      const p = cloud[i];
      const goal = targets[i];
      const x = p.x * c + p.z * s;
      const z = p.z * c - p.x * s;
      const near = 2.6 / (2.6 - z);
      let px = width / 2 + x * reach * near;
      let py = height / 2 + (p.y + z * 0.25) * reach * 0.75 * near;
      let size = 1.9 * near;
      let alpha = shown * Math.min(1, 0.3 + (z + 1) * 0.4);
      if (goal && f > 0) {
        const e = goal.mark ? out(clamp((f - MARKS.from - goal.order * MARKS.stagger) / MARKS.length)) : inOut(clamp((f - goal.order * FORM.stagger) / FORM.length));
        const bend = Math.sin(Math.PI * e) * p.bend;
        px = mix(px, goal.x, e) + bend;
        py = mix(py, goal.y, e) - bend * 0.6;
        size = mix(size, dot, e);
        alpha = mix(alpha, 1, e);
      }
      ctx.globalAlpha = alpha;
      ctx.fillStyle = goal?.mark ? accent : ink;
      ctx.fillRect(px, py, size, size);
    }

    const next = f > 0 ? Math.ceil(clamp(f / (END - 150)) * STEPS) : 0;
    if (next !== step) onStep((step = next));
    if (f >= END) return finish();
    raf = requestAnimationFrame(draw);
  }

  function finish() {
    if (over) return;
    over = true;
    cancelAnimationFrame(raf);
    onEnd();
  }
  raf = requestAnimationFrame(draw);

  return {
    skip: finish,
    stop() {
      over = true;
      cancelAnimationFrame(raf);
    },
  };
}

/** Loose clusters with some scatter between them, like a map of word vectors. */
function makeCloud() {
  const spread = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
  const centres = Array.from({ length: 9 }, () => ({ x: spread() * 1.3, y: spread() * 1.1, z: spread() * 1.3 }));
  return Array.from({ length: COUNT }, (_, i) => {
    const c = i % 4 ? centres[i % centres.length] : { x: 0, y: 0, z: 0 };
    const r = i % 4 ? 0.34 : 1.15;
    return { x: c.x + spread() * r, y: c.y + spread() * r, z: c.z + spread() * r, bend: spread() * 90 };
  });
}

/** Reads the name off the page letter by letter and picks points inside its shapes. Returns them with the size of one point. */
function sample(name: HTMLElement): [Target[], number] {
  const box = name.getBoundingClientRect();
  const pad = 20;
  const w = Math.ceil(box.width + pad * 2);
  const h = Math.ceil(box.height + pad * 2);
  const style = getComputedStyle(name);
  const read = (paint: (ctx: CanvasRenderingContext2D) => void) => {
    const layer = document.createElement("canvas");
    layer.width = w;
    layer.height = h;
    const ctx = layer.getContext("2d", { willReadFrequently: true })!;
    ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    ctx.letterSpacing = style.letterSpacing === "normal" ? "0px" : style.letterSpacing;
    paint(ctx);
    return ctx.getImageData(0, 0, w, h).data;
  };
  const letters = (key: "full" | "base") =>
    read((ctx) => {
      const { fontBoundingBoxAscent: up, fontBoundingBoxDescent: down } = ctx.measureText("x");
      for (const el of name.querySelectorAll<HTMLElement>("[data-full]")) {
        const r = el.getBoundingClientRect();
        ctx.fillText(el.dataset[key]!, r.left - box.left + pad, r.top - box.top + pad + r.height / 2 + (up - down) / 2);
      }
    });
  const full = letters("full");
  const base = letters("base");

  let area = 0;
  for (let i = 3; i < full.length; i += 4) if (full[i] > 127) area++;
  const size = Math.max(1, Math.sqrt(area / COUNT));
  const found: Target[] = [];
  for (let y = 0; y < h; y += size) {
    for (let x = 0; x < w; x += size) {
      const at = (Math.floor(y) * w + Math.floor(x)) * 4 + 3;
      if (full[at] > 127) found.push({ x: x + box.left - pad, y: y + box.top - pad, order: x / w, mark: base[at] < 90 });
    }
  }
  if (!found.length) return [[], size];
  for (let i = found.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [found[i], found[j]] = [found[j], found[i]];
  }
  return [Array.from({ length: COUNT }, (_, i) => found[i % found.length]), size];
}
