'use client';
import Link from 'next/link';
import Image from 'next/image';
import {useEffect,useRef} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {scrollPacing} from '@/lib/scrollPacing';
import {MenuArtwork} from '@/components/layout/MenuArtwork';
export default function LaunchIntro(){
 const root=useRef<HTMLElement>(null);
 useEffect(()=>{const el=root.current;if(!el)return;gsap.registerPlugin(ScrollTrigger);const mm=gsap.matchMedia();
 mm.add('(prefers-reduced-motion: no-preference)',()=>{
 el.classList.add('is-launch-story');
 const state={p:0};
 const update=(p:number)=>{const a=Math.max(0,Math.min(1,(p-.12)/.80));const fade=a*a*a*(a*(a*6-15)+10);el.style.setProperty('--launch-opacity',String(1-fade));el.style.setProperty('--launch-shift',String(fade));el.dataset.launchProgress=p.toFixed(3);el.dataset.launchVisible=String(fade<.999);};
 const animation=gsap.to(state,{p:1,duration:1,ease:'none',paused:true,onUpdate:()=>update(state.p)});
 const st=ScrollTrigger.create({trigger:el,start:()=> 'top top+='+ (document.querySelector('.site-header')?.getBoundingClientRect().height||0),end:'bottom bottom',animation,scrub:scrollPacing.scrub,invalidateOnRefresh:true,onUpdate:s=>{el.dataset.launchTarget=s.progress.toFixed(3)}});
 st.refresh();update(state.p);const refreshFrame=requestAnimationFrame(()=>ScrollTrigger.refresh());
 return()=>{cancelAnimationFrame(refreshFrame);st.kill();animation.kill();el.classList.remove('is-launch-story');el.style.removeProperty('--launch-opacity');el.style.removeProperty('--launch-shift');el.dataset.launchVisible='true'};
 });
 const io=new IntersectionObserver(entries=>{if(!el.classList.contains('is-launch-story'))el.dataset.launchVisible=String(entries[0].isIntersecting)},{threshold:.05});io.observe(el);
 return()=>{io.disconnect();mm.revert()};
 },[]);
 return <section className="launch-intro" ref={root} aria-label="Bienvenue chez PANAF" data-launch-visible="true"><div className="launch-sticky">
 <MenuArtwork/>
 <p className="launch-subtitle">IMMOBILIER · ARCHITECTURE · CONSTRUCTION</p>
 <div className="launch-type" aria-label="Bâtir pour demain"><span className="launch-first">BÂTIR</span><div className="launch-second"><span>POUR</span><span className="launch-last">DEMAIN</span></div></div>
 <a href="#construction-start" className="era-circle launch-scroll" aria-label="Découvrir l’animation de construction">↓</a>
 <a href="#hero-construction" className="launch-scroll-label">DÉFILER POUR DÉCOUVRIR<span aria-hidden="true"/></a>
 <Link href="#construction-start" className="launch-project"><span className="launch-project-icon" aria-hidden="true"><svg viewBox="0 0 32 32" width="24" height="24" fill="none"><path d="M5 12l11-5 11 5-11 5-11-5zm0 4l11 5 11-5M5 20l11 5 11-5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg></span><span>Du plan à la réalité</span><Image src="/images/launch-building.webp" alt="" width={159} height={137} unoptimized/></Link>
 </div></section>
}
