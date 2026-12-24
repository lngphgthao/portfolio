"use client";
import { useEffect, useRef, useState } from "react";

const CELL = 10;
const STEP = 13;

/** A year on GitHub, one column per week. `levels` holds one digit per day, 0 to 4; `offset` is the weekday it starts on. The weeks light up in order when first seen. */
export function Contributions({ levels, offset, label }: { levels: string; offset: number; label: string }) {
  const chart = useRef<HTMLDivElement>(null);
  const [draw, setDraw] = useState<"still" | "wait" | "go">("still");

  useEffect(() => {
    const el = chart.current;
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return;
    setDraw("wait");
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setDraw("go");
        io.disconnect();
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const weeks = Math.ceil((levels.length + offset) / 7);
  return (
    // Phones show the latest months; the older weeks run off the left edge.
    <div ref={chart} className="flex justify-end overflow-clip">
      <svg role="img" aria-label={label} data-draw={draw} viewBox={`0 0 ${weeks * STEP - 3} ${7 * STEP - 3}`} className="year w-full shrink-0 max-sm:w-[38rem]">
        {[...levels].map((level, i) => {
          const week = Math.floor((i + offset) / 7);
          return <rect key={i} data-level={level} x={week * STEP} y={((i + offset) % 7) * STEP} width={CELL} height={CELL} rx="2" style={level === "0" ? undefined : { animationDelay: `${week * 20}ms` }} />;
        })}
      </svg>
    </div>
  );
}
