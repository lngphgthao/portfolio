"use client";
import { useEffect, useRef, useState } from "react";

/** An entry that lights up while it crosses the middle of the screen. Without JavaScript it reads as a plain entry. */
export function Spotlight({ className = "", children, ...props }: React.ComponentProps<"article">) {
  const entry = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState<boolean>();

  useEffect(() => {
    // A fast scroll can report leaving and entering together; only the latest counts.
    const io = new IntersectionObserver((seen) => setCurrent(seen.at(-1)!.isIntersecting), { rootMargin: "-50% 0px -49% 0px" });
    io.observe(entry.current!);
    return () => io.disconnect();
  }, []);

  return (
    <article ref={entry} data-current={current} className={`highlight spotlight ${className}`} {...props}>
      {children}
    </article>
  );
}
