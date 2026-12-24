"use client";
import { useRef, useState } from "react";
import { Code } from "@/components/Code";
import { Icon } from "@/components/Icon";

/** Shared across cells, so a re-run takes the next number, as in Jupyter. */
let lastRun = 0;

/** Tells the notebook bar that a cell started (+1) or finished (-1). */
const kernel = (detail: 1 | -1) => window.dispatchEvent(new CustomEvent("kernel", { detail }));

/**
 * A notebook cell: one line of code, then its output, with In and Out counts in the margin.
 * Readable without JavaScript; running it only replays the output, or whatever `onRun` restarts.
 */
export function Cell({ n, code, name, onRun, children }: { n: number; code: string; name: string; onRun?: () => void; children: React.ReactNode }) {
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
      output.current?.dispatchEvent(new Event("cell-run"));
      if (onRun) return onRun();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      output.current?.animate([{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0 0)" }], {
        duration: 650,
        easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      });
    }, 450);
  };

  return (
    <div>
      <div className="relative flex min-h-11 items-center rounded-md border border-rule bg-panel font-mono text-[0.875rem]">
        <span aria-hidden="true" className="pl-3.5 whitespace-nowrap text-accent tabular-nums lg:absolute lg:right-full lg:pr-5 lg:pl-0 lg:text-[0.8125rem]">
          <span className="max-lg:hidden">In </span>
          <span className="count">[{busy ? "*" : count}]</span>
          <span className="star">[*]</span>
          <span className="max-lg:hidden">:</span>
        </span>
        <Code className="min-w-0 flex-1 px-4 break-words">{code}</Code>
        <button
          type="button"
          onClick={run}
          aria-label={`Run the ${name} cell again`}
          title="Run cell"
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center text-muted transition-colors hover:text-accent"
        >
          <Icon name="run" className="h-4 w-4" />
        </button>
      </div>
      <div className="relative pt-5">
        <span aria-hidden="true" className="waits absolute top-6 right-full pr-5 font-mono text-[0.8125rem] whitespace-nowrap text-muted tabular-nums max-lg:hidden">
          Out[{busy ? "*" : count}]:
        </span>
        <div ref={output} data-output className={`transition-opacity duration-200 ${busy ? "opacity-40" : ""}`}>
          {children}
        </div>
      </div>
    </div>
  );
}
