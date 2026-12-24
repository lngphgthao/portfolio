"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { iconButton, ThemeSwitch } from "@/components/Controls";
import { Icon, type IconName } from "@/components/Icon";
import { KernelLight, useKernel } from "@/components/Kernel";
import { Logo } from "@/components/Logo";
import { profile } from "@/content/profile";
import { about, allPages, home, notes, notesIndex, projectPages, studies } from "@/content/site";
import { navItems, ui } from "@/lib/ui";

type Entry = { href: string; label: string };
const outlines: Record<string, Entry[]> = {
  [home.href]: navItems.map((n) => ({ href: `#${n.id}`, label: n.label })),
  "/projects": projectPages.map((p) => ({ href: p.href, label: p.short ?? p.title })),
  [notesIndex.href]: notes.map((n) => ({ href: n.href, label: n.short ?? n.title })),
};

/** Four pages, and an outline of the one you are in. A quiet column that can be hidden on wide screens; a bar with a drawer below that. */
export function SideNav() {
  const path = usePathname();
  const busy = useKernel();
  const [section, setSection] = useState("");
  const [open, setOpen] = useState(true);
  const drawer = useRef<HTMLDialogElement>(null);
  const file = (allPages.find((p) => p.href === path) ?? home).file;

  useEffect(() => {
    drawer.current?.close();
    setSection("");
    if (path !== home.href) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setSection(e.target.id);
          else setSection((s) => (s === e.target.id ? "" : s));
        }
      },
      { rootMargin: "-35% 0px -64% 0px" },
    );
    for (const n of navItems) {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [path]);

  // The script in layout.tsx has already applied the saved choice; this only catches the button up.
  useEffect(() => setOpen(document.documentElement.dataset.side !== "closed"), []);

  /** The layout changes at once, then the page slides over from where it was. */
  const toggle = () => {
    const root = document.documentElement;
    const page = document.getElementById("content")!;
    const before = page.getBoundingClientRect().left;
    if (open) root.dataset.side = "closed";
    else delete root.dataset.side;
    try {
      if (open) localStorage.setItem("side", "closed");
      else localStorage.removeItem("side");
    } catch {}
    setOpen(!open);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const shift = before - page.getBoundingClientRect().left;
    page.closest(".page")?.animate([{ transform: `translateX(${shift}px)` }, { transform: "none" }], { duration: 420, easing: "cubic-bezier(0.16, 1, 0.3, 1)" });
  };

  const menu = <Menu path={path} section={section} onPick={() => drawer.current?.close()} />;

  return (
    <>
      <a href="#content" className="button button-primary absolute top-2 left-2 z-50 not-focus:sr-only">
        Skip to content
      </a>

      <aside className="side waits sticky top-0 hidden h-dvh flex-col pl-8 lg:flex">
        <div className="flex h-14 shrink-0 items-center justify-between">
          <Link href="/" className="side-part flex h-11 items-center">
            <Logo />
          </Link>
          <button type="button" onClick={toggle} aria-expanded={open} aria-controls="side-pages" aria-label={ui.side.label} title={open ? ui.side.hide : ui.side.show} className={`${iconButton} -mr-3`}>
            <Icon name="side" />
          </button>
        </div>
        <div id="side-pages" className="side-part flex min-h-0 flex-1 flex-col">
          <nav aria-label="Pages" className="mt-8 min-h-0 flex-1 overflow-y-auto">
            {menu}
          </nav>
          <div className="mb-3 flex items-center justify-between border-t border-rule pt-3">
            <Socials />
            <div className="-mr-3">
              <ThemeSwitch />
            </div>
          </div>
        </div>
      </aside>

      <div className="waits sticky top-0 z-30 flex items-center gap-3 border-b border-rule bg-page px-5 py-1.5 sm:px-8 lg:hidden">
        <button type="button" onClick={() => drawer.current?.showModal()} className="-ml-2 flex min-h-11 min-w-0 cursor-pointer items-center gap-2.5 px-2 font-mono text-[0.8125rem]">
          <Icon name="menu" />
          <span className="sr-only">Open pages. Current page: </span>
          <span className="truncate">{file}</span>
        </button>
        {file.endsWith(".ipynb") && <KernelLight busy={busy} />}
        <div className="-mr-3 ml-auto">
          <ThemeSwitch />
        </div>
      </div>
      <dialog
        ref={drawer}
        aria-label="Pages"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="drawer m-0 h-dvh max-h-none w-72 max-w-[85vw] border-r border-rule bg-page text-ink backdrop:bg-black/55"
      >
        <div className="flex min-h-full flex-col px-5 py-1.5">
          <div className="flex items-center justify-between">
            <Logo />
            <button type="button" onClick={() => drawer.current?.close()} className={`${iconButton} -mr-3`} aria-label="Close pages">
              <Icon name="close" />
            </button>
          </div>
          <nav aria-label="Pages" className="mt-4">
            {menu}
          </nav>
          <div className="mt-auto border-t border-rule pt-3 pb-3">
            <Socials />
          </div>
        </div>
      </dialog>
    </>
  );
}

const socials: { href: string; label: string; icon: IconName }[] = [
  { href: `https://github.com/${profile.github}`, label: "GitHub", icon: "github" },
  { href: profile.linkedin, label: "LinkedIn", icon: "linkedin" },
  { href: `mailto:${profile.email}`, label: "Email", icon: "contact" },
];

function Socials() {
  return (
    <ul className="-ml-3 flex">
      {socials.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            target={s.href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            title={s.label}
            aria-label={s.label}
            className={iconButton}
          >
            <Icon name={s.icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}

function Menu({ path, section, onPick }: { path: string; section: string; onPick: () => void }) {
  const root = "/" + path.split("/")[1];
  return (
    <ul>
      {[home, studies, notesIndex, about].map((p) => {
        // Project pages belong to the portfolio.
        const inside = p.href === root || (p === home && root === "/projects");
        const outline = inside ? outlines[root] : undefined;
        return (
          <li key={p.href}>
            <Link
              href={p.href}
              onClick={onPick}
              aria-current={path === p.href ? "page" : undefined}
              className={`flex min-h-10 items-center transition-colors hover:text-ink ${inside ? "font-semibold text-ink" : "text-muted"}`}
            >
              {p.title}
            </Link>
            {outline && <Outline entries={outline} current={path === home.href ? `#${section}` : path} onPick={onPick} />}
          </li>
        );
      })}
    </ul>
  );
}

/** The marker slides along the line to wherever you are. Rows are 2.25rem high. */
function Outline({ entries, current, onPick }: { entries: Entry[]; current: string; onPick: () => void }) {
  const at = entries.findIndex((e) => e.href === current);
  return (
    <ul className="relative mb-3 border-l border-rule">
      <li
        aria-hidden="true"
        className={`absolute top-0 -left-px h-9 w-0.5 bg-accent transition-[translate,opacity] duration-300 ease-(--glide) ${at < 0 ? "opacity-0" : ""}`}
        style={{ translate: `0 ${Math.max(at, 0) * 2.25}rem` }}
      />
      {entries.map((e, i) => (
        <li key={e.href}>
          <Link
            href={e.href}
            onClick={onPick}
            aria-current={i === at ? (e.href.startsWith("#") ? "location" : "page") : undefined}
            className="flex h-9 items-center pl-4 text-[0.9375rem] text-muted transition-colors hover:text-ink aria-[current]:text-accent"
          >
            {e.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
