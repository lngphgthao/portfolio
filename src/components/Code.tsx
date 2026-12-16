/** Colours one line of Python. Enough for the short calls on this page, not a general highlighter. */
const token = /([A-Za-z_]\w*)(?=\()|([A-Za-z_]\w*)(?==)|\b(True|False|None)\b|(-?\d+)|([()[\]{}.,:=]+)/g;
const colour = ["text-(--code-call)", "text-(--code-name)", "text-(--code-value)", "text-(--code-value)", "text-muted"];

export function Code({ children, className = "" }: { children: string; className?: string }) {
  const out: React.ReactNode[] = [];
  let end = 0;
  for (const m of children.matchAll(token)) {
    if (m.index > end) out.push(children.slice(end, m.index));
    out.push(
      <span key={m.index} className={colour[m.slice(1).findIndex(Boolean)]}>
        {m[0]}
      </span>,
    );
    end = m.index + m[0].length;
  }
  out.push(children.slice(end));
  return <code className={`font-mono text-[0.875rem] ${className}`}>{out}</code>;
}
