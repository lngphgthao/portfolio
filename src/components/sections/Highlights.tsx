import { Section } from "@/components/Section";
import { highlights } from "@/content/profile";

/** Shown the way a notebook prints a DataFrame: lower-case columns and a row index from 0. */
export function Highlights() {
  return (
    <Section id="highlights" n={3} code="pd.DataFrame(thao.highlights)" title="Highlights">
      <div className="panel overflow-hidden">
        <table className="w-full text-left">
          <thead className="border-b border-rule font-mono text-[0.8125rem] text-muted">
            <tr>
              <th scope="col" className="w-10 py-2.5 pl-5 font-normal">
                <span className="sr-only">row</span>
              </th>
              <th scope="col" className="px-3 py-2.5 font-normal">
                achievement
              </th>
              <th scope="col" className="py-2.5 pr-5 pl-3 font-normal">
                detail
              </th>
            </tr>
          </thead>
          <tbody>
            {highlights.map((h, i) => (
              <tr key={h.title} className="border-b border-rule align-baseline last:border-0">
                <td className="py-3 pl-5 font-mono text-[0.8125rem] text-muted">{i}</td>
                <th scope="row" className="px-3 py-3 font-semibold">
                  {h.title}
                </th>
                <td className="py-3 pr-5 pl-3 text-muted">{h.detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}
