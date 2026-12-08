
export type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
export type Contributions = { username: string; total: number; days: Day[] } | null;

import { githubUser } from "./github-user";
export { githubUser };

/**
 * Last year of GitHub contributions, fetched at build time and refreshed once a day.
 * Uses the free github-contributions-api (no token needed). Returns null if it can't be reached.
 */
export async function getContributions(): Promise<Contributions> {
  if (!githubUser) return null;
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(githubUser)}?y=last`, {
      next: { revalidate: 60 * 60 * 24 },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      total?: Record<string, number>;
      contributions?: Day[];
    };
    const days = data.contributions ?? [];
    if (days.length === 0) return null;
    const total = data.total?.lastYear ?? days.reduce((n, d) => n + d.count, 0);
    return { username: githubUser, total, days };
  } catch {
    return null;
  }
}
