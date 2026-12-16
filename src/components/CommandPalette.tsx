"use client";
import { Command } from "cmdk";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { navItems, ui } from "@/lib/ui";
import { profile } from "@/content/profile";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const p = ui.palette;
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const remember = () => {
      if (!document.querySelector("[cmdk-dialog]")) opener.current = document.activeElement as HTMLElement | null;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        remember();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => {
      remember();
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", onOpen);
    };
  }, []);

  // The dialog has no trigger of its own, so hand focus back to whatever opened it.
  useEffect(() => {
    if (!open) return;
    return () => {
      const el = opener.current;
      setTimeout(() => el?.focus({ preventScroll: true }), 0);
    };
  }, [open]);

  const run = (fn: () => void) => {
    setOpen(false);
    fn();
  };
  const goTo = (id: string) =>
    run(() => {
      opener.current = document.querySelector<HTMLElement>(`#${id} h2`);
      setTimeout(() => document.getElementById(id)?.scrollIntoView(), 60);
    });
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        setOpen(false);
      }, 700);
    } catch {
      run(() => window.location.assign(`mailto:${profile.email}`));
    }
  };

  const item = "flex min-h-11 cursor-pointer items-center gap-3 rounded-md px-3 data-[selected=true]:bg-raised";
  const group = "p-2 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-sm [&_[cmdk-group-heading]]:text-muted";
  const icon = "h-5 w-5 text-muted";

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label={p.label}
      overlayClassName="fixed inset-0 z-40 bg-black/55"
      contentClassName="panel fixed top-[12vh] left-1/2 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 overflow-hidden shadow-[0_24px_60px_-12px_rgb(0_0_0/0.5)]"
    >
      <div className="flex items-center gap-3 border-b border-rule px-5 text-muted">
        <Icon name="search" />
        <Command.Input placeholder={p.placeholder} className="w-full bg-transparent py-3.5 text-ink outline-none placeholder:text-muted" />
      </div>
      <Command.List className="max-h-[60vh] overflow-y-auto">
        <Command.Empty className="px-5 py-6 text-muted">{p.empty}</Command.Empty>
        <Command.Group heading={p.navigate} className={group}>
          {navItems.map((n) => (
            <Command.Item key={n.id} value={n.label} className={item} onSelect={() => goTo(n.id)}>
              <Icon name={n.icon} className={icon} />
              {n.label}
            </Command.Item>
          ))}
        </Command.Group>
        <Command.Group heading={p.actions} className={group}>
          <Command.Item className={item} onSelect={() => run(() => window.open(profile.cv, "_blank"))}>
            <Icon name="download" className={icon} />
            {ui.intro.cv}
          </Command.Item>
          <Command.Item value={p.copy} className={item} onSelect={copy}>
            <Icon name="copy" className={icon} />
            <span aria-live="polite">{copied ? p.copied : p.copy}</span>
          </Command.Item>
          <Command.Item className={item} onSelect={() => run(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"))}>
            <Icon name="sun" className={icon} />
            {p.theme}
          </Command.Item>
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}
