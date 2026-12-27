import Image from "next/image";
import Link from "next/link";
import { OutLink } from "@/components/OutLink";
import { Bars, ResultsTable } from "@/components/Results";
import { Section } from "@/components/Section";
import { Spotlight } from "@/components/Spotlight";
import { Tags } from "@/components/Tags";
import { agentProject as agent, building, legalScores, profile, projects, type Project } from "@/content/profile";
import { hasPage } from "@/content/site";
import type { GithubStats } from "@/lib/github";

/** Every project reads the same way: what it is on the left, the evidence on the right. */
export function Projects({ stats }: { stats: GithubStats | null }) {
  return (
    <Section major id="projects" n={2} code="thao.projects()" title="Projects" lead="Projects that I built with teams, and what I learned from them.">
      <Row slug={agent.slug} name={agent.name} program={agent.program} year={agent.year} summary={agent.summary} part={agent.contribution} tags={agent.tags} repo={agent.repo} lead>
        <div className="panel p-5 sm:p-7">
          <ResultsTable rows={agent.results.rows} note={agent.results.note} caption="What memory changed in testing" />
        </div>
      </Row>
      {projects.map((p) => (
        <Row key={p.slug} {...p}>
          {p.image ? (
            <Image
              src={p.image.src}
              alt={p.image.alt}
              width={1280}
              height={p.image.height}
              sizes="(min-width: 1280px) 36rem, (min-width: 768px) 44rem, 100vw"
              className="stand h-auto w-full rounded-[10px] border border-rule"
            />
          ) : (
            <div className="panel p-5 sm:p-7">
              {/* Near-identical bars are the finding: no method wins. */}
              <p className="mb-5 font-semibold">Mean score out of 5, by an AI judge</p>
              <Bars items={legalScores.map((s) => ({ label: s.method, value: s.score }))} max={5} digits={2} />
            </div>
          )}
        </Row>
      ))}

      <div className="mt-6 border-t border-rule pt-12">
        <h3 className="font-serif text-[1.75rem] leading-tight tracking-[-0.02em]">Building now</h3>
        <ul className="mt-5 grid gap-x-12 gap-y-5 sm:grid-cols-2">
          {building.map((b) => (
            <li key={b.name}>
              <p className="font-semibold">{b.name}</p>
              <p className="max-w-[26rem] text-muted">{b.text}</p>
            </li>
          ))}
        </ul>
        <GithubLine stats={stats} />
      </div>
    </Section>
  );
}

type RowProps = Pick<Project, "slug" | "name" | "program" | "year" | "summary" | "tags" | "badge" | "link" | "linkLabel" | "repo"> & { part?: string; lead?: boolean; children: React.ReactNode };

function Row({ slug, name, program, year, badge, summary, part, tags, link, linkLabel, repo, lead, children }: RowProps) {
  return (
    <Spotlight id={slug} aria-labelledby={`${slug}-title`} className="grid scroll-mt-16 gap-x-14 gap-y-8 py-14 lg:scroll-mt-0 lg:first:mt-6 xl:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] xl:items-center xl:py-18">
      <div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-1.5">
          <h3 id={`${slug}-title`} className="font-serif text-[2.125rem] leading-[1.12] tracking-[-0.02em] text-balance">
            {name}
          </h3>
          <p className="max-w-[8rem] text-right font-semibold text-balance sm:max-w-none">{program}</p>
          <p className="text-[0.9375rem] text-muted">Team project</p>
          <p className="text-right font-mono text-[0.875rem] text-muted">{year}</p>
        </div>
        {badge && <p className="mt-1 text-[0.9375rem] font-semibold text-accent">{badge}</p>}
        <p className="mt-5 max-w-[34rem] text-lg leading-normal">{summary}</p>
        {part && <p className="mt-3 max-w-[34rem] text-muted">{part}</p>}
        <div className="mt-5">
          <Tags items={tags} />
        </div>
        <p className="mt-6 flex flex-wrap gap-2">
          {/* {hasPage(slug) && (
            <Link href={`/projects/${slug}`} className={`button ${lead ? "button-primary" : ""}`}>
              {lead ? "Watch it take a call" : "Read more"}
              <span className="sr-only"> ({name})</span>
            </Link>
          )}
          {link && <OutLink href={link} label={linkLabel ?? "Live demo"} of={name} />} */}
          {repo && <OutLink href={repo} label="Source" of={name} />}
        </p>
      </div>
      <div className="spotlight-show">{children}</div>
    </Spotlight>
  );
}

function GithubLine({ stats }: { stats: GithubStats | null }) {
  const langs = stats?.languages.slice(0, 3) ?? [];
  const link = (
    <a href={`https://github.com/${profile.github}`} target="_blank" rel="noreferrer" className="text-link mx-1.5 inline-block py-2 text-ink">
      GitHub
    </a>
  );
  if (!stats) return <p className="mt-8 text-muted">More on {link}</p>;
  return (
    <p className="mt-8 text-muted">
      My {link} has {stats.repos} public repositories{langs.length > 0 && `, mostly ${new Intl.ListFormat("en").format(langs)}`}.
    </p>
  );
}
