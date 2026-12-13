"use client";
import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { ui, type Locale } from "@/lib/i18n";
import { profile } from "@/content/profile";

const sections = ["about", "projects", "journey", "github", "now", "contact"] as const;

export function CommandPalette({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const p = ui.palette;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", onOpen);
    };
  }, []);

  const run = (fn: () => void) => {
    fn();
    setOpen(false);
  };

  if (!open) return null;

  const item =
    "flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm data-[selected=true]:bg-teal-wash data-[selected=true]:text-teal";
  const group = "px-1 pb-2 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-muted";

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 px-4 pt-[15vh] backdrop-blur-sm" onClick={() => setOpen(false)}>
      <Command
        label="Command palette"
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-rule bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-rule px-4">
          <span className="font-mono text-teal">&gt;</span>
          <Command.Input autoFocus placeholder={p.placeholder[locale]} className="w-full bg-transparent py-3.5 text-sm outline-none" />
        </div>
        <Command.List className="max-h-80 overflow-y-auto pt-2">
          <Command.Empty className="px-4 py-6 text-center text-sm text-muted">{p.empty[locale]}</Command.Empty>
          <Command.Group heading={p.navigate[locale]} className={group}>
            {sections.map((s, i) => (
              <Command.Item
                key={s}
                value={`${s} ${ui.nav[s][locale]}`}
                className={item}
                onSelect={() => run(() => document.getElementById(s)?.scrollIntoView({ behavior: "smooth" }))}
              >
                <span className="font-mono text-xs text-muted">[{i + 1}]</span>
                {ui.nav[s][locale]}
              </Command.Item>
            ))}
          </Command.Group>
          <Command.Group heading={p.actions[locale]} className={group}>
            <Command.Item className={item} onSelect={() => run(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"))}>
              ◐ {p.theme[locale]}
            </Command.Item>
            <Command.Item className={item} onSelect={() => run(() => router.push(`/${locale === "vi" ? "en" : "vi"}`))}>
              🌐 {p.lang[locale]}
            </Command.Item>
            <Command.Item
              className={item}
              onSelect={() => {
                navigator.clipboard.writeText(profile.email);
                setCopied(true);
                setTimeout(() => {
                  setCopied(false);
                  setOpen(false);
                }, 700);
              }}
            >
              ✉ {copied ? p.copied[locale] : p.copy[locale]}
            </Command.Item>
            <Command.Item className={item} onSelect={() => run(() => window.open(profile.cv, "_blank"))}>
              ↓ {ui.hero.cv[locale]}
            </Command.Item>
            <Command.Item className={item} onSelect={() => run(() => window.open(`https://github.com/${profile.github}`, "_blank"))}>
              ↗ GitHub
            </Command.Item>
          </Command.Group>
        </Command.List>
      </Command>
    </div>
  );
}
