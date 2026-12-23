import Link from 'next/link';
import JoinButton from './JoinButton';
import { website } from '@/lib/directory';
import type { Listing } from '@/lib/stats';

export default function GroupCard({ group }: { group: Listing }) {
  const url = website(group.contact);
  return (
    <article className="min-w-0 flex flex-col bg-white rounded-xl border border-stone-200 hover:border-emerald-400 hover:shadow-md transition-all overflow-hidden">
      <div className="p-5 flex-1 wrap-anywhere">
        <div className="flex flex-wrap gap-2 mb-3 text-xs font-medium">
          <span className="rounded-full px-2.5 py-1 bg-emerald-50 text-emerald-800">{group.sport}</span>
          {group.isVenue && <span className="rounded-full px-2.5 py-1 bg-stone-100 text-stone-700">Venue</span>}
        </div>
        <h3 className="text-lg font-semibold text-stone-900 mb-2">
          <Link href={`/groups/${group.id}`} prefetch={false} className="hover:underline">{group.name}</Link>
        </h3>
        <p className="text-sm text-stone-600">{group.venue}, {group.borough}</p>
        <p className="text-sm text-stone-600 mt-1">{group.level}</p>
        <p className="text-sm text-stone-700 mt-3 line-clamp-3">{group.description}</p>
      </div>
      <div className="flex flex-wrap items-center p-3 gap-2 border-t border-stone-100">
        <Link href={`/groups/${group.id}`} prefetch={false}
          aria-label={`View details for ${group.name}`}
          className="flex-1 inline-flex items-center justify-center min-h-11 px-3 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm whitespace-nowrap">
          View details
        </Link>
        {url && (
          <JoinButton contact={url} label="Website" name={group.name} />
        )}
      </div>
    </article>
  );
}
