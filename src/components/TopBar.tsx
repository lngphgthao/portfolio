"use client";
import { useEffect, useState } from "react";
import { Controls } from "@/components/Controls";
import { navItems } from "@/lib/ui";

/** The notebook's toolbar: file name, section links, and a kernel light that turns on while a cell runs. */
export function TopBar() {
  const [active, setActive] = useState("");
  const [running, setRunning] = useState(0);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
          else setActive((a) => (a === e.target.id ? "" : a));
        }
      },
      { rootMargin: "-35% 0px -64% 0px" },
    );
    for (const n of navItems) {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    }
    const onKernel = (e: Event) => setRunning((r) => r + (e as CustomEvent<number>).detail);
    window.addEventListener("kernel", onKernel);
    return () => {
      io.disconnect();
      window.removeEventListener("kernel", onKernel);
    };
  }, []);

  return (
    <div className="z-30 border-b border-rule bg-page sm:sticky sm:top-0">
      <div className="mx-auto flex max-w-[64rem] flex-wrap items-center gap-x-5 px-4 py-1.5 font-mono text-[0.8125rem] sm:px-6">
        <a href="#top" className="inline-flex min-h-11 items-center font-semibold transition-colors hover:text-accent">
          thao.ipynb
        </a>
        <p className="flex items-center gap-2 text-muted">
          <span aria-hidden="true" className={`h-2 w-2 rounded-full transition-colors ${running ? "bg-accent" : "bg-(--heat-3)"}`} />
          <span className="sm:max-md:sr-only">Python 3, {running ? "busy" : "idle"}</span>
        </p>
        <nav aria-label="Sections" className="order-last w-full sm:order-none sm:ml-auto sm:w-auto">
          <ul className="flex justify-between sm:gap-4">
            {navItems.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? "location" : undefined}
                  className="inline-flex min-h-11 items-center text-muted transition-colors hover:text-accent aria-[current]:text-accent max-[359px]:text-[0.6875rem]"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex gap-1 max-sm:ml-auto">
          <Controls />
        </div>
      </div>
    </div>
  );
}
