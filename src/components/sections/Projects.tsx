import { Cell } from "@/components/Cell";
import { ui, type Locale } from "@/lib/i18n";
import { projects } from "@/content/profile";

export function Projects({ locale }: { locale: Locale }) {
  return (
    <Cell id="projects" index={3} title={ui.sections.projects[locale]}>
      <ul className="divide-y divide-rule border-y border-rule">
        {projects.map((p) => (
          <li key={p.slug} className="grid gap-x-8 gap-y-2 py-7 sm:grid-cols-[4rem_1fr]">
            <span className="font-mono text-[0.8125rem] text-muted sm:pt-1.5">{p.year}</span>
            <div>
              <h3 className="text-xl font-bold tracking-[-0.01em]">{p.name}</h3>
              {p.badge && (
                <p className="mt-1.5 inline-block rounded-sm bg-ochre-wash px-2 py-0.5 text-[0.875rem] font-medium text-ochre">{p.badge[locale]}</p>
              )}
              <p className="mt-3 max-w-[36rem] text-muted">{p.summary[locale]}</p>
              <p className="mt-3 text-[0.875rem] text-muted">{p.tags.join(", ")}</p>
              {(p.link || p.repo) && (
                <p className="mt-3 flex gap-5 text-[0.95rem] font-medium">
                  {p.link && (
                    <a href={p.link} target="_blank" rel="noreferrer" className="text-teal underline-offset-4 hover:underline">
                      {locale === "vi" ? "Xem demo" : "View demo"}
                    </a>
                  )}
                  {p.repo && (
                    <a href={p.repo} target="_blank" rel="noreferrer" className="text-teal underline-offset-4 hover:underline">
                      {locale === "vi" ? "Xem mã nguồn" : "View source"}
                    </a>
                  )}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Cell>
  );
}
