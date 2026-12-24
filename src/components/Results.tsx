type Row = { measure: string; without: string; with: string };

/** Agent results side by side, each count with a bar that fills as it scrolls into view. */
export function ResultsTable({ rows, note, caption }: { rows: Row[]; note: string; caption?: string }) {
  return (
    <>
      <table className="w-full text-left">
        <caption className={caption ? "mb-1 text-left font-semibold" : "sr-only"}>{caption ?? "Results with and without memory"}</caption>
        <thead className="text-[0.875rem] text-muted">
          <tr>
            <th scope="col" className="py-2 pr-3 font-normal">
              Measure
            </th>
            <th scope="col" className="w-[27%] py-2 pr-3 font-normal">
              Without
            </th>
            <th scope="col" className="w-[27%] py-2 font-normal">
              With
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.measure} className="border-t border-rule">
              <th scope="row" className="py-2.5 pr-3 font-normal">
                {r.measure}
              </th>
              <td className="py-2.5 pr-3 font-mono text-[0.875rem] text-muted">
                {r.without}
                <Share of={r.without} className="bg-muted" />
              </td>
              <td className="py-2.5 font-mono text-[0.875rem] font-bold">
                {r.with}
                <Share of={r.with} className="bg-accent" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 text-[0.875rem] text-muted">{note}</p>
    </>
  );
}

/** Turns a count such as "26 of 32" into a bar. */
function Share({ of, className }: { of: string; className: string }) {
  const [part, whole] = of.split(" of ").map(Number);
  return (
    <span aria-hidden="true" className="mt-1.5 block h-1 max-w-28 overflow-clip rounded-full bg-rule">
      <span className={`fill block h-full rounded-full ${className}`} style={{ width: `${(part / whole) * 100}%` }} />
    </span>
  );
}

/** Labelled horizontal bars on one shared scale. The first is highlighted when `lead` is set. */
export function Bars({ items, max, digits, lead }: { items: { label: string; value: number }[]; max: number; digits: number; lead?: boolean }) {
  return (
    <dl className="grid gap-2.5 text-[0.9375rem]">
      {items.map((s, i) => (
        <div key={s.label} className="grid grid-cols-[minmax(3.75rem,auto)_1fr_2.5rem] items-center gap-3">
          <dt className={max === 100 ? "w-36" : ""}>{s.label}</dt>
          <dd className="order-last text-right font-mono text-[0.875rem] font-semibold">{s.value.toFixed(digits)}</dd>
          <dd aria-hidden="true" className="h-2.5 overflow-clip rounded-full bg-rule">
            <span className={`fill block h-full rounded-full ${lead && i === 0 ? "bg-accent" : "bg-muted"}`} style={{ width: `${(s.value / max) * 100}%` }} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
