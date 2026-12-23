'use client';
import {useEffect,useRef} from 'react';
import {useConversionTracking} from './ConversionAnalytics';
import type {ListingIdentity} from '@/lib/conversion-analytics';

export default function ListingViewEvent({groupId,sport,borough}:ListingIdentity) {
  const {allowed,record}=useConversionTracking();
  const sent=useRef<string|null>(null);
  useEffect(()=>{
    if(allowed && sent.current!==groupId && record('listing_view',{listing:{groupId,sport,borough}})) sent.current=groupId;
  },[allowed,record,groupId,sport,borough]);
  return null;
}
