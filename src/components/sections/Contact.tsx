"use client";
import { useState } from "react";
import { Section } from "@/components/Section";
import { ui } from "@/lib/ui";
import { profile } from "@/content/profile";

const MAX = 2000;

export function Contact() {
  const c = ui.contact;
  const [length, setLength] = useState(0);
  const [state, setState] = useState<"idle" | "sending" | "ok" | "fail">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error();
      setState("ok");
      setLength(0);
      form.reset();
    } catch {
      setState("fail");
    }
  }

  return (
    <Section id="contact" n={7} code="thao.contact()" title="Contact">
      <div className="panel p-5">
        <p className="max-w-[36rem]">{c.intro}</p>
        <p className="mt-2 flex flex-wrap gap-x-6">
          <a href={`mailto:${profile.email}`} className="text-link inline-flex min-h-11 items-center">
            {profile.email}
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-link inline-flex min-h-11 items-center">
            LinkedIn
          </a>
        </p>

        <form onSubmit={onSubmit} className="mt-4 grid gap-4 border-t border-rule pt-5 sm:grid-cols-2">
          {/* honeypot for bots */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          <label>
            <span className="mb-1 block font-semibold">{c.name}</span>
            <input name="name" required maxLength={100} autoComplete="name" className="field" />
          </label>
          <label>
            <span className="mb-1 block font-semibold">{c.email}</span>
            <input name="email" type="email" required maxLength={200} autoComplete="email" className="field" />
          </label>
          <label className="sm:col-span-2">
            <span className="mb-1 block font-semibold">{c.message}</span>
            <textarea name="message" required rows={4} maxLength={MAX} onChange={(e) => setLength(e.target.value.length)} className="field block resize-y" />
          </label>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:col-span-2">
            <button type="submit" disabled={state === "sending"} className="button button-primary disabled:opacity-60">
              {state === "sending" ? c.sending : c.send}
            </button>
            {length > MAX * 0.8 && <span className="text-[0.9375rem] text-muted tabular-nums">{MAX - length} characters left</span>}
            <p role="status" className="basis-full font-semibold">
              {state === "ok" ? c.ok : state === "fail" ? c.fail : ""}
            </p>
          </div>
        </form>
      </div>
    </Section>
  );
}
