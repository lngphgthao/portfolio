import { Section } from "@/components/Section";
import { profile } from "@/content/profile";

export function Stack() {
  const rows = [
    ["Daily tools", profile.stack.core],
    ["Familiar with", profile.stack.familiar],
  ] as const;
  return (
    <Section id="stack" n={6} code="thao.stack" title="Tech stack">
      <dl className="panel space-y-2 px-5 py-4">
        {rows.map(([label, items]) => (
          <div key={label} className="grid gap-x-6 sm:grid-cols-[8rem_1fr]">
            <dt className="text-muted">{label}</dt>
            <dd>{items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
