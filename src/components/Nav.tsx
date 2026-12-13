"use client";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { ui, type Locale } from "@/lib/i18n";
import { profile } from "@/content/profile";

const items = ["about", "projects", "journey", "github", "now", "contact"] as const;

export function Nav({ locale }: { locale: Locale }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const other = locale === "vi" ? "en" : "vi";

  return (
    <header
      className={`sticky top-0 z-40 transition-all bg-paper/90 backdrop-blur ${scrolled ? "border-b border-rule" : "border-b border-transparent"}`}
    >
      <nav className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#top" className="text-[0.95rem] font-bold tracking-tight">
          
          {profile.handle}
        </a>
        <ul className="hidden items-center gap-5 text-sm text-muted md:flex">
          {items.map((k) => (
            <li key={k}>
              <a href={`#${k}`} className="transition-colors hover:text-teal">
                {ui.nav[k][locale]}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2 font-mono text-xs">
          <button
            onClick={() => window.dispatchEvent(new Event("open-palette"))}
            className="hidden rounded-md border border-rule px-2 py-1 text-muted hover:text-teal sm:block"
            aria-label="Open command palette"
          >
            Ctrl K
          </button>
          <Link href={`/${other}`} className="rounded-md border border-rule px-2 py-1 uppercase hover:text-teal">
            {other}
          </Link>
          <button
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className="rounded-md border border-rule px-2 py-1 hover:text-teal"
            aria-label="Toggle theme"
          >
            {mounted ? (resolvedTheme === "dark" ? "☀" : "☾") : "◐"}
          </button>
        </div>
      </nav>
    </header>
  );
}
