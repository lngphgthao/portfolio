"use client";
import { useEffect, useRef, useState } from "react";
import { Cell } from "@/components/Cell";
import { Icon } from "@/components/Icon";
import { agentProject } from "@/content/profile";

const { example, graph, results } = agentProject;
const RECALL = graph.findIndex((g) => g.memory);
const REPLY = graph.findIndex((g) => g.node === "finalize_reply");

type Line = { who: string; text: string };
/** One moment of the replay: the lit graph node (-1 for none), how many lines are out, and whether memory was read. */
type Frame = { node: number; lines: number; recalled: boolean; ms: number };

const opening: Line = { who: "customer", text: example.second.line };
const scripts = { on: [opening, ...example.with], off: [opening, ...example.without] };

/** Each customer line sends one pass through the graph; the reply comes out at finalize_reply. */
function toFrames(script: Line[], memory: boolean): Frame[] {
  const frames: Frame[] = [];
  let recalled = false;
  let passes = 0;
  script.forEach((line, i) => {
    if (line.who === "customer") {
      frames.push({ node: -1, lines: i + 1, recalled, ms: 900 });
      graph.forEach((_, node) => {
        recalled ||= memory && node >= RECALL;
        const base = passes === 0 ? 380 : 170;
        frames.push({ node, lines: node >= REPLY ? i + 2 : i + 1, recalled, ms: passes === 0 && node === RECALL ? 900 : base });
      });
      passes++;
    } else if (script[i - 1].who !== "customer") {
      frames.push({ node: -1, lines: i + 1, recalled, ms: 700 });
    }
  });
  return [...frames, { node: -1, lines: script.length, recalled, ms: 0 }];
}
const frames = { on: toFrames(scripts.on, true), off: toFrames(scripts.off, false) };

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Replays one customer call through the agent graph. The finished call is the default, so it reads without JavaScript or motion. */
export function LiveReplay({ n }: { n: number }) {
  const [memory, setMemory] = useState<"on" | "off">("on");
  const [step, setStep] = useState(frames.on.length - 1);
  const [playing, setPlaying] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  const last = frames[memory].length - 1;
  const frame = frames[memory][step];
  const done = step === last;

  useEffect(() => {
    if (!playing) return;
    if (step >= last) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setStep(step + 1), frame.ms);
    return () => clearTimeout(t);
  }, [playing, step, last, frame.ms]);

  // Play once, when the replay first comes into view.
  useEffect(() => {
    if (!root.current || reducedMotion()) return;
    setStep(0);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setPlaying(true);
        io.disconnect();
      },
      { threshold: 0.35 },
    );
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  const start = (mode: "on" | "off") => {
    const still = reducedMotion();
    setMemory(mode);
    setStep(still ? frames[mode].length - 1 : 0);
    setPlaying(!still);
  };

  const repeats = results.rows[2];

  return (
    <section id="replay" aria-labelledby="replay-title" className="scroll-mt-20 pt-16 lg:scroll-mt-0">
      <Cell n={n} code={`reply("${example.customer}", memory=${memory === "on" ? "True" : "False"})`} name="agent replay" onRun={() => start(memory)}>
        <div ref={root} className="panel overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule px-5 py-4">
            <div>
              <h2 id="replay-title" className="font-serif text-[1.5rem] leading-tight tracking-[-0.015em]">
                {example.customer} calls back after three days
              </h2>
              <p className="mt-1 text-[0.9375rem] text-muted">Turn memory off to see what the agent forgets</p>
            </div>
            <div role="group" aria-label="Agent memory" className="flex rounded-lg border border-rule bg-page p-0.5">
              {(["on", "off"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  data-boxed
                  aria-pressed={memory === m}
                  onClick={() => start(m)}
                  className={`min-h-11 cursor-pointer rounded-md px-3.5 text-[0.9375rem] font-semibold transition-colors ${memory === m ? "bg-accent text-accent-ink" : "text-muted hover:text-ink"}`}
                >
                  Memory {m}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-[minmax(0,1fr)_16.5rem]">
            <div className="p-5">
              <Facts shown={frame.recalled} forgotten={memory === "off"} />
              <div className="mt-4 grid">
                {(["on", "off"] as const).map((m) => (
                  <Conversation key={m} lines={scripts[m]} shown={m === memory ? frame.lines : 0} />
                ))}
              </div>
            </div>
            <Trace node={frame.node} done={done} memory={memory === "on"} />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-rule px-5 py-4">
            <p className="max-w-[34rem]">
              In testing, memory cut redundant questions from <strong className="whitespace-nowrap">{repeats.without}</strong> to{" "}
              <strong className="whitespace-nowrap">{repeats.with}</strong>.
            </p>
            <button type="button" onClick={() => (playing ? setPlaying(false) : done ? start(memory) : setPlaying(true))} className="button motion-reduce:hidden">
              <Icon name={playing ? "pause" : "run"} className="h-4 w-4" />
              {playing ? "Pause" : done ? "Replay" : "Play"}
            </button>
          </div>
        </div>
        <p className="mt-2 text-[0.875rem] text-muted">
          {example.note} {results.note}
        </p>
      </Cell>
    </section>
  );
}

/** What the first chat left behind. Dashed until the agent recalls it. */
function Facts({ shown, forgotten }: { shown: boolean; forgotten: boolean }) {
  return (
    <>
      <p className="text-[0.9375rem] text-muted">{forgotten ? "Forgotten since the first chat" : shown ? "Recalled from the first chat" : "Saved from the first chat"}</p>
      <dl className="mt-2 grid grid-cols-2 gap-2">
        {example.first.facts.map((f, i) => (
          <div
            key={f.label}
            style={{ transitionDelay: shown ? `${i * 90}ms` : "0ms" }}
            className={`rounded-lg border px-3 py-2 transition-colors duration-300 ${shown ? "border-accent bg-raised" : "border-dashed border-muted"}`}
          >
            <dt className="text-[0.8125rem] text-muted">{f.label}</dt>
            <dd
              style={{ transitionDelay: shown ? `${i * 90}ms` : "0ms" }}
              className={`leading-snug font-semibold transition-opacity duration-300 ${shown ? "" : "opacity-0"}`}
              aria-hidden={!shown}
            >
              {f.value}
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}

/** Every line keeps its space from the start, and both calls share one grid cell, so nothing below ever moves. */
function Conversation({ lines, shown }: { lines: Line[]; shown: number }) {
  return (
    <ol className="col-start-1 row-start-1 space-y-2">
      {lines.map((l, i) => {
        const mine = l.who === "customer";
        return (
          <li
            key={l.text}
            className={`flex transition-[opacity,translate] duration-300 ease-(--glide) ${mine ? "justify-end" : ""} ${i < shown ? "" : "invisible translate-y-2 opacity-0 duration-0"}`}
          >
            <p className={`max-w-[85%] rounded-xl border px-3.5 py-2 ${mine ? "rounded-br-sm border-transparent bg-raised" : "rounded-bl-sm border-rule bg-page"}`}>
              <span className="sr-only">{mine ? example.customer : "Agent"}: </span>
              {mine ? l.text : <Streamed text={l.text} on={i < shown} />}
            </p>
          </li>
        );
      })}
    </ol>
  );
}

/** Agent replies arrive word by word, the way a language model writes them. */
function Streamed({ text, on }: { text: string; on: boolean }) {
  return text.split(" ").map((word, i) => (
    <span
      key={i}
      className={`transition-opacity duration-150 motion-reduce:transition-none ${on ? "" : "opacity-0"}`}
      style={{ transitionDelay: on ? `${i * 55}ms` : "0ms" }}
    >
      {i > 0 && " "}
      {word}
    </span>
  ));
}

/** The agent graph. A marker follows the message; phones get the same steps as one progress line. */
function Trace({ node, done, memory }: { node: number; done: boolean; memory: boolean }) {
  const off = (i: number) => !memory && !!graph[i].memory;
  const passed = (i: number) => (done || i <= node) && !off(i);
  const label = (i: number) => (off(i) ? "Memory is off" : graph[i].does);
  return (
    <div className="border-rule bg-page/60 px-5 py-4 max-md:order-first max-md:border-b md:border-l">
      <p className="text-[0.9375rem] text-muted">Inside the agent</p>

      <div aria-hidden="true" className="mt-2 md:hidden">
        <div className="grid grid-cols-8 gap-1">
          {graph.map((g, i) => (
            <span key={g.node} className={`h-1.5 rounded-full transition-colors ${passed(i) ? "bg-accent" : "bg-rule"}`} />
          ))}
        </div>
        <p className="mt-2">{node >= 0 ? label(node) : done ? "Finished" : "Listening"}</p>
      </div>

      <ol className="relative mt-2 max-md:sr-only">
        <span aria-hidden="true" className="absolute top-5 bottom-5 left-[0.9375rem] w-px bg-muted/60" />
        <span
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 h-11 rounded-lg border border-accent bg-raised transition-[translate,opacity] duration-200 ease-(--glide) ${node < 0 ? "opacity-0" : ""}`}
          style={{ translate: `0 ${Math.max(node, 0) * 2.75}rem` }}
        />
        {graph.map((g, i) => (
          <li key={g.node} className="relative flex h-11 items-center gap-3 pl-2.5">
            <span
              aria-hidden="true"
              className={`h-[0.6875rem] w-[0.6875rem] shrink-0 rounded-full border-2 transition-colors ${passed(i) ? "border-accent bg-accent" : `border-muted bg-page ${off(i) ? "border-dashed" : ""}`}`}
            />
            <span className="min-w-0 leading-tight">
              <span className={`block text-[0.875rem] ${off(i) ? "text-muted" : ""}`}>{label(i)}</span>
              <span className="block font-mono text-[0.75rem] text-muted">{g.node}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
