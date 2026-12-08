'use client';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import {useEffect,useRef,useState} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {SceneGate} from '@/scenes/shared/SceneGate';
import {chapterAt,chapters,photoLayers,visitImages,viewAngles,rooms,type FreeControls} from './route';
const Scene=dynamic(()=>import('./VisitScene'),{ssr:false,loading:()=>null});
const keys:Record<string,string>={w:'forward',z:'forward',ArrowUp:'forward',s:'back',ArrowDown:'back',a:'left',q:'left',ArrowLeft:'left',d:'right',ArrowRight:'right'};
export default function VisitExperience(){
 const root=useRef<HTMLElement>(null),stage=useRef<HTMLDivElement>(null),progress=useRef(0),pointer=useRef({x:0,y:0});
 const controls=useRef<FreeControls>({active:false,keys:new Set(),yaw:0,pitch:0,spawn:0});
 const [chapter,setChapter]=useState(0),[ready,setReady]=useState(false),[free,setFree]=useState(false),[menu,setMenu]=useState(false);
 const freeButton=useRef<HTMLButtonElement>(null),drag=useRef<{x:number;y:number;id:number}|null>(null);
 useEffect(()=>{
  const el=root.current,view=stage.current;if(!el||!view)return;
  const stopFree=()=>{controls.current.active=false;controls.current.keys.clear();drag.current=null;setFree(false)};
  gsap.registerPlugin(ScrollTrigger);const mm=gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   el.classList.add('is-visit-scroll');
   const update=(p:number)=>{if(controls.current.active&&Math.abs(p-progress.current)>.002)stopFree();progress.current=p;el.dataset.visitProgress=p.toFixed(4);setChapter(chapterAt(p));const photos=photoLayers(p);for(const [key,v] of Object.entries(photos))view.style.setProperty('--visit-'+key,String(v));view.style.setProperty('--visit-progress',String(p));view.style.setProperty('--visit-chapter-start',String(chapters[chapterAt(p)].start));};
   const st=ScrollTrigger.create({trigger:el,start:'top top',end:'bottom bottom',invalidateOnRefresh:true,onUpdate:s=>update(s.progress),onRefresh:s=>update(s.progress)});
   st.refresh();update(st.progress);const frame=requestAnimationFrame(()=>ScrollTrigger.refresh());
   return()=>{cancelAnimationFrame(frame);st.kill();el.classList.remove('is-visit-scroll');stopFree();update(0)};
  });
  const syncReady=()=>{const available=Boolean(view.querySelector('canvas[data-visit-rendered="true"]'));setReady(available);if(!available&&controls.current.active)stopFree()};
  const observer=new MutationObserver(syncReady);
  observer.observe(view,{childList:true,subtree:true,attributes:true,attributeFilter:['data-visit-rendered']});syncReady();
  const reset=()=>{pointer.current={x:0,y:0};controls.current.keys.clear();drag.current=null};
  const move=(event:PointerEvent)=>{
   if(controls.current.active){const d=drag.current;if(d&&d.id===event.pointerId){controls.current.yaw-=(event.clientX-d.x)*.004;controls.current.pitch=Math.max(-1.15,Math.min(1.15,controls.current.pitch+(d.y-event.clientY)*.004));drag.current={x:event.clientX,y:event.clientY,id:event.pointerId}}return}
   if(event.pointerType!=='mouse'||!matchMedia('(hover:hover) and (pointer:fine)').matches){pointer.current={x:0,y:0};return}const b=view.getBoundingClientRect();pointer.current={x:(event.clientX-b.left)/b.width*2-1,y:(event.clientY-b.top)/b.height*2-1};
  };
  const down=(e:PointerEvent)=>{if(!controls.current.active||(e.target instanceof Element&&e.target.closest('button,a,nav')))return;drag.current={x:e.clientX,y:e.clientY,id:e.pointerId};view.setPointerCapture(e.pointerId)};
  const up=()=>{drag.current=null};
  const keydown=(e:KeyboardEvent)=>{if(!controls.current.active)return;if(e.key==='Escape'){stopFree();freeButton.current?.focus({preventScroll:true});return}const key=keys[e.key];if(key&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();controls.current.keys.add(key)}};
  const keyup=(e:KeyboardEvent)=>{if(keys[e.key])controls.current.keys.delete(keys[e.key])};
  view.addEventListener('pointermove',move,{passive:true});view.addEventListener('pointerdown',down);view.addEventListener('pointerup',up);view.addEventListener('pointercancel',up);view.addEventListener('lostpointercapture',up);view.addEventListener('pointerleave',reset);window.addEventListener('blur',reset);window.addEventListener('keydown',keydown);window.addEventListener('keyup',keyup);
  return()=>{observer.disconnect();view.removeEventListener('pointermove',move);view.removeEventListener('pointerdown',down);view.removeEventListener('pointerup',up);view.removeEventListener('pointercancel',up);view.removeEventListener('lostpointercapture',up);view.removeEventListener('pointerleave',reset);window.removeEventListener('blur',reset);window.removeEventListener('keydown',keydown);window.removeEventListener('keyup',keyup);mm.revert()};
 },[]);
 function seek(index:number){const el=root.current;if(!el||!el.classList.contains('is-visit-scroll'))return;controls.current.active=false;controls.current.keys.clear();setFree(false);setMenu(false);window.scrollTo({top:el.getBoundingClientRect().top+scrollY+(el.offsetHeight-innerHeight)*(chapters[index].start+(index<rooms.length?.0525:.055)),behavior:'instant'})}
 function toggleFree(){const c=controls.current;if(c.active){c.active=false;c.keys.clear();setFree(false);return}if(!ready)return;const a=viewAngles(chapters[chapter].start+(chapter<rooms.length?.05:chapter===8?.055:0));c.active=true;c.spawn=chapter;c.yaw=a.yaw;c.pitch=a.pitch;c.keys.clear();setMenu(false);setFree(true)}
 return <section id="visite" className="visit-section" ref={root} aria-labelledby="visit-heading">
 <div ref={stage} className="visit-sticky" data-visit-ready={ready} data-free={free}>
 <div className="visit-world"><SceneGate preloadMargin="1000px 0px" poster={visitImages.interior} label="Référence de salle à manger" caption="RECONSTITUTION CONCEPTUELLE"><Scene progress={progress} pointer={pointer} controls={controls}/></SceneGate></div>
 {Object.entries(visitImages).map(([key,src])=><div key={key} className={'visit-photo visit-photo-'+key} aria-hidden="true" style={{opacity:free?0:undefined}}><Image src={src} alt="" width={1200} height={1600} unoptimized sizes="(max-width:767px) 94vw, 48vw" className="visit-photo-art"/></div>)}
 {!ready&&<div className={'visit-photo visit-fallback '+(chapter<8?'visit-fallback-portrait':'')} aria-hidden="true"><Image src={chapters[chapter].image} alt="" width={1200} height={1600} unoptimized sizes="100vw" className="visit-photo-art"/></div>}
 <div className="visit-shade" aria-hidden="true"/><div className="visit-frame" aria-hidden="true"/>
 <div className="visit-top"><span className="visit-sheet-index">{String(chapter+1).padStart(2,'0')} / {chapters.length} — {chapters[chapter].name.toUpperCase()}<i aria-hidden="true"/></span><span>ÉTUDE V–01<br/>VISITE CONCEPTUELLE</span></div>
 <div className="visit-copy" data-chapter={chapter} key={chapter}><span className="visit-index">{String(chapter+1).padStart(2,'0')} — {chapters[chapter].name}</span><h2 id="visit-heading">{chapters[chapter].title}</h2><p>{chapters[chapter].detail}</p></div>
 <div className="visit-controls">
 <button className="visit-room-toggle" type="button" aria-expanded={menu} aria-controls={menu?'visit-rooms':undefined} onClick={()=>setMenu(v=>!v)}>Explorer les pièces <span aria-hidden="true">{menu?'−':'+'}</span></button>
 {menu&&<nav id="visit-rooms" className="visit-rooms" aria-label="Étapes de la visite">{chapters.map((c,i)=><button type="button" key={c.name} aria-current={chapter===i?'step':undefined} onClick={()=>seek(i)}><span>{String(i+1).padStart(2,'0')}</span>{c.name}</button>)}</nav>}
 <button ref={freeButton} className="visit-free-toggle" type="button" disabled={!ready} aria-pressed={free} onClick={toggleFree}>{free?'Quitter le mode libre':'Visite libre'} <span aria-hidden="true">↗</span></button>
 </div>
 {!free&&<div className="visit-scroll-hint" aria-hidden="true">DÉFILER<span/></div>}
 {free&&<div className="visit-free-controls"><p>Glissez pour regarder · ZQSD / WASD / flèches pour marcher · Échap pour quitter</p><div className="visit-dpad">{[['forward','↑','Avancer'],['left','←','Gauche'],['back','↓','Reculer'],['right','→','Droite']].map(([key,label,name])=><button key={key} aria-label={name} onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);controls.current.keys.add(key)}} onPointerUp={()=>controls.current.keys.delete(key)} onPointerCancel={()=>controls.current.keys.delete(key)} onLostPointerCapture={()=>controls.current.keys.delete(key)} onKeyDown={e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();controls.current.keys.add(key)}}} onKeyUp={()=>controls.current.keys.delete(key)}>{label}</button>)}</div></div>}
 <div className="visit-sheet-bottom">PANAF · CONCEPT<br/>VISUELS DE RÉFÉRENCE · NON CONTRACTUELS</div>
 </div>
 <div className="visit-static"><h2>Découvrez les espaces</h2><p>Photographies et illustrations de référence fournies. L’agencement 3D est conceptuel.</p><div>{chapters.filter(c=>c.name!=='Fenêtre').map(c=><figure key={c.name}><div role="img" aria-label={'Illustration : '+c.name} style={{backgroundImage:'url('+c.image+')'}}/><figcaption>{c.name}</figcaption></figure>)}</div></div>
 </section>
}
