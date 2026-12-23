import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { cache } from 'react';
import { parseSlug, toDbBoroughName } from '@/lib/utils';
import { getSportByName } from '@/data/sports';
import { getBoroughByName } from '@/data/boroughs';
import { getSportContent } from '@/data/content';
import { getDirectory } from '@/lib/stats';
import { filterGroups } from '@/lib/directory';
import VenueList from '@/components/VenueList';
import BoroughLinks from '@/components/BoroughLinks';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

type PageProps = { params: Promise<{ 'sport-borough': string }> };

// Render valid combinations on request: an empty static-parameter list
// returned 404 on the hosted Vercel preview. The directory has its own cache.
export const dynamic = "force-dynamic";

const getLocalPage = cache(async (slug: string) => {
  const parsed = parseSlug(slug);
  if (!parsed) notFound();
  const sport = getSportByName(parsed.sport);
  const borough = getBoroughByName(parsed.borough);
  if (!sport || !borough) notFound();

  const location = toDbBoroughName(borough.displayName);
  const groups = filterGroups(await getDirectory(), { sport: sport.displayName, borough: location });
  const title = `${sport.displayName} in ${borough.displayName}`;
  const description = groups.length
    ? `Explore ${groups.length} ${sport.name} ${groups.length === 1 ? 'listing' : 'listings'} in ${borough.displayName}, London. Find venues and contact organisers directly.`
    : `Find ${sport.name} in other London boroughs or add a group in ${borough.displayName}.`;
  return { sport, location, groups, title, description, url: `https://londonsportscommunity.co.uk/${slug}` };
});

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const local = await getLocalPage((await params)['sport-borough']);
  const title = `${local.title} | London Sports Community`;
  const { description, url } = local;
  return {
    title, description,
    openGraph: { title, description, type: 'website', url },
    twitter: { card: 'summary', title, description },
    alternates: { canonical: url },
    ...(!local.groups.length && { robots: { index: false, follow: true } }),
  };
}

export default async function SportBoroughPage({ params }: PageProps) {
  const { sport, location, groups, title, description, url } = await getLocalPage((await params)['sport-borough']);
  const content = getSportContent(sport.id);
  // Match the order of the groups and venues sections below.
  const listings = [...groups].sort((a, b) => Number(a.isVenue) - Number(b.isVenue));
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title, description, url,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: listings.length,
      itemListElement: listings.map((group, i) => ({
        '@type': 'ListItem', position: i + 1, name: group.name,
        url: `https://londonsportscommunity.co.uk/groups/${group.id}`,
      })),
    },
  };

  return (
    <div className="min-h-screen bg-stone-50">
      {listings.length > 0 && (
        <script type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      )}
      <Header />
      <main className="max-w-6xl mx-auto px-5 sm:px-8 py-8 md:py-12">
        <Link href={`/browse?sport=${encodeURIComponent(sport.displayName)}`}
          className="inline-flex items-center text-sm font-semibold text-emerald-800 hover:underline">
          ← All {sport.name} in London
        </Link>
        <div className="mt-3 mb-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-stone-900 mb-3">{title}</h1>
          <p className="text-stone-600">{content.tagline}</p>
          <p className="mt-3 text-emerald-800 font-medium text-sm">
            {groups.length} {groups.length === 1 ? 'listing' : 'listings'}
          </p>
        </div>
        {groups.length ? <VenueList groups={groups} /> : (
          <div className="bg-white border border-stone-200 rounded-xl p-6 text-center">
            <p className="text-stone-700">We haven’t listed any {sport.name} groups or venues in this borough yet.</p>
            <Link href="/submit" className="mt-3 inline-flex items-center font-semibold text-emerald-800 underline underline-offset-4">
              Add a local group
            </Link>
          </div>
        )}
        <BoroughLinks sport={sport.displayName} current={location} />
        <details className="mt-10 bg-white border border-stone-200 rounded-xl p-5">
          <summary className="font-semibold text-stone-900 cursor-pointer">{content.aboutTitle}</summary>
          <p className="text-sm text-stone-600 mt-3 leading-relaxed">{content.aboutText}</p>
        </details>
      </main>
      <Footer />
    </div>
  );
}
