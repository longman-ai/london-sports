import Link from 'next/link';
import { sportLocations } from '@/lib/directory';
import { getDirectory } from '@/lib/stats';
import { listingCounts } from '@/lib/listing-counts';
import { SPORTS } from '@/data/sports';
import { BOROUGHS } from '@/data/boroughs';
import { toDbBoroughName } from '@/lib/utils';
import HomeSearchFilters from './HomeSearchFilters';

const examples = [
  { sport: 'Football', borough: 'Hackney' },
  { sport: 'Running', borough: 'Islington' },
  { sport: 'Tennis', borough: 'Camden' },
  { sport: 'Padel', borough: 'Westminster' },
];

export default async function HomeSearch() {
  const directory = await getDirectory();
  const sports = SPORTS.map(s => ({ label: s.displayName, value: s.displayName }));
  const boroughs = BOROUGHS.map(b => ({ label: b.displayName, value: toDbBoroughName(b.displayName) }))
    .sort((a,b) => a.label.localeCompare(b.label, 'en-GB'));
  return (
    <div className="text-left">
      <div className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 shadow-sm">
        <p className="font-bold text-stone-900 text-sm mb-3">Find your next session</p>
        <HomeSearchFilters sports={sports} boroughs={boroughs} counts={listingCounts(directory)} />
        <div className="mt-4 pt-4 border-t border-stone-200">
          <form action="/browse" role="search" aria-label="Search by name or phrase" className="flex gap-2">
            <div className="flex-1 min-w-0">
              <label className="sr-only" htmlFor="home-query">Search by sport, area or name</label>
              <input type="search" id="home-query" name="search"
                placeholder="e.g. Football in Hackney"
                className="block w-full min-h-11 rounded-xl px-3 bg-white border border-stone-300 text-base text-stone-900 focus-visible:outline-2 focus-visible:outline-emerald-700" />
            </div>
            <button type="submit" className="min-h-11 shrink-0 rounded-xl px-3 text-sm font-semibold border border-emerald-700 text-emerald-800 hover:bg-emerald-50">Search</button>
          </form>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 mt-4" aria-label="Popular searches">
        {examples.map(({sport, borough}) => {
          const places = sportLocations(directory, sport);
          const choice = places.find(p => p.borough === borough) ?? places[0];
          if (!choice) return null;
          return (
            <Link key={sport} href={`/browse?${new URLSearchParams({ sport, borough: choice.borough })}`}
              className="inline-flex min-h-11 items-center rounded-full border border-emerald-900/20 px-3 text-xs font-medium text-emerald-900 bg-white/80 hover:bg-emerald-100">
              {sport} in {choice.label} <span className="ml-1 text-emerald-700">({choice.count})</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
