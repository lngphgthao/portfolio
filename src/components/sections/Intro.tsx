"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Cell } from "@/components/Cell";
import { Icon } from "@/components/Icon";
import { Name } from "@/components/Name";
import { ui } from "@/lib/ui";
import { playOpening, STEPS } from "@/lib/opening";
import { profile } from "@/content/profile";

/** Only who Thao is. The work has its own parts further down. */
export function Intro() {
  const name = useRef<HTMLDivElement>(null);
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
    <header id="top" className="flex min-h-[calc(100svh-3.75rem)] flex-col justify-between gap-10 pt-6 pb-10 lg:min-h-[calc(100svh-3.5rem)] lg:pt-4">
      <Cell n={1} code="thao.introduce()" name="introduction" onRun={replay}>
        <Name ref={name} className="name mt-6 -ml-[0.04em] text-[min(14.4vw,15.3svh)] leading-[1.04] font-light tracking-[-0.03em] lg:text-[min(9.45vw,16.2svh,8.55rem)]" />
        <div className="waits mt-8 grid gap-x-14 gap-y-6 xl:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
          <p className="max-w-[32rem] font-serif text-[clamp(1.35rem,2.16vw,1.9rem)] leading-[1.25] text-balance">{profile.pitch}</p>
          <div>
            <p className="max-w-[32rem] text-muted">{profile.about}</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a href="#contact" className="button button-primary">
                {ui.intro.cta}
              </a>
              <a href={profile.cv} target="_blank" rel="noreferrer" className="button">
                <Icon name="download" className="h-5 w-5 max-sm:hidden" />
                {ui.intro.cv}
              </a>
            </div>
          </div>
          {profile.photo && <Image src={profile.photo} alt={`Portrait of ${profile.name}`} width={176} height={176} className="h-22 w-22 rounded-[10px] object-cover" />}
        </div>
      </Cell>

      <dl className="waits grid grid-cols-2 gap-x-6 gap-y-4 border-t border-rule pt-5 sm:grid-cols-4">
        {profile.facts.map((f) => (
          <div key={f.label}>
            <dt className="text-[0.875rem] text-muted">{f.label}</dt>
            <dd className="font-semibold">{f.value}</dd>
          </div>
        ))}
      </dl>

      {run > 0 && <Opening key={run} name={name} typed={run > 1} onDone={done} />}
    </header>
  );
}

/** Covers the page while the name forms. A key, a click, a scroll or the button ends it early. */
function Opening({ name, typed, onDone }: { name: React.RefObject<HTMLDivElement | null>; typed: boolean; onDone: () => void }) {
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
