import { dust, groups, words } from "@/content/space";
import { TECH_SIDE, techPath } from "@/content/tech-pixels";

/** How strongly tags outside the picked area show. Pointing at one brings it back to full. */
const DIM = 0.45;

type Box = { x: number; y: number; w: number; h: number };
type Dot = { x: number; y: number; z: number; s: number };

const LENS = 4;
const FOLLOW = 0.8;
const LIFT = 1100;
const STAGGER = 40;
/** The proportions of a tag, in ems of its text. Keep in step with Tags.tsx. */
const TAG = { text: 13.65, tall: 2.46, pad: 0.77, gap: 0.62, icon: 1.27, round: 5 };
const LIFTED = LIFT + STAGGER * words.length;

const glide = (t: number) => 1 - Math.pow(1 - t, 4);
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Draws the tools as tags in 3D on a plain canvas. They start in rows, then lift into their places.
 * It only redraws while something moves, and stops when off screen.
 */
export function createScene(canvas: HTMLCanvasElement, onPick: (group: number) => void) {
  const ctx = canvas.getContext("2d")!;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  let width = 0;
  let height = 0;
  let family = "sans-serif";
  const icons = words.map((w) => new Path2D(techPath(w.name)));
  let color = { ink: "", muted: "", accent: "", raised: "", page: "" };
  let flat: { x: number; y: number }[] = [];
  let boxes: Box[] = [];
  /** How far each label has stepped aside, up or down, to stay readable. */
  const nudge = words.map(() => 0);
  let settling = false;

  let hub = groups[0];
  let yaw = facing(hub.at);
  let goal = yaw;
  /** The height the view is centred on. It follows the picked area most of the way. */
  let level = hub.at[1] * FOLLOW;
  let pitch = 0.14;
  let sway = 0;
  let lift = calm.matches ? LIFTED : 0;
  let link = calm.matches ? 1 : 0;
  let hover = -1;
  let playing = true;
  let visible = false;
  let drag: { id: number; x: number; y: number; moved: boolean; speed: number } | null = null;
  let raf = 0;
  let last = 0;

  function readStyle() {
    const css = getComputedStyle(canvas);
    const get = (name: string) => css.getPropertyValue(name).trim();
    color = { ink: get("--ink"), muted: get("--muted"), accent: get("--accent"), raised: get("--raised"), page: get("--page") };
    family = css.fontFamily;
  }

  const mine = (i: number) => groups[words[i].group] === hub;
  const size = () => (width < 420 ? 12 : TAG.text);

  /** On a small screen, tools outside the picked area shrink to their picture, so tags don't pile up. */
  const named = (i: number, up: number) => (width < 420 && !mine(i) ? 1 - up : 1);

  const tagSize = (name: string, s: number, shown = 1) => {
    const px = Math.max(size() * s, 11.5);
    ctx.font = `500 ${px.toFixed(1)}px ${family}`;
    return { px, w: (ctx.measureText(name).width + px * TAG.gap) * shown + px * (TAG.pad * 2 + TAG.icon), h: px * TAG.tall };
  };

  /** Where each tag sits while the tools are still in rows. */
  function setText() {
    const gap = 8;
    const line = size() * TAG.tall + gap;
    const room = Math.min(width - 24, 480);
    const rows: { i: number; w: number }[][] = [[]];
    let used = 0;
    words.forEach((word, i) => {
      const { w } = tagSize(word.name, 1);
      if (used + w > room && rows[rows.length - 1].length) {
        rows.push([]);
        used = 0;
      }
      rows[rows.length - 1].push({ i, w });
      used += w + gap;
    });
    flat = [];
    rows.forEach((row, r) => {
      let x = 12;
      for (const { i, w } of row) {
        flat[i] = { x: x + w / 2, y: height / 2 + (r - (rows.length - 1) / 2) * line };
        x += w + gap;
      }
    });
  }

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    setText();
    draw();
  }

  /** Overlapping tags push each other apart, then drift back. The dot in the middle never moves. */
  function makeRoom(spots: { i: number; s: number; x: number; y: number; fade: number }[], centre: Dot, up: number) {
    const rects = spots.map((s) => {
      const { w, h } = tagSize(words[s.i].name, s.s, named(s.i, up));
      return { ...s, w: w + 10, h: h + 10 };
    });
    const core = { x: centre.x, y: centre.y, w: 24, h: 20 };
    const before = [...nudge];
    for (let pass = calm.matches ? 60 : 2; pass > 0; pass--) {
      const push = words.map(() => 0);
      rects.forEach((a, i) => {
        const ay = a.y + nudge[i];
        const inside = (a.h + core.h) / 2 - Math.abs(ay - core.y);
        if (inside > 0 && Math.abs(a.x - core.x) < (a.w + core.w) / 2) push[i] += (ay < core.y ? -1 : 1) * inside;
        for (let j = i + 1; j < rects.length; j++) {
          const b = rects[j];
          const gap = ay - (b.y + nudge[j]);
          const deep = (a.h + b.h) / 2 - Math.abs(gap);
          if (deep <= 0 || Math.abs(a.x - b.x) > (a.w + b.w) / 2) continue;
          const way = gap < 0 ? -1 : 1;
          push[i] += (way * deep) / 2;
          push[j] -= (way * deep) / 2;
        }
      });
      push.forEach((p, i) => (nudge[i] = up * (nudge[i] * 0.985 + clamp(p, -12, 12) * 0.16)));
    }
    settling = nudge.some((n, i) => Math.abs(n - before[i]) > 0.05);
    // The picked tools always stay in view. Other words may drift out, and fade as they do.
    spots.forEach((s, i) => {
      const { w, h, x } = rects[i];
      const y = s.y + nudge[i];
      s.x = clamp(x, w / 2 + 1, width - w / 2 - 1);
      s.y = clamp(y, h / 2 + 1, height - h / 2 - 1);
      const lost = Math.hypot(x - s.x, y - s.y);
      s.fade = mine(s.i) ? 1 : 1 - clamp(lost / 26, 0, 1);
      if (s.fade < 1) [s.x, s.y] = [x, y];
    });
  }

  function draw() {
    const turn = yaw + Math.sin(sway / 2600) * 0.42;
    const [cy, sy, cp, sp] = [Math.cos(turn), Math.sin(turn), Math.cos(pitch), Math.sin(pitch)];
    const reach = Math.min(width * 0.38, height * 0.43);
    const project = ([x, tall, z]: [number, number, number]): Dot => {
      const y = tall - level;
      const x1 = x * cy + z * sy;
      const z1 = z * cy - x * sy;
      const y1 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp;
      const s = LENS / (LENS - z2);
      return { x: width / 2 + x1 * reach * s, y: height / 2 - y1 * reach * s, z: z2, s };
    };
    const risen = (i: number) => glide(clamp((lift - i * STAGGER) / LIFT, 0, 1));
    const up = clamp(lift / LIFTED, 0, 1);

    ctx.clearRect(0, 0, width, height);

    ctx.fillStyle = color.muted;
    for (const d of dust) {
      const p = project(d);
      ctx.globalAlpha = up * clamp(0.32 + p.z * 0.3, 0.06, 0.75);
      const r = 1.1 * p.s;
      ctx.fillRect(p.x - r / 2, p.y - r / 2, r, r);
    }

    const spots = words.map((word, i) => {
      const p = project(word.at);
      const t = risen(i);
      return { i, fade: 1, z: p.z, s: mix(1, p.s, t), x: mix(flat[i].x, p.x, t), y: mix(flat[i].y, p.y, t) };
    });

    makeRoom(spots, project(hub.at), up);

    // Lines run from the middle of the picked area out to its tools.
    const centre = project(hub.at);
    const drawn = up === 1 ? glide(link) : 0;
    if (drawn > 0) {
      ctx.strokeStyle = ctx.fillStyle = color.accent;
      for (const s of spots) {
        if (!mine(s.i)) continue;
        ctx.globalAlpha = clamp(0.6 + s.z * 0.35, 0.3, 1);
        ctx.lineWidth = 1.2 * s.s;
        ctx.beginPath();
        ctx.moveTo(centre.x, centre.y);
        ctx.lineTo(mix(centre.x, s.x, drawn), mix(centre.y, s.y, drawn));
        ctx.stroke();
      }
      ctx.globalAlpha = drawn;
      ctx.beginPath();
      ctx.arc(centre.x, centre.y, 5 * centre.s, 0, Math.PI * 2);
      ctx.fill();
    }

    boxes = [];
    const paint = (s: (typeof spots)[number]) => {
      const lit = up === 1 && mine(s.i);
      const shown = named(s.i, up);
      const { px, w, h } = tagSize(words[s.i].name, s.s, shown);
      const side = px * TAG.icon;
      const left = s.x - w / 2;
      boxes[s.i] = { x: left, y: s.y - h / 2, w, h };
      ctx.beginPath();
      ctx.roundRect(left, s.y - h / 2, w, h, TAG.round);
      // The page colour goes under each tag, so lines don't show through a dimmed one.
      ctx.globalAlpha = s.fade;
      ctx.fillStyle = color.page;
      ctx.fill();
      ctx.globalAlpha = lit || hover === s.i ? s.fade : mix(1, DIM, up) * s.fade;
      ctx.fillStyle = color.raised;
      ctx.fill();
      ctx.save();
      ctx.translate(left + px * TAG.pad, s.y - side / 2);
      ctx.scale(side / TECH_SIDE, side / TECH_SIDE);
      ctx.fillStyle = hover === s.i || lit || up < 1 ? color.accent : color.muted;
      ctx.fill(icons[s.i]);
      ctx.restore();
      ctx.fillStyle = hover === s.i ? color.accent : lit || up < 1 ? color.ink : color.muted;
      ctx.globalAlpha *= shown;
      ctx.fillText(words[s.i].name, left + px * (TAG.pad + TAG.icon + TAG.gap), s.y);
    };
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    const order = [...spots].sort((a, b) => a.z - b.z);
    order.filter((s) => !mine(s.i)).forEach(paint);
    order.filter((s) => mine(s.i)).forEach(paint);
    ctx.globalAlpha = 1;
  }

  function frame(now: number) {
    raf = 0;
    const dt = last ? Math.min(now - last, 100) : 16;
    last = now;
    const still = calm.matches;
    if (still) {
      lift = LIFTED;
      link = 1;
      yaw = goal;
      level = hub.at[1] * FOLLOW;
    } else {
      if (lift < LIFTED) lift += dt;
      else if (link < 1) link = Math.min(1, link + dt / 900);
      if (playing && lift >= LIFTED && !drag) sway += dt;
      const ease = 1 - Math.exp(-dt / 260);
      if (!drag) yaw += (goal - yaw) * ease;
      level += (hub.at[1] * FOLLOW - level) * ease;
    }
    draw();
    const busy = !still && (lift < LIFTED || link < 1 || playing || settling || Math.abs(goal - yaw) > 0.001 || Math.abs(hub.at[1] * FOLLOW - level) > 0.001);
    if (visible && (busy || drag)) raf = requestAnimationFrame(frame);
    else last = 0;
  }
  const wake = () => {
    if (!raf) raf = requestAnimationFrame(frame);
  };

  const wordAt = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    const [x, y] = [e.clientX - r.left, e.clientY - r.top];
    return boxes.findIndex((b) => b && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h);
  };

  function down(e: PointerEvent) {
    if (e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false, speed: 0 };
  }
  function move(e: PointerEvent) {
    if (!drag) {
      const now = wordAt(e);
      if (now === hover) return;
      hover = now;
      canvas.style.cursor = now >= 0 ? "pointer" : "";
      wake();
      return;
    }
    const [dx, dy] = [e.clientX - drag.x, e.clientY - drag.y];
    if (!drag.moved && Math.hypot(dx, dy) < 5) return;
    drag = { ...drag, x: e.clientX, y: e.clientY, moved: true, speed: dx };
    yaw += dx * 0.008;
    goal = yaw;
    // A finger turns it sideways only, so the page still scrolls.
    if (e.pointerType !== "touch") pitch = clamp(pitch + dy * 0.006, -0.7, 0.7);
    wake();
  }
  function release(e: PointerEvent) {
    if (!drag) return;
    const { moved, speed } = drag;
    drag = null;
    if (moved) goal = yaw + (calm.matches ? 0 : clamp(speed, -30, 30) * 0.02);
    else if (e.type === "pointerup") {
      const i = wordAt(e);
      if (i >= 0) onPick(words[i].group);
    }
    wake();
  }
  function leave() {
    hover = -1;
    wake();
  }

  readStyle();
  resize();
  document.fonts.ready.then(() => {
    readStyle();
    setText();
    wake();
  });

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  const io = new IntersectionObserver(
    ([e]) => {
      visible = e.isIntersecting;
      if (visible) wake();
    },
    { threshold: 0.25 },
  );
  io.observe(canvas);
  const mo = new MutationObserver(() => {
    readStyle();
    setText();
    wake();
  });
  mo.observe(document.documentElement, { attributeFilter: ["class"] });
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", release);
  canvas.addEventListener("pointercancel", release);
  canvas.addEventListener("pointerleave", leave);

  return {
    /** Turns the picked area to the front and draws lines to its tools. */
    pick(group: number) {
      const next = groups[group];
      if (next === hub) return;
      hub = next;
      link = 0;
      const away = facing(next.at) - yaw;
      goal = yaw + Math.atan2(Math.sin(away), Math.cos(away));
      wake();
    },
    play(on: boolean) {
      playing = on;
      wake();
    },
    replay() {
      lift = 0;
      link = 0;
      wake();
    },
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", release);
      canvas.removeEventListener("pointercancel", release);
      canvas.removeEventListener("pointerleave", leave);
    },
  };
}

/** The turn that brings a point to the front. */
function facing([x, , z]: [number, number, number]) {
  return Math.atan2(-x, z);
}
