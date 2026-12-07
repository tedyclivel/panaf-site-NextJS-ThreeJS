'use client';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';
import {advanceScroll,scrollPacing,wheelPixels} from '@/lib/scrollPacing';
function hasNativeScroll(target:EventTarget|null){
 if(!(target instanceof Element))return false;
 if(target.closest('input,textarea,select,[contenteditable]:not([contenteditable="false"]),[data-native-scroll],dialog[open]'))return true;
 for(let el:Element|null=target;el&&el!==document.body&&el!==document.documentElement;el=el.parentElement){
  const style=getComputedStyle(el);
  if(/auto|scroll/.test(style.overflowY)&&el.scrollHeight>el.clientHeight+2)return true;
 }
 return false;
}
export function ApplicationScroll(){
 const path=usePathname();
 useEffect(()=>{
  const root=document.documentElement,motion=matchMedia('(prefers-reduced-motion: reduce)');
  let frame=0,target=window.scrollY,lastWritten=window.scrollY,lastTime=0,direction=0;
  const max=()=>Math.max(0,root.scrollHeight-window.innerHeight);
  const clamp=(y:number)=>Math.max(0,Math.min(max(),y));
  const stop=()=>{if(frame)cancelAnimationFrame(frame);frame=0;target=lastWritten=clamp(window.scrollY);lastTime=0;direction=0};
  const updateMode=()=>{stop();root.dataset.scrollEngine=motion.matches?'native':'controlled'};
  const tick=(time:number)=>{
   if(motion.matches||document.hidden||document.querySelector('dialog[open]')){stop();return}
   const dt=lastTime?(time-lastTime)/1000:1/60;lastTime=time;
   target=clamp(target);
   const current=clamp(window.scrollY);
   const next=advanceScroll(current,target,dt);
   window.scrollTo({top:next,behavior:'instant'});
   lastWritten=clamp(window.scrollY);
   if(Math.abs(target-lastWritten)<=1){stop();return}
   frame=requestAnimationFrame(tick);
  };
  const wheel=(event:WheelEvent)=>{
   if(motion.matches||document.hidden||event.defaultPrevented||!event.cancelable||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey||Math.abs(event.deltaX)>Math.abs(event.deltaY)||event.deltaY===0||document.querySelector('dialog[open]')||hasNativeScroll(event.target)){stop();return}
   const current=clamp(window.scrollY);
   if(max()<=0)return;
   const delta=wheelPixels(event.deltaY,event.deltaMode,window.innerHeight)*scrollPacing.wheelMultiplier;
   if(!Number.isFinite(delta)||!delta)return;
   const nextDirection=Math.sign(delta);
   if(!frame||nextDirection!==direction)target=current;
   direction=nextDirection;
   const limit=window.innerHeight*scrollPacing.maxQueuedViewports;
   target=clamp(current+Math.max(-limit,Math.min(limit,target+delta-current)));
   event.preventDefault();
   if(!frame){lastWritten=current;lastTime=0;frame=requestAnimationFrame(tick)}
  };
  // Native navigation, scrollbar dragging, focus and keyboard/touch never fight the motor.
  const nativeScroll=()=>{if(frame&&Math.abs(window.scrollY-lastWritten)>2)stop()};
  const nativeKey=(event:KeyboardEvent)=>{if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' ','Tab','Escape'].includes(event.key))stop()};
  const onVisibility=()=>{if(document.hidden)stop()};
  updateMode();
  window.addEventListener('wheel',wheel,{passive:false});
  window.addEventListener('scroll',nativeScroll,{passive:true});
  window.addEventListener('pointerdown',stop,{passive:true});
  window.addEventListener('touchstart',stop,{passive:true});
  window.addEventListener('keydown',nativeKey);
  window.addEventListener('hashchange',stop);
  window.addEventListener('resize',stop);
  document.addEventListener('visibilitychange',onVisibility);
  motion.addEventListener('change',updateMode);
  return()=>{stop();delete root.dataset.scrollEngine;window.removeEventListener('wheel',wheel);window.removeEventListener('scroll',nativeScroll);window.removeEventListener('pointerdown',stop);window.removeEventListener('touchstart',stop);window.removeEventListener('keydown',nativeKey);window.removeEventListener('hashchange',stop);window.removeEventListener('resize',stop);document.removeEventListener('visibilitychange',onVisibility);motion.removeEventListener('change',updateMode)};
 },[path]);
 return null;
}
