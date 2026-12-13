import "server-only";

export type GithubStats = {
  login: string;
  repos: number;
  stars: number;
  followers: number;
  languages: { name: string; color: string; size: number }[];
  pinned: { name: string; description: string | null; url: string; stars: number; forks: number; language: string | null; color: string | null }[];
  calendar: { total: number; weeks: { date: string; count: number; level: number }[][]; longestStreak: number } | null;
};

const REVALIDATE = 60 * 60 * 6; // 6h

const LEVEL: Record<string, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

const QUERY = `query($login:String!){
  user(login:$login){
    login
    followers{totalCount}
    repositories(first:100, ownerAffiliations:OWNER, privacy:PUBLIC, isFork:false, orderBy:{field:STARGAZERS,direction:DESC}){
      totalCount
      nodes{ stargazerCount languages(first:10, orderBy:{field:SIZE,direction:DESC}){ edges{ size node{ name color } } } }
    }
    pinnedItems(first:6, types:REPOSITORY){
      nodes{ ... on Repository { name description url stargazerCount forkCount primaryLanguage{ name color } } }
    }
    contributionsCollection{
      contributionCalendar{ totalContributions weeks{ contributionDays{ date contributionCount contributionLevel } } }
    }
  }
}`;

function longestStreak(days: { count: number }[]) {
  let best = 0, cur = 0;
  for (const d of days) {
    cur = d.count > 0 ? cur + 1 : 0;
    best = Math.max(best, cur);
  }
  return best;
}

async function viaGraphQL(login: string, token: string): Promise<GithubStats> {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query: QUERY, variables: { login } }),
    next: { revalidate: REVALIDATE },
  });
  const json = await res.json();
  const u = json?.data?.user;
  if (!u) throw new Error("GitHub GraphQL: user not found");

  const langMap = new Map<string, { color: string; size: number }>();
  let stars = 0;
  for (const r of u.repositories.nodes) {
    stars += r.stargazerCount;
    for (const e of r.languages.edges) {
      const prev = langMap.get(e.node.name);
      langMap.set(e.node.name, { color: e.node.color ?? "#888", size: (prev?.size ?? 0) + e.size });
    }
  }
  const weeks = u.contributionsCollection.contributionCalendar.weeks.map(
    (w: { contributionDays: { date: string; contributionCount: number; contributionLevel: string }[] }) =>
      w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount, level: LEVEL[d.contributionLevel] ?? 0 })),
  );

  return {
    login: u.login,
    repos: u.repositories.totalCount,
    stars,
    followers: u.followers.totalCount,
    languages: [...langMap.entries()].map(([name, v]) => ({ name, ...v })).sort((a, b) => b.size - a.size).slice(0, 6),
    pinned: u.pinnedItems.nodes.map((p: { name: string; description: string | null; url: string; stargazerCount: number; forkCount: number; primaryLanguage: { name: string; color: string } | null }) => ({
      name: p.name,
      description: p.description,
      url: p.url,
      stars: p.stargazerCount,
      forks: p.forkCount,
      language: p.primaryLanguage?.name ?? null,
      color: p.primaryLanguage?.color ?? null,
    })),
    calendar: {
      total: u.contributionsCollection.contributionCalendar.totalContributions,
      weeks,
      longestStreak: longestStreak(weeks.flat()),
    },
  };
}

/** Fallback without a token: REST API (no contribution calendar). */
async function viaREST(login: string): Promise<GithubStats> {
  const opts = { next: { revalidate: REVALIDATE } };
  const [uRes, rRes] = await Promise.all([
    fetch(`https://api.github.com/users/${login}`, opts),
    fetch(`https://api.github.com/users/${login}/repos?per_page=100&sort=updated`, opts),
  ]);
  if (!uRes.ok) throw new Error("GitHub REST: user not found");
  const u = await uRes.json();
  const repos: { name: string; description: string | null; html_url: string; stargazers_count: number; forks_count: number; language: string | null; fork: boolean }[] =
    rRes.ok ? await rRes.json() : [];
  const own = repos.filter((r) => !r.fork);
  const counts = new Map<string, number>();
  own.forEach((r) => r.language && counts.set(r.language, (counts.get(r.language) ?? 0) + 1));
  return {
    login: u.login,
    repos: u.public_repos,
    stars: own.reduce((s, r) => s + r.stargazers_count, 0),
    followers: u.followers,
    languages: [...counts.entries()].map(([name, size]) => ({ name, size, color: "" })).sort((a, b) => b.size - a.size).slice(0, 6),
    pinned: [...own]
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 4)
      .map((r) => ({ name: r.name, description: r.description, url: r.html_url, stars: r.stargazers_count, forks: r.forks_count, language: r.language, color: null })),
    calendar: null,
  };
}

export async function getGithubStats(login: string): Promise<GithubStats | null> {
  try {
    const token = process.env.GITHUB_TOKEN;
    return token ? await viaGraphQL(login, token) : await viaREST(login);
  } catch (e) {
    console.error(e);
    return null;
  }
}
