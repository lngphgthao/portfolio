"use client";
import { useEffect, useRef } from "react";
import { FILL } from "@/lib/pixels";
import { createScatter } from "@/lib/scatter";
import { namePixels as grid } from "@/content/name-pixels";
import { profile } from "@/content/profile";

/** The name in pixels, as the opening leaves it, with its accent marks in kumquat. Its size follows the font size. */
export function Name({ ref, className = "" }: { ref: React.RefObject<SVGSVGElement | null>; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => createScatter(ref.current!, canvas.current!), [ref]);

  return (
    <>
      <h1 className="sr-only">{profile.nativeName}</h1>
      <div aria-hidden="true" className={`relative w-fit ${className}`}>
        <svg ref={ref} viewBox={`0 0 ${grid.columns} ${grid.rows}`} style={{ width: `${grid.columns * grid.size}em`, height: `${grid.rows * grid.size}em` }}>
          {/* Each run is a line one pixel thick; the dashes leave a faint seam around every pixel. */}
          <g fill="none" transform="translate(0 0.5)" strokeWidth={FILL} strokeDasharray={`${FILL} ${(1 - FILL).toFixed(2)}`}>
            <path d={grid.letters} stroke="currentColor" />
            <path d={grid.marks} className="stroke-accent" />
          </g>
        </svg>
        <canvas ref={canvas} className="pointer-events-none invisible absolute max-w-none" />
      </div>
    </>
  );
}
