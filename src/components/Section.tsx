import { Cell } from "@/components/Cell";

export function Section({ id, n, code, title, children }: { id: string; n: number; code: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-6 sm:scroll-mt-8 pt-14">
      <h2 id={`${id}-title`} tabIndex={-1} className="mb-3 text-xl font-bold tracking-[-0.015em] outline-none">
        {title}
      </h2>
      <Cell n={n} code={code} name={title}>
        {children}
      </Cell>
    </section>
  );
}

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li key={t} className="rounded-[5px] bg-raised px-2 py-0.5 font-mono text-[0.8125rem] text-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}
