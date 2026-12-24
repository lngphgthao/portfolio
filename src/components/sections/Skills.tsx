"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { Section } from "@/components/Section";
import { certificates } from "@/content/profile";
import { groups } from "@/content/space";
import { createScene } from "@/lib/space-scene";

/** The list is the content; the 3D map beside it shows the picked area. */
export function Skills() {
  const [picked, setPicked] = useState(0);
  const [moving, setMoving] = useState(true);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ReturnType<typeof createScene>>(null);

  useEffect(() => {
    const el = canvas.current!;
    const s = createScene(el, setPicked);
    scene.current = s;
    const cell = el.closest("[data-output]");
    cell?.addEventListener("cell-run", s.replay);
    return () => {
      cell?.removeEventListener("cell-run", s.replay);
      s.destroy();
    };
  }, []);
  useEffect(() => scene.current?.pick(picked), [picked]);
  useEffect(() => scene.current?.play(moving), [moving]);

  return (
    <Section major id="skills" n={3} code="thao.skills.embed(dim=3)" title="Skills" lead="Language models store words as points in space. These are my tools, placed by hand. Drag to look around.">
      <div className="grid gap-x-14 gap-y-8 xl:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] xl:items-center">
        <div className="relative">
          <canvas ref={canvas} aria-hidden="true" className="block h-[22rem] w-full cursor-grab touch-pan-y select-none active:cursor-grabbing sm:h-[30rem]" />
          <button
            type="button"
            onClick={() => setMoving(!moving)}
            aria-label={moving ? "Pause the moving words" : "Let the words move"}
            className="absolute bottom-0 left-0 flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors hover:text-accent motion-reduce:hidden"
          >
            <Icon name={moving ? "pause" : "run"} className="h-4 w-4" />
          </button>
        </div>
        <ul>
          {groups.map((g, i) => (
            <li key={g.area} className={`relative border-t border-rule py-4 pl-5 first:border-0 ${picked === i ? "text-ink" : "text-muted"}`}>
              <span aria-hidden="true" className={`absolute top-4 bottom-4 left-0 w-0.5 bg-accent transition-transform duration-300 ease-(--glide) ${picked === i ? "" : "scale-y-0"}`} />
              <h3>
                <button
                  type="button"
                  aria-pressed={picked === i}
                  onClick={() => setPicked(i)}
                  className="min-h-8 cursor-pointer text-left font-serif text-[1.375rem] leading-tight tracking-[-0.01em] text-ink transition-colors after:absolute after:inset-0 hover:text-accent"
                >
                  {g.area}
                </button>
              </h3>
              <p className="transition-colors">{g.items.join(", ")}</p>
              {g.proof && (
                <p className="text-[0.9375rem] text-muted">
                  Used in{" "}
                  <a href={`#${g.proof.slug}`} className="text-link relative z-10 inline-block py-1">
                    {g.proof.name}
                  </a>
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
      <table className="mt-16 w-full text-left">
        <caption className="mb-3 text-left font-serif text-[1.75rem] leading-tight tracking-[-0.02em]">Certificates</caption>
        <thead className="text-[0.875rem] text-muted">
          <tr>
            <th scope="col" className="w-[36%] py-2 pr-4 font-normal">
              Certificate
            </th>
            <th scope="col" className="py-2 pr-4 font-normal">
              What I learned
            </th>
            <th scope="col" className="w-20 py-2 font-normal sm:w-28">
              Earned
            </th>
          </tr>
        </thead>
        <tbody className="align-baseline">
          {certificates.map((c) => (
            <tr key={c.name} className="border-t border-rule">
              <th scope="row" className="py-4 pr-4 font-semibold">
                {c.name}
              </th>
              <td className="py-4 pr-4 text-muted">{c.skills}</td>
              <td className="py-4 font-mono text-[0.8125rem]">{c.when}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  );
}
