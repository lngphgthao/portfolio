import { agentProject, projects, skills } from "@/content/profile";

/**
 * Thao's tools as points in space, one cluster per skill area. Tools come from profile.ts.
 * Positions are set by hand; no model produced them.
 */
type Vec = [x: number, y: number, z: number];

const centres: Record<string, Vec> = {
  "LLM agents": [-0.66, 0.5, 0.45],
  "Model training": [0.72, 0.52, 0.1],
  "Backend and deployment": [-0.72, -0.52, -0.1],
  Web: [0.6, -0.55, 0.42],
  "Everyday tools": [0.05, 0.02, -0.85],
};

const known = new Set(skills.flatMap((s) => s.items));
const extraWeb = [...new Set([...agentProject.tags, ...projects.flatMap((p) => p.tags)])].filter((t) => !known.has(t));

/** Spreads n points over a small sphere, top to bottom, so labels rarely land on one line. */
function around([x, y, z]: Vec, i: number, n: number, radius: number): Vec {
  const up = n === 1 ? 0 : 1 - (2 * i) / (n - 1);
  const ring = Math.sqrt(1 - up * up * 0.8);
  const turn = i * 2.4;
  return [x + Math.cos(turn) * ring * radius, y + up * radius, z + Math.sin(turn) * ring * radius];
}

export const groups = skills.map((s) => ({
  area: s.area,
  proof: s.proof,
  items: s.area === "Web" ? [...s.items, ...extraWeb] : s.items,
  at: centres[s.area],
}));

export const words = groups.flatMap((g, group) => g.items.map((name, i) => ({ name, group, at: around(g.at, i, g.items.length, 0.46) })));

/** Faint points that give the space its depth. Seeded, so every visit looks the same. */
export const dust: Vec[] = (() => {
  let seed = 27;
  const next = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const spread = () => (next() + next() + next() - 1.5) * 0.75;
  return groups.flatMap((g) => Array.from({ length: 70 }, () => g.at.map((v) => v + spread()) as Vec));
})();
