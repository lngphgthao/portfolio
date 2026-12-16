import { Icon } from "@/components/Icon";

export function OutLink({ href, label, of }: { href: string; label: string; of: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="button">
      {label}
      <span className="sr-only"> ({of})</span>
      <Icon name="out" className="h-4 w-4 text-muted" />
    </a>
  );
}
