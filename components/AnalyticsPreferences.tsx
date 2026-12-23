'use client';
import {useConversionTracking} from './ConversionAnalytics';
export default function AnalyticsPreferences({className=''}:{className?:string}) {
  const {openPreferences}=useConversionTracking();
  return <button type="button" className={className} onClick={openPreferences}>Analytics preferences</button>;
}
