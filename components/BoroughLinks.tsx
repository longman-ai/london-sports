import Link from 'next/link';
import { sportLocations } from '@/lib/directory';
import { getDirectory } from '@/lib/stats';

export default async function BoroughLinks({ sport, current }: { sport: string; current?: string }) {
  const locations = sportLocations(await getDirectory(), sport)
    .filter(place => place.borough !== current);
  if (!locations.length) return null;

  return (
    <nav aria-label={`${sport} by borough`} className="mt-8 text-center">
      <h2 className="mb-4 text-lg font-semibold text-stone-900">
        {sport} {current ? 'in other boroughs' : 'by borough'}
      </h2>
      <div className="flex flex-wrap justify-center gap-2">
        {locations.map(place => (
          <Link key={place.href} href={place.href} prefetch={false}
            className="inline-flex items-center gap-2 border border-stone-200 bg-white hover:border-emerald-500 rounded-xl px-3 py-2 text-sm text-stone-800">
            {place.label}
            <span className="font-semibold text-emerald-700">{place.count}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
