'use client';
import Link from 'next/link';
import Image from 'next/image';
import {useEffect,useRef} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {MenuArtwork} from '@/components/layout/MenuArtwork';
export default function LaunchIntro(){
 const root=useRef<HTMLElement>(null);
 useEffect(()=>{const el=root.current;if(!el)return;gsap.registerPlugin(ScrollTrigger);const mm=gsap.matchMedia();
 mm.add('(prefers-reduced-motion: no-preference)',()=>{
 el.classList.add('is-launch-story');
 const update=(p:number)=>{const a=Math.max(0,Math.min(1,(p-.08)/.92));const fade=a*a*(3-2*a);el.style.setProperty('--launch-opacity',String(1-fade));el.style.setProperty('--launch-shift',String(a));el.dataset.launchProgress=p.toFixed(3);el.dataset.launchVisible=String(p<.97);};
 const st=ScrollTrigger.create({trigger:el,start:()=> 'top top+='+ (document.querySelector('.site-header')?.getBoundingClientRect().height||0),end:'bottom bottom',invalidateOnRefresh:true,onUpdate:s=>update(s.progress)});st.refresh();update(st.progress);
 return()=>{st.kill();el.classList.remove('is-launch-story');el.style.removeProperty('--launch-opacity');el.style.removeProperty('--launch-shift');el.dataset.launchVisible='true'};
 });
 const io=new IntersectionObserver(entries=>{if(!el.classList.contains('is-launch-story'))el.dataset.launchVisible=String(entries[0].isIntersecting)},{threshold:.05});io.observe(el);
 return()=>{io.disconnect();mm.revert()};
 },[]);
 return <section className="launch-intro" ref={root} aria-label="Bienvenue chez PANAF" data-launch-visible="true"><div className="launch-sticky">
 <MenuArtwork/>
 <p className="launch-subtitle">IMMOBILIER · ARCHITECTURE · CONSTRUCTION</p>
 <div className="launch-type" aria-label="Bâtir pour demain"><span className="launch-first">BÂTIR</span><div className="launch-second"><span>POUR</span><span className="launch-last">DEMAIN</span></div></div>
 <a href="#hero-construction" className="era-circle launch-scroll" aria-label="Découvrir l’animation de construction">↓</a>
 <a href="#hero-construction" className="launch-scroll-label">DÉFILER POUR DÉCOUVRIR<span aria-hidden="true"/></a>
 <Link href="/projets" className="launch-project"><span className="launch-project-icon" aria-hidden="true">↗</span><span>Nos projets</span><Image src="/images/originals/perspective-batiment.webp" alt="" width={1080} height={607} sizes="180px"/></Link>
 </div></section>
}
