import { Cell } from "@/components/Cell";
import { ui, type Locale } from "@/lib/i18n";
import { profile } from "@/content/profile";

export function About({ locale }: { locale: Locale }) {
  return (
    <Cell id="about" index={1} title={ui.sections.about[locale]}>
      <div className="max-w-[38rem] space-y-4">
        {profile.about.map((p, i) => (
          <p key={i}>{p[locale]}</p>
        ))}
      </div>
      <dl className="mt-8 grid gap-4 text-[0.95rem] sm:grid-cols-[8rem_1fr]">
        <dt className="font-semibold">{locale === "vi" ? "Dùng hằng ngày" : "Daily tools"}</dt>
        <dd className="text-muted">{profile.stack.core.join(", ")}</dd>
        <dt className="font-semibold">{locale === "vi" ? "Đã làm quen" : "Familiar with"}</dt>
        <dd className="text-muted">{profile.stack.familiar.join(", ")}</dd>
      </dl>
    </Cell>
  );
}
