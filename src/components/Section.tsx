import { Cell } from "@/components/Cell";

/** `major` marks the main page's parts: a ruled line, a tint that fades down the page, more room and a larger title. */
export function Section({ id, n, code, title, lead, major, children }: { id: string; n: number; code: string; title: string; lead?: string; major?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={major ? "scroll-mt-2 pt-14 lg:-scroll-mt-14" : "scroll-mt-20 pt-16 lg:scroll-mt-0"}>
      <div className={major ? "band pt-16 sm:pt-24" : ""}>
        <h2
          id={`${id}-title`}
          tabIndex={-1}
          className={`font-serif tracking-[-0.02em] outline-none ${major ? "text-[clamp(2.5rem,5.5vw,4rem)] leading-[1.05] font-light" : "text-[1.75rem] leading-tight"}`}
        >
          {title}
        </h2>
        {lead && <p className="mt-3 max-w-[36rem] text-lg text-muted">{lead}</p>}
        <div className={major ? "mt-8" : "mt-4"}>
          <Cell n={n} code={code} name={title}>
            {children}
          </Cell>
        </div>
      </div>
    </section>
  );
}

export function Tags({ items }: { items: string[] }) {
  return <p className="font-mono text-[0.8125rem] leading-relaxed text-muted">{items.join(", ")}</p>;
}
