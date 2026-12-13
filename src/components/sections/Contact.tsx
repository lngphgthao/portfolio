"use client";
import { useState } from "react";
import { Cell, Output } from "@/components/Cell";
import { ui, type Locale } from "@/lib/i18n";
import { profile } from "@/content/profile";

const MAX = 2000;

export function Contact({ locale }: { locale: Locale }) {
  const c = ui.contact;
  const [msg, setMsg] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "ok" | "fail">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setState("ok");
      setMsg("");
      (e.target as HTMLFormElement).reset();
    } catch {
      setState("fail");
    }
  }

  const input =
    "w-full rounded-md border border-rule bg-paper px-3 py-2 text-sm outline-none transition-colors focus:border-teal";

  return (
    <Cell id="contact" index={7} title={ui.sections.contact[locale]}>
      <div className="grid gap-6 md:grid-cols-[1fr_1.3fr]">
        <div className="space-y-4">
          <p className="leading-relaxed text-muted">{c.intro[locale]}</p>
          <ul className="space-y-2 text-[0.95rem]">
            <li>
              <span className="text-muted">email </span>
              <a href={`mailto:${profile.email}`} className="text-teal hover:underline">{profile.email}</a>
            </li>
            <li>
              <span className="text-muted">GitHub </span>
              <a href={`https://github.com/${profile.github}`} target="_blank" rel="noreferrer" className="text-teal hover:underline">
                @{profile.github}
              </a>
            </li>
            <li>
              <span className="text-muted">LinkedIn </span>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-teal hover:underline">linkedin.com</a>
            </li>
          </ul>
        </div>
        <Output>
          <form onSubmit={onSubmit} className="space-y-3">
            {/* honeypot */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-xs text-muted">
                {c.name[locale]}
                <input name="name" required maxLength={100} className={`${input} mt-1`} />
              </label>
              <label className="block text-xs text-muted">
                {c.email[locale]}
                <input name="email" type="email" required maxLength={200} className={`${input} mt-1`} />
              </label>
            </div>
            <label className="block text-xs text-muted">
              {c.message[locale]}
              <textarea
                name="message"
                required
                rows={5}
                maxLength={MAX}
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                className={`${input} mt-1 resize-none`}
              />
            </label>
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-xs text-muted">
                {msg.length}/{MAX}
              </span>
              <button
                disabled={state === "sending"}
                className="rounded-md bg-teal px-5 py-2 text-sm font-medium text-paper transition-opacity disabled:opacity-60"
              >
                {state === "sending" ? c.sending[locale] : c.send[locale]}
              </button>
            </div>
            {state === "ok" && <p className="text-sm text-teal">✓ {c.ok[locale]}</p>}
            {state === "fail" && <p className="text-sm text-ochre">✗ {c.fail[locale]}</p>}
          </form>
        </Output>
      </div>
    </Cell>
  );
}
