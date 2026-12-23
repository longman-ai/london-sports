import { BOROUGHS } from '@/data/boroughs';
import { SPORTS } from '@/data/sports';
import { toDbBoroughName } from './utils';

export type BrowseParams = {
  sport?: string | string[];
  borough?: string | string[];
  search?: string | string[];
};

const first = (value?: string | string[]) =>
  (Array.isArray(value) ? value[0] : value)?.trim() ?? '';

const normalise = (value: string) =>
  value.toLowerCase().replace(/&/g, ' and ').replace(/[\s-]+/g, ' ').trim();

const sports = new Map(SPORTS.map(s => [normalise(s.displayName), s.displayName]));
const boroughs = new Map(BOROUGHS.flatMap(b =>
  [b.displayName, b.id].map(name => [normalise(name), toDbBoroughName(b.displayName)] as const)
));

export function resolveSearch(params: BrowseParams) {
  const inputSport = first(params.sport);
  const inputBorough = first(params.borough);
  const search = first(params.search);
  const sport = sports.get(normalise(inputSport)) ?? inputSport;
  const borough = boroughs.get(normalise(inputBorough)) ?? inputBorough;
  const query = normalise(search);

  // Only consume complete phrases. A name like "Hackney Wick FC" stays intact.
  if (boroughs.has(query)) {
    return { sport, borough: boroughs.get(query)!, search: '', nearMe: false };
  }
  if (query === 'near me') return { sport, borough, search: '', nearMe: !borough };

  for (const [term, displayName] of sports) {
    if (query === term || query === term + ' in london' || query === term + ' near me') {
      return { sport: displayName, borough, search: '', nearMe: !borough && query.endsWith(' near me') };
    }
    if (query.startsWith(term + ' ')) {
      const location = boroughs.get(query.slice(term.length + 1).replace(/^in /, ''));
      if (location) return { sport: displayName, borough: location, search: '', nearMe: false };
    }
  }
  return { sport, borough, search, nearMe: false };
}

interface Location {
  sport: string;
  borough: string;
}

export function directoryRows<T extends Location & { name: string }>(newestFirst: T[]) {
  const seen = new Set<string>();
  return newestFirst.flatMap(row => {
    const sport = sports.get(normalise(row.sport)) ?? row.sport.trim();
    const borough = boroughs.get(normalise(row.borough)) ?? row.borough.trim();
    const key = JSON.stringify([sport, borough, row.name.trim().toLowerCase()]);
    if (seen.has(key)) return [];
    seen.add(key);
    return [{ ...row, sport, borough }];
  });
}

export function filterGroups<T extends Location & { name: string; description: string; venue: string }>(
  rows: T[], { sport, borough, search = '' }: Partial<Location> & { search?: string }
) {
  const term = search.toLowerCase();
  return rows.filter(row =>
    (!sport || row.sport === sport) && (!borough || row.borough === borough) &&
    (!term || [row.name, row.description, row.venue].some(text => text.toLowerCase().includes(term)))
  );
}

// Shared by the borough switcher, suggested alternatives and sitemap.
export function sportLocations(rows: Location[], sport: string) {
  const counts = new Map<string, number>();
  for (const row of rows) {
    if (row.sport === sport) counts.set(row.borough, (counts.get(row.borough) ?? 0) + 1);
  }
  const category = SPORTS.find(s => s.displayName === sport);
  if (!category) return [];
  return BOROUGHS.flatMap(b => {
    const borough = toDbBoroughName(b.displayName);
    const count = counts.get(borough);
    if (!count) return [];
    return [{ borough, label: b.displayName, count, href: `/${category.id}-${b.id}` }];
  }).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, 'en'));
}

export function website(contact: string) {
  if (!/^https?:\/\//i.test(contact.trim())) return null;
  try {
    const url = new URL(contact);
    return url.username || url.password ? null : url.href;
  } catch {
    return null;
  }
}
