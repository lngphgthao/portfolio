"use client";
import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";

/** Screen pixels per square, and how long the sweep takes in ms. */
const SQUARE = 8;
const SWEEP = 900;
/** How far across the wash reaches, and how strong it is at the left edge. */
const REACH = 0.85;
const PEAK = { dark: 0.4, light: 0.26 };

/**
 * The highlight behind whatever is current: kumquat that sweeps in from the left and breaks up into squares at its edges,
 * like the pixels of the name. It fills its parent; `bleed` starts it at the edge of the page instead.
 * One canvas pixel is one square, so drawing it costs next to nothing.
 */
export function Wash({ on, bleed }: { on: boolean; bleed?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    if (!on) return;
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const peak = resolvedTheme === "light" ? PEAK.light : PEAK.dark;
    let grain = new Float32Array();
    let front = calm ? 1.4 : 0;
    let start = 0;
    let raf = requestAnimationFrame(frame);

    function draw() {
      const { width: cols, height: rows } = el;
      ctx.clearRect(0, 0, cols, rows);
      ctx.fillStyle = getComputedStyle(el).getPropertyValue("--accent");
      for (let y = 0; y < rows; y++) {
        const edge = Math.min(y, rows - 1 - y);
        for (let x = 0; x < cols; x++) {
          const n = grain[y * cols + x];
          const across = x / cols;
          const fade = 1 - across / REACH;
          const since = front - across - n * 0.15;
          // Smooth where the words are. Squares go missing along the top and bottom, and more and more to the right.
          if (fade <= 0 || since <= 0 || n > fade * 2.2 || (edge < 2 && n > 0.35 + edge * 0.35)) continue;
          const spark = Math.max(0, 1 - since / 0.25) * 0.35;
          const rough = 1 + (n - 0.5) * 0.9 * across;
          ctx.globalAlpha = Math.min(1, peak * fade ** 1.25 * rough + (front < 1.4 ? spark * fade * peak : 0));
          ctx.fillRect(x, y, 1, 1);
        }
      }
    }
    function frame(now: number) {
      if (!grain.length) fit();
      start ||= now;
      const t = calm ? 1 : Math.min(1, (now - start) / SWEEP);
      front = (1 - (1 - t) ** 2.2) * 1.4;
      draw();
      if (t < 1) raf = requestAnimationFrame(frame);
    }
    function fit() {
      const box = el.parentElement!.getBoundingClientRect();
      const left = bleed ? box.left - el.closest(".page")!.getBoundingClientRect().left : 0;
      const [cols, rows] = [Math.ceil((box.width + left) / SQUARE), Math.round(box.height / SQUARE)];
      el.style.left = `${-left}px`;
      if (cols === el.width && rows === el.height && grain.length) return false;
      [el.width, el.height] = [cols, rows];
      el.style.width = `${cols * SQUARE}px`;
      grain = Float32Array.from({ length: cols * rows }, Math.random);
      return true;
    }
    const size = new ResizeObserver(() => fit() && draw());
    size.observe(el.parentElement!);
    return () => {
      cancelAnimationFrame(raf);
      size.disconnect();
    };
  }, [on, bleed, resolvedTheme]);

  return <canvas ref={canvas} aria-hidden="true" className={`pointer-events-none absolute top-0 left-0 -z-10 h-full max-w-none transition-opacity duration-300 [image-rendering:pixelated] ${on ? "" : "opacity-0"}`} />;
}
