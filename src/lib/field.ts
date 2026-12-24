/** How many points answer the pointer, and from how far away. */
const NEIGHBOURS = 5;
const REACH = 230;
const PULSE = { length: 1100, speed: 0.55, width: 70, push: 14 };
/** The field drifts while someone is active, then settles. Together with the fade this stays under five seconds. */
const REST_AFTER = 2000;

/** Lines only appear in empty space, so they never run through something being read. */
const CONTENT = "a, button, p, h1, h2, h3, h4, h5, li, dt, dd, table, form, svg, canvas, code, dialog, .name, .panel, .bg-panel, span";
const free = (x: number, y: number) => {
  const el = document.elementFromPoint(x, y);
  return !!el && !el.closest(CONTENT);
};
/** Room left around the pointer and around a number, so lines touch neither. */
const GAP = { pointer: 24, number: 15 };

const mod = (v: number, n: number) => ((v % n) + n) % n;
const ease = (dt: number, tau: number) => 1 - Math.exp(-dt / tau);

/**
 * Points left over from the opening, at different depths behind the page. The pointer works like a search query:
 * its nearest neighbours connect to it and turn into ranked results, [1] to [5], set like the cell counts.
 * A click sends a wave through the field.
 */
export function createField(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;
  const points = Array.from({ length: 130 }, () => ({ u: Math.random(), v: Math.random(), z: 0.25 + Math.random() * 0.75, phase: Math.random() * 7, lit: 0, rank: 0 }));
  const pointer = { x: 0, y: 0, here: false, near: 0 };
  let pulses: { x: number; y: number; at: number }[] = [];
  let color = { muted: "", accent: "" };
  let mono = "monospace";
  /** Dark specks on white look like stray marks beside the text, so the light page gets fainter ones. */
  let strength = 1;
  let width = 0;
  let height = 0;
  let count = 0;
  let scroll = window.scrollY;
  let clock = 0;
  let life = 0;
  let active = 0;
  let last = 0;
  let raf = 0;

  function measure() {
    ({ width, height } = canvas.getBoundingClientRect());
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    count = Math.min(points.length, Math.round((width * height) / 11000));
    const css = getComputedStyle(document.documentElement);
    color = { muted: css.getPropertyValue("--muted").trim(), accent: css.getPropertyValue("--accent").trim() };
    mono = getComputedStyle(canvas).getPropertyValue("--font-jetbrains") || mono;
    strength = css.colorScheme === "light" ? 0.55 : 1;
    wake();
  }

  function frame(now: number) {
    const dt = Math.min(now - last, 50);
    last = now;
    const resting = now - active > REST_AFTER;
    life += ((resting ? 0 : 1) - life) * ease(dt, resting ? 500 : 250);
    clock += dt * life;
    scroll += (window.scrollY - scroll) * ease(dt, 110);
    pointer.near += ((pointer.here ? 1 : 0) - pointer.near) * ease(dt, 200);
    pulses = pulses.filter((p) => now - p.at < PULSE.length);

    const spots = points.slice(0, count).map((p) => {
      let x = mod(p.u * (width + 80) + Math.sin(clock / 5200 + p.phase) * 26 * p.z, width + 80) - 40;
      let y = mod(p.v * (height + 80) + Math.cos(clock / 6100 + p.phase) * 26 * p.z - scroll * p.z * 0.16, height + 80) - 40;
      let flash = 0;
      for (const w of pulses) {
        const age = now - w.at;
        const [dx, dy] = [x - w.x, y - w.y];
        const d = Math.hypot(dx, dy) || 1;
        const hit = Math.max(0, 1 - Math.abs(d - age * PULSE.speed) / PULSE.width) * (1 - age / PULSE.length);
        flash = Math.max(flash, hit);
        x += (dx / d) * hit * PULSE.push;
        y += (dy / d) * hit * PULSE.push;
      }
      return { p, x, y, flash, d: Math.hypot(x - pointer.x, y - pointer.y) };
    });
    const nearest = new Set<(typeof spots)[number]>();
    if (pointer.here)
      for (const s of spots.filter((s) => s.d < REACH && s.d > GAP.pointer).sort((a, b) => a.d - b.d)) {
        if (nearest.size === NEIGHBOURS) break;
        const crowded = [...nearest].some((o) => Math.abs(o.x - s.x) < 40 && Math.abs(o.y - s.y) < 22);
        if (!crowded && free(s.x - 12, s.y) && free(s.x + 12, s.y)) s.p.rank = nearest.add(s).size;
      }

    ctx.clearRect(0, 0, width, height);
    ctx.lineWidth = 1;
    ctx.font = `13px ${mono}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (const s of spots) {
      const goal = nearest.has(s) ? (1 - 0.55 * (s.d / REACH)) * pointer.near * life : 0;
      s.p.lit += (goal - s.p.lit) * ease(dt, 130);
      const { lit } = s.p;
      if (lit > 0.01) {
        ctx.strokeStyle = ctx.fillStyle = color.accent;
        if (s.d > GAP.pointer + GAP.number) {
          const [dx, dy] = [(s.x - pointer.x) / s.d, (s.y - pointer.y) / s.d];
          ctx.globalAlpha = lit * 0.45;
          ctx.beginPath();
          ctx.moveTo(pointer.x + dx * GAP.pointer, pointer.y + dy * GAP.pointer);
          ctx.lineTo(s.x - dx * GAP.number, s.y - dy * GAP.number);
          ctx.stroke();
        }
        ctx.globalAlpha = lit;
        ctx.fillText(`[${s.p.rank}]`, s.x, s.y);
      }
      // The point gives way to its number.
      const size = 1 + s.p.z * 1.2 + s.flash * 1.6;
      ctx.globalAlpha = Math.max((0.16 + s.p.z * 0.4) * strength, s.flash * 0.95) * (1 - lit);
      ctx.fillStyle = s.flash > 0.12 ? color.accent : color.muted;
      ctx.fillRect(s.x - size / 2, s.y - size / 2, size, size);
    }
    raf = resting && life < 0.01 && !pulses.length ? 0 : requestAnimationFrame(frame);
  }

  function wake() {
    active = performance.now();
    if (raf) return;
    last = active;
    raf = requestAnimationFrame(frame);
  }

  const move = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    pointer.here = !(e.target as Element).closest?.(CONTENT);
    if (pointer.near < 0.02) for (const p of points) p.lit = 0;
    [pointer.x, pointer.y] = [e.clientX, e.clientY];
    wake();
  };
  const leave = () => {
    pointer.here = false;
    wake();
  };
  const click = (e: MouseEvent) => {
    if (!e.detail) return; // pressed from the keyboard
    pulses.push({ x: e.clientX, y: e.clientY, at: performance.now() });
    wake();
  };

  const themes = new MutationObserver(measure);
  themes.observe(document.documentElement, { attributeFilter: ["class"] });
  window.addEventListener("resize", measure);
  window.addEventListener("scroll", wake, { passive: true });
  window.addEventListener("pointermove", move, { passive: true });
  document.documentElement.addEventListener("pointerleave", leave);
  window.addEventListener("click", click);
  measure();

  return () => {
    cancelAnimationFrame(raf);
    themes.disconnect();
    window.removeEventListener("resize", measure);
    window.removeEventListener("scroll", wake);
    window.removeEventListener("pointermove", move);
    document.documentElement.removeEventListener("pointerleave", leave);
    window.removeEventListener("click", click);
  };
}
