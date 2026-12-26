"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Cell } from "@/components/Cell";
import { Icon } from "@/components/Icon";
import { Name } from "@/components/Name";
import { Portrait } from "@/components/Portrait";
import { ui } from "@/lib/ui";
import { playOpening, STEPS } from "@/lib/opening";
import { profile } from "@/content/profile";

/** The portrait beside the name on wide screens is as tall as the name, so both use this size. */
const nameSize = "text-[min(14.4vw,15.3svh)] lg:text-[min(8.5vw,14.6svh,7.7rem)]";

/** Only who Thao is. The work has its own parts further down. */
export function Intro() {
  const name = useRef<SVGSVGElement>(null);
  /** 0 means no opening; 1 is the first visit; more are replays from the run button. */
  const [run, setRun] = useState(0);

  // The script in layout.tsx decides before the first paint whether the opening plays.
  useEffect(() => {
    if (document.documentElement.dataset.intro) setRun(1);
  }, []);

  const replay = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    document.documentElement.dataset.intro = "again";
    setRun((r) => Math.max(r, 1) + 1);
  };
  const done = useCallback(() => setRun((r) => (r ? -r : 0)), []);

  return (
    <header id="top" className="flex min-h-[calc(100svh-3.75rem)] flex-col pt-6 pb-10 lg:min-h-[calc(100svh-3.5rem)] lg:pt-4">
      <Cell n={1} code="thao.introduce()" name="introduction" onRun={replay}>
        <div className={`mt-6 flex items-start justify-between gap-8 ${nameSize}`}>
          <Name ref={name} className="name" />
          {/* On wide screens it stands beside the name, on narrow ones beside the degree. */}
          {profile.photo && <Portrait className="h-[2em] max-xl:hidden" />}
        </div>
        <div className="waits mt-[clamp(2rem,6.5svh,4.5rem)] grid gap-x-14 gap-y-10 xl:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
          <div>
            <p className="max-w-[32rem] font-serif text-[clamp(1.35rem,2.16vw,1.9rem)] leading-[1.25] lg:text-[clamp(1.215rem,1.944vw,1.71rem)]">
              <span className="block text-balance">{profile.pitch}</span> {profile.goal}
            </p>
            <a href="#projects" className="group mt-5 inline-flex min-h-11 items-center gap-2 font-semibold transition-colors hover:text-accent">
              {ui.intro.cta}
              <Icon name="down" className="h-5 w-5 text-accent transition-transform duration-300 ease-(--glide) group-hover:translate-y-0.5" />
            </a>
          </div>
          <div className="flex items-start gap-5 sm:gap-8">
            {profile.photo && <Portrait className="h-21 sm:h-40 xl:hidden" />}
            <div className="min-w-0 flex-1">
            <p className="font-serif text-[1.5rem] leading-tight tracking-[-0.01em]">{profile.degree.major}</p>
            <p className="mt-1.5">{profile.degree.school}</p>
            <p className="font-mono text-[0.875rem] leading-7 text-muted">{profile.degree.years}</p>
            <dl className="mt-5 flex flex-wrap justify-between gap-x-8 gap-y-4 border-t border-rule pt-4">
              {profile.facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-[0.875rem] text-muted">{f.label}</dt>
                  {f.value.map((part) => (
                    <dd key={part} className="leading-snug font-semibold whitespace-nowrap">
                      {part}
                    </dd>
                  ))}
                  {f.note && <dd className="text-[0.875rem] leading-snug text-muted">{f.note}</dd>}
                </div>
              ))}
            </dl>
            </div>
          </div>
        </div>
      </Cell>

      {run > 0 && <Opening key={run} name={name} typed={run > 1} onDone={done} />}
    </header>
  );
}

/** Covers the page while the name forms. A key, a click, a scroll or the button ends it early. */
function Opening({ name, typed, onDone }: { name: React.RefObject<SVGSVGElement | null>; typed: boolean; onDone: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [step, setStep] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    window.scrollTo({ top: 0, behavior: "instant" });
    let gone: ReturnType<typeof setTimeout>;
    const show = playOpening({
      canvas: canvas.current!,
      name: name.current!,
      typed,
      onStep: setStep,
      onEnd: () => {
        delete root.dataset.intro;
        sessionStorage.setItem("intro", "seen");
        setLeaving(true);
        gone = setTimeout(onDone, 500);
      },
    });
    const events = ["pointerdown", "keydown", "wheel", "resize"] as const;
    events.forEach((e) => window.addEventListener(e, show.skip, { passive: true }));
    return () => {
      show.stop();
      clearTimeout(gone);
      events.forEach((e) => window.removeEventListener(e, show.skip));
    };
  }, [name, typed, onDone]);

  return (
    <div className={`fixed inset-0 z-50 transition-opacity duration-450 ${leaving ? "pointer-events-none opacity-0" : ""}`}>
      <canvas ref={canvas} aria-hidden="true" className="h-full w-full" />
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-6 px-5 pb-4 text-[0.875rem] text-muted sm:px-8">
        <p aria-hidden="true" className="font-mono text-[0.8125rem] tabular-nums">
          from noise to name, step {String(step).padStart(2, "0")}/{STEPS}
        </p>
        <button type="button" className="min-h-11 cursor-pointer px-2 text-ink">
          Skip
        </button>
      </div>
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent" style={{ transform: `scaleX(${step / STEPS})` }} />
    </div>
  );
}
