import { OutLink } from "@/components/OutLink";
import { Section } from "@/components/Section";
import { profile } from "@/content/profile";
import type { GithubStats } from "@/lib/github";

/** Phones show the latest half-year so each day stays visible. */
const PHONE_WEEKS = 27;

export function GithubSection({ stats }: { stats: GithubStats | null }) {
  const cal = stats?.calendar;
  const langs = stats?.languages.slice(0, 4).map((l) => l.name) ?? [];

  return (
    <Section id="github" n={5} code="thao.github.plot(days=365)" title="GitHub activity">
      <div className="panel p-5">
        {!stats && <p>GitHub data isn&apos;t available right now. You can still browse my work there.</p>}
        {cal && (
          <>
            <div
              role="img"
              aria-label={`${cal.total} contributions in the last year. Longest streak: ${cal.longestStreak} days.`}
              className="grid auto-cols-fr grid-flow-col gap-[3px]"
            >
              {cal.weeks.map((w, i) => (
                <div key={w[0]?.date ?? i} className={`grid grid-rows-7 gap-[3px] ${i < cal.weeks.length - PHONE_WEEKS ? "max-sm:hidden" : ""}`}>
                  {w.map((d) => (
                    <span
                      key={d.date}
                      title={`${d.date}: ${d.count}`}
                      className="aspect-square rounded-[2px]"
                      style={{ background: `var(--heat-${d.level})`, gridRowStart: new Date(`${d.date}T00:00:00Z`).getUTCDay() + 1 }}
                    />
                  ))}
                </div>
              ))}
            </div>
            <p className="mt-4">
              <strong>{cal.total}</strong> contributions in the last year, with a longest streak of <strong>{cal.longestStreak}</strong> days.
              <span className="text-muted sm:hidden"> The calendar shows the last six months.</span>
            </p>
          </>
        )}
        {stats && (
          <p className={cal ? "mt-1 text-muted" : ""}>
            {stats.repos} public repositories{langs.length > 0 && `, mostly ${new Intl.ListFormat("en").format(langs)}`}.
          </p>
        )}
        <p className="mt-5">
          <OutLink href={`https://github.com/${profile.github}`} label={`@${profile.github}`} of="GitHub profile" />
        </p>
      </div>
    </Section>
  );
}
