"use client";
import { useTheme } from "next-themes";
import { Icon } from "@/components/Icon";
import { ui } from "@/lib/ui";

export const iconButton = "flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors hover:text-accent";

/** Both theme icons ship and CSS picks one, so nothing flickers on load. */
export function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button type="button" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")} className={iconButton} aria-label={ui.theme} title={ui.theme}>
      <Icon name="sun" className="hidden h-5 w-5 dark:block" />
      <Icon name="moon" className="h-5 w-5 dark:hidden" />
    </button>
  );
}
