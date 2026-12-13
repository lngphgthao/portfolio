import { Cell, Output } from "@/components/Cell";
import { ui, type Locale } from "@/lib/i18n";
import type { GithubStats } from "@/lib/github";
import { profile } from "@/content/profile";

export function GithubSection({ locale, stats }: { locale: Locale; stats: GithubStats | null }) {
  const g = ui.github;
  return (
    <Cell id="github" index={5} title={ui.sections.github[locale]}>
      <p className="mb-5 font-mono text-xs text-muted">$ git log --author={profile.github} --stats</p>
      {!stats ? (
        <Output className="text-sm text-muted">{g.unavailable[locale]}</Output>
      ) : (
        <div className="space-y-5">
          <dl className="grid grid-cols-2 border-y border-rule sm:grid-cols-4">
            {[
              [g.repos[locale], stats.repos],
              [g.stars[locale], stats.stars],
              [g.followers[locale], stats.followers],
              [g.streak[locale], stats.calendar?.longestStreak ?? "—"],
            ].map(([label, value]) => (
              <div key={String(label)} className="border-rule py-4 pr-4 [&:not(:last-child)]:sm:border-r sm:pl-4 sm:first:pl-0 flex flex-col-reverse">
                <dt className="text-[0.875rem] text-muted">{label}</dt>
                <dd className="text-3xl font-extrabold tracking-tight">{value}</dd>
              </div>
            ))}
          </dl>

          <Output>
            {stats.calendar ? (
              <>
                <p className="mb-3 text-sm">
                  <span className="font-semibold text-teal">{stats.calendar.total}</span> {g.contributions[locale]}
                </p>
                <div className="overflow-x-auto">
                  <div className="flex w-max gap-[3px]">
                    {stats.calendar.weeks.map((w, i) => (
                      <div key={i} className="flex flex-col gap-[3px]">
                        {w.map((d) => (
                          <span
                            key={d.date}
                            title={`${d.date}: ${d.count}`}
                            className="h-[11px] w-[11px] rounded-[2px]"
                            style={{ background: `var(--heat-${d.level})` }}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <p className="font-mono text-xs text-muted">{g.noToken[locale]}</p>
            )}
          </Output>

          <div className="grid gap-5 md:grid-cols-[1fr_1.4fr]">
            {stats.languages.length > 0 && (
              <Output>
                <p className="mb-3 font-mono text-xs text-teal">{g.languages[locale]}</p>
                <Languages langs={stats.languages} />
              </Output>
            )}
            <div className="grid gap-3">
              {stats.pinned.map((r) => (
                <a key={r.name} href={r.url} target="_blank" rel="noreferrer">
                  <Output className="!p-4 transition-colors hover:border-teal">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-sm font-semibold">{r.name}</span>
                      <span className="font-mono text-xs text-muted">
                        ★ {r.stars} · ⑂ {r.forks}
                      </span>
                    </div>
                    {r.description && <p className="mt-1 text-sm text-muted">{r.description}</p>}
                    {r.language && (
                      <p className="mt-2 flex items-center gap-1.5 font-mono text-xs text-muted">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ background: r.color ?? "var(--teal)" }} />
                        {r.language}
                      </p>
                    )}
                  </Output>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </Cell>
  );
}

function Languages({ langs }: { langs: GithubStats["languages"] }) {
  const total = langs.reduce((s, l) => s + l.size, 0);
  const fallback = ["#0f766e", "#b45309", "#334155", "#14b8a6", "#d97706", "#64748b"];
  return (
    <>
      <div className="mb-4 flex h-3 overflow-hidden rounded-full">
        {langs.map((l, i) => (
          <span key={l.name} style={{ width: `${(l.size / total) * 100}%`, background: l.color || fallback[i] }} />
        ))}
      </div>
      <ul className="space-y-1.5 font-mono text-xs">
        {langs.map((l, i) => (
          <li key={l.name} className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: l.color || fallback[i] }} />
              {l.name}
            </span>
            <span className="text-muted">{((l.size / total) * 100).toFixed(1)}%</span>
          </li>
        ))}
      </ul>
    </>
  );
}
