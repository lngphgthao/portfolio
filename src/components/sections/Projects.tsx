import Image from "next/image";
import { OutLink } from "@/components/OutLink";
import { Section, Tags } from "@/components/Section";
import { AgentProject } from "@/components/sections/AgentProject";
import { legalScores, projects } from "@/content/profile";

export function Projects() {
  return (
    <Section id="projects" n={2} code="thao.projects()" title="Projects">
      <AgentProject />
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {projects.map((p) => (
          <li key={p.slug} className="panel flex flex-col overflow-hidden">
            <div className="aspect-[2/1] border-b border-rule bg-raised">
              {p.image ? (
                <Image
                  src={p.image.src}
                  alt={p.image.alt}
                  width={1280}
                  height={590}
                  sizes="(min-width: 640px) 22rem, 100vw"
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <Scores />
              )}
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-lg leading-snug font-semibold">{p.name}</h3>
              <p className="mt-0.5 text-[0.9375rem] text-muted">
                {p.credit}, {p.year}
              </p>
              {p.badge && <p className="mt-1 text-[0.9375rem] font-semibold text-accent">{p.badge}</p>}
              <p className="mt-3 mb-4 leading-normal">{p.summary}</p>
              <Tags items={p.tags} />
              <p className="mt-auto flex flex-wrap gap-2 pt-5">
                {p.link && <OutLink href={p.link} label="Live demo" of={p.name} />}
                {p.repo && <OutLink href={p.repo} label="Source" of={p.name} />}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Three near-identical bars are the finding: no method wins. */
function Scores() {
  return (
    <dl className="flex h-full flex-col justify-center gap-2.5 px-5 text-[0.9375rem]">
      {legalScores.map((s) => (
        <div key={s.method} className="grid grid-cols-[3.75rem_1fr_2.25rem] items-center gap-3">
          <dt>{s.method}</dt>
          <dd className="order-last text-right font-mono text-[0.875rem] font-semibold">{s.score.toFixed(2)}</dd>
          <dd aria-hidden="true" className="h-2.5 rounded-full bg-rule">
            <span className="block h-full rounded-full bg-muted" style={{ width: `${(s.score / 5) * 100}%` }} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
