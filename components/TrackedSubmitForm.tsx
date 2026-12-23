'use client';
import {useRef,useState, type FormEvent, type ReactNode} from 'react';
import {useRouter} from 'next/navigation';
import {useConversionTracking} from './ConversionAnalytics';

export default function TrackedSubmitForm({children,className}:{children:ReactNode;className?:string}){
  const router=useRouter();
  const {record}=useConversionTracking();
  const busy=useRef(false);
  const [sending,setSending]=useState(false);
  const [error,setError]=useState('');
  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();
    if(busy.current) return;
    busy.current=true;setSending(true);setError('');
    try {
      const res=await fetch('/api/submit-group',{method:'POST',headers:{Accept:'application/json'},body:new FormData(e.currentTarget)});
      const data=await res.json().catch(()=>null);
      if(!res.ok||data?.ok!==true){
        setError(typeof data?.error==='string'?data.error:'We could not submit the group. Please try again.');
        busy.current=false;setSending(false);return;
      }
      // Fire only after server confirmed successful creation, never on a direct success-page view.
      record('group_submission_success');
      router.push('/submit/success');
    } catch {
      setError('Could not connect. Please check your submission before trying again.');
      busy.current=false;setSending(false);
    }
  }
  return <form action="/api/submit-group" method="POST" onSubmit={submit} className={className} aria-busy={sending}>
    {children}
    {sending && <p role="status" className="mt-3 text-sm text-stone-600">Submitting your group…</p>}
    {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
  </form>;
}
