"use client";
import { useRef, useState } from "react";
import { Code } from "@/components/Code";
import { Icon } from "@/components/Icon";

/** Shared across cells, so a re-run takes the next number, as in Jupyter. */
let lastRun = 0;

/** Tells the toolbar that a cell started (+1) or finished (-1). */
const kernel = (detail: 1 | -1) => window.dispatchEvent(new CustomEvent("kernel", { detail }));

/** A notebook cell: one line of code, then its output. Readable without JavaScript; running it only replays the output. */
export function Cell({ n, code, name, children }: { n: number; code: string; name: string; children: React.ReactNode }) {
  const output = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(n);
  const [busy, setBusy] = useState(false);
  if (n > lastRun) lastRun = n;

  const run = () => {
    if (busy) return;
    setBusy(true);
    kernel(1);
    setTimeout(() => {
      setCount(++lastRun);
      setBusy(false);
      kernel(-1);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      output.current?.animate([{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0 0)" }], {
        duration: 650,
        easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      });
    }, 450);
  };

  return (
    <>
      <div className="relative mb-3 flex min-h-11 items-center rounded-lg border border-rule bg-raised font-mono text-[0.875rem]">
        <span aria-hidden="true" className="pl-3.5 text-accent tabular-nums lg:absolute lg:right-full lg:pr-4 lg:pl-0">
          [{busy ? "*" : count}]
        </span>
        <Code className="min-w-0 flex-1 px-3.5 break-words">{code}</Code>
        <button
          type="button"
          onClick={run}
          aria-label={`Run the ${name} cell again`}
          title="Run cell"
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center text-muted transition-colors hover:text-accent"
        >
          <Icon name="run" />
        </button>
      </div>
      <div ref={output} className={`transition-opacity duration-200 ${busy ? "opacity-40" : ""}`}>
        {children}
      </div>
    </>
  );
}
