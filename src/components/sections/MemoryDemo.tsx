"use client";
import { useState } from "react";
import { Code } from "@/components/Code";
import { agentProject } from "@/content/profile";

type Line = { who: string; text: string };

/** Switch the agent's memory off and it has to ask for everything again. */
export function MemoryDemo() {
  const [on, setOn] = useState(true);
  const { customer, first, second, without, with: remembered, note } = agentProject.example;

  return (
    <div className="border-y border-rule bg-page/60 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-semibold">Try it: {customer} calls back after three days</p>
        <div role="group" aria-label="Agent memory" className="flex rounded-lg border border-rule bg-panel p-0.5">
          {[true, false].map((v) => (
            <button
              key={String(v)}
              type="button"
              aria-pressed={on === v}
              onClick={() => setOn(v)}
              className={`min-h-11 cursor-pointer rounded-md px-3.5 text-[0.9375rem] font-semibold transition-colors ${on === v ? "bg-accent text-accent-ink" : "text-muted hover:text-ink"}`}
            >
              Memory {v ? "on" : "off"}
            </button>
          ))}
        </div>
      </div>

      <Code className="mt-3 block">{`agent.reply(memory=${on ? "True" : "False"})`}</Code>

      <p className="mt-5 text-[0.9375rem] text-muted">{on ? "Remembered from the first chat" : "Forgotten since the first chat"}</p>
      <dl className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {first.facts.map((f) => (
          <div
            key={f.label}
            className={`rounded-lg border px-3 py-2 transition-colors duration-300 ${on ? "border-rule bg-raised" : "border-dashed border-muted"}`}
          >
            <dt className="text-[0.8125rem] text-muted">{f.label}</dt>
            <dd className={`font-semibold transition-[filter,opacity] duration-300 ${on ? "" : "opacity-0 blur-sm"}`} aria-hidden={!on}>
              {f.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-5" aria-live="polite">
        <Bubble who={customer} text={second.line} mine />
        <div className="grid">
          <Replies lines={remembered} show={on} customer={customer} />
          <Replies lines={without} show={!on} customer={customer} />
        </div>
      </div>
      <p className="mt-4 text-[0.875rem] text-muted">{note}</p>
    </div>
  );
}

/** Both answers share one grid cell, so switching never moves the page. */
function Replies({ lines, show, customer }: { lines: Line[]; show: boolean; customer: string }) {
  return (
    <div
      inert={!show}
      className={`col-start-1 row-start-1 transition-[opacity,visibility] duration-300 ${show ? "visible opacity-100" : "invisible opacity-0"}`}
    >
      {lines.map((l) => (
        <Bubble key={l.text} who={l.who === "agent" ? "Agent" : customer} text={l.text} mine={l.who !== "agent"} />
      ))}
    </div>
  );
}

function Bubble({ who, text, mine }: { who: string; text: string; mine?: boolean }) {
  return (
    <p className={`mt-2 flex ${mine ? "justify-end" : ""}`}>
      <span className={`max-w-[85%] rounded-xl border px-3.5 py-2 ${mine ? "rounded-br-sm border-transparent bg-raised" : "rounded-bl-sm border-rule bg-panel"}`}>
        <span className="sr-only">{who}: </span>
        {text}
      </span>
    </p>
  );
}
