"use client";
import { useState } from "react";

const LENGTH = 150;
const ORIGIN = { x: 200, y: 175 };

/** Both vectors have length 1 here, so the shadow, the dot product and the cosine are one number. */
export function Projection() {
  const [angle, setAngle] = useState(40);
  const cos = Math.cos((angle * Math.PI) / 180);
  const x = ORIGIN.x + LENGTH * cos;
  const y = ORIGIN.y - LENGTH * Math.sin((angle * Math.PI) / 180);
  const verdict = angle === 90 ? "Perpendicular: nothing in common" : cos > 0 ? "Pointing a similar way" : "Pointing opposite ways";

  return (
    <figure className="panel mt-6 p-5">
      <svg viewBox="0 0 400 200" className="mx-auto block w-full max-w-lg" fill="none" strokeLinecap="round" aria-hidden="true">
        <path d="M30 175H370" stroke="var(--rule)" strokeWidth="2" />
        <path d={`M${x} ${y}V${ORIGIN.y}`} stroke="var(--muted)" strokeWidth="1.5" strokeDasharray="4 5" />
        <path d={`M${ORIGIN.x} ${ORIGIN.y}H${ORIGIN.x + LENGTH}`} stroke="var(--muted)" strokeWidth="3" />
        <path d={`M${ORIGIN.x} ${ORIGIN.y}H${x}`} stroke="var(--accent)" strokeWidth="7" />
        <path d={`M${ORIGIN.x} ${ORIGIN.y}L${x} ${y}`} stroke="var(--ink)" strokeWidth="3" />
        <circle cx={x} cy={y} r="5" fill="var(--ink)" />
        <text x={x + (cos >= 0 ? 10 : -20)} y={y + 2} fill="var(--ink)" className="font-mono text-[15px]">
          a
        </text>
        <text x={ORIGIN.x + LENGTH + 8} y={ORIGIN.y - 8} fill="var(--muted)" className="font-mono text-[15px]">
          b
        </text>
      </svg>
      <label className="mt-4 block">
        <span className="flex justify-between">
          Angle between a and b <span className="font-mono text-[0.9375rem]">{angle}°</span>
        </span>
        <input type="range" min={0} max={180} value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="mt-1 h-11 w-full accent-(--accent)" />
      </label>
      <figcaption className="flex flex-wrap justify-between gap-x-6">
        <span>
          Projection = cosine = <strong className="font-mono text-accent">{(Math.round(cos * 100) / 100 || 0).toFixed(2)}</strong>
        </span>
        <span className="text-muted">{verdict}</span>
      </figcaption>
    </figure>
  );
}
