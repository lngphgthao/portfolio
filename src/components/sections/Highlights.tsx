import { Cell, Output } from "@/components/Cell";
import { ui, type Locale } from "@/lib/i18n";
import { highlights } from "@/content/profile";

/** Rendered like a pandas DataFrame — the output an ML notebook actually shows. */
export function Highlights({ locale }: { locale: Locale }) {
  return (
    <Cell id="highlights" index={2} title={ui.sections.highlights[locale]}>
      <Output className="overflow-x-auto !p-0">
        <table className="w-full text-left text-[0.95rem]">
          <thead className="border-b border-rule font-mono text-[0.8125rem] text-muted">
            <tr>
              <th className="w-10 px-4 py-2.5 font-normal" />
              <th className="px-4 py-2.5 font-medium">{locale === "vi" ? "thành tích" : "achievement"}</th>
              <th className="px-4 py-2.5 font-medium">{locale === "vi" ? "chi tiết" : "detail"}</th>
            </tr>
          </thead>
          <tbody>
            {highlights.map((h, i) => (
              <tr key={h.title.en} className="border-b border-rule last:border-0 even:bg-paper/60">
                <td className="px-4 py-3 font-mono text-[0.8125rem] text-muted">{i}</td>
                <td className="px-4 py-3 font-semibold">{h.title[locale]}</td>
                <td className="px-4 py-3 text-muted">{h.detail[locale]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Output>
    </Cell>
  );
}
