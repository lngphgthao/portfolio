import "server-only";

export type GithubStats = { repos: number; languages: string[] };

const next = { revalidate: 60 * 60 * 6 }; // 6h

/** Counts Thao's own public repositories, not forks, and ranks languages by how many use them. */
export async function getGithubStats(login: string): Promise<GithubStats | null> {
  try {
    const res = await fetch(`https://api.github.com/users/${login}/repos?per_page=100`, { next });
    if (!res.ok) throw new Error(`GitHub repositories: ${res.status}`);
    const own = ((await res.json()) as { language: string | null; fork: boolean }[]).filter((r) => !r.fork);
    const counts = new Map<string, number>();
    for (const { language } of own) if (language) counts.set(language, (counts.get(language) ?? 0) + 1);
    return { repos: own.length, languages: [...counts].sort((a, b) => b[1] - a[1]).map(([name]) => name) };
  } catch (e) {
    console.error(e);
    return null;
  }
}

/**
 * Reads the contribution calendar from the public profile, which needs no token.
 * `levels` has one digit per day, oldest first; `offset` is the weekday of the first day, Sunday being 0.
 */
export async function getContributions(login: string): Promise<{ total: number; levels: string; offset: number } | null> {
  try {
    const res = await fetch(`https://github.com/users/${login}/contributions`, { next });
    if (!res.ok) throw new Error(`GitHub contributions: ${res.status}`);
    const html = await res.text();
    const total = html.match(/([\d,]+)\s+contributions?\s+in the last year/)?.[1];
    const days = [...html.matchAll(/data-date="([\d-]+)"[^>]*data-level="([0-4])"/g)].map(([, date, level]) => ({ date, level })).sort((a, b) => a.date.localeCompare(b.date));
    if (!total || days.length < 300) throw new Error("GitHub contributions: the page has changed");
    return { total: Number(total.replace(",", "")), levels: days.map((d) => d.level).join(""), offset: new Date(days[0].date).getUTCDay() };
  } catch (e) {
    console.error(e);
    return null;
  }
}
