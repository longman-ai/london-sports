import { formatChecked, type ListingFacts } from '@/lib/listing-facts';

export default function ListingPracticalDetails({ facts, compact = false }: { facts: ListingFacts; compact?: boolean }) {
  const values = [
    { title: 'Usual times', value: facts.schedule },
    { title: 'Cost', value: facts.cost },
    { title: 'Nearby station', value: facts.station },
    { title: 'Joining alone', value: facts.solo },
  ];
  const hasFacts = values.some(item => item.value);
  return (
    <div>
      {facts.example && <p className="mb-2 text-xs font-semibold text-amber-900">Illustrative preview details only</p>}
      {(hasFacts || !compact) ? (
        <dl className={`grid gap-x-3 gap-y-3 grid-cols-2 ${compact ? 'text-xs' : 'sm:gap-5 text-sm'}`}>
          {values.map(item => (
            <div key={item.title} className="min-w-0">
              <dt className="text-stone-500 font-medium">{item.title}</dt>
              <dd className={`mt-0.5 wrap-anywhere ${item.value ? 'text-stone-900 font-semibold' : 'text-stone-500'}`}>
                {item.value || 'Not verified'}
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="text-xs text-stone-600">Session times, price, transport and solo entry: confirm with organiser.</p>
      )}
      {facts.checked && formatChecked(facts.checked) && (
        <p className="mt-3 text-xs font-medium text-emerald-800">
          <span aria-hidden="true">✓ </span>Details checked {formatChecked(facts.checked)}
        </p>
      )}
      {!compact && !facts.checked && !facts.example && <p className="mt-3 text-xs text-stone-600">Verification date not recorded.</p>}
      {hasFacts && !facts.example && (
        <p className="mt-3 text-xs text-stone-600">Check current times, price and spaces before travelling.{!compact && facts.source && <> <a href={facts.source} target="_blank" rel="noreferrer" className="text-emerald-800 underline">Organiser source</a>.</>}{!compact && facts.stationSource && <> <a href={facts.stationSource} target="_blank" rel="noreferrer" className="text-emerald-800 underline">Transport source</a>.</>}</p>
      )}
    </div>
  );
}
