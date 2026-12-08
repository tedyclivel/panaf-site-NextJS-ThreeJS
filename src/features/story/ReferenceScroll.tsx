'use client';
import Image from 'next/image';
import {useEffect,useRef,useState} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import PanafPortfolio from './PanafPortfolio';
import {enhancedSrc} from '@/lib/enhancedMedia';


const base='/images/reference-scroll/';
type Photo={file:string;fallback:string;alt:string};
const photos={
 tower:{file:'tower.webp',fallback:'/images/visit/ref-tower.webp',alt:'Tour aux lignes verticales et à la façade dorée'},
 entrance:{file:'/images/reference-scroll/panaf-projet-hd.svg',fallback:enhancedSrc('perspective-batiment.webp'),alt:'Perspective architecturale du bâtiment Sa Majesté Nga Ayissi fournie par PANAF'},
 architects:{file:enhancedSrc('equipe-terrain.webp'),fallback:'/images/originals/equipe-terrain.webp',alt:'Équipe PANAF sur le terrain'},
 project:{file:enhancedSrc('perspective-batiment.webp'),fallback:'/images/visit/ref-tower.webp',alt:'Perspective de bâtiment fournie par PANAF'},
 couple:{file:enhancedSrc('villa-toit-rouge.webp'),fallback:'/images/concepts/lifestyle.webp',alt:'Perspective résidentielle à toiture rouge'},
 family:{file:enhancedSrc('maison-toit-bleu.webp'),fallback:'/images/concepts/garden.webp',alt:'Perspective de maison à toiture bleue'},
 sport:{file:'sport.webp',fallback:'/images/concepts/sport.webp',alt:'Couple pratiquant une activité sportive'},
 shopping:{file:'shopping.webp',fallback:'/images/concepts/lifestyle.webp',alt:'Couple dans un espace commercial'},
 child:{file:'child.webp',fallback:'/images/concepts/garden.webp',alt:'Moment de complicité entre parent et enfant'},
 culture:{file:'culture.jpg',fallback:'/images/concepts/detail.webp',alt:'Musicienne pendant une répétition'},
 market:{file:'market.jpg',fallback:'/images/concepts/lifestyle.webp',alt:'Scène de marché et de vie de quartier'},
 lounge:{file:enhancedSrc('interieur.webp'),fallback:'/images/concepts/interior.webp',alt:'Ambiance de salon lumineux fournie par PANAF'},
 hall:{file:'lobby-hall.webp',fallback:'/images/concepts/entrance.webp',alt:'Hall traversant avec mobilier et personnes en mouvement'},
 mail:{file:enhancedSrc('sejour.webp'),fallback:'/images/concepts/detail.webp',alt:'Ambiance de salle à manger fournie par PANAF'},
 elevator:{file:enhancedSrc('chambre.webp'),fallback:'/images/concepts/bedroom.webp',alt:'Ambiance de chambre fournie par PANAF'},
} satisfies Record<string,Photo>;

function RefPhoto({photo,className='',sizes='(max-width: 767px) 100vw, 55vw',showFallbackCaption=true}:{photo:Photo;className?:string;sizes?:string;showFallbackCaption?:boolean}){
 const [failed,setFailed]=useState(false);
 return <figure className={'sr-photo '+className} data-reference-fallback={failed}>
  <div className="sr-photo-media"><Image src={failed?photo.fallback:photo.file.startsWith('/')?photo.file:base+photo.file} alt={failed?'Illustration de remplacement — visuel de référence':photo.alt} fill unoptimized sizes={sizes} onError={()=>setFailed(true)}/></div>
  {failed&&showFallbackCaption&&<figcaption>Visuel de remplacement · non contractuel</figcaption>}
 </figure>
}
function Marble({src}:{src:string}){
 const preview=base+'marble-hd.svg';
 const [failed,setFailed]=useState(false);
 return <div className="sr-marble"><Image src={failed?preview:src} alt="Deux disques de marbre entourés d’un anneau doré" fill unoptimized sizes="(max-width: 767px) 87vw, 49vw" onError={()=>setFailed(true)}/></div>
}
function Ribbon({name}:{name:string}){
 const path=name==='panaf-soph'?'M 985 160 C 730 105 200 236 245 355 C 278 467 652 540 1042 526':'M 835 490 C 1080 350 1230 74 930 130 C 700 170 223 378 174 495 C 135 588 510 420 588 420';
 return <svg className="sr-ribbon" viewBox="0 0 1200 650" fill="none" aria-hidden="true">
  <defs><linearGradient id={name+'-gold'} x1="0" y1="1" x2="1" y2="0"><stop stopColor="#8a423a" stopOpacity=".05"/><stop offset=".25" stopColor="#ef9865"/><stop offset=".48" stopColor="#fff0c0"/><stop offset=".63" stopColor="#ffcf8e"/><stop offset="1" stopColor="#9c4a39" stopOpacity=".15"/></linearGradient><filter id={name+'-glow'} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="15"/></filter></defs>
  <path d={path} pathLength="1" stroke={'url(#'+name+'-gold)'} strokeWidth="33" filter={'url(#'+name+'-glow)'} opacity=".76"/>
  {Array.from({length:6},(_,i)=><path key={i} d={path} transform={'translate(0 '+(i-2.5)*3+')'} pathLength="1" stroke={'url(#'+name+'-gold)'} strokeWidth={i===3?5:1.8} opacity={.5+i*.07} strokeLinecap="round"/>)}
 </svg>
}
const companyPhoto=(file:string,alt:string):Photo=>({file:enhancedSrc(file),fallback:enhancedSrc('perspective-batiment.webp'),alt});
const life=[
 {title:'Imaginer son habitat',text:'Des perspectives architecturales pour penser les espaces de vie.',photo:companyPhoto('villa-toit-rouge.webp','Perspective résidentielle fournie par PANAF')},
 {title:'Construire ensemble',text:'Le travail des équipes sur le terrain, de l’étude à la préparation des projets.',photo:companyPhoto('equipe-terrain.webp','Équipe PANAF sur le terrain')},
 {title:'Profiter du quotidien',text:'Des projets d’habitat pensés pour les usages et le confort du quotidien.',photo:photos.entrance},
 {title:'Grandir ensemble',text:'Imaginer des espaces pour les familles et les moments partagés.',photo:companyPhoto('maison-toit-bleu.webp','Perspective de maison à toiture bleue')},
 {title:'Donner forme aux projets',text:'Les métiers et les interventions qui accompagnent la construction.',photo:companyPhoto('chantier.webp','Visuel de chantier fourni par PANAF')},
];
const interiors=[
 {title:'Le hall',photo:photos.hall},{title:'Le salon',photo:photos.lounge},
 {title:'La salle à manger',photo:photos.mail},{title:'La chambre',photo:photos.elevator},
];
const wrap=(n:number,len:number)=>(n%len+len)%len;
// Four photos and one intentional ivory pause, repeated in both directions.
// Absolute slot keys stay stable while visible cards travel across the viewport.
const interiorCycle=[null,1,2,3,0] as const;
function interiorSlot(n:number){return interiorCycle[wrap(n,interiorCycle.length)]}
function interiorLeft(slot:number,center:number){
 const delta=slot-center,sign=Math.sign(delta);
 let card=0,blank=0;
 for(let i=Math.min(slot,center);i<Math.max(slot,center);i++){
  for(const j of [i,i+1]){if(interiorSlot(j)===null)blank+=.5;else card+=.5}
 }
 return `calc(50% + ${card*sign} * var(--sr-card) + ${blank*sign} * var(--sr-blank) + ${delta} * var(--sr-spacing) - var(--sr-card) / 2)`;
}
function Carousel({kind}:{kind:'life'|'interior'}){
 const slides=kind==='life'?life:interiors;const [index,setIndex]=useState(0);const [interiorIndex,setInteriorIndex]=useState(0);const touch=useRef<{x:number;y:number}|null>(null);
 const carousel=useRef<HTMLElement>(null);
 // The automatic tour uses the same React state and transitions as manual navigation.
 // The interior cycle includes the opening and closing empty slot, but only once in a demo.
 const demoSteps=kind==='life'?life.length:interiorCycle.length+1;
 useEffect(()=>{
  const el=carousel.current;if(!el)return;
  const seek=(event:Event)=>{
   const step=(event as CustomEvent<number>).detail;
   if(!Number.isInteger(step)||step<0||step>=demoSteps)return;
   if(kind==='life')setIndex(step);else setInteriorIndex(step);
  };
  el.addEventListener('panaf:auto-carousel',seek);
  return()=>el.removeEventListener('panaf:auto-carousel',seek);
 },[kind,demoSteps]);
 const move=(n:number)=>{
  if(kind==='life'){setIndex(i=>Math.max(0,Math.min(slides.length-1,i+n)));return}
  setInteriorIndex(i=>i+n);
 };
 const activeInterior=interiorSlot(interiorIndex);
 return <section ref={carousel} data-auto-carousel={kind} data-auto-steps={demoSteps} data-auto-step={kind==='life'?index:interiorIndex} className={'sr-carousel sr-carousel-'+kind} data-opened={kind==='interior'&&activeInterior!==null} aria-label={kind==='life'?'Scènes de vie':'Galerie des intérieurs'} onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}}} onTouchStart={e=>{const t=e.touches[0];if(t)touch.current={x:t.clientX,y:t.clientY}}} onTouchEnd={e=>{const t=e.changedTouches[0],s=touch.current;if(t&&s&&Math.abs(t.clientX-s.x)>55&&Math.abs(t.clientX-s.x)>Math.abs(t.clientY-s.y)*1.4)move(t.clientX<s.x?1:-1);touch.current=null}}>
  {kind==='life'&&<div className="sr-life-copy"><div className="sr-count">0{index+1}<small>UNIVERS PANAF</small></div><div className="sr-life-text" aria-live="polite"><div className="sr-life-description" key={index}><h3>{slides[index].title}</h3><p>{life[index].text}</p><small className="sr-life-source">Visuel fourni par PANAF · non contractuel</small></div></div><div className="sr-life-nav"><span>0{index+1} / 0{slides.length}</span><div className="sr-life-controls"><button type="button" disabled={index===0} onClick={()=>move(-1)} aria-label="Scène précédente"><svg viewBox="0 0 32 20" width="32" height="20" fill="none" aria-hidden="true"><path d="M29 10H4m8-7-8 7 8 7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg></button><button type="button" disabled={index===slides.length-1} onClick={()=>move(1)} aria-label="Scène suivante"><svg viewBox="0 0 32 20" width="32" height="20" fill="none" aria-hidden="true"><path d="M3 10h25m-8-7 8 7-8 7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg></button></div></div></div>}
  <div className="sr-gallery-window" data-interior-index={kind==='interior'?interiorIndex:undefined}
   data-interior-phase={kind==='interior'?(activeInterior===null?'opening':'photo'):undefined}
   onPointerMove={kind==='interior'?e=>{
    if(e.pointerType!=='mouse')return;
    const el=e.currentTarget,rect=el.getBoundingClientRect();
    const x=e.clientX-rect.left,y=e.clientY-rect.top;
    el.style.setProperty('--sr-cursor-x',x+'px');
    el.style.setProperty('--sr-cursor-y',y+'px');
    el.dataset.direction=x<rect.width/2?'prev':'next';
    el.dataset.pointer='true';
   }:undefined}
   onPointerLeave={kind==='interior'?e=>{delete e.currentTarget.dataset.pointer}:undefined}
   onPointerCancel={kind==='interior'?e=>{delete e.currentTarget.dataset.pointer}:undefined}
   onPointerDown={kind==='interior'?e=>{if(e.pointerType!=='mouse')delete e.currentTarget.dataset.pointer}:undefined}>
   {kind==='interior'?Array.from({length:9},(_,i)=>interiorIndex+i-4).map(slot=>{
    const photoIndex=interiorSlot(slot);if(photoIndex===null)return null;
    const slide=interiors[photoIndex],pos=slot-interiorIndex;
    return <div className="sr-slide" data-position={pos} data-photo-index={photoIndex} style={{left:interiorLeft(slot,interiorIndex)}} key={slot} aria-hidden={Math.abs(pos)>1}><RefPhoto photo={slide.photo}/></div>
   }):slides.map((slide,i)=>{
    const pos=Math.max(-2,Math.min(2,i-index));
    return <div className="sr-slide" data-position={pos} key={slide.title} aria-hidden={pos!==0}><RefPhoto photo={slide.photo} showFallbackCaption={false}/></div>
   })}
   {kind==='interior'&&<>
    <button type="button" className="sr-button sr-disc sr-prev" onClick={()=>move(-1)} aria-label="Intérieur précédent"><span aria-hidden="true">←</span></button>
    <button type="button" className="sr-button sr-disc sr-next" onClick={()=>move(1)} aria-label="Intérieur suivant"><span aria-hidden="true">→</span></button>
    <span className="sr-follow-cursor" aria-hidden="true"><svg viewBox="0 0 32 20" width="32" height="20" fill="none"><path d="M3 10h25m-8-7 8 7-8 7" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
   </>}
  </div>
  {kind==='interior'&&<p className="sr-gallery-caption" aria-live="polite">{activeInterior===null?'Explorer les quatre ambiances':('0'+(activeInterior+1)+' / 0'+interiors.length+' — '+interiors[activeInterior].title)}</p>}
 </section>
}

const clamp=(n:number)=>Math.min(1,Math.max(0,n));
const ease=(p:number,a:number,b:number)=>{const t=clamp((p-a)/(b-a));return t*t*(3-2*t)};
export default function ReferenceScroll({marbleSrc=base+'marble-hd.svg'}:{marbleSrc?:string}){
 const root=useRef<HTMLElement>(null);const [mapExpanded,setMapExpanded]=useState(false);
 useEffect(()=>{const frame=requestAnimationFrame(()=>ScrollTrigger.refresh());return()=>cancelAnimationFrame(frame)},[mapExpanded]);
 useEffect(()=>{
  const el=root.current;if(!el)return;gsap.registerPlugin(ScrollTrigger);const mm=gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   el.classList.add('sr-motion');
   const triggers=Array.from(el.querySelectorAll<HTMLElement>('[data-sr-scroll]')).map(track=>{
    const stage=track.querySelector<HTMLElement>('.sr-stage')||track;
    const update=(p:number)=>{
     stage.style.setProperty('--sr-p',String(p));stage.style.setProperty('--sr-ring',String(ease(p,.03,.47)));stage.style.setProperty('--sr-reveal',String(ease(p,.14,.63)));
     stage.style.setProperty('--sr-dark',String(ease(p,.87,1)));
     stage.style.setProperty('--sr-draw',String(ease(p,.18,.72)));
     const outro=stage.querySelector<HTMLElement>('.sr-outro-content');if(outro)outro.inert=ease(p,.14,.63)<.9;
    };
    const pinned=track.matches('.sr-arch-track,.sr-outro-track');
    const st=ScrollTrigger.create({trigger:track,start:pinned?'top top':'top bottom',end:pinned?'bottom bottom':'bottom top',invalidateOnRefresh:true,onUpdate:s=>update(s.progress),onRefresh:s=>update(s.progress)});update(st.progress);return st;
   });
   // One trigger per editorial composition, not per image. All layers use native scroll progress.
   const depthNodes=Array.from(el.querySelectorAll<HTMLElement>('.sr-architecture,.sr-life-mosaic,.sr-carousel,.sr-location,.sr-interior-editorial'));
   const depthTriggers=depthNodes.map(node=>{
    const update=(p:number)=>node.style.setProperty('--sr-depth',String(p));
    const st=ScrollTrigger.create({trigger:node,start:'top bottom',end:'bottom top',invalidateOnRefresh:true,onUpdate:s=>update(s.progress),onRefresh:s=>update(s.progress)});
    update(st.progress);return st;
   });
   // Each photograph has its own viewport-relative progress. Carousel slides
   // share the fixed gallery viewport so a horizontal transition cannot reset depth.
   const photoNodes=Array.from(el.querySelectorAll<HTMLElement>('.sr-architecture .sr-photo,.sr-life-mosaic .sr-photo,.sr-carousel .sr-gallery-window'));
   const photoTriggers=photoNodes.map(node=>{
    const update=(p:number)=>node.style.setProperty('--sr-photo-depth',String(p));
    const st=ScrollTrigger.create({trigger:node,start:'top bottom',end:'bottom top',invalidateOnRefresh:true,onUpdate:s=>update(s.progress),onRefresh:s=>update(s.progress)});
    update(st.progress);return st;
   });
   const frame=requestAnimationFrame(()=>ScrollTrigger.refresh());
   return()=>{cancelAnimationFrame(frame);[...triggers,...depthTriggers,...photoTriggers].forEach(s=>s.kill());depthNodes.forEach(node=>node.style.removeProperty('--sr-depth'));photoNodes.forEach(node=>node.style.removeProperty('--sr-photo-depth'));const outro=el.querySelector<HTMLElement>('.sr-outro-content');if(outro)outro.inert=false;el.classList.remove('sr-motion')};
  });return()=>mm.revert();
 },[]);
 return <section ref={root} id="art-de-vivre" className="panaf-scroll" aria-label="Architecture, art de vivre et intérieurs">
  <style>{styles}</style>
  <div className="sr-arch-track" data-sr-scroll>
   <div className="sr-arch-stage sr-stage">
    <div className="sr-arch-tower"><RefPhoto photo={{file:'tower.webp',fallback:'/images/visit/ref-tower.webp',alt:'Étude de silhouette architecturale'}}/></div>
    <div className="sr-arch-paper"/><div className="sr-arch-reveal"><RefPhoto photo={photos.entrance} sizes="100vw" showFallbackCaption={false}/><div className="sr-arch-shade"/></div>
   </div>
  </div>
  <section className="sr-project-caption" aria-label="Présentation du projet"><div><span>PROJET ARCHITECTURAL · PERSPECTIVE FOURNIE</span><h2>Sa Majesté Nga Ayissi</h2></div><p>Une perspective architecturale fournie par PANAF.<small>Visuel de référence · non contractuel</small></p></section>
  <section className="sr-ivory sr-architecture">
   <p className="sr-manifesto">L’architecture traverse le temps. Elle donne forme aux usages, à la lumière et à la beauté des espaces que nous habitons.</p>
   <div className="sr-architecture-grid">
    <div className="sr-architecture-copy"><span className="sr-kicker">01 / ARCHITECTURE</span><p>Nous imaginons des espaces où chaque détail participe à une vision d’ensemble : les lignes, les matières, la lumière et les proportions.</p><div className="sr-atelier"><span>LES ÉQUIPES SUR LE TERRAIN</span><RefPhoto photo={photos.architects}/><small>Photographie fournie par PANAF</small></div></div>
    <RefPhoto photo={photos.project} className="sr-architecture-image"/>
    <a className="sr-button sr-disc sr-architecture-disc" href="#sr-interieurs">ARCHITECTURE <span aria-hidden="true">↘</span></a>
   </div>
  </section>
  <section className="sr-joy-track" data-sr-scroll>
   <div className="sr-stage sr-joy-stage"><h2 className="sr-joy-title"><span>LA JOIE</span><span>DE <i>CHAQUE</i></span><span>JOUR</span></h2><Ribbon name="panaf-joy"/><span className="sr-joy-kicker">02 / L’ART DE VIVRE</span></div>
  </section>
  <section className="sr-life sr-pad"><div className="sr-life-mosaic"><RefPhoto photo={photos.couple} className="sr-life-large"/><RefPhoto photo={photos.family} className="sr-life-small"/><p>Un lieu de vie se construit aussi autour des moments partagés, des rencontres et des plaisirs simples. PANAF accompagne les projets d’habitat qui s’inscrivent dans le quotidien.</p></div><p className="sr-life-note">Des espaces pensés pour le confort, les usages et le lien avec leur environnement.</p><Carousel kind="life"/></section>
  <PanafPortfolio/>
  <section id="plan-urbain" className="sr-location" data-expanded={mapExpanded} aria-label="Plan d’ambiance">
   <div id="sr-map-art" className="sr-map">
    <Image src={base+'urban-map.svg'} alt="Plan urbain illustratif, réseau de rues, rivière et quartiers dans des tons bleu nuit et cuivre" fill unoptimized sizes="100vw"/>
   </div>
   <span className="sr-map-label">PLAN D’AMBIANCE · NON GÉOGRAPHIQUE</span>
   <button type="button" className="sr-button sr-map-button" aria-expanded={mapExpanded} aria-controls="sr-map-art" aria-label={mapExpanded?'Réduire le plan':'Plan urbain — Agrandir le plan'} onClick={()=>setMapExpanded(v=>!v)}>
    <span className="sr-map-arrow" aria-hidden="true">{mapExpanded?'−':'↗'}</span>
    <span className="sr-map-cta-text">{mapExpanded?'Réduire':'Plan urbain'}</span>
    <span className="sr-map-towers"><Image src={base+'map-towers.svg'} alt="" fill unoptimized sizes="159px"/></span>
   </button>
  </section>
  <section className="sr-soph-track" data-sr-scroll><div className="sr-stage sr-soph-stage"><h2>UNE TOUCHE<br/>DE RAFFINEMENT</h2><p>La rencontre de la matière, du geste et de la lumière, pour une architecture à l’élégance durable.</p><Ribbon name="panaf-soph"/><p className="sr-soph-after">La lumière et les matières dessinent des espaces à découvrir, du premier regard jusqu’aux détails les plus discrets.</p></div></section>
  <section id="sr-interieurs" className="sr-ivory sr-interiors"><div className="sr-material-track" data-sr-scroll><div className="sr-stage sr-material-stage"><h2>INTÉRIEURS</h2><Marble src={marbleSrc}/></div></div><div className="sr-interior-editorial sr-pad"><span className="sr-kicker">03 / AU CŒUR DE LA MATIÈRE</span><p>Les volumes, les ouvertures, la pierre et les finitions métalliques composent des atmosphères singulières. Chaque espace est une invitation à découvrir une autre façon d’habiter.</p><small>Les images d’intérieur sont des références fournies et des illustrations d’ambiance ; elles ne constituent pas des preuves de réalisations PANAF.</small></div><Carousel kind="interior"/></section><section className="sr-outro-track" data-sr-scroll><div className="sr-stage sr-outro-stage"><div className="sr-outro-blueprint" aria-hidden="true"/><div className="sr-outro-content"><span>04 / DÉCOUVRIR LES ESPACES</span><h2>VISITE<br/>VIRTUELLE</h2><a href="#visite" className="sr-button">Entrer dans la résidence <span aria-hidden="true">↘</span></a></div></div></section>
 </section>
}

const styles=`
.panaf-scroll{--sr-navy:#0d1f39;--sr-ivory:#f8f0e8;--sr-copper:#e34a60;--sr-gutter:4.15vw;background:var(--sr-navy);color:var(--sr-ivory);overflow:clip;font-family:'PANAF Gilroy',var(--font-inter),Arial,sans-serif;isolation:isolate}
.panaf-scroll :is(h2,h3,p,figure){margin:0}.panaf-scroll h2,.sr-manifesto,.sr-interior-editorial>p,.sr-life-mosaic>p{font-family:'PANAF Decart',var(--font-manrope),Arial,sans-serif;font-weight:300;letter-spacing:-.04em}.sr-pad{padding:clamp(4rem,8vw,9rem) var(--sr-gutter)}.sr-ivory{background:var(--sr-ivory);color:var(--sr-navy)}.sr-kicker{font-size:.75rem;letter-spacing:.09em;color:#a04a39}.sr-photo{position:relative;overflow:hidden;min-width:0;background:#26384b}.sr-photo img{object-fit:cover}.sr-photo figcaption{position:absolute;bottom:0;left:0;max-width:100%;padding:.4rem .6rem;font-size:.65rem;background:#0d1f39;color:#fff;z-index:2}.sr-reference{position:absolute;bottom:2%;left:var(--sr-gutter);z-index:4;font-size:.65rem;letter-spacing:.07em;background:#0d1f39dc;padding:.35rem .55rem}
.sr-button{display:inline-flex;align-items:center;justify-content:center;gap:.75rem;background:linear-gradient(90deg,#c8102e,#a30d25);color:#fff;border:1px solid #e34a60;min-height:48px;padding:.8rem 1.4rem;text-decoration:none;font:inherit;cursor:pointer;transition:box-shadow .25s,background .25s}.sr-button:hover{background:#a30d25;color:white;box-shadow:0 0 24px #c8102e48}.sr-button:focus-visible{outline:3px solid #ff758b;outline-offset:4px}.sr-disc{border-radius:50%;aspect-ratio:1;width:clamp(54px,6vw,112px);padding:0;flex-shrink:0;font-size:1.5rem}
.sr-stage{position:relative;isolation:isolate;overflow:hidden;min-height:75svh;--sr-p:0;--sr-ring:0;--sr-reveal:0;--sr-dark:0;--sr-draw:1}.sr-motion [data-sr-scroll]>.sr-stage{position:sticky;top:0;height:100svh;min-height:0}
.sr-arch-track{position:relative}.sr-motion .sr-arch-track{height:300svh}.sr-arch-stage{height:100svh}.sr-arch-tower{position:absolute;inset:0;background:var(--sr-navy);display:grid;place-items:center}.sr-arch-tower .sr-photo{width:min(60vw,780px);height:100%;background:transparent;transform:translateY(calc(var(--sr-p)*-22%))}.sr-arch-tower .sr-photo img{object-fit:contain;object-position:center top}.sr-arch-paper,.sr-arch-reveal,.sr-arch-reveal .sr-photo,.sr-arch-shade{position:absolute;inset:0}.sr-arch-paper{background:var(--sr-ivory)}.sr-motion .sr-arch-paper{clip-path:circle(calc(9vmax + var(--sr-ring)*145vmax) at 50% 100%)}.sr-motion .sr-arch-reveal{clip-path:circle(calc(var(--sr-reveal)*152vmax) at 50% 100%)}.sr-arch-reveal .sr-photo img{object-position:50% 65%;transform:scale(calc(1.1 - var(--sr-reveal)*.1))}.sr-arch-shade{background:#0d1f39;opacity:calc(var(--sr-dark)*.5);pointer-events:none}
.sr-architecture{position:relative;padding-top:clamp(5rem,13vw,14rem);background-image:radial-gradient(ellipse at 50% -50%,transparent 69%,#e34a6035 69.1%,transparent 69.3%)}.sr-manifesto{text-transform:uppercase;text-align:center;font-size:clamp(1.8rem,3.15vw,4.3rem);line-height:1.22;max-width:80%;margin:0 auto clamp(5rem,13vw,15rem)!important}.sr-architecture-grid{position:relative;display:grid;grid-template-columns:1fr 1fr;align-items:stretch}.sr-architecture-copy{padding:3vw var(--sr-gutter);display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;gap:clamp(3rem,10vw,11rem)}.sr-architecture-copy>p{text-transform:uppercase;font-size:clamp(1rem,1.45vw,1.55rem);max-width:27ch;line-height:1.45}.sr-atelier{width:min(58%,400px);display:grid;gap:.65rem;font-size:.65rem;letter-spacing:.06em}.sr-atelier .sr-photo{aspect-ratio:516/338}.sr-atelier small{font-size:.6rem}.sr-architecture-image{height:clamp(450px,58vw,980px)}.sr-architecture-image img{object-position:center 60%}.sr-architecture-disc{position:absolute;left:50%;top:47%;transform:translate(-50%,-50%);width:clamp(95px,10vw,185px);font-size:clamp(.6rem,.8vw,.85rem);flex-direction:column;z-index:3}
.sr-joy-track,.sr-soph-track,.sr-material-track{position:relative}.sr-motion .sr-joy-track{height:255svh}.sr-joy-stage{display:flex;align-items:center;padding:var(--sr-gutter);background:var(--sr-navy)}.sr-joy-title{width:100%;position:relative;z-index:2;display:grid;line-height:.91;color:var(--sr-copper);font-size:clamp(3rem,14vw,17rem);text-transform:uppercase}.sr-joy-title span{display:block}.sr-joy-title span:nth-child(2){display:flex;justify-content:space-between;white-space:nowrap}.sr-joy-title i{font-style:normal}.sr-joy-title span:last-child{text-align:right}.sr-motion .sr-joy-title{transform:translateY(calc((.5 - var(--sr-p))*23svh))}.sr-ribbon{position:absolute;inset:12% 10% 0;width:80%;height:88%;z-index:1;pointer-events:none;mix-blend-mode:screen;overflow:visible;transform:translateY(calc((.5 - var(--sr-p))*16svh)) rotate(-8deg)}.sr-motion .sr-ribbon path{stroke-dasharray:1 1;stroke-dashoffset:calc(1 - var(--sr-draw))}.sr-joy-kicker{position:absolute;left:var(--sr-gutter);bottom:4%;font-size:.7rem;letter-spacing:.1em}
.sr-life{padding-top:2vw}.sr-life-mosaic{display:grid;grid-template-columns:1.05fr 1fr;gap:3vw;align-items:start}.sr-life-large{height:clamp(300px,43vw,710px)}.sr-life-small{height:clamp(160px,22vw,355px);width:48%;justify-self:end}.sr-life-mosaic>p{grid-column:2;font-size:clamp(1.45rem,2.65vw,3.5rem);line-height:1.16;text-transform:uppercase;margin-top:-18vw!important}.sr-life-note{margin:clamp(2.5rem,6vw,6rem) 0 0 auto!important;max-width:38ch;font-size:clamp(.9rem,1vw,1.15rem);line-height:1.5}
.sr-carousel{position:relative}.sr-carousel-life{display:grid;grid-template-columns:.95fr 1.05fr;gap:2vw;margin-top:clamp(4rem,9vw,10rem)}.sr-life-copy{display:flex;flex-direction:column;min-height:100%;padding-right:1vw}.sr-count{font-weight:300;font-size:clamp(4.8rem,10vw,12rem);line-height:1;color:var(--sr-copper);display:flex;align-items:flex-start;gap:1rem;font-variant-numeric:tabular-nums}.sr-count small{font:500 .7rem/1.5 'PANAF Gilroy',var(--font-inter),sans-serif;color:var(--sr-ivory);margin-top:1rem}.sr-life-text{padding:2.5rem 0;border-top:1px solid #f8f0e845;margin-top:2rem}.sr-life-text h3{font-weight:400;font-size:clamp(1.2rem,2vw,2.6rem);text-transform:uppercase;margin-bottom:1rem}.sr-life-text p{max-width:34ch;line-height:1.5}.sr-life-nav{margin-top:auto;display:flex;align-items:center;justify-content:flex-end;gap:.6rem}.sr-life-nav>span{margin-right:1rem;font-size:.75rem;letter-spacing:.1em}.sr-life-nav .sr-disc{width:56px}.sr-gallery-window{position:relative;overflow:hidden;touch-action:pan-y;height:clamp(310px,44vw,750px)}.sr-slide{position:absolute;inset:0;transition:transform .9s cubic-bezier(.22,.61,.36,1),opacity .65s;pointer-events:none;will-change:transform}.sr-slide .sr-photo{width:100%;height:100%}.sr-slide[data-position="0"]{transform:translateX(0);opacity:1;z-index:2}.sr-slide[data-position="1"]{transform:translateX(105%);opacity:.8}.sr-slide[data-position="-1"]{transform:translateX(-105%);opacity:.8}.sr-slide[data-position="2"]{transform:translateX(210%);opacity:0}.sr-carousel-life .sr-slide{right:5%}
.sr-location{position:relative;min-height:clamp(220px,30vw,470px);display:flex;align-items:center;justify-content:flex-end;padding:var(--sr-gutter)}.sr-map{position:absolute;inset:0;overflow:hidden}.sr-map svg{width:100%;height:100%;display:block;transition:transform .8s cubic-bezier(.22,.61,.36,1)}.sr-location[data-expanded=true] .sr-map svg{transform:scale(1.55)}.sr-location[data-expanded=true]{min-height:clamp(380px,65svh,760px)}.sr-map-label{position:absolute;left:var(--sr-gutter);bottom:1rem;color:#c2cedb;font-size:.65rem;letter-spacing:.07em}.sr-map-button{position:relative;z-index:2;border-radius:100px;min-width:min(300px,80vw)}
.sr-motion .sr-soph-track{height:200svh}.sr-soph-stage{padding:clamp(3rem,7vw,8rem) var(--sr-gutter);min-height:85svh;display:flex;flex-direction:column;justify-content:flex-start}.sr-soph-stage h2{font-size:clamp(2.7rem,10.5vw,13rem);line-height:.98;text-align:center;text-transform:uppercase;color:var(--sr-copper);z-index:2;position:relative}.sr-soph-stage p{position:relative;z-index:2;max-width:24ch;line-height:1.5;margin-top:clamp(3rem,10vw,11rem)}.sr-soph-stage .sr-ribbon{inset:25% 5% -20% 30%;width:65%;height:85%;opacity:.8}
.sr-motion .sr-material-track{height:185svh}.sr-material-stage{height:100svh;display:flex;align-items:flex-start;justify-content:center;background:var(--sr-ivory);color:var(--sr-navy);padding:3vw var(--sr-gutter)}.sr-material-stage h2{font-size:clamp(3rem,17vw,22rem);line-height:1;white-space:nowrap;letter-spacing:-.055em}.sr-marble{position:absolute;z-index:2;left:50%;top:23%;width:min(55vw,920px);aspect-ratio:896/741;transform:translateX(-50%);pointer-events:none}.sr-marble img{object-fit:contain}.sr-motion .sr-marble{transform:translate(-50%,calc((.5 - var(--sr-p))*18svh)) rotate(calc((var(--sr-p) - .5)*8deg))}.sr-marble .deco-ornament{height:100%;width:100%}.sr-marble .deco-fallback,.sr-marble .deco-webgl{width:100%;height:100%}
.sr-interior-editorial{display:grid;grid-template-columns:.6fr 1.4fr;gap:4vw;padding-top:clamp(3rem,8vw,9rem)}.sr-interior-editorial>p{font-size:clamp(1.5rem,2.7vw,3.5rem);line-height:1.25;text-transform:uppercase}.sr-interior-editorial>small{grid-column:2;max-width:36ch;justify-self:end;font-size:.9rem;line-height:1.5}
.sr-carousel-interior .sr-gallery-window{height:clamp(350px,49vw,870px)}.sr-carousel-interior .sr-slide{width:50%;left:25%}.sr-carousel-interior .sr-slide .sr-photo img{object-fit:cover;object-position:center 55%}.sr-carousel-interior .sr-slide[data-position="1"]{transform:translateX(103%)}.sr-carousel-interior .sr-slide[data-position="-1"]{transform:translateX(-103%)}.sr-carousel-interior .sr-disc{position:absolute;top:58%;z-index:5;transform:translateY(-50%)}.sr-prev{left:22%}.sr-next{right:22%}.sr-gallery-caption{text-align:center;padding:1.5rem var(--sr-gutter);font-size:.82rem;letter-spacing:.06em}.sr-visit-link{display:flex;justify-content:center;padding:clamp(2rem,6vw,6rem) var(--sr-gutter) clamp(4rem,9vw,10rem)}.sr-visit-link a{border-radius:100px}
@media(max-width:767px){.panaf-scroll{--sr-gutter:5vw}.sr-motion .sr-arch-track{height:235svh}.sr-arch-tower .sr-photo{width:90vw}.sr-arch-reveal .sr-photo img{object-position:50% 68%}.sr-manifesto{max-width:90%;font-size:clamp(1.55rem,5.6vw,2.8rem)}.sr-architecture-grid{grid-template-columns:1fr}.sr-architecture-copy{gap:2rem;padding-bottom:3.5rem}.sr-atelier{width:65%}.sr-architecture-image{height:105vw}.sr-architecture-disc{left:auto;right:5%;top:53%;transform:none}.sr-motion .sr-joy-track{height:200svh}.sr-joy-stage{align-items:center}.sr-joy-title{font-size:clamp(2.8rem,14vw,8rem);line-height:1.03}.sr-ribbon{inset:15% -12% 0;width:124%;height:70%}.sr-life-mosaic{grid-template-columns:1fr;gap:1.5rem}.sr-life-large{height:110vw;max-height:600px}.sr-life-small{width:55%;height:60vw;max-height:330px}.sr-life-mosaic>p{grid-column:1;margin-top:0!important;font-size:1.65rem}.sr-carousel-life{grid-template-columns:1fr;gap:1.5rem}.sr-life-text{margin-top:1rem;padding:1.2rem 0}.sr-life-nav{justify-content:flex-start}.sr-gallery-window{height:95vw;max-height:550px}.sr-carousel-life .sr-slide{right:0}.sr-location{min-height:260px}.sr-motion .sr-soph-track{height:150svh}.sr-soph-stage{padding-top:24svh}.sr-soph-stage h2{font-size:11.2vw}.sr-soph-stage .sr-ribbon{inset:27% -5% 0 5%;width:100%}.sr-motion .sr-material-track{height:155svh}.sr-material-stage{align-items:flex-start;padding-top:22svh}.sr-material-stage h2{font-size:17vw}.sr-marble{top:34%;width:87vw}.sr-interior-editorial{grid-template-columns:1fr;gap:1.5rem}.sr-interior-editorial>small{grid-column:1;justify-self:start}.sr-carousel-interior .sr-gallery-window{height:114vw;max-height:650px}.sr-carousel-interior .sr-slide{width:84%;left:8%}.sr-prev{left:2%}.sr-next{right:2%}}
@media(prefers-reduced-motion:reduce){.panaf-scroll .sr-stage{position:relative;min-height:0}.sr-arch-stage{height:75svh}.sr-arch-tower{display:none}.sr-arch-paper,.sr-arch-reveal{clip-path:none!important}.sr-arch-reveal .sr-photo img{transform:none}.sr-joy-stage,.sr-soph-stage{min-height:65svh}.sr-material-stage{height:70svh}.sr-ribbon path{stroke-dashoffset:0!important}.sr-slide,.sr-button,.sr-map svg{transition:none}.sr-marble{transform:translateX(-50%)!important}}

/* Video review: 12–19s / 21–27s / 36–43s / 44–59s.
   The recording is a visual guide, not a fixed playback timeline. */
.panaf-scroll .sr-motion{scroll-behavior:auto}
.sr-motion .sr-arch-track{height:340svh}
.sr-motion .sr-arch-paper{clip-path:circle(calc(var(--sr-ring)*150vmax) at 50% 100%)}
.sr-motion .sr-arch-reveal{clip-path:circle(calc(var(--sr-reveal)*150vmax) at 50% 100%)}
.sr-arch-tower .sr-photo{transform:translateY(calc(22% - var(--sr-p)*125%))}
.sr-arch-reveal .sr-photo img{transform:scale(calc(1.13 - var(--sr-reveal)*.13));object-position:center 62%}
.sr-arch-shade{opacity:calc(var(--sr-dark)*.65)}
.sr-architecture{position:relative;z-index:2}
.sr-motion :is(.sr-joy-track,.sr-soph-track,.sr-material-track){height:auto}
.sr-motion :is(.sr-joy-track,.sr-soph-track,.sr-material-track)>.sr-stage{position:relative;top:auto;height:auto;overflow:hidden}
.sr-motion .sr-joy-stage{display:block;min-height:135svh;padding:8svh var(--sr-gutter) 14svh}
.sr-motion .sr-joy-title{font-size:clamp(3.4rem,16.2vw,20rem);line-height:1.03;transform:none}
.sr-joy-title span:nth-child(2){margin-top:3svh}
.sr-joy-title span:last-child{margin-top:6svh;text-align:right}
.sr-joy-stage .sr-ribbon{inset:17% 9% auto;width:82%;height:72%;transform:translateY(calc((var(--sr-p) - .35)*28svh)) rotate(-6deg)}
.sr-joy-stage .sr-joy-kicker{bottom:5svh}
.sr-life-mosaic{grid-template-columns:1fr 1fr;gap:2.1vw}
.sr-life-mosaic>p{grid-column:1/-1;margin-top:0!important;max-width:none}
.sr-life-large{height:clamp(350px,37vw,740px)}
.sr-life-small{height:clamp(170px,20vw,390px);width:48%}
.sr-carousel-life{margin-right:calc(-1 * var(--sr-gutter))}
.sr-carousel-life .sr-slide{right:9%}
.sr-carousel-life .sr-slide[data-position="1"]{transform:translateX(104%)}
.sr-life-nav .sr-disc:disabled{opacity:.4;cursor:default;box-shadow:none}
.sr-motion .sr-soph-stage{min-height:155svh;padding:9svh var(--sr-gutter) 15svh}
.sr-soph-stage h2{font-size:clamp(2.6rem,11.1vw,14rem);line-height:1.06}
.sr-soph-stage p{margin-top:13svh}
.sr-soph-stage .sr-ribbon{inset:31% 11% auto;width:70%;height:51%;transform:translateY(calc((var(--sr-p) - .45)*18svh)) rotate(-10deg)}
.sr-soph-stage .sr-soph-after{align-self:flex-end;margin-top:65svh;max-width:31ch;text-transform:uppercase;font-size:clamp(1.1rem,2vw,2.1rem)}
.sr-motion .sr-material-stage{min-height:108svh;padding:8svh var(--sr-gutter) 0}
.sr-material-stage h2{font-size:clamp(3rem,17vw,22rem);position:relative;z-index:1}
.sr-marble{width:min(49vw,870px);top:23svh}
.sr-motion .sr-marble{transform:translate(-50%,calc((.5 - var(--sr-p))*10svh));}

.sr-interior-editorial{padding-top:0;min-height:65svh;align-content:center}
.sr-carousel-interior .sr-gallery-window{height:min(82svh,72vw);min-height:350px}
.sr-carousel-interior .sr-slide{width:42%;left:29%;transition:transform 1.05s cubic-bezier(.22,.61,.36,1),opacity .5s,width 1.05s,left 1.05s}
.sr-carousel-interior .sr-slide .sr-photo img{object-fit:cover;object-position:center}
.sr-carousel-interior .sr-slide[data-position="1"]{transform:translateX(103%)}
.sr-carousel-interior .sr-slide[data-position="-1"]{transform:translateX(-103%)}
.sr-carousel-interior[data-opened=false] .sr-slide{width:25.5%;left:37.25%}
.sr-carousel-interior[data-opened=false] .sr-slide[data-position="-1"]{transform:translateX(-146.08%);opacity:1}
.sr-carousel-interior[data-opened=false] .sr-slide[data-position="1"]{transform:translateX(146.08%);opacity:1}
.sr-carousel-interior[data-opened=true] .sr-prev{left:26%}
.sr-carousel-interior[data-opened=true] .sr-next{right:26%}
.sr-carousel-interior[data-opened=false] .sr-prev{left:23%}
.sr-carousel-interior[data-opened=false] .sr-next{right:10%}
.sr-carousel-interior .sr-disc{width:clamp(54px,6.3vw,110px)}
.sr-gallery-caption{padding-bottom:4rem}
.sr-outro-track{position:relative;background:var(--sr-ivory)}
.sr-motion .sr-outro-track{height:185svh}
.sr-outro-stage{display:grid;place-items:center;background:#303032;color:#f8f0e8;min-height:75svh}
.sr-motion .sr-outro-stage::after{content:'';position:absolute;inset:0;background:var(--sr-ivory);opacity:calc(1 - var(--sr-reveal));pointer-events:none}
.sr-outro-content{width:100%;padding:var(--sr-gutter);text-align:center;position:relative;z-index:1}
.sr-motion .sr-outro-content{opacity:var(--sr-reveal);transform:translateY(calc((1 - var(--sr-reveal))*12svh))}
.sr-outro-content>span{font-size:.75rem;letter-spacing:.15em}
.sr-outro-content h2{font-size:clamp(3.5rem,13vw,15rem);line-height:.96;margin:1.5rem 0 2.5rem}
.sr-outro-content .sr-button{border-radius:100px}
@media(max-width:767px){
 .sr-motion .sr-arch-track{height:260svh}
 .sr-motion .sr-joy-stage{min-height:115svh;padding-top:18svh}
 .sr-motion .sr-joy-title{font-size:clamp(2.6rem,15vw,7rem);line-height:1.15}
 .sr-joy-stage .sr-ribbon{inset:18% -12% auto;width:124%;height:58%}
 .sr-life-mosaic{grid-template-columns:1fr;gap:1.5rem}
 .sr-life-large{height:min(100vw,600px)}
 .sr-life-small{height:min(62vw,330px);width:55%}
 .sr-carousel-life{margin-right:0}
 .sr-carousel-life .sr-slide{right:0}
 .sr-motion .sr-soph-stage{min-height:125svh;padding-top:15svh}
 .sr-soph-stage h2{font-size:11vw}
 .sr-soph-stage .sr-ribbon{inset:25% -10% auto;width:115%;height:52%}
 .sr-soph-stage .sr-soph-after{margin-top:48svh}
 .sr-motion .sr-material-stage{min-height:82svh;padding-top:18svh}
 .sr-material-stage h2{font-size:17vw}
 .sr-marble{top:27svh;width:87vw}
 .sr-interior-editorial{padding-top:2rem;min-height:0}
 .sr-carousel-interior .sr-gallery-window{height:min(112vw,650px);min-height:310px}
 .sr-carousel-interior .sr-slide,.sr-carousel-interior[data-opened=false] .sr-slide{width:82%;left:9%}
 .sr-carousel-interior[data-opened=false] .sr-slide[data-position="-1"]{transform:none}
 .sr-carousel-interior[data-opened=false] .sr-slide[data-position="1"]{transform:translateX(105%)}
 .sr-carousel-interior:is([data-opened=false],[data-opened=true]) .sr-prev{left:2%}
 .sr-carousel-interior:is([data-opened=false],[data-opened=true]) .sr-next{right:2%}
 .sr-carousel-interior .sr-disc{width:50px}
 .sr-motion .sr-outro-track{height:150svh}
}
@media(prefers-reduced-motion:reduce){.sr-carousel-interior .sr-slide{transition:none}.sr-outro-stage{min-height:65svh}.sr-arch-tower .sr-photo{transform:none}}


/* The artwork participates in layout: reserve its entire height before the editorial copy.
   A negative margin provides the title overlap without clipping the lower marble disc. */
.panaf-scroll .sr-material-track>.sr-material-stage{
 position:relative;top:auto;height:auto;min-height:100svh;overflow:visible;
 display:flex;flex-direction:column;align-items:center;justify-content:flex-start;
 padding:clamp(2rem,5svh,5rem) var(--sr-gutter) clamp(3rem,9svh,8rem);
}
.panaf-scroll .sr-material-stage h2{flex:none;position:relative;z-index:1}
.panaf-scroll .sr-material-stage .sr-marble{
 position:relative;inset:auto;flex:none;width:min(49vw,870px);aspect-ratio:896/741;
 margin-top:calc(-1 * clamp(2rem,9vw,10rem));z-index:3;
 transform:none;pointer-events:none;
}
.panaf-scroll .sr-material-stage .sr-marble img{object-fit:contain}
.panaf-scroll.sr-motion .sr-material-stage .sr-marble{
 transform:translateY(calc((var(--sr-p) - .5)*8svh));
}
.panaf-scroll .sr-interior-editorial{position:relative;padding-top:clamp(2rem,6svh,5rem)}
@media(max-width:767px){
 .panaf-scroll .sr-material-track>.sr-material-stage{min-height:0;padding:3rem var(--sr-gutter) 4.5rem}
 .panaf-scroll .sr-material-stage .sr-marble{width:87vw;margin-top:-7vw}
 .panaf-scroll.sr-motion .sr-material-stage .sr-marble{transform:translateY(calc((var(--sr-p) - .5)*4svh))}
}
@media(prefers-reduced-motion:reduce){
 .panaf-scroll .sr-material-stage .sr-marble{transform:none!important}
}


/* Interior gallery: an endless horizontal row with a recurring ivory opening.
   Mouse interaction is implemented with two accessible half-width hit zones,
   plus one purely decorative cursor that never intercepts clicks. */
.panaf-scroll .sr-carousel-interior .sr-gallery-window{
 --sr-edge:25.5%;--sr-card:49%;--sr-blank:47%;--sr-spacing:1%;--sr-cursor-size:clamp(72px,6.3vw,112px);
 position:relative;isolation:isolate;overflow:hidden;background:var(--sr-ivory);
 height:clamp(350px,82svh,950px);touch-action:pan-y;
}
.panaf-scroll .sr-carousel-interior .sr-gallery-window .sr-slide{
 inset:0 auto 0 0;width:var(--sr-card);opacity:1;transform:none;z-index:2;
 transition:left .9s cubic-bezier(.22,.61,.36,1);
 will-change:left;
}
.panaf-scroll .sr-carousel-interior .sr-slide .sr-photo img{object-fit:cover;object-position:center}
.panaf-scroll .sr-carousel-interior .sr-gallery-window .sr-disc{
 top:58%;width:var(--sr-cursor-size);min-height:0;aspect-ratio:1;z-index:5;
 transform:translateY(-50%);border-radius:50%;padding:0;
}
.panaf-scroll .sr-carousel-interior .sr-gallery-window .sr-prev{left:calc(var(--sr-edge) - var(--sr-cursor-size)/2);right:auto}
.panaf-scroll .sr-carousel-interior .sr-gallery-window .sr-next{right:calc(var(--sr-edge) - var(--sr-cursor-size)/2);left:auto}
.sr-follow-cursor{
 display:none;position:absolute;top:0;left:0;z-index:7;
 width:var(--sr-cursor-size);height:var(--sr-cursor-size);border-radius:50%;
 color:#fff;background:linear-gradient(90deg,#c8102e,#a30d25);
 border:1px solid #e34a60;align-items:center;justify-content:center;
 pointer-events:none;opacity:0;
 transform:translate3d(calc(var(--sr-cursor-x,50%) - 50%),calc(var(--sr-cursor-y,50%) - 50%),0);
 transition:opacity .16s ease;
}
.sr-follow-cursor svg{transition:transform .2s ease}
.sr-gallery-window[data-direction=prev] .sr-follow-cursor svg{transform:rotate(180deg)}
@media(hover:hover) and (pointer:fine){
 .panaf-scroll .sr-carousel-interior .sr-gallery-window .sr-disc{
  inset:0 auto 0 0;width:50%;height:100%;aspect-ratio:auto;transform:none;
  background:none;border:0;border-radius:0;box-shadow:none;cursor:pointer;outline:none;
 }
 .panaf-scroll .sr-carousel-interior .sr-gallery-window .sr-next{left:50%;right:0}
 .panaf-scroll .sr-carousel-interior .sr-gallery-window .sr-disc>span{
  position:absolute;top:58%;width:var(--sr-cursor-size);height:var(--sr-cursor-size);
  display:grid;place-items:center;border-radius:50%;background:linear-gradient(90deg,#c8102e,#a30d25);
  border:1px solid #e34a60;transform:translate(-50%,-50%);opacity:0;pointer-events:none;
 }
 .panaf-scroll .sr-carousel-interior .sr-gallery-window .sr-prev>span{left:51%}
 .panaf-scroll .sr-carousel-interior .sr-gallery-window .sr-next>span{left:49%}
 .panaf-scroll .sr-carousel-interior .sr-gallery-window .sr-disc:focus-visible>span{opacity:1;outline:3px solid #ff758b;outline-offset:4px}
 .panaf-scroll .sr-carousel-interior .sr-gallery-window[data-pointer=true] .sr-disc{cursor:none}
 .sr-follow-cursor{display:flex}
 .sr-gallery-window[data-pointer=true] .sr-follow-cursor{opacity:1}
}
@media(max-width:767px){
 .panaf-scroll .sr-carousel-interior .sr-gallery-window{
  --sr-edge:40%;--sr-card:80%;--sr-blank:16%;--sr-spacing:2%;--sr-cursor-size:50px;height:clamp(310px,105vw,570px)
 }
}
@media(prefers-reduced-motion:reduce){
 .panaf-scroll .sr-carousel-interior .sr-slide,.sr-follow-cursor,.sr-follow-cursor svg{transition:none}
}


/* Parallax: independent visual layers; no scroll hijacking or layout shifts.
   Photo overscan covers the whole mask throughout travel. The marble itself
   stays in normal flow, with reserved space for its complete silhouette. */
@media(prefers-reduced-motion:no-preference){
 .panaf-scroll.sr-motion{--sr-depth-motion:1}
 .panaf-scroll.sr-motion .sr-material-stage{
  padding-bottom:clamp(4rem,12svh,10rem);
 }
 .panaf-scroll.sr-motion .sr-material-stage h2{
  translate:0 calc((.5 - var(--sr-p)) * 4svh);
 }
 .panaf-scroll.sr-motion .sr-material-stage .sr-marble{
  width:min(49vw,896px);margin-top:calc(-1 * clamp(3rem,11vw,12rem));
  transform:translateY(calc((var(--sr-p) - .5)*18svh));
 }
 .panaf-scroll.sr-motion :is(.sr-architecture,.sr-life-mosaic,.sr-carousel) .sr-photo img{
  scale:var(--sr-photo-scale,1.24);translate:0 calc((var(--sr-photo-depth,.5) - .5)*var(--sr-photo-travel,20%));transform-origin:center;
 }
 .panaf-scroll.sr-motion .sr-life-small img{
  translate:0 calc((.5 - var(--sr-photo-depth,.5))*var(--sr-photo-travel,20%));
 }
 .panaf-scroll.sr-motion .sr-carousel-interior .sr-slide:is([data-photo-index="1"],[data-photo-index="3"]) img{
  translate:0 calc((.5 - var(--sr-photo-depth,.5))*var(--sr-photo-travel,20%));
 }
 .panaf-scroll.sr-motion .sr-architecture-copy>p{
  translate:0 calc((var(--sr-depth,.5) - .5)*4svh);
 }
 .panaf-scroll.sr-motion .sr-manifesto{
  translate:0 calc((.5 - var(--sr-depth,.5))*4svh);
 }
 .panaf-scroll.sr-motion .sr-joy-title{
  translate:0 calc((.5 - var(--sr-p))*7svh);
 }
 .panaf-scroll.sr-motion .sr-soph-stage h2{
  translate:0 calc((.5 - var(--sr-p))*5svh);
 }
 .panaf-scroll.sr-motion .sr-map svg{
  scale:1.10;translate:0 calc((var(--sr-depth,.5) - .5)*6%);
 }
 .panaf-scroll.sr-motion .sr-interior-editorial>p{
  translate:0 calc((var(--sr-depth,.5) - .5)*3svh);
 }
 .panaf-scroll.sr-motion .sr-arch-reveal .sr-photo img{
  transform:scale(calc(1.24 - var(--sr-reveal)*.10));
  translate:0 calc((var(--sr-p) - .5)*12%);
 }
 .panaf-scroll.sr-motion .sr-arch-tower .sr-photo img{
  translate:0 calc((.5 - var(--sr-p))*4svh);
 }
 @media(max-width:767px){
  .panaf-scroll.sr-motion{--sr-photo-scale:1.14;--sr-photo-travel:10%}
  .panaf-scroll.sr-motion .sr-arch-reveal .sr-photo img{transform:scale(1.12);translate:0 calc((var(--sr-p) - .5)*8%)}
  .panaf-scroll.sr-motion .sr-material-stage{padding-bottom:4.5rem}
  .panaf-scroll.sr-motion .sr-material-stage h2{translate:0 calc((.5 - var(--sr-p))*2svh)}
  .panaf-scroll.sr-motion .sr-material-stage .sr-marble{width:87vw;margin-top:-10vw;transform:translateY(calc((var(--sr-p) - .5)*6svh))}
  .panaf-scroll.sr-motion .sr-joy-title,.panaf-scroll.sr-motion .sr-soph-stage h2{translate:0 calc((.5 - var(--sr-p))*2svh)}
  .panaf-scroll.sr-motion :is(.sr-manifesto,.sr-architecture-copy>p,.sr-interior-editorial>p){translate:none}
 }
}

@media(prefers-reduced-motion:reduce){
 .panaf-scroll .sr-carousel-interior .sr-gallery-window .sr-slide{transition:none}
}

/* Approved city-plan artwork. The CTA is a real control, not part of the image. */
.panaf-scroll .sr-location{
 position:relative;display:block;isolation:isolate;overflow:hidden;
 min-height:clamp(380px,47vw,820px);padding:0;background:#0d1f39;
 transition:min-height .65s cubic-bezier(.22,.61,.36,1);
}
.panaf-scroll .sr-location[data-expanded=true]{min-height:max(calc(clamp(380px,47vw,820px) + 100px),clamp(510px,82svh,1050px))}
.panaf-scroll .sr-map{position:absolute;inset:0;overflow:hidden}
.panaf-scroll .sr-map>img{
 object-fit:cover;object-position:50% 50%;transform:scale(1.025);
 transition:transform .8s cubic-bezier(.22,.61,.36,1);
}
.panaf-scroll .sr-location[data-expanded=true] .sr-map>img{transform:scale(1.25)}
.panaf-scroll .sr-location::after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(0deg,#0d1f39 0%,#0d1f3960 11%,transparent 32%);z-index:1}
.panaf-scroll .sr-map-label{z-index:2;left:var(--sr-gutter);bottom:clamp(1rem,3vw,3rem);font-size:clamp(.58rem,.7vw,.75rem);max-width:46%}
.panaf-scroll .sr-map-button{
 position:absolute;z-index:3;bottom:clamp(1rem,3vw,3rem);right:var(--sr-gutter);
 width:clamp(240px,23vw,370px);height:clamp(60px,5.4vw,84px);min-width:0;
 padding:0 0 0 1rem;justify-content:flex-start;gap:.8rem;isolation:isolate;
 border:1px solid #ffabb5;background:linear-gradient(100deg,#ff8a9c,#e34a60);color:#102039;
 box-shadow:0 8px 35px #08152545;overflow:visible;
}
.panaf-scroll .sr-map-button:hover{background:linear-gradient(100deg,#ffabb5,#d32d47);color:#102039;box-shadow:0 8px 35px #ff8a9c33}
.sr-map-arrow{display:grid;place-items:center;flex:none;width:clamp(30px,2.5vw,43px);aspect-ratio:1;border-radius:50%;background:#f8f0e8;color:#102039;font-size:1rem;transition:transform .3s}
.sr-map-button:hover .sr-map-arrow{transform:translate(2px,-2px)}
.sr-map-cta-text{font-size:clamp(.62rem,.72vw,.82rem);text-transform:uppercase;letter-spacing:.045em;white-space:nowrap;z-index:2}
.sr-map-towers{position:absolute;bottom:0;right:4%;width:37%;aspect-ratio:159/137;pointer-events:none}
.sr-map-towers img{object-fit:contain;object-position:bottom}
@media(prefers-reduced-motion:no-preference){
 .panaf-scroll.sr-motion .sr-map>img{translate:0 calc((var(--sr-depth,.5) - .5)*8%);scale:1.10}
}
@media(max-width:767px){
 .panaf-scroll .sr-location{min-height:clamp(360px,115vw,560px)}
 .panaf-scroll .sr-location[data-expanded=true]{min-height:max(calc(clamp(360px,115vw,560px) + 80px),78svh)}
 .panaf-scroll .sr-map-button{right:5vw;bottom:2.6rem;width:min(74vw,270px);height:64px}
 .panaf-scroll .sr-map-label{bottom:.65rem;max-width:90%}
 .sr-map-towers{right:3%;width:35%}
}
@media(prefers-reduced-motion:reduce){
 .panaf-scroll .sr-location,.panaf-scroll .sr-map>img,.sr-map-arrow{transition:none}
}

/* Supplied project imagery keeps its landscape composition in the editorial spread. */
.panaf-scroll .sr-architecture-image{height:auto;aspect-ratio:16/11;align-self:center}
.panaf-scroll .sr-architecture-image img{object-position:50% 50%}
@media(max-width:767px){.panaf-scroll .sr-architecture-image{aspect-ratio:4/3;height:auto}}

/* The red gradient is scoped to the two requested story headings.
   Each joy line is its own clipping box so the oversized flex line stays intact. */
.panaf-scroll .sr-joy-title>span,.panaf-scroll .sr-soph-stage h2{
 color:#e34a60;
 background:linear-gradient(175deg,#ff8b9b 0%,#e34a60 46%,#c8102e 100%);
 background-clip:text;-webkit-background-clip:text;-webkit-text-fill-color:transparent;
}
.panaf-scroll .sr-joy-title i{color:inherit;-webkit-text-fill-color:inherit}
@media(forced-colors:active){
 .panaf-scroll .sr-joy-title>span,.panaf-scroll .sr-soph-stage h2{
  background:none;color:CanvasText;-webkit-text-fill-color:CanvasText;
 }
}
/* The lifestyle controls use one architectural outline, a fine central rule
   and long arrows instead of two filled circular buttons. */
.panaf-scroll .sr-life-nav{gap:1.2rem}
.panaf-scroll .sr-life-nav>span{margin-right:0;font-variant-numeric:tabular-nums}
.sr-life-controls{display:inline-grid;grid-template-columns:1fr 1fr;border:1px solid #f8f0e878;border-radius:100px;overflow:hidden}
.sr-life-controls button{width:clamp(68px,5.6vw,92px);min-height:52px;display:grid;place-items:center;background:transparent;color:#f8f0e8;border:0;cursor:pointer;transition:background .25s,color .25s}
.sr-life-controls button+button{border-left:1px solid #f8f0e850}
.sr-life-controls button:not(:disabled):hover{background:#c8102e;color:white}
.sr-life-controls button:disabled{color:#f8f0e84d;cursor:default;background:transparent}
.sr-life-controls button:focus-visible{outline:2px solid #ff8b9b;outline-offset:-4px}
.panaf-scroll .sr-carousel-life .sr-slide[data-position="-2"]{transform:translateX(-210%);opacity:0}
.panaf-scroll .sr-carousel-life .sr-life-text{min-height:clamp(160px,17vw,240px)}
@media(prefers-reduced-motion:no-preference){
 .panaf-scroll.sr-motion .sr-arch-track{height:calc(100svh + var(--app-reveal-desktop,380svh))}
 .panaf-scroll.sr-motion .sr-outro-track{height:calc(100svh + var(--app-outro-desktop,160svh))}
 .panaf-scroll.sr-motion .sr-joy-stage{min-height:165svh;padding-top:14svh;padding-bottom:20svh}
 .panaf-scroll.sr-motion .sr-soph-stage{min-height:195svh;padding-top:14svh;padding-bottom:20svh}
 .panaf-scroll.sr-motion .sr-soph-stage .sr-soph-after{margin-top:80svh}
 .panaf-scroll .sr-carousel{--sr-slide-time:1.35s;--sr-slide-ease:cubic-bezier(.22,.61,.36,1)}
 .panaf-scroll .sr-carousel-life .sr-slide{transition:transform var(--sr-slide-time) var(--sr-slide-ease),opacity var(--sr-slide-time) var(--sr-slide-ease)}
 .panaf-scroll .sr-carousel-interior .sr-gallery-window .sr-slide{transition:left var(--sr-slide-time) var(--sr-slide-ease)}
 .sr-life-description{animation:sr-life-arrive 1.35s cubic-bezier(.22,.61,.36,1) both}
 @keyframes sr-life-arrive{0%{opacity:0;transform:translateY(12px)}20%{opacity:.25}100%{opacity:1;transform:none}}
 @media(max-width:767px){
  .panaf-scroll.sr-motion .sr-arch-track{height:calc(100svh + var(--app-reveal-mobile,270svh))}
  .panaf-scroll.sr-motion .sr-outro-track{height:calc(100svh + var(--app-outro-mobile,120svh))}
  .panaf-scroll.sr-motion .sr-joy-stage{min-height:140svh;padding-top:20svh}
  .panaf-scroll.sr-motion .sr-soph-stage{min-height:155svh;padding-top:18svh}
  .panaf-scroll.sr-motion .sr-soph-stage .sr-soph-after{margin-top:60svh}
 }
}
@media(max-width:767px){.panaf-scroll .sr-life-nav{gap:.85rem}.sr-life-controls button{width:65px;min-height:48px}.panaf-scroll .sr-carousel-life .sr-life-text{min-height:125px}}
@media(prefers-reduced-motion:reduce){.sr-life-controls button{transition:none}.sr-life-description{animation:none}}

/* The new landscape perspective remains intact rather than cropping a portrait
   entrance out of a full-screen frame. Navy matting is intentional on mobile. */
.panaf-scroll .sr-arch-reveal .sr-photo{background:var(--sr-navy)}
.panaf-scroll .sr-arch-reveal .sr-photo img{
 object-fit:contain;object-position:center;transform:none;translate:none;
}
@media(prefers-reduced-motion:no-preference){
 .panaf-scroll.sr-motion .sr-arch-reveal .sr-photo img{
  transform:scale(calc(1 - (1 - var(--sr-reveal))*.035));
  translate:0 calc((1 - var(--sr-reveal))*2svh);
 }
}

/* Full-screen project visual, followed by an independent editorial caption. */
.panaf-scroll .sr-arch-stage,.panaf-scroll.sr-motion .sr-arch-track>.sr-stage{height:100svh;background:var(--sr-navy)}
.panaf-scroll .sr-arch-reveal .sr-photo{background:transparent}
.panaf-scroll .sr-arch-reveal .sr-photo img{object-fit:cover;object-position:50% 50%;transform:none;translate:none}
.panaf-scroll.sr-motion .sr-arch-reveal .sr-photo img{transform:scale(calc(1 + (1 - var(--sr-reveal))*.035));translate:none}
.sr-project-caption{display:grid;grid-template-columns:1.2fr 1fr;gap:clamp(1.5rem,5vw,6rem);align-items:center;padding:clamp(2rem,5vw,5rem) var(--sr-gutter);background:var(--sr-navy)}
.sr-project-caption span{display:block;letter-spacing:.12em;font-size:.68rem;color:#f8f0e8}
.sr-project-caption span:before{content:'';display:inline-block;width:3rem;height:1px;vertical-align:middle;margin-right:.8rem;background:#e34a60}
.panaf-scroll .sr-project-caption h2{font-size:clamp(2rem,4vw,5rem);line-height:1.1;margin-top:.8rem}
.sr-project-caption p{border-left:1px solid #f8f0e840;padding-left:clamp(1rem,4vw,4rem);line-height:1.6}
.sr-project-caption small,.sr-life-source{display:block;color:#f8f0e8aa;font-size:.72rem;margin-top:.7rem}
.panaf-scroll .sr-life-mosaic{grid-template-columns:1.2fr .8fr;align-items:start;gap:clamp(1.5rem,4vw,5rem)}
.panaf-scroll .sr-life-mosaic .sr-life-small{width:100%;height:clamp(220px,30vw,520px)}
.panaf-scroll .sr-life-mosaic>p{grid-column:1/-1;margin-top:0!important;max-width:92%}
@media(max-width:767px){
 .sr-project-caption{grid-template-columns:1fr;gap:1rem}
 .sr-project-caption p{border-left:0;padding-left:0}
 .panaf-scroll .sr-life-mosaic{grid-template-columns:1fr}
 .panaf-scroll .sr-life-mosaic .sr-life-small{width:72%;height:65vw}
 .panaf-scroll .sr-life-mosaic>p{max-width:100%}
 .panaf-scroll .sr-arch-reveal .sr-photo img{object-position:50% 50%}
}

/* Repeat the second hero's architectural drawing as a lightweight backdrop.
   The reveal and the virtual visit CTA keep their existing scroll timing. */
.panaf-scroll .sr-outro-stage{background:#1b1b1d}
.sr-outro-blueprint{position:absolute;inset:0;z-index:0;pointer-events:none;background:#1b1b1d url('/images/blueprint-night.svg') center/cover no-repeat}
.sr-outro-blueprint::after{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at center,#1b1b1d85 0%,#1b1b1d40 55%,#1b1b1d12 100%)}
.panaf-scroll.sr-motion .sr-outro-stage::after{z-index:2}
.panaf-scroll .sr-outro-content{z-index:3}
@media(prefers-reduced-motion:no-preference){
 .panaf-scroll.sr-motion .sr-outro-blueprint{transform:scale(calc(1.04 + var(--sr-p)*.04));translate:0 calc((var(--sr-p) - .5)*3svh)}
}
@media(max-width:767px){
 .sr-outro-blueprint{background-size:auto 100%;background-position:50% center}
 .sr-outro-blueprint::after{background:#1b1b1d66}
}

`;
