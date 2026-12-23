'use client';

import {useConversionTracking} from './ConversionAnalytics';
import type {ListingIdentity} from '@/lib/conversion-analytics';

interface JoinButtonProps {
  contact: string;
  label: string;
  name?: string;
  variant?: 'primary' | 'secondary' | 'hero';
  listing: ListingIdentity;
  placement: 'card' | 'detail_hero' | 'detail_join';
}

export default function JoinButton({ contact, label, name, variant = 'primary', listing, placement }: JoinButtonProps) {
  const {record}=useConversionTracking();
  const trackClick=()=>{record('organiser_click',{listing,placement})};
  const style=variant==='hero'?'px-5 py-2.5 text-white bg-emerald-600 rounded-xl font-semibold hover:bg-emerald-700 transition-colors flex items-center gap-2 min-h-11':
    `inline-flex gap-1.5 min-h-11 items-center justify-center text-sm font-medium px-3 py-2 rounded-lg transition-colors text-stone-800 ${variant==='primary'?'border border-stone-200 hover:bg-stone-50':'bg-white hover:bg-emerald-50'}`;
  return (
    <a href={contact} target="_blank" rel="noopener noreferrer"
      aria-label={`${label}${name ? ' for ' + name : ''} (opens in a new tab)`}
      onClick={trackClick} onAuxClick={event=>{if(event.button===1)trackClick()}}
      className={style}>
      {label}
      <svg aria-hidden="true" className="size-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17 17 7M7 7h10v10" />
      </svg>
    </a>
  );
}
