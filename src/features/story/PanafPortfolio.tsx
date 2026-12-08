'use client';
import Image from 'next/image';
import {useEffect,useRef,useState} from 'react';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {enhancedMedia,enhancedSrc,type EnhancedItem} from '@/lib/enhancedMedia';
const categories=['Architecture','Chantiers','Industrie','Intérieurs','Publications'] as const;
export default function PanafPortfolio(){
 const [category,setCategory]=useState<EnhancedItem['category']>('Architecture');
 const root=useRef<HTMLElement>(null);
 const selected=enhancedMedia.filter(item=>item.category===category);
 useEffect(()=>{
  const el=root.current;if(!el)return;
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame=0;
  const update=()=>{
   frame=0;
   for(const figure of el.querySelectorAll<HTMLElement>('[data-portfolio-photo]')){
    const r=figure.getBoundingClientRect();
    if(r.bottom<0||r.top>innerHeight)continue;
    const p=Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight+r.height)));
    figure.style.setProperty('--portfolio-depth',motion.matches?'0px':((p-.5)*32)+'px');
   }
  };
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
  const refreshFrame=requestAnimationFrame(()=>ScrollTrigger.refresh());
  schedule();window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);motion.addEventListener('change',schedule);
  return()=>{cancelAnimationFrame(refreshFrame);if(frame)cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);motion.removeEventListener('change',schedule)};
 },[category]);
 return <section ref={root} id="panaf-activites" className="panaf-portfolio" aria-labelledby="portfolio-title">
  <style>{styles}</style>
  <header className="portfolio-intro"><div><span>GROUPE PANAFRICAIN / NOS MÉTIERS</span><h2 id="portfolio-title">De la vision<br/>à la réalité.</h2><p>Découvrez les équipes, les métiers et les perspectives architecturales à travers les visuels fournis par PANAF.</p></div><Image className="portfolio-logo" src={enhancedSrc('logo.png')} width={1270} height={340} alt="Groupe Panafricain" unoptimized sizes="(max-width: 767px) 50vw, 20vw"/></header>
  <div className="portfolio-tabs" role="group" aria-label="Catégories des images">{categories.map(c=><button key={c} type="button" aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div>
  <div className="portfolio-grid" aria-live="polite">{selected.map((item,i)=><figure key={item.file} className={'portfolio-card '+(i===0&&category!=='Publications'?'portfolio-featured':'')} data-portfolio-photo>
   <div className={'portfolio-image '+(category==='Publications'?'portfolio-document':'')}><Image src={enhancedSrc(item.file)} alt={item.title} fill unoptimized sizes={i===0?'(max-width: 767px) 100vw, 65vw':'(max-width: 767px) 50vw, 30vw'}/></div>
   <figcaption><strong>{item.title}</strong><small>{category==='Publications'?'Support fourni · informations commerciales non vérifiées':item.illustrative?'Visuel de référence · non contractuel':'Photographie fournie par PANAF'}</small></figcaption>
  </figure>)}</div>
 </section>
}
const styles=`
.panaf-portfolio{background:#f8f0e8;color:#0d1f39;padding:clamp(4rem,8vw,10rem) 4.15vw;overflow:hidden}
.portfolio-intro{display:flex;justify-content:space-between;align-items:flex-start;gap:2rem;margin-bottom:clamp(2rem,4vw,4rem)}
.portfolio-intro>div>span{font-size:.7rem;letter-spacing:.14em;color:#a30d25}
.portfolio-intro h2{font-size:clamp(3rem,7vw,8rem);font-weight:300;letter-spacing:-.06em;line-height:.94;margin:1.4rem 0}
.portfolio-intro p{max-width:46ch;font-size:clamp(.95rem,1.4vw,1.2rem);line-height:1.55}
.portfolio-logo{width:clamp(125px,20vw,280px);height:auto;margin-top:.75rem}
.portfolio-tabs{display:flex;gap:.65rem;flex-wrap:wrap;margin-bottom:2rem}
.portfolio-tabs button{background:none;border:1px solid #0d1f3955;border-radius:100px;padding:.7rem 1.2rem;color:#0d1f39;font:inherit;cursor:pointer;min-height:44px;transition:background .2s,color .2s}
.portfolio-tabs button[aria-pressed=true]{background:#c8102e;color:white;border-color:#c8102e}
.portfolio-tabs button:focus-visible{outline:2px solid #a30d25;outline-offset:3px}
.portfolio-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(1rem,2.2vw,2.5rem)}
.portfolio-card{margin:0;min-width:0}
.portfolio-featured{grid-column:span 2}
.portfolio-image{position:relative;overflow:hidden;aspect-ratio:4/3;background:#e4dcd3}
.portfolio-featured .portfolio-image{aspect-ratio:16/9}
.portfolio-image img{object-fit:cover;transform:translateY(var(--portfolio-depth,0px)) scale(1.12)}
.portfolio-document{aspect-ratio:1}
.portfolio-document img{object-fit:contain;transform:none}
.portfolio-card figcaption{padding:.85rem 0;display:grid;gap:.35rem}
.portfolio-card figcaption strong{font-size:1rem;font-weight:500}
.portfolio-card figcaption small{font-size:.72rem;line-height:1.4;color:#555}
@media(max-width:767px){.panaf-portfolio{padding:4rem 5vw}.portfolio-intro{flex-direction:column-reverse;gap:1.1rem}.portfolio-logo{width:48vw;max-width:200px}.portfolio-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem}.portfolio-featured{grid-column:span 2}.portfolio-tabs{gap:.4rem}.portfolio-tabs button{padding:.6rem .8rem;font-size:.8rem}.portfolio-card figcaption strong{font-size:.86rem}}
@media(prefers-reduced-motion:reduce){.portfolio-image img{transform:none}.portfolio-tabs button{transition:none}}
`;
