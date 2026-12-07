'use client';
import {useEffect,useRef,type ReactNode} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
export default function StoryMotion({children}:{children:ReactNode}){const root=useRef<HTMLDivElement>(null);
useEffect(()=>{const node=root.current;if(!node)return;gsap.registerPlugin(ScrollTrigger);const mm=gsap.matchMedia();mm.add('(prefers-reduced-motion: no-preference)',()=>{const ctx=gsap.context(()=>{
 const chapters=Array.from(node.querySelectorAll<HTMLElement>('[data-story-chapter]'));
 chapters.forEach(chapter=>{const path=chapter.querySelector<SVGPathElement>('.story-light-path');if(path){const length=path.getTotalLength();gsap.set(path,{strokeDasharray:length,strokeDashoffset:length});gsap.to(path,{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:chapter,start:'top 92%',end:'bottom 30%',scrub:true,invalidateOnRefresh:true}})}
 const title=chapter.querySelector('[data-story-title]');if(title)gsap.fromTo(title,{y:35},{y:0,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:title,start:'top 90%',once:true}});
 for(const image of chapter.querySelectorAll<HTMLElement>('[data-story-parallax]'))gsap.fromTo(image,{yPercent:-3,scale:1.04},{yPercent:3,scale:1.14,ease:'none',scrollTrigger:{trigger:chapter,start:'top bottom',end:'bottom top',scrub:true}});
 });
 },node);return()=>ctx.revert()});return()=>mm.revert()},[]);
return <div ref={root} className="panaf-story" id="decouvrir">{children}</div>}
