"use client";
import { useTheme } from "next-themes";
import { Icon } from "@/components/Icon";
import { ui } from "@/lib/ui";

/** Command menu and theme switch. Both theme icons ship and CSS picks one, so nothing flickers on load. */
export function Controls() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <>
      <button type="button" onClick={() => window.dispatchEvent(new Event("open-palette"))} className="button w-11 px-0! max-sm:hidden" aria-label={ui.palette.open} title="Ctrl K">
        <Icon name="search" />
      </button>
      <button type="button" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")} className="button w-11 px-0!" aria-label={ui.palette.theme}>
        <Icon name="sun" className="hidden h-5 w-5 dark:block" />
        <Icon name="moon" className="h-5 w-5 dark:hidden" />
      </button>
    </>
  );
}
