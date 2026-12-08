'use client';
import {useEffect,useRef,useState} from 'react';

type Mode='waiting'|'playing'|'paused'|'finished';
const START_DELAY=4000;
const VIEWPORTS_PER_SECOND=.45;

export default function AutoScroll(){
 const [mode,setMode]=useState<Mode>('paused');
 const control=useRef<HTMLDivElement>(null);
 const toggle=useRef<()=>void>(()=>{});
 useEffect(()=>{
  const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
  let state:Mode='paused',frame=0,timer=0,previous=0,target=window.scrollY,written=window.scrollY;
  const maxScroll=()=>Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
  const change=(next:Mode)=>{state=next;setMode(next)};
  const cancel=()=>{if(frame)cancelAnimationFrame(frame);if(timer)window.clearTimeout(timer);frame=0;timer=0;previous=0};
  const stop=(next:Mode='paused')=>{cancel();change(next)};
  const active=()=>state==='waiting'||state==='playing';
  const tick=(now:number)=>{
   frame=0;
   if(state!=='playing')return;
   if(document.hidden||document.querySelector('dialog[open],.visit-sticky[data-free="true"]')){stop();return}
   // Native scroll is the only animation clock. Never move GSAP timelines independently.
   if(Math.abs(window.scrollY-written)>6){stop();return}
   const max=maxScroll();
   if(window.scrollY>=max-1){stop('finished');return}
   const dt=previous?Math.min((now-previous)/1000,.05):0;
   previous=now;
   target=Math.min(max,target+window.innerHeight*VIEWPORTS_PER_SECOND*dt);
   window.scrollTo({top:Math.round(target),left:0,behavior:'instant'});
   written=window.scrollY;
   if(written>=max-1){stop('finished');return}
   frame=requestAnimationFrame(tick);
  };
  const start=()=>{
   cancel();
   if(document.hidden||document.querySelector('dialog[open],.visit-sticky[data-free="true"]')){change('paused');return}
   if(window.scrollY>=maxScroll()-1){window.scrollTo({top:0,left:0,behavior:'instant'})}
   target=written=window.scrollY;
   change('playing');frame=requestAnimationFrame(tick);
  };
  toggle.current=()=>{if(active())stop();else start()};
  const pause=()=>{if(active())stop()};
  const onPointer=(event:PointerEvent)=>{if(!control.current?.contains(event.target as Node))pause()};
  const onKey=(event:KeyboardEvent)=>{if(event.key==='Escape'||event.key==='Tab'||(['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','PageDown','PageUp','Home','End',' '].includes(event.key)&&!control.current?.contains(event.target as Node)))pause()};
  const onScroll=()=>{if(active()&&Math.abs(window.scrollY-written)>6)stop()};
  const onVisibility=()=>{if(document.hidden)pause()};
  const onPreference=()=>{if(preference.matches)pause()};
  window.addEventListener('wheel',pause,{passive:true});
  window.addEventListener('pointerdown',onPointer,{passive:true,capture:true});
  window.addEventListener('keydown',onKey,{capture:true});
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('hashchange',pause);
  document.addEventListener('visibilitychange',onVisibility);
  preference.addEventListener('change',onPreference);
  // Do not hijack a deep link, restored scroll position, or reduced-motion preference.
  if(!preference.matches&&!document.hidden&&!window.location.hash&&window.scrollY<=4){
   change('waiting');
   timer=window.setTimeout(()=>{timer=0;if(state==='waiting')start()},START_DELAY);
  }
  return()=>{
   cancel();toggle.current=()=>{};
   window.removeEventListener('wheel',pause);
   window.removeEventListener('pointerdown',onPointer,true);
   window.removeEventListener('keydown',onKey,true);
   window.removeEventListener('scroll',onScroll);
   window.removeEventListener('hashchange',pause);
   document.removeEventListener('visibilitychange',onVisibility);
   preference.removeEventListener('change',onPreference);
  };
 },[]);
 const running=mode==='waiting'||mode==='playing';
 const label=running?'Mettre en pause le défilement automatique':mode==='finished'?'Rejouer la visite automatique':'Lancer le défilement automatique';
 return <div ref={control} className="panaf-autoscroll" data-mode={mode}>
  <button type="button" onClick={()=>toggle.current()} aria-label={label} title={label}>
   <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">{running?<path d="M9 5v14m6-14v14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>:<path d="m9 5 11 7-11 7V5Z" fill="currentColor"/>}</svg>
   <span>{running?'Pause':mode==='finished'?'Rejouer':'Visite auto'}</span>
  </button>
  <span className="panaf-auto-status" role="status">{mode==='waiting'?'Départ automatique imminent':mode==='playing'?'Visite automatique en cours':mode==='finished'?'Visite terminée':'Défilement manuel'}</span>
 </div>
}
