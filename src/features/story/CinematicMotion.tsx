'use client';
import {useEffect,useRef,type ReactNode} from 'react';
import {gsap} from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';
export default function CinematicMotion({children}:{children:ReactNode}){
 const root=useRef<HTMLDivElement>(null);
 useEffect(()=>{const el=root.current;if(!el)return;gsap.registerPlugin(ScrollTrigger);const mm=gsap.matchMedia();
 const headerHeight=()=>document.querySelector('.site-header')?.getBoundingClientRect().height||0;
 const headerTrigger=ScrollTrigger.create({trigger:el,start:()=> 'top top+='+headerHeight(),end:()=> 'bottom top+='+headerHeight(),invalidateOnRefresh:true,onToggle:s=>{el.dataset.cinemaVisible=String(s.isActive)},onRefresh:s=>{el.dataset.cinemaVisible=String(s.isActive)}});
 el.dataset.cinemaVisible=String(headerTrigger.isActive);
 mm.add('(prefers-reduced-motion: no-preference)',()=>{
 el.classList.add('cinema-motion-ready');
 const ctx=gsap.context(()=>{
  const header=()=>document.querySelector('.site-header')?.getBoundingClientRect().height||0;
  for(const section of el.querySelectorAll<HTMLElement>('[data-cinema]')){
   const pin=section.querySelector<HTMLElement>('.cinema-stage');if(!pin)continue;
   const tl=gsap.timeline({scrollTrigger:{trigger:section,start:()=> 'top top+='+header(),end:'bottom bottom',scrub:1.2,invalidateOnRefresh:true,onUpdate:s=>{section.dataset.cinemaProgress=s.progress.toFixed(3)}}});
   switch(section.dataset.cinema){
    case 'architecture':{
     const backdrop=pin.querySelector('.cinema-architecture-backdrop');
     const tower=pin.querySelector('.cinema-tower-image'),title=pin.querySelector('.cinema-tower-heading'),copy=pin.querySelector('.cinema-tower-copy'),ring=pin.querySelector('.cinema-arch-ring'),facade=pin.querySelector('.cinema-arch-image'),disc=pin.querySelector('.cinema-tower .cinema-disc')||pin.querySelector('.cinema-disc');
     tl.fromTo(backdrop,{scale:1.12,opacity:.4},{scale:1,opacity:1,duration:.5,ease:'none'},0).fromTo(tower,{yPercent:45,scale:.66},{yPercent:-6,scale:1.18,duration:.46,ease:'none'},0)
       .fromTo(title,{yPercent:0},{yPercent:-115,opacity:0,duration:.38,ease:'power1.inOut'},.10)
       .to([copy,disc],{autoAlpha:0,duration:.18},.35)
       .fromTo(ring,{clipPath:'circle(0% at 50% 100%)'},{clipPath:'circle(150% at 50% 100%)',duration:.40,ease:'power1.inOut'},.46)
        .fromTo(facade,{clipPath:'inset(100% 50% 0% 50% round 50% 50% 0% 0%)',scale:1.22},{clipPath:'inset(18% 33% 8% 33% round 48% 48% 0% 0%)',scale:1.12,duration:.18,ease:'power2.out'},.52)
       .to(facade,{clipPath:'inset(0% 0% 0% 0% round 0% 0% 0% 0%)',scale:1,duration:.31,ease:'power1.inOut'},.70)
       .to(facade,{scale:1.02,duration:.14,ease:'none'},.96);
     break;}
    case 'joy':tl.fromTo(pin.querySelector('.cinema-joy-title'),{yPercent:18},{yPercent:-20,duration:1,ease:'none'},0).fromTo(pin.querySelector('.cinema-joy-ornament'),{yPercent:15,rotation:-16,scale:.82},{yPercent:-18,rotation:12,scale:1.1,duration:1,ease:'none'},0);break;
    case 'ribbon':tl.fromTo(pin.querySelector('.cinema-ribbon-image'),{xPercent:-8,scale:.87},{xPercent:5,scale:1.10,duration:1,ease:'none'},0);break;
   }
   const strokes=pin.querySelectorAll('.ribbon-draw'),pulses=pin.querySelectorAll('.ribbon-pulse');
   if(strokes.length)tl.fromTo(strokes,{strokeDasharray:'1 1',strokeDashoffset:1},{strokeDashoffset:0,duration:.8,stagger:.015,ease:'none'},0);
   if(pulses.length)tl.fromTo(pulses,{strokeDashoffset:.22},{strokeDashoffset:-.95,duration:1,ease:'none'},0);
  }
  for(const ribbon of el.querySelectorAll<SVGElement>('.cinema-intro-light .cinema-ribbon-svg')){
   const strokes=ribbon.querySelectorAll('.ribbon-draw'),pulses=ribbon.querySelectorAll('.ribbon-pulse');
   gsap.fromTo(strokes,{strokeDasharray:'1 1',strokeDashoffset:1},{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:ribbon.closest('.cinema-intro'),start:'top 90%',end:'center 25%',scrub:1.1}});
   gsap.fromTo(pulses,{strokeDashoffset:.22},{strokeDashoffset:-.95,ease:'none',scrollTrigger:{trigger:ribbon.closest('.cinema-intro'),start:'top bottom',end:'bottom top',scrub:1.1}});
  }
  for(const media of el.querySelectorAll<HTMLElement>('[data-cinema-parallax]'))gsap.fromTo(media,{yPercent:-4,scale:1.07},{yPercent:4,scale:1.15,ease:'none',scrollTrigger:{trigger:media.parentElement,start:'top bottom',end:'bottom top',scrub:1}});
  const interior=el.querySelector<HTMLElement>('.cinema-interiors'),selection=el.querySelector<HTMLElement>('.cinema-projects');
  if(interior&&selection){
   gsap.fromTo(interior,{'--interior-shade':0},{'--interior-shade':.62,ease:'none',scrollTrigger:{trigger:selection,start:'top 95%',end:'top 40%',scrub:1.2}});
   gsap.fromTo(selection.querySelector('.cinema-display'),{y:45},{y:0,ease:'none',scrollTrigger:{trigger:selection,start:'top bottom',end:'top 25%',scrub:1.2}});
  }
  for(const title of el.querySelectorAll<HTMLElement>('[data-lines]')){
   const lines=title.querySelectorAll(':scope > span');if(!lines.length)continue;
   gsap.fromTo(lines,{clipPath:'inset(0 0 100% 0)',y:30},{clipPath:'inset(0 0 0% 0)',y:0,stagger:.12,ease:'power2.out',scrollTrigger:{trigger:title,start:'top 95%',end:'top 35%',scrub:1.1}});
  }
  for(const title of el.querySelectorAll<HTMLElement>('[data-cinema-reveal]'))gsap.fromTo(title,{y:40,opacity:.35},{y:0,opacity:1,ease:'none',scrollTrigger:{trigger:title,start:'top 95%',end:'top 50%',scrub:1}});
 },el);
 const frame=requestAnimationFrame(()=>ScrollTrigger.refresh());return()=>{cancelAnimationFrame(frame);ctx.revert();el.classList.remove('cinema-motion-ready')};
 });return()=>{headerTrigger.kill();delete el.dataset.cinemaVisible;mm.revert()}
 },[]);
 return <div id="decouvrir" ref={root} className="cinema-story">{children}</div>
}
