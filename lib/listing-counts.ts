export type Selection = { sport: string; borough: string };
export const countKey = (sport: string, borough: string) => JSON.stringify([sport, borough]);

export function listingCounts(groups: Selection[]) {
  const counts: Record<string, number> = {};
  for (const {sport, borough} of groups) {
    for (const [s, b] of [['', ''], [sport, ''], ['', borough], [sport, borough]]) {
      const key = countKey(s, b);
      counts[key] = (counts[key] ?? 0) + 1;
    }
  }
  return counts;
}
