'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { Analytics, type BeforeSendEvent } from '@vercel/analytics/next';
import { track } from '@vercel/analytics';
import { conversionProps, isPublicPath, referrerAttribution, restoreAttribution, safeAnalyticsURL, taggedAttribution, type Attribution, type ConversionFields, type ConversionName, type EventProps } from '@/lib/conversion-analytics';

const CHOICE_KEY = 'lsc-analytics-choice-v1';
const ATTRIBUTION_KEY = 'lsc-analytics-attribution-v1';
const CHOICE_TTL = 180 * 24 * 60 * 60 * 1000;
type Choice = 'allow' | 'decline' | null;
type DebugEvent = { event: ConversionName; properties: EventProps };
type Context = { allowed: boolean; record: (name: ConversionName, fields?: ConversionFields) => boolean; openPreferences: () => void };

const ConversionContext = createContext<Context>({ allowed: false, record: () => false, openPreferences: () => {} });
export const useConversionTracking = () => useContext(ConversionContext);

function storedChoice(): Choice {
  try {
    const x = JSON.parse(localStorage.getItem(CHOICE_KEY) ?? 'null');
    return x && (x.choice === 'allow' || x.choice === 'decline') && typeof x.time === 'number' && Date.now() >= x.time && Date.now() - x.time < CHOICE_TTL ? x.choice : null;
  } catch { return null }
}

export default function ConversionAnalytics({ children, preview, production }: {children: ReactNode; preview:boolean; production:boolean}) {
  const path = usePathname();
  const active = preview || production;
  const publicPage = isPublicPath(path, preview);
  const [choice,setChoice] = useState<Choice>(null);
  const [ready,setReady] = useState(false);
  const [preferences,setPreferences] = useState(false);
  const [debug,setDebug] = useState<DebugEvent[]>([]);
  // Ref updates synchronously so pending SDK callbacks cannot send after withdrawal.
  const currentChoice = useRef<Choice>(null);
  const lastLanding = useRef('');
  const attribution = useRef<Attribution | null>(null);
  // The SDK initializes in a child effect. Hold only allowlisted events briefly
  // if a conversion occurs before the script has initialized its queue.
  const pending = useRef<DebugEvent[]>([]);

  useEffect(() => {
    if (!active) return;
    const initial = storedChoice();
    currentChoice.current = initial;
    setChoice(initial);
    setReady(true);
    if (initial !== 'allow') {
      try { sessionStorage.removeItem(ATTRIBUTION_KEY) } catch { /* storage unavailable */ }
    }
    // Synchronise consent across tabs before future events.
    function onStorage(event: StorageEvent) {
      if (event.key !== CHOICE_KEY && event.key !== null) return;
      const next=storedChoice();
      currentChoice.current=next; setChoice(next);
      if(next!=='allow'){ attribution.current=null; pending.current=[]; try {sessionStorage.removeItem(ATTRIBUTION_KEY)} catch {} }
    }
    window.addEventListener('storage',onStorage);
    return () => window.removeEventListener('storage',onStorage);
  }, [active]);

  const readAttribution = useCallback((): Attribution => {
    const explicit=taggedAttribution(window.location.search);
    let saved=attribution.current;
    try { saved=restoreAttribution(sessionStorage.getItem(ATTRIBUTION_KEY)) ?? saved } catch {}
    const value=explicit ?? saved ?? referrerAttribution(document.referrer,window.location.origin);
    attribution.current=value;
    // Stored only after explicit opt-in; no IDs, raw URLs or search terms.
    try { sessionStorage.setItem(ATTRIBUTION_KEY,JSON.stringify(value)) } catch {}
    return value;
  },[]);

  const record = useCallback((name: ConversionName, fields: ConversionFields={}): boolean => {
    if (!active || currentChoice.current!=='allow' || !isPublicPath(window.location.pathname,preview)) return false;
    const data=conversionProps(name,readAttribution(),fields,preview);
    if (!data) return false;
    if (preview) {
      // The isolated test preview never loads the Analytics script or sends events to Vercel.
      setDebug(old=>[...old.slice(-19),{event:name,properties:data}]);
      return true;
    }
    if (typeof window.va !== 'function') {
      pending.current=[...pending.current.slice(-19),{event:name,properties:data}];
      return true;
    }
    try { track(name,data); return true } catch { return false }
  },[active,preview,readAttribution]);

  useEffect(()=>{
    if (!active || choice!=='allow' || !publicPage) return;
    const explicit=taggedAttribution(window.location.search);
    if (!explicit) { readAttribution(); return }
    const key=JSON.stringify([path,explicit]);
    if(lastLanding.current!==key && record('social_landing')) lastLanding.current=key;
  },[active,choice,publicPage,path,record,readAttribution]);

  useEffect(()=>{
    if(preview || !production || choice!=='allow' || !publicPage) return;
    let attempts=0;
    const timer=window.setInterval(()=>{
      attempts++;
      if(currentChoice.current!=='allow'){pending.current=[];window.clearInterval(timer);return}
      if(typeof window.va==='function'){
        const queued=pending.current;pending.current=[];
        if(isPublicPath(window.location.pathname)) for(const item of queued){try {track(item.event,item.properties)} catch {}}
        window.clearInterval(timer);
      } else if(attempts>=50){pending.current=[];window.clearInterval(timer)}
    },100);
    return ()=>window.clearInterval(timer);
  },[choice,production,preview,publicPage,path]);

  const allow = (next: Exclude<Choice,null>) => {
    currentChoice.current=next;
    try { localStorage.setItem(CHOICE_KEY,JSON.stringify({choice:next,time:Date.now()})) } catch {}
    if(next==='decline'){
      attribution.current=null;lastLanding.current='';pending.current=[];
      try {sessionStorage.removeItem(ATTRIBUTION_KEY)} catch {}
    } else if (publicPage) { readAttribution() }
    setChoice(next);setPreferences(false);
  };

  const beforeSend = useCallback((event:BeforeSendEvent):BeforeSendEvent|null=>{
    if(currentChoice.current!=='allow' || preview || !production) return null;
    const url=safeAnalyticsURL(event.url,window.location.origin);
    return url?{...event,url}:null;
  },[preview,production]);

  const allowed=active && choice==='allow';
  return <ConversionContext.Provider value={{allowed,record,openPreferences:()=>setPreferences(true)}}>
    {production && !preview && allowed && publicPage && <Analytics mode="production" beforeSend={beforeSend}/>}
    {children}
    {active && ready && ((publicPage && choice===null) || preferences) && (
      <aside aria-label="Optional analytics preferences" className="fixed bottom-3 left-3 right-3 sm:left-auto sm:right-5 sm:max-w-[420px] z-50 bg-white border border-stone-300 rounded-xl p-4 shadow-xl">
        <h2 className="font-bold text-stone-900 text-sm mb-1">Optional website analytics</h2>
        <p className="text-xs text-stone-700 leading-relaxed">Help us improve the directory by allowing measurement of page visits, listing views and joining actions using Vercel Web Analytics. We do not send search text, names or email addresses. You can browse and submit groups either way. <a href="/privacy#analytics" className="underline text-emerald-800">Privacy details</a>.</p>
        <div className="grid grid-cols-2 gap-2 mt-3">
          <button type="button" className="min-h-11 text-sm font-semibold px-2 rounded-lg border border-stone-400 text-stone-900 hover:bg-stone-50" onClick={()=>allow('decline')}>Decline</button>
          <button type="button" className="min-h-11 text-sm font-semibold px-2 rounded-lg bg-emerald-700 text-white hover:bg-emerald-800" onClick={()=>allow('allow')}>Allow analytics</button>
        </div>
        {choice!==null && <button type="button" className="text-xs underline mt-2 min-h-9" onClick={()=>setPreferences(false)}>Keep current choice</button>}
      </aside>
    )}
    {preview && <section aria-label="Preview analytics event log" className="mx-auto max-w-4xl border border-amber-300 bg-amber-50 p-4 rounded-xl m-4">
      <h2 className="font-bold text-amber-950">Preview analytics test log</h2>
      <p className="text-sm text-amber-900">No analytics events are sent to production from this preview. Preference: {choice??'not chosen'}.</p>
      <p className="text-sm text-amber-900">Captured conversion events: {debug.length}</p>
      {debug.length ? <ol className="list-decimal pl-5 text-xs space-y-2 mt-2" aria-live="polite">{debug.map((item,index)=><li key={index}><strong>{item.event}</strong><pre className="whitespace-pre-wrap wrap-anywhere">{JSON.stringify(item.properties)}</pre></li>)}</ol> : <p className="text-xs mt-2">No conversion events captured.</p>}
    </section>}
  </ConversionContext.Provider>;
}
