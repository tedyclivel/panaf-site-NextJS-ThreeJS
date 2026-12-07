'use client';
import {useEffect,useRef,type ReactNode} from 'react';
import {gsap} from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';
export default function CinematicMotion({children}:{children:ReactNode}){
 const root=useRef<HTMLDivElement>(null);
 useEffect(()=>{const el=root.current;if(!el)return;gsap.registerPlugin(ScrollTrigger);const mm=gsap.matchMedia();
 mm.add('(prefers-reduced-motion: no-preference)',()=>{const ctx=gsap.context(()=>{
  for(const section of el.querySelectorAll<HTMLElement>('[data-cinema]')){
   const pin=section.querySelector<HTMLElement>('.cinema-stage');if(!pin)continue;
   const tl=gsap.timeline({scrollTrigger:{trigger:section,start:()=> 'top top+='+ (document.querySelector('.site-header')?.getBoundingClientRect().height||0),end:'bottom bottom',scrub:1.1,invalidateOnRefresh:true}});
   switch(section.dataset.cinema){
    case 'tower':tl.fromTo(pin.querySelector('.cinema-tower-image'),{yPercent:24,scale:.84},{yPercent:-8,scale:1.22,duration:1,ease:'none'}).fromTo(pin.querySelector('.cinema-tower-heading'),{yPercent:0},{yPercent:-65,opacity:.12,duration:1,ease:'none'},0);break;
    case 'arch':tl.fromTo(pin.querySelector('.cinema-arch-ring'),{clipPath:'circle(0% at 50% 100%)'},{clipPath:'circle(150% at 50% 100%)',duration:1,ease:'none'},0).fromTo(pin.querySelector('.cinema-arch-image'),{clipPath:'circle(0% at 50% 100%)',scale:1.12},{clipPath:'circle(150% at 50% 100%)',scale:1,duration:1,ease:'none'},.12);break;
    case 'joy':tl.fromTo(pin.querySelector('.cinema-joy-title'),{yPercent:14},{yPercent:-17,duration:1,ease:'none'},0).fromTo(pin.querySelector('.cinema-ribbon-image'),{xPercent:-14,yPercent:10,scale:.85},{xPercent:12,yPercent:-7,scale:1.1,duration:1,ease:'none'},0);break;
    case 'ribbon':tl.fromTo(pin.querySelector('.cinema-ribbon-image'),{xPercent:-12,scale:.82,opacity:.35},{xPercent:5,scale:1.13,opacity:1,duration:1,ease:'none'},0);break;
   }
  }
  for(const media of el.querySelectorAll<HTMLElement>('[data-cinema-parallax]'))gsap.fromTo(media,{yPercent:-3,scale:1.06},{yPercent:3,scale:1.12,ease:'none',scrollTrigger:{trigger:media.parentElement,start:'top bottom',end:'bottom top',scrub:1}});
 },el);return()=>ctx.revert()});
 const frame=requestAnimationFrame(()=>ScrollTrigger.refresh());return()=>{cancelAnimationFrame(frame);mm.revert()}
 },[]);
 return <div id="decouvrir" ref={root} className="cinema-story">{children}</div>
}
