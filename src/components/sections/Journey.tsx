import { Cell } from "@/components/Cell";
import { ui, type Locale } from "@/lib/i18n";
import { journey } from "@/content/profile";

export function Journey({ locale }: { locale: Locale }) {
  return (
    <Cell id="journey" index={4} title={ui.sections.journey[locale]}>
      <ol className="space-y-8">
        {journey.map((j) => (
          <li key={j.title.en} className="grid gap-x-8 gap-y-1 sm:grid-cols-[7rem_1fr]">
            <span className="font-mono text-[0.8125rem] text-muted sm:pt-1">{j.time}</span>
            <div>
              <h3 className="text-lg font-bold">{j.title[locale]}</h3>
              <p className="text-[0.95rem] font-medium text-teal">{j.place[locale]}</p>
              <p className="mt-1 text-muted">{j.detail[locale]}</p>
            </div>
          </li>
        ))}
      </ol>
    </Cell>
  );
}
