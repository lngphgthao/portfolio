import { profile } from "@/content/profile";

/** The handle in code brackets. public/icon.svg holds the brackets alone, for the browser tab. */
export function Logo() {
  const bracket = "font-mono text-[1.25rem] font-medium text-accent";
  return (
    <span data-logo className="flex items-baseline gap-[0.45rem] leading-none whitespace-nowrap">
      <span aria-hidden="true" className={bracket}>
        [
      </span>
      <span className="font-serif text-[1.4375rem] tracking-[-0.015em]">{profile.handle}</span>
      <span aria-hidden="true" className={bracket}>
        ]
      </span>
    </span>
  );
}
