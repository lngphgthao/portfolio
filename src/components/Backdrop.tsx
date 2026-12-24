"use client";
import { useEffect, useRef } from "react";
import { createField } from "@/lib/field";
import { logoBrackets, visible } from "@/lib/visible";

const CALM = "(prefers-reduced-motion: reduce)";

/** The quiet field of points behind every page. Not drawn at all with reduced motion. */
export function Backdrop() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => (window.matchMedia(CALM).matches ? undefined : createField(canvas.current!)), []);
  return <canvas ref={canvas} aria-hidden="true" className="waits pointer-events-none fixed inset-0 -z-10 h-full w-full motion-reduce:hidden" />;
}

/** The brackets of a cell count such as [1], measured from JetBrains Mono in em: 1.39 wide, 0.94 high. */
const GLYPH = { w: 1.39, h: 0.94 };
const EM = 24;
const REST = { w: EM * GLYPH.w, h: EM * GLYPH.h };
/** The same distance on every side of whatever is framed: 3px of air, then the 2px bracket. */
const PAD = 5;
/** One height for icons and for words up to body size. */
const LINE = 28;

/**
 * The brackets of a cell count, with the mouse where the number would be. Over a link or button they open up and frame it.
 * The normal cursor stays; touch screens and reduced motion never see this.
 */
export function Brackets() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia(CALM).matches) return;
    const el = box.current!;
    const at = { x: 0, y: 0, w: REST.w, h: REST.h, o: 0 };
    let mouse = { x: 0, y: 0 };
    let target: Element | null = null;
    let hidden = true;
    let pressed = false;
    let moved = 0;
    let last = 0;
    let raf = 0;

    /** The box to frame: what is visible of the link under the mouse, or a small square around the arrow. */
    function goal() {
      const areas = target?.isConnected ? [...target.getClientRects()] : [];
      if (target && areas.some((q) => mouse.x >= q.left - 2 && mouse.x <= q.right + 2 && mouse.y >= q.top - 2 && mouse.y <= q.bottom + 2)) {
        // The logo already has brackets, so the frame lands exactly on those.
        const logo = target.querySelector("[data-logo]");
        const b = logo ? logoBrackets(logo) : visible(target, mouse.y);
        const squeeze = pressed ? 3 : 0;
        const pad = (logo ? 0 : PAD) - squeeze;
        const h = Math.max(b.bottom - b.top + pad * 2, logo ? 0 : LINE - squeeze * 2);
        return { x: b.left - pad, y: (b.top + b.bottom - h) / 2, w: b.right - b.left + pad * 2, h, o: 1 };
      }
      const w = REST.w - (pressed ? 8 : 0);
      const still = performance.now() - moved > 1200;
      return { x: mouse.x + 5 - w / 2, y: mouse.y + 8 - REST.h / 2, w, h: REST.h, o: still ? 0 : 1 };
    }

    function frame(now: number) {
      const k = 1 - Math.exp(-Math.min(now - last, 50) / 60);
      last = now;
      const to = goal();
      if (hidden) to.o = 0;
      let left = 0;
      for (const key of ["x", "y", "w", "h", "o"] as const) {
        const gap = to[key] - at[key];
        at[key] += gap * k;
        left = Math.max(left, Math.abs(gap) * (key === "o" ? 50 : 1));
      }
      el.style.transform = `translate(${at.x}px, ${at.y}px)`;
      el.style.width = `${at.w}px`;
      el.style.height = `${at.h}px`;
      // Taller brackets keep the weight of the type instead of growing heavy.
      el.style.fontSize = `${Math.min(at.h / GLYPH.h, 28)}px`;
      el.style.opacity = String(at.o);
      raf = left < 0.2 && now - moved > 1300 ? 0 : requestAnimationFrame(frame);
    }
    function wake() {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse = { x: e.clientX, y: e.clientY };
      const on = e.target as Element;
      // Coming back from outside the window or a form field, start at the mouse instead of flying in.
      if (at.o < 0.02) [at.x, at.y, at.w, at.h] = [mouse.x + 5 - REST.w / 2, mouse.y + 8 - REST.h / 2, REST.w, REST.h];
      hidden = !!on.closest?.("input, textarea, dialog");
      target = on.closest?.("a, button") ?? null;
      pressed = e.buttons > 0;
      moved = performance.now();
      wake();
    };
    const leave = () => {
      hidden = true;
      wake();
    };
    const press = (e: PointerEvent) => {
      pressed = e.type === "pointerdown";
      moved = performance.now();
      wake();
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("pointerdown", press);
    window.addEventListener("pointerup", press);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", press);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={box} aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-60 opacity-0">
      <span className="absolute inset-y-0 left-0 w-[0.245em] border-[0.09em] border-r-0 border-accent" />
      <span className="absolute inset-y-0 right-0 w-[0.245em] border-[0.09em] border-l-0 border-accent" />
    </div>
  );
}
