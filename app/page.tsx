import SportSelector from '@/components/SportSelector';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import HomeSearch from '@/components/HomeSearch';
import Link from 'next/link';
import Image from 'next/image';
import GroupCard from '@/components/GroupCard';
import { SPORTS } from '@/data/sports';
import { BOROUGHS } from '@/data/boroughs';
import { getSiteStats, getDirectory } from '@/lib/stats';
import { toDbBoroughName } from '@/lib/utils';

export const metadata = { alternates: { canonical: '/' } };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'London Sports Community',
  url: 'https://londonsportscommunity.co.uk',
  description: 'Find local sports groups across London. Football, running, tennis, padel, and more across all 33 boroughs.',
  potentialAction: {
    '@type': 'SearchAction',
    target: 'https://londonsportscommunity.co.uk/browse?search={search_term_string}',
    'query-input': 'required name=search_term_string',
  },
};

export default async function Home() {
  const stats = await getSiteStats();
  const featuredGroups = [...await getDirectory()]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 6);

  const totalGroups = stats.totalGroups;
  const totalSports = SPORTS.length;
  const coveredBoroughs = Object.keys(stats.boroughCounts).length;

  const topBoroughs = BOROUGHS.map((b) => ({
    name: b.name,
    displayName: b.displayName,
    count: stats.boroughCounts[toDbBoroughName(b.displayName)] || 0,
    zone: b.zone,
  }))
    .filter((b) => b.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  return (
    <div className="min-h-screen bg-stone-50 overflow-x-hidden w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header transparent />

      <main className="w-full flex flex-col items-center">
        {/* Hero: lead with the user's next action. Existing brand photography is illustrative. */}
        <section className="w-full bg-[#eaf4ed] border-b border-emerald-100">
          <div className="max-w-6xl mx-auto px-4 min-[375px]:px-5 sm:px-8 pt-6 pb-8 md:py-12">
            <div className="grid lg:grid-cols-[1.06fr_0.94fr] gap-6 lg:gap-12 items-center">
              <div className="min-w-0">
                <p className="inline-flex items-center gap-2 mb-3 text-xs font-bold tracking-wider uppercase text-emerald-900">
                  <span className="size-2 rounded-full bg-emerald-700" aria-hidden="true" /> London's community sports directory
                </p>
                <h1 className="text-[2.1rem] min-[375px]:text-[2.4rem] sm:text-5xl lg:text-[3.8rem] leading-[1.05] tracking-[-0.045em] font-extrabold text-stone-950">
                  Find your sport.<br className="hidden sm:block"/> <span className="text-emerald-800">Find your people.</span>
                </h1>
                <p className="text-stone-700 text-sm sm:text-base max-w-xl leading-relaxed mt-4 mb-5">
                  Discover local sports groups, casual games and venues in London. Search by sport or borough, see who can play and contact organisers directly.
                </p>
                <HomeSearch />
                <p className="mt-4 flex flex-wrap items-center text-xs sm:text-sm font-medium text-emerald-950 gap-x-2 gap-y-1">
                  <span>Free to browse</span><span aria-hidden="true">·</span>
                  <span>No account needed</span><span aria-hidden="true">·</span>
                  <span>{totalGroups} listings in {coveredBoroughs} areas</span>
                </p>
              </div>
              <figure className="relative min-w-0 rounded-[1.5rem] overflow-hidden min-h-56 sm:min-h-72 lg:min-h-[520px] shadow-sm">
                <Image src="/images/sports/football.png" fill sizes="(max-width: 1024px) 94vw, 46vw" alt="" className="object-cover object-[50%_48%]" preload />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/0 to-black/0"/>
                <div className="absolute bottom-0 left-0 w-full p-5 sm:p-7 flex items-end gap-4">
                  <figcaption className="text-white drop-shadow-sm">
                    <p className="text-xs font-semibold uppercase tracking-widest text-emerald-200">Get out. Get active.</p>
                    <p className="mt-1 text-xl sm:text-2xl font-bold leading-snug">London is better<br />played together.</p>
                  </figcaption>
                  <div aria-hidden="true" className="relative hidden sm:block ml-auto shrink-0 w-24 h-24 lg:w-28 lg:h-28 rounded-2xl overflow-hidden border-2 border-white shadow-lg">
                    <Image src="/images/sports/running.png" alt="" fill sizes="112px" className="object-cover" />
                  </div>
                </div>
              </figure>
            </div>
          </div>
        </section>

        {/* Sports Grid */}
        <section className="pt-8 pb-10 md:py-12 w-full flex justify-center">
          <div className="w-full max-w-6xl px-5 sm:px-8">
            <div className="text-left mb-5 md:mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-stone-900 mb-2">
                Choose a sport
              </h2>
              <p className="text-stone-500">
                Explore {totalSports} sports across London. Start with the most popular choices.
              </p>
            </div>
            <SportSelector sportCounts={stats.sportCounts} />
          </div>
        </section>

        {/* Popular Boroughs */}
        <section className="py-10 md:py-14 bg-white border-y border-stone-200 w-full flex justify-center">
          <div className="w-full max-w-6xl px-5 sm:px-8">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-bold text-stone-900 mb-2">
                Browse by borough
              </h2>
              <p className="text-stone-500">
                Boroughs with the most groups and venues
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {topBoroughs.map((borough) => (
                <Link
                  key={borough.name}
                  href={`/browse?borough=${encodeURIComponent(toDbBoroughName(borough.displayName))}`}
                  className="group bg-stone-50 rounded-xl border border-stone-200 p-5 hover:border-emerald-400 hover:bg-emerald-50/50 card-hover text-center transition-all"
                >
                  <p className="text-sm font-semibold text-stone-900 group-hover:text-emerald-700 transition-colors">
                    {borough.displayName}
                  </p>
                  <p className="text-xs text-stone-600 mt-1">
                    {borough.count} {borough.count === 1 ? 'group' : 'groups'} · {borough.zone}
                  </p>
                </Link>
              ))}
            </div>
            <div className="text-center mt-6">
              <Link href="/browse" className="text-sm font-semibold text-emerald-600 hover:text-emerald-700 transition-colors">
                Browse all boroughs →
              </Link>
            </div>
          </div>
        </section>

        {/* Recently Listed */}
        <section className="py-10 md:py-16 w-full flex justify-center">
          <div className="w-full max-w-6xl px-5 sm:px-8">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-bold text-stone-900 mb-2">
                Recently listed
              </h2>
              <p className="text-stone-500">
                New groups and venues added recently
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {featuredGroups.map((group) => (
                <GroupCard key={group.id} group={group} />
              ))}
            </div>
            <div className="text-center mt-8">
              <Link href="/browse" className="text-sm font-semibold text-emerald-600 hover:text-emerald-700 transition-colors">
                View all {totalGroups} groups →
              </Link>
            </div>
          </div>
        </section>

        {/* How it Works */}
        <section className="py-16 md:py-20 bg-stone-900 text-white w-full flex justify-center">
          <div className="w-full max-w-6xl px-5 sm:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-2">
                How it works
              </h2>
              <p className="text-stone-400">Three steps, no sign-up required</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { step: '01', title: 'Search or browse', desc: 'Type a sport, pick a borough or look up a group by name.', icon: '🔍' },
                { step: '02', title: 'Find your group', desc: 'Every listing has location, skill level, and direct contact info.', icon: '📍' },
                { step: '03', title: 'Get playing', desc: 'Contact the organiser directly and check the next available session.', icon: '🤝' },
              ].map((item) => (
                <div key={item.step} className="bg-stone-800/50 rounded-xl p-6 border border-stone-700/50">
                  <div className="text-3xl mb-4">{item.icon}</div>
                  <div className="text-emerald-400 text-xs font-bold mb-1.5 tracking-wider">STEP {item.step}</div>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-stone-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Latest from the Blog */}
        <section className="py-16 md:py-20 bg-stone-50 w-full flex justify-center">
          <div className="w-full max-w-6xl px-5 sm:px-8">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-bold text-stone-900 mb-2">
                Latest from the blog
              </h2>
              <p className="text-stone-500">
                Guides, tips, and the latest on London&apos;s sports scene
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: 'Best Padel Courts in London — 2026 Guide', slug: 'best-padel-courts-london', tag: 'Padel' },
                { title: 'Best Running Clubs in London for Beginners', slug: 'best-running-clubs-london-beginners', tag: 'Running' },
                { title: 'How to Find Local Sports Groups in Your Borough', slug: 'find-local-sports-groups-london-borough', tag: 'Guide' },
              ].map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="bg-white rounded-xl border border-stone-200 p-6 hover:border-emerald-300 hover:shadow-md transition-all group"
                >
                  <span className="inline-block text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 mb-3">
                    {post.tag}
                  </span>
                  <h3 className="font-semibold text-stone-900 group-hover:text-emerald-700 transition-colors">
                    {post.title}
                  </h3>
                </Link>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link href="/blog" className="text-sm font-semibold text-emerald-600 hover:text-emerald-700 transition-colors">
                Read all articles →
              </Link>
            </div>
          </div>
        </section>

        {/* CTA for group owners */}
        <section className="py-16 md:py-20 w-full flex justify-center">
          <div className="w-full max-w-3xl px-5 sm:px-8 text-center">
            <div className="bg-emerald-600 rounded-2xl p-8 md:p-12">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                Run a sports group in London?
              </h2>
              <p className="text-emerald-100 mb-6 max-w-md mx-auto">
                Get your group discovered by hundreds of Londoners looking to play. Listing is free and takes 2 minutes.
              </p>
              <Link
                href="/submit"
                className="inline-flex items-center gap-2 px-7 py-4 text-emerald-700 bg-white rounded-xl font-semibold text-lg hover:bg-emerald-50 transition-colors shadow-lg"
              >
                List Your Group Now — Free
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
