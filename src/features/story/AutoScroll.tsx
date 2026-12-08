'use client';
import {useEffect,useRef,useState} from 'react';

type Mode='waiting'|'playing'|'paused'|'finished';
const START_DELAY=4000;
const VIEWPORTS_PER_SECOND=.45;
const VISIT_SPEED=.32;
const VISIT_LOAD_LIMIT=20000;
const CAROUSEL_DWELL=4000;
const CAROUSEL_IMAGE_LIMIT=10000;
type CarouselRun={node:HTMLElement;step:number;steps:number;shownAt:number|null;requestedAt:number};

export default function AutoScroll(){
 const [mode,setMode]=useState<Mode>('paused');
 const [visitState,setVisitState]=useState<'loading'|'fallback'|null>(null);
 const [carouselState,setCarouselState]=useState<string|null>(null);
 const control=useRef<HTMLDivElement>(null);
 const toggle=useRef<()=>void>(()=>{});
 useEffect(()=>{
  const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
  let state:Mode='paused',frame=0,timer=0,previous=0,target=window.scrollY,written=window.scrollY,holdSince=0,knownMax=0,replayUntil=0;
  let visitStatus:'loading'|'fallback'|null=null;
  const visitMessage=(next:'loading'|'fallback'|null)=>{if(next!==visitStatus){visitStatus=next;setVisitState(next)}};
  const maxScroll=()=>Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
  // Layout shifts during hydration, lazy WebGL mounting or scroll restoration
  // are not gestures. Rebase on genuine layout changes; user input still pauses.
  const syncPosition=()=>{
   const actual=window.scrollY,max=maxScroll(),changed=Math.abs(max-knownMax)>2;
   knownMax=max;
   if(Math.abs(actual-written)<=6)return true;
   if(performance.now()<replayUntil){
    window.scrollTo({top:0,left:0,behavior:'instant'});target=written=window.scrollY;return true;
   }
   if(state==='playing'&&changed){target=written=actual;return true}
   return false;
  };
  const completed=new Set<HTMLElement>();
  let carouselNodes:HTMLElement[]=[],current:CarouselRun|null=null;
  const carouselAnchor=(node:HTMLElement)=>{
   const rect=node.getBoundingClientRect();
   // On small screens the text and photo are stacked; prioritize the image
   // and its caption rather than stopping halfway through the description.
   const focus=rect.height>window.innerHeight?(node.querySelector('.sr-gallery-window')?.getBoundingClientRect()??rect):rect;
   return Math.max(0,Math.min(maxScroll(),window.scrollY+focus.top+(focus.height-window.innerHeight)/2));
  };
  const requestStep=(run:CarouselRun,now:number)=>{
   run.shownAt=null;run.requestedAt=now;
   run.node.dispatchEvent(new CustomEvent('panaf:auto-carousel',{detail:run.step}));
   setCarouselState(run.node.dataset.autoCarousel??'carousel');
  };
  const holdCarousel=(now:number,next:number)=>{
   if(!current){
    const node=carouselNodes.find(node=>{
     if(completed.has(node)||!node.isConnected)return false;
     const anchor=carouselAnchor(node);
     return next>=anchor&&target<=anchor+window.innerHeight*.12;
    });
    if(!node)return false;
    const steps=Number(node.dataset.autoSteps);
    if(!Number.isInteger(steps)||steps<1){completed.add(node);return false}
    current={node,step:0,steps,shownAt:null,requestedAt:now};
    target=Math.max(window.scrollY,Math.min(next,carouselAnchor(node)));
    window.scrollTo({top:Math.round(target),left:0,behavior:'instant'});written=window.scrollY;
    requestStep(current,now);
   }
   const run=current;
   if(!run.node.isConnected){current=null;setCarouselState(null);return false}
   // Wait until React commits the requested slide before starting its dwell.
   if(Number(run.node.dataset.autoStep)!==run.step){
    if(now-run.requestedAt>1000)requestStep(run,now);
    return true;
   }
   // A lazy-loaded image gets its reading interval after it becomes available.
   const image=run.node.querySelector<HTMLImageElement>('.sr-slide[data-position="0"] img');
   if(run.shownAt===null&&image&&(!image.complete||!image.naturalWidth)&&now-run.requestedAt<CAROUSEL_IMAGE_LIMIT)return true;
   if(run.shownAt===null)run.shownAt=now;
   if(now-run.shownAt<CAROUSEL_DWELL)return true;
   if(run.step+1<run.steps){run.step++;requestStep(run,now);return true}
   completed.add(run.node);current=null;setCarouselState(null);
   return false;
  };
  const change=(next:Mode)=>{state=next;setMode(next);if(next==='playing')document.documentElement.dataset.panafAutoTour='playing';else{delete document.documentElement.dataset.panafAutoTour;visitMessage(null);setCarouselState(null)}};
  const cancel=()=>{if(frame)cancelAnimationFrame(frame);if(timer)window.clearTimeout(timer);frame=0;timer=0;previous=0;holdSince=0;replayUntil=0};
  const stop=(next:Mode='paused')=>{cancel();change(next)};
  const active=()=>state==='waiting'||state==='playing';
  knownMax=maxScroll();
  const tick=(now:number)=>{
   frame=0;
   if(state!=='playing')return;
   if(document.hidden||document.querySelector('dialog[open],.visit-sticky[data-free="true"]')){stop();return}
   // Native scroll is the only animation clock. Never move GSAP timelines independently.
   if(!syncPosition()){stop();return}
   // Replay gives the opening the same reading time as the initial launch.
   if(now<replayUntil){
    window.scrollTo({top:0,left:0,behavior:'instant'});target=written=window.scrollY;
    previous=now;frame=requestAnimationFrame(tick);return;
   }
   const max=maxScroll();
   if(window.scrollY>=max-1){stop('finished');return}
   const dt=previous?Math.min((now-previous)/1000,.5):0;
   previous=now;
   const visit=document.querySelector<HTMLElement>('#visite.is-visit-scroll');
   let next=Math.min(max,target+window.innerHeight*VIEWPORTS_PER_SECOND*dt);
   if(holdCarousel(now,next)){frame=requestAnimationFrame(tick);return}
   if(visit){
    const top=visit.getBoundingClientRect().top+window.scrollY;
    const end=top+visit.offsetHeight-window.innerHeight;
    if(next>=top&&target<end){
     const stage=visit.querySelector<HTMLElement>('.visit-sticky');
     const gate=stage?.querySelector<HTMLElement>('.scene-shell')?.dataset.sceneState;
     const ready=stage?.dataset.visitReady==='true';
     if(!ready&&gate!=='unavailable'&&gate!=='error'){
      if(!holdSince)holdSince=now;
      if(now-holdSince<VISIT_LOAD_LIMIT){
       // At the entrance hold the real scroll position; no scene progress is skipped.
       target=Math.min(next,Math.max(top,window.scrollY));
       window.scrollTo({top:Math.round(target),left:0,behavior:'instant'});written=window.scrollY;
       visitMessage('loading');frame=requestAnimationFrame(tick);return;
      }
     }
     visitMessage(ready?null:'fallback');
     next=Math.min(max,target+window.innerHeight*VISIT_SPEED*dt);
    }else{holdSince=0;visitMessage(null)}
   }else{holdSince=0;visitMessage(null)}
   target=next;
   window.scrollTo({top:Math.round(target),left:0,behavior:'instant'});
   written=window.scrollY;
   if(written>=max-1){stop('finished');return}
   frame=requestAnimationFrame(tick);
  };
  const start=()=>{
   cancel();
   if(document.hidden||document.querySelector('dialog[open],.visit-sticky[data-free="true"]')){change('paused');return}
   const replay=state==='finished'||window.scrollY>=maxScroll()-1;
   // Set scroll anchoring policy before jumping back to the opening.
   change('playing');replayUntil=replay?performance.now()+START_DELAY:0;
   if(replay){window.scrollTo({top:0,left:0,behavior:'instant'})}
   target=written=window.scrollY;knownMax=maxScroll();
   carouselNodes=Array.from(document.querySelectorAll<HTMLElement>('[data-auto-carousel]'));
   if(replay||window.scrollY<=4){completed.clear();current=null}
   if(current){
    if(Math.abs(carouselAnchor(current.node)-window.scrollY)>window.innerHeight*.4)current=null;
    else requestStep(current,performance.now());
   }
   frame=requestAnimationFrame(tick);
  };
  toggle.current=()=>{if(active())stop();else start()};
  const pause=()=>{if(active())stop()};
  const onPointer=(event:PointerEvent)=>{if(!control.current?.contains(event.target as Node))pause()};
  const onKey=(event:KeyboardEvent)=>{if(event.key==='Escape'||event.key==='Tab'||(['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','PageDown','PageUp','Home','End',' '].includes(event.key)&&!control.current?.contains(event.target as Node)))pause()};
  const onScroll=()=>{if(active()&&!syncPosition())stop()};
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
   cancel();toggle.current=()=>{};delete document.documentElement.dataset.panafAutoTour;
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
 const visible=running?(visitState==='loading'?'Chargement 3D · Pause':carouselState?'Carrousel · Pause':'Pause'):mode==='finished'?'Rejouer':'Visite auto';
 const label=running?visible+(visitState==='fallback'?' · Images':'')+' — Mettre en pause le défilement automatique':mode==='finished'?'Rejouer la visite automatique':'Visite auto — Lancer le défilement automatique';
 return <div ref={control} className="panaf-autoscroll" data-mode={mode} data-visit-state={visitState??undefined} data-carousel-state={carouselState??undefined}>
  <button type="button" onClick={()=>toggle.current()} aria-label={label} title={label}>
   <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">{running?<path d="M9 5v14m6-14v14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>:<path d="m9 5 11 7-11 7V5Z" fill="currentColor"/>}</svg>
   <span>{visible}</span>
  </button>
  <span className="panaf-auto-status" role="status">{carouselState?'Présentation automatique du carrousel':visitState==='loading'?'Chargement de la visite 3D':visitState==='fallback'?'Visite en images, scène 3D indisponible':mode==='waiting'?'Départ automatique imminent':mode==='playing'?'Visite automatique en cours':mode==='finished'?'Visite terminée':'Défilement manuel'}</span>
 </div>
}
