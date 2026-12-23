'use client';

import { useState } from 'react';
import { countKey } from '@/lib/listing-counts';

type Option = { label: string; value: string };
type Props = { sports: Option[]; boroughs: Option[]; counts: Record<string, number> };

export default function HomeSearchFilters({ sports, boroughs, counts }: Props) {
  const [sport, setSport] = useState('');
  const [borough, setBorough] = useState('');
  const count = counts[countKey(sport, borough)] ?? 0;
  return (
    <form action="/browse" role="search" aria-label="Find groups by sport and borough" className="space-y-3">
      <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-3">
        <label className="block text-xs font-semibold text-stone-700">
          Sport
          <select name="sport" value={sport} onChange={e => setSport(e.target.value)}
            className="block mt-1 w-full min-w-0 min-h-12 bg-stone-50 rounded-xl border border-stone-300 px-3 text-base text-stone-900 focus-visible:outline-2 focus-visible:outline-emerald-700">
            <option value="">Any sport</option>
            {sports.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </label>
        <label className="block text-xs font-semibold text-stone-700">
          Borough
          <select name="borough" value={borough} onChange={e => setBorough(e.target.value)}
            className="block mt-1 w-full min-w-0 min-h-12 bg-stone-50 rounded-xl border border-stone-300 px-3 text-base text-stone-900 focus-visible:outline-2 focus-visible:outline-emerald-700">
            <option value="">All London</option>
            {boroughs.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </label>
      </div>
      <button type="submit" className="min-h-12 rounded-xl px-4 py-3 w-full flex items-center justify-between gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800">
        <span>{count ? `Show ${count} ${count === 1 ? 'listing' : 'listings'}` : 'Find other options'}</span>
        <span aria-hidden="true">→</span>
      </button>
      <p className="text-xs text-stone-600" aria-live="polite">{count ? `${count} ${count === 1 ? 'listing' : 'listings'} in this selection` : 'No listings here yet. Search for alternatives.'}</p>
    </form>
  );
}
