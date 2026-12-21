import Link from 'next/link';
import { sportLocations } from '@/lib/directory';
import { getDirectory } from '@/lib/stats';

const examples = [
  { sport: 'Football', borough: 'Hackney', icon: '⚽' },
  { sport: 'Running', borough: 'Islington', icon: '🏃' },
  { sport: 'Tennis', borough: 'Camden', icon: '🎾' },
  { sport: 'Padel', borough: 'Westminster', icon: '🎾' },
];

export default async function HomeSearch() {
  const directory = await getDirectory();
  return (
    <div className="w-full mx-auto">
      <form action="/browse" role="search" className="mb-4 mx-auto max-w-xl">
        <div className="flex items-center gap-2 bg-white rounded-xl shadow-lg shadow-stone-900/5 border border-stone-200 p-1.5 focus-within:ring-2 focus-within:ring-emerald-600">
          <svg aria-hidden="true" className="hidden sm:block ml-3 size-5 shrink-0 text-stone-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="search"
            name="search"
            aria-label="Sport, borough or group name"
            placeholder="Football in Hackney"
            className="flex-1 min-w-0 px-2 py-2 text-stone-900 placeholder-stone-500 focus:outline-none text-base"
          />
          <button type="submit" className="min-h-11 px-3 sm:px-6 py-2 rounded-lg bg-emerald-700 text-white font-semibold hover:bg-emerald-800 text-sm">
            Search
          </button>
        </div>
      </form>
      <div className="grid grid-cols-2 gap-2 max-w-sm mx-auto md:flex md:flex-wrap md:justify-center md:max-w-none">
        {examples.map(({ sport, borough, icon }) => {
          const locations = sportLocations(directory, sport);
          const choice = locations.find(place => place.borough === borough) ?? locations[0];
          if (!choice) return null;
          return (
            <Link
              key={sport}
              href={`/browse?${new URLSearchParams({ sport, borough: choice.borough })}`}
              className="inline-flex items-center justify-center gap-1 px-1 min-[375px]:px-2 py-2 bg-white border border-stone-200 rounded-full text-xs text-stone-700 hover:border-emerald-500 hover:text-emerald-800"
            >
              <span aria-hidden="true" className="hidden min-[375px]:inline">{icon}</span>{sport} in {choice.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
