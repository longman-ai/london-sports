import type { Listing } from '@/lib/stats';
import GroupCard from './GroupCard';

interface VenueListProps {
  groups: Listing[];
}

export default function VenueList({ groups }: VenueListProps) {
  const activeGroups = groups.filter(g => !g.isVenue);
  const venues = groups.filter(g => g.isVenue);

  return (
    <div className="space-y-10">
      {activeGroups.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-stone-900 mb-4">Groups</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeGroups.map((group) => (
              <GroupCard key={group.id} group={group} />
            ))}
          </div>
        </div>
      )}

      {venues.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-stone-900 mb-4">Venues</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {venues.map((group) => (
              <GroupCard key={group.id} group={group} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
