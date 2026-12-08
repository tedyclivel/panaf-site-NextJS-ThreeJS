'use client';
import dynamic from 'next/dynamic';
import {useEffect,useRef,useState} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {SceneGate} from '@/scenes/shared/SceneGate';
import {chapterAt,chapters,photoLayers,visitImages} from './route';
const Scene=dynamic(()=>import('./VisitScene'),{ssr:false,loading:()=>null});
export default function VisitExperience(){
 const root=useRef<HTMLElement>(null),stage=useRef<HTMLDivElement>(null),progress=useRef(0),pointer=useRef({x:0,y:0});
 const [chapter,setChapter]=useState(0);
 const [ready,setReady]=useState(false);
 useEffect(()=>{
  const el=root.current,view=stage.current;if(!el||!view)return;
  gsap.registerPlugin(ScrollTrigger);const mm=gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   el.classList.add('is-visit-scroll');
   const update=(p:number)=>{progress.current=p;el.dataset.visitProgress=p.toFixed(4);setChapter(chapterAt(p));const photos=photoLayers(p);for(const [key,v] of Object.entries(photos))view.style.setProperty('--visit-'+key,String(v));view.style.setProperty('--visit-progress',String(p));};
   const st=ScrollTrigger.create({trigger:el,start:'top top',end:'bottom bottom',invalidateOnRefresh:true,onUpdate:s=>update(s.progress),onRefresh:s=>update(s.progress)});
   st.refresh();update(st.progress);const frame=requestAnimationFrame(()=>ScrollTrigger.refresh());
   return()=>{cancelAnimationFrame(frame);st.kill();el.classList.remove('is-visit-scroll');update(0)};
  });
  // Only reveal the reconstruction after a canvas has actually mounted.
  const observer=new MutationObserver(()=>setReady(Boolean(view.querySelector('canvas'))));
  observer.observe(view,{childList:true,subtree:true});
  const reset=()=>{pointer.current={x:0,y:0}};
  const move=(event:PointerEvent)=>{if(event.pointerType!=='mouse'||!matchMedia('(hover:hover) and (pointer:fine)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches){reset();return}const b=view.getBoundingClientRect();pointer.current={x:(event.clientX-b.left)/b.width*2-1,y:(event.clientY-b.top)/b.height*2-1}};
  view.addEventListener('pointermove',move,{passive:true});view.addEventListener('pointerleave',reset);window.addEventListener('blur',reset);
  return()=>{observer.disconnect();view.removeEventListener('pointermove',move);view.removeEventListener('pointerleave',reset);window.removeEventListener('blur',reset);mm.revert()};
 },[]);
 function seek(index:number){const el=root.current;if(!el)return;if(!el.classList.contains('is-visit-scroll'))return;const travel=el.offsetHeight-innerHeight;window.scrollTo({top:el.getBoundingClientRect().top+scrollY+travel*chapters[index].start,behavior:'instant'})}
 return <section id="visite" className="visit-section" ref={root} aria-labelledby="visit-heading">
 <div ref={stage} className="visit-sticky" data-visit-ready={ready}>
  <div className="visit-world"><SceneGate poster={visitImages.interior} label="Référence visuelle : salle à manger" caption="RECONSTITUTION CONCEPTUELLE"><Scene progress={progress} pointer={pointer}/></SceneGate></div>
  <div className="visit-photo visit-photo-interior" aria-hidden="true" style={{backgroundImage:'url('+visitImages.interior+')'}}/>
  <div className="visit-photo visit-photo-facade" aria-hidden="true" style={{backgroundImage:'url('+visitImages.facade+')'}}/>
  <div className="visit-photo visit-photo-exterior" aria-hidden="true" style={{backgroundImage:'url('+visitImages.exterior+')'}}/>
  <div className="visit-shade" aria-hidden="true"/>
  <div className="visit-top"><span>03 / EXPÉRIENCE IMMERSIVE</span><span>VISITE CONCEPTUELLE · NON CONTRACTUELLE</span></div>
  <div className="visit-copy"><span className="visit-index">0{chapter+1} / 05 — {chapters[chapter].name}</span><h2 id="visit-heading">{chapters[chapter].title}</h2><p>{chapters[chapter].detail}</p></div>
  <div className="visit-controls"><nav aria-label="Étapes de la visite">{chapters.map((c,i)=><button type="button" key={c.name} aria-current={chapter===i?'step':undefined} onClick={()=>seek(i)}><span>0{i+1}</span><span>{c.name}</span></button>)}</nav><div className="visit-progress"><span/></div><p className="visit-hint">DÉFILER POUR AVANCER · REMONTER POUR REVENIR</p><a href="#visite" className="visit-restart">Recommencer la visite ↗</a></div>
 </div>
 <div className="visit-static"><h2>Découvrez les espaces</h2><p>Images de référence fournies. L’agencement intermédiaire est une proposition conceptuelle, et non un relevé de la maison.</p><div>{[[visitImages.interior,'Salle à manger'],[visitImages.facade,'Façade'],[visitImages.exterior,'Vue extérieure']].map(([src,label])=><figure key={src}><div role="img" aria-label={label} style={{backgroundImage:'url('+src+')'}}/><figcaption>{label}</figcaption></figure>)}</div></div>
 </section>
}
