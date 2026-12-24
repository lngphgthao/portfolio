"use client";
import { useState } from "react";
import { familyFacts, familyQuestions } from "@/content/studies";

/** Pick a question and see it become logic, then an answer. */
export function AskFamily() {
  const [i, setI] = useState(0);
  const q = familyQuestions[i];
  return (
    <div className="border-y border-rule bg-page/60 px-5 py-4">
      <p className="text-muted">{familyFacts}</p>
      <div role="group" aria-label="Questions" className="mt-4 flex flex-wrap gap-2">
        {familyQuestions.map((x, j) => (
          <button key={x.ask} type="button" aria-pressed={i === j} onClick={() => setI(j)} className="button aria-pressed:border-accent aria-pressed:text-accent">
            {x.ask}
          </button>
        ))}
      </div>
      <dl key={i} aria-live="polite" className="mt-4 grid grid-cols-[5rem_1fr] gap-y-1.5">
        <dt className="text-muted">As logic</dt>
        <dd className="reveal font-mono text-[0.9375rem]">{q.logic}</dd>
        <dt className="text-muted">Answer</dt>
        <dd className="reveal font-semibold [animation-delay:250ms]">{q.answer}</dd>
      </dl>
    </div>
  );
}
