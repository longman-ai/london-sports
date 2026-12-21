import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import GroupCard from '@/components/GroupCard';
import BoroughLinks from '@/components/BoroughLinks';
import { filterGroups, resolveSearch, sportLocations, type BrowseParams } from '@/lib/directory';
import { getDirectory } from '@/lib/stats';
import { SPORTS } from '@/data/sports';
import { BOROUGHS } from '@/data/boroughs';
import { toDbBoroughName } from '@/lib/utils';

type Props = { searchParams: Promise<BrowseParams> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { sport, borough, search, nearMe } = resolveSearch(await searchParams);
  const directory = await getDirectory();
  const knownSport = SPORTS.find(s => s.displayName === sport);
  const local = sportLocations(directory, sport).find(p => p.borough === borough);
  const title = knownSport && !search
    ? `${sport} in ${local?.label ?? 'London'} | London Sports Community`
    : 'Browse Sports Groups | London Sports Community';
  const description = knownSport && !search
    ? `Explore ${sport.toLowerCase()} groups and venues in ${local?.label ?? 'London'}. Find local organisers and see how to join.`
    : 'Find sports groups and venues in London by sport, borough or club name. Free to browse, no sign-up needed.';
  const indexable = !search && !nearMe && !borough &&
    (!sport || (knownSport && directory.some(g => g.sport === sport)));
  return {
    title, description, openGraph: { title, description },
    ...(indexable
      ? { alternates: { canonical: sport ? `/browse?sport=${encodeURIComponent(sport)}` : '/browse' } }
      : local && !search
        ? { alternates: { canonical: local.href } }
        : { robots: { index: false, follow: true } }),
  };
}

export default async function BrowsePage({ searchParams }: Props) {
  const filters = resolveSearch(await searchParams);
  const { sport, borough, search, nearMe } = filters;
  const directory = await getDirectory();
  const groups = filterGroups(directory, filters);
  const allSports = [...new Set([...SPORTS.map(s => s.displayName), ...directory.map(g => g.sport), sport].filter(Boolean))].sort();
  const allBoroughs = [...new Set([...BOROUGHS.map(b => toDbBoroughName(b.displayName)), ...directory.map(g => g.borough), borough].filter(Boolean))].sort();
  const hasFilters = sport || borough || search || nearMe;
  const acrossLondon = directory.filter(g => g.sport === sport).length;
  const selectStyle = 'min-w-0 w-full h-12 rounded-lg bg-white text-stone-900 px-3 text-base focus:ring-2 focus:ring-emerald-400';

  return (
    <div className="min-h-screen bg-stone-50">
      <Header />
      <main>
        <section className="bg-stone-900 text-white px-5 py-7 md:py-12">
          <h1 className="text-2xl sm:text-4xl font-bold text-center mb-5">
            {sport && !search ? `${sport} in ${borough || 'London'}` : 'Browse sports groups'}
          </h1>
          <form action="/browse" role="search" key={JSON.stringify(filters)}
            className="mx-auto max-w-5xl grid grid-cols-2 gap-3 md:grid-cols-[2fr_1fr_1.3fr_auto]">
            <input type="search" name="search" aria-label="Sport, borough or group name"
              defaultValue={search} placeholder="Sport, borough or group name"
              className={`${selectStyle} col-span-2 md:col-span-1`} />
            <select name="sport" aria-label="Sport" defaultValue={sport} className={selectStyle}>
              <option value="">All sports</option>
              {allSports.map(name => <option key={name} value={name}>{name}</option>)}
            </select>
            <select name="borough" aria-label="Borough" defaultValue={borough} className={selectStyle}>
              <option value="">All boroughs</option>
              {allBoroughs.map(name => <option key={name} value={name}>{name}</option>)}
            </select>
            <button type="submit" className="col-span-2 md:col-span-1 px-6 h-12 rounded-lg bg-emerald-700 hover:bg-emerald-800 font-semibold">
              Search
            </button>
          </form>
          {nearMe && <p className="text-center mt-4 text-emerald-100">Choose your borough above to narrow down these London results.</p>}
        </section>

        <section className="max-w-6xl mx-auto px-5 sm:px-8 py-6 md:py-9">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <h2 className="text-sm text-stone-700">
              <strong>{groups.length}</strong> {groups.length === 1 ? 'group' : 'groups'} found
              {sport && <span> · {sport}</span>}{borough && <span> · {borough}</span>}
            </h2>
            {hasFilters && <Link href="/browse" className="inline-flex items-center text-sm font-semibold text-emerald-800 underline underline-offset-4">Clear filters</Link>}
          </div>

          {groups.length ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {groups.map(group => <GroupCard key={group.id} group={group} />)}
            </div>
          ) : (
            <div className="rounded-xl bg-white border border-stone-200 p-6 text-center">
              <p className="font-semibold text-stone-900">No listings match these filters yet.</p>
              {acrossLondon ? (
                <Link href={`/browse?sport=${encodeURIComponent(sport)}`}
                  className="inline-flex items-center mt-3 text-emerald-800 font-semibold underline underline-offset-4">
                  Explore {sport.toLowerCase()} across London ({acrossLondon})
                </Link>
              ) : <p className="text-stone-600 mt-2">Try a different name or clear the filters to see every group.</p>}
            </div>
          )}
          {sport && !search && <BoroughLinks sport={sport} current={borough} />}
          <div className="mt-10 rounded-xl p-6 text-center bg-emerald-50">
            <h2 className="text-lg text-stone-900 font-semibold">Know a group that’s missing?</h2>
            <Link href="/submit" className="mt-2 inline-flex items-center text-emerald-800 font-semibold underline underline-offset-4">Add a group for free</Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
