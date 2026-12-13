"use client";
import { useInView } from "framer-motion";
import { useRef } from "react";

/**
 * A notebook cell. The left gutter shows the execution count: `In [ ]` until the
 * cell scrolls into view, then `In [n]` and the run bar turns teal. That is the
 * only scroll-driven motion on the page.
 */
export function Cell({ id, index, title, children }: { id: string; index: number; title: string; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const ran = useInView(ref, { once: true, margin: "-35% 0px -35% 0px" });

  return (
    <section id={id} ref={ref} className="relative scroll-mt-20 border-t border-rule py-14 md:grid md:grid-cols-[6rem_1fr] md:gap-x-8">
      <div className="mb-3 font-mono text-[0.8125rem] text-muted md:mb-0 md:pt-2 md:text-right">
        <span className={ran ? "text-teal" : ""}>In [{ran ? index : " "}]:</span>
      </div>
      <div className={`border-l-2 pl-5 transition-colors duration-700 md:pl-7 ${ran ? "border-teal" : "border-rule"}`}>
        <h2 className="mb-6 text-[1.75rem] leading-tight font-bold tracking-[-0.02em] sm:text-[2rem]">{title}</h2>
        {children}
      </div>
    </section>
  );
}

/** Out[] block: the rendered output of a cell. Flat, no shadow. */
export function Output({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`rounded-md border border-rule bg-surface p-5 ${className}`}>{children}</div>;
}
