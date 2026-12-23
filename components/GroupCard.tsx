import Link from 'next/link';
import JoinButton from './JoinButton';
import { website } from '@/lib/directory';
import { listingFacts } from '@/lib/listing-facts';
import ListingPracticalDetails from './ListingPracticalDetails';
import type { Listing } from '@/lib/stats';

export default function GroupCard({ group }: { group: Listing }) {
  const url = website(group.contact);
  const facts = listingFacts(group);
  return (
    <article className="min-w-0 flex flex-col bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm hover:border-emerald-400 hover:shadow-md transition-[border-color,box-shadow]">
      <div className="p-4 sm:p-5 flex-1 wrap-anywhere">
        <div className="flex flex-wrap items-center gap-2 mb-3 text-xs font-semibold">
          <span className="rounded-full px-2.5 py-1 bg-emerald-50 text-emerald-800">{group.sport}</span>
          <span className="rounded-full px-2.5 py-1 bg-stone-100 text-stone-700">{facts.format || (group.isVenue ? 'Venue' : 'Group')}</span>
        </div>
        <h3 className="text-lg leading-snug font-bold text-stone-900 mb-2">
          <Link href={`/groups/${group.id}`} prefetch={false} className="hover:underline focus-visible:outline-2 focus-visible:outline-emerald-700">{group.name}</Link>
        </h3>
        <p className="text-sm leading-relaxed text-stone-600 flex gap-2">
          <svg className="size-4 shrink-0 mt-0.5 text-emerald-800" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>
          <span>{group.venue}, {group.borough}</span>
        </p>
        <span className="inline-block mt-2 text-xs font-semibold text-emerald-900 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-lg">{group.level}</span>
        <p className="text-sm text-stone-700 mt-3 line-clamp-3 leading-relaxed">{group.description}</p>
        <div className="mt-4 pt-3.5 border-t border-stone-200">
          <ListingPracticalDetails facts={facts} compact />
        </div>
      </div>
      <div className="flex flex-wrap items-stretch p-3 gap-2 border-t border-stone-100 bg-stone-50/70">
        <Link href={`/groups/${group.id}`} prefetch={false}
          aria-label={`View details for ${group.name}`}
          className="flex-1 inline-flex items-center justify-center min-h-11 px-3 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm whitespace-nowrap">
          View details
        </Link>
        {url && <JoinButton contact={url} label={group.isVenue ? 'Check availability' : 'Organiser'} name={group.name} listing={{groupId:group.id,sport:group.sport,borough:group.borough}} placement="card" />}
      </div>
    </article>
  );
}
