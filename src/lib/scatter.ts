import { namePixels as grid } from "@/content/name-pixels";
import { FILL, paintedBox, readPixels } from "@/lib/pixels";

/** Lengths are in pixels of the name, so the effect looks the same at every size. */
const REACH = 34;
const PUSH = 6;
const TOP_SPEED = 115;
const SPRING = 60;
const DRAG = 12;
/** Room around the name for pixels that fly past its edge. */
const ROOM = 24;

/**
 * The pointer brushes the name's pixels apart and they find their way back, a small echo of the opening.
 * Only movement pushes, so the name is whole again under a resting pointer. The canvas takes over from
 * the drawing while pixels move, and nothing runs in between.
 */
export function createScatter(name: SVGSVGElement, canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  // Each pixel leaves at its own angle and speed, or they would move as one block.
  const pixels = readPixels().map((p) => ({ ...p, dx: 0, dy: 0, vx: 0, vy: 0, turn: (Math.random() - 0.5) * 2, own: 0.4 + Math.random() * 1.2 }));
  let colours = ["", ""];
  let from = { x: 0, y: 0, at: 0 };
  let last = 0;
  let raf = 0;

  function start() {
    const ratio = window.devicePixelRatio || 1;
    const real = name.getBoundingClientRect();
    const box = paintedBox(name);
    const [sx, sy] = [(box.width / grid.columns) * ratio, (box.height / grid.rows) * ratio];
    const [padX, padY] = [Math.ceil(ROOM * sx), Math.ceil(ROOM * sy)];
    canvas.width = Math.round(box.width * ratio) + padX * 2;
    canvas.height = Math.round(box.height * ratio) + padY * 2;
    canvas.style.width = `${canvas.width / ratio}px`;
    canvas.style.height = `${canvas.height / ratio}px`;
    canvas.style.left = `${box.left - real.left - padX / ratio}px`;
    canvas.style.top = `${box.top - real.top - padY / ratio}px`;
    ctx.setTransform(sx, 0, 0, sy, padX, padY);
    const css = getComputedStyle(name);
    colours = [css.color, css.getPropertyValue("--accent")];
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }

  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
    for (const p of pixels) p.dx = p.dy = p.vx = p.vy = 0;
    name.style.visibility = "";
    canvas.style.visibility = "hidden";
  }

  function frame(now: number) {
    const dt = Math.min(now - last, 32) / 1000;
    last = now;
    let moving = false;
    ctx.clearRect(-ROOM * 2, -ROOM * 2, grid.columns + ROOM * 4, grid.rows + ROOM * 4);
    // One shape per colour: squares filled one by one would blend at their edges and dim the whole name.
    const shapes = [new Path2D(), new Path2D()];
    for (const p of pixels) {
      if (p.dx || p.dy || p.vx || p.vy) {
        p.vx += (-SPRING * p.dx - DRAG * p.vx) * dt;
        p.vy += (-SPRING * p.dy - DRAG * p.vy) * dt;
        p.dx += p.vx * dt;
        p.dy += p.vy * dt;
        if (Math.hypot(p.dx, p.dy) < 0.06 && Math.hypot(p.vx, p.vy) < 0.6) p.dx = p.dy = p.vx = p.vy = 0;
        else moving = true;
      }
      shapes[p.mark ? 1 : 0].rect(p.x + p.dx, p.y + p.dy, FILL, FILL);
    }
    shapes.forEach((shape, i) => {
      ctx.fillStyle = colours[i];
      ctx.fill(shape);
    });
    if (!moving) return stop();
    canvas.style.visibility = "visible";
    name.style.visibility = "hidden";
    raf = requestAnimationFrame(frame);
  }

  function move(e: PointerEvent) {
    if (e.pointerType === "touch" || calm.matches || document.documentElement.dataset.intro) return;
    const box = name.getBoundingClientRect();
    const size = box.width / grid.columns;
    const a = from;
    const b = (from = { x: (e.clientX - box.left) / size, y: (e.clientY - box.top) / size, at: e.timeStamp });
    const [mx, my] = [b.x - a.x, b.y - a.y];
    const length = Math.hypot(mx, my);
    // After a pause the pointer may come back from anywhere, so that jump is not a stroke.
    if (!length || b.at - a.at > 120) return;
    if (Math.max(a.x, b.x) < -REACH || Math.min(a.x, b.x) > grid.columns + REACH || Math.max(a.y, b.y) < -REACH || Math.min(a.y, b.y) > grid.rows + REACH) return;

    let hit = false;
    for (const p of pixels) {
      const [px, py] = [p.x + p.dx, p.y + p.dy];
      const t = Math.min(1, Math.max(0, ((px - a.x) * mx + (py - a.y) * my) / (length * length)));
      const [ox, oy] = [px - a.x - mx * t, py - a.y - my * t];
      const away = Math.hypot(ox, oy);
      if (away >= REACH) continue;
      hit = true;
      const push = Math.min(length, REACH) * PUSH * p.own * (1 - away / REACH) ** 2;
      const angle = Math.atan2(oy, ox) + p.turn;
      p.vx += Math.cos(angle) * push;
      p.vy += Math.sin(angle) * push;
      const over = Math.hypot(p.vx, p.vy) / (TOP_SPEED * p.own);
      if (over > 1) {
        p.vx /= over;
        p.vy /= over;
      }
    }
    if (hit && !raf) start();
  }

  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("resize", stop);
  return () => {
    stop();
    window.removeEventListener("pointermove", move);
    window.removeEventListener("resize", stop);
  };
}
