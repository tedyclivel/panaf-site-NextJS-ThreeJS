'use client';
import Image from 'next/image';
import {useEffect,useRef,useState} from 'react';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {enhancedMedia,enhancedSrc,type EnhancedItem} from '@/lib/enhancedMedia';
const categories=['Architecture','Chantiers','Industrie','Intérieurs','Publications'] as const;
const categoryIds:Record<EnhancedItem['category'],string>={Architecture:'portfolio-architecture',Chantiers:'portfolio-chantiers',Industrie:'portfolio-industrie',Intérieurs:'portfolio-interieurs',Publications:'portfolio-publications'};
export default function PanafPortfolio(){
 const [category,setCategory]=useState<EnhancedItem['category']>('Architecture');
 const root=useRef<HTMLElement>(null);
 useEffect(()=>{
  const sync=()=>{const match=categories.find(c=>'#'+categoryIds[c]===window.location.hash);if(match)setCategory(match)};
  sync();window.addEventListener('hashchange',sync);return()=>window.removeEventListener('hashchange',sync);
 },[]);
 const choose=(c:EnhancedItem['category'])=>{
  setCategory(c);
  if(window.location.hash.startsWith('#portfolio-'))window.history.replaceState(window.history.state,'','#'+categoryIds[c]);
 };
 const selected=enhancedMedia.filter(item=>item.category===category);
 // Balance complete rows: 4 → 2+2; 7 → 3+2+2; 3 → 3; 6 → 3+3.
 const twoColumnTail=selected.length===1?1:selected.length%3===1?4:selected.length%3===2?2:0;
 const twoColumnStart=selected.length-twoColumnTail;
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
  <header className="portfolio-intro">
   <div className="portfolio-intro-copy"><span>GROUPE PANAFRICAIN / NOS MÉTIERS</span><h2 id="portfolio-title">De la vision<br/>à la réalité.</h2><i className="portfolio-red-rule" aria-hidden="true"/><p>Découvrez les équipes, les métiers et les perspectives architecturales qui donnent forme aux projets de PANAF.</p></div>
   <div className="portfolio-intro-visual"><Image className="portfolio-logo" src={enhancedSrc('logo.png')} width={1270} height={340} alt="Groupe Panafricain" unoptimized sizes="(max-width: 767px) 45vw, 18vw"/><div className="portfolio-intro-photo"><Image src="/images/reference-scroll/panaf-projet-hd.svg" alt="Perspective architecturale du bâtiment Sa Majesté Nga Ayissi" fill unoptimized sizes="(max-width: 767px) 90vw, 52vw"/></div><small>Perspective fournie par PANAF · non contractuelle</small></div>
  </header>
  <div className="portfolio-heading"><span>LES VISUELS DU GROUPE</span><h3>Notre Portfolio</h3><p>Explorez les projets, les équipes et les activités présentés par PANAF.</p></div>
  <div className="portfolio-tabs" role="group" aria-label="Catégories des images">{categories.map(c=><button key={c} id={categoryIds[c]} type="button" aria-pressed={category===c} onClick={()=>choose(c)}>{c}</button>)}</div>
  <div className="portfolio-grid" aria-live="polite">{selected.map((item,i)=><figure key={item.file} className={'portfolio-card '+(i===0&&category!=='Publications'?'portfolio-featured':'')} data-portfolio-photo data-wide={i>=twoColumnStart&&twoColumnTail>0}>
   <div className={'portfolio-image '+(category==='Publications'?'portfolio-document':'')}><Image src={enhancedSrc(item.file)} alt={item.title} fill unoptimized sizes="(max-width: 480px) 90vw, (max-width: 767px) 45vw, 46vw"/></div>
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
 .portfolio-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:clamp(1rem,2.2vw,2.5rem);align-items:stretch}
.portfolio-card{margin:0;min-width:0;grid-column:span 2;display:flex;flex-direction:column}
.portfolio-card[data-wide=true]{grid-column:span 3}
.portfolio-image{position:relative;overflow:hidden;aspect-ratio:4/3;background:#e4dcd3}

.portfolio-image img{object-fit:cover;transform:translateY(var(--portfolio-depth,0px)) scale(1.12)}
.portfolio-document{aspect-ratio:1}
.portfolio-document img{object-fit:contain;transform:none}
.portfolio-card figcaption{position:static;padding:.85rem 0;display:grid;gap:.35rem;flex:1;align-content:start}
.portfolio-card figcaption strong{font-size:1rem;font-weight:500}
.portfolio-card figcaption small{font-size:.72rem;line-height:1.4;color:#555}
@media(max-width:767px){.panaf-portfolio{padding:4rem 5vw}.portfolio-intro{flex-direction:column-reverse;gap:1.1rem}.portfolio-logo{width:48vw;max-width:200px}.portfolio-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem}.portfolio-grid .portfolio-card{grid-column:span 1}.portfolio-grid .portfolio-card:last-child:nth-child(odd){grid-column:1/-1}.portfolio-grid .portfolio-card:last-child:nth-child(odd) .portfolio-image:not(.portfolio-document){aspect-ratio:16/9}.portfolio-tabs{gap:.4rem}.portfolio-tabs button{padding:.6rem .8rem;font-size:.8rem}.portfolio-card figcaption strong{font-size:.86rem}}
@media(max-width:480px){.portfolio-grid{grid-template-columns:1fr}.portfolio-grid .portfolio-card{grid-column:1/-1}.portfolio-grid .portfolio-card .portfolio-image:not(.portfolio-document){aspect-ratio:4/3}}
@media(prefers-reduced-motion:reduce){.portfolio-image img{transform:none}.portfolio-tabs button{transition:none}}
/* Editorial introduction + centered collection, matching approved design. */
.panaf-scroll .panaf-portfolio{padding-top:clamp(3.5rem,6vw,7rem)}
.panaf-scroll .portfolio-intro{display:grid;grid-template-columns:.9fr 1.1fr;gap:clamp(1.5rem,4vw,5rem);align-items:center;margin-bottom:clamp(3rem,7vw,8rem)}
.panaf-scroll .portfolio-intro h2{font-size:clamp(2.9rem,6.4vw,8rem);margin:1.2rem 0;line-height:1.02}
.portfolio-red-rule{display:block;width:3.5rem;height:2px;background:#c8102e;margin:1.5rem 0}
.panaf-scroll .portfolio-intro p{max-width:47ch;line-height:1.65}
.portfolio-intro-visual{display:grid;gap:.7rem;min-width:0}
.portfolio-intro-visual .portfolio-logo{justify-self:end;width:clamp(130px,18vw,260px);margin:0}
.portfolio-intro-photo{position:relative;aspect-ratio:16/10;overflow:hidden}
.portfolio-intro-photo img{object-fit:cover}
.portfolio-intro-visual small{font-size:.68rem;text-align:right;color:#555}
.portfolio-heading{text-align:center;margin-bottom:clamp(1.5rem,3vw,3rem)}
.portfolio-heading>span{display:flex;justify-content:center;align-items:center;gap:1rem;letter-spacing:.17em;font-size:.72rem}
.portfolio-heading>span:before,.portfolio-heading>span:after{content:'';height:1px;width:2.6rem;background:#c8102e}
.panaf-scroll .portfolio-heading h3{font:400 clamp(2.5rem,5.5vw,6rem)/1.1 Georgia,serif;letter-spacing:-.045em;margin:.65rem 0}
.panaf-scroll .portfolio-heading p{color:#555;line-height:1.55}
.panaf-scroll .portfolio-tabs{justify-content:center;margin-bottom:clamp(1.5rem,3vw,3rem)}
.panaf-scroll .portfolio-grid{row-gap:clamp(1.5rem,4vw,4rem)}
.panaf-scroll .portfolio-card figcaption{padding:.75rem .5rem 0;gap:.45rem}
.portfolio-card figcaption:before{content:'';height:1px;width:2.8rem;background:#c8102e}
.panaf-scroll .portfolio-card figcaption strong{font:400 clamp(1.2rem,2.05vw,2.5rem)/1.16 Georgia,serif;letter-spacing:-.025em}
.panaf-scroll .portfolio-card figcaption small{font-size:clamp(.7rem,.9vw,.9rem)}
.panaf-scroll .portfolio-image:not(.portfolio-document){aspect-ratio:16/11}
@media(max-width:767px){
 .panaf-scroll .portfolio-intro{grid-template-columns:1fr;gap:1.5rem;margin-bottom:3rem}
 .panaf-scroll .portfolio-intro h2{font-size:clamp(3rem,10vw,5rem)}
 .portfolio-intro-visual .portfolio-logo{width:150px}
 .portfolio-intro-photo{aspect-ratio:16/10}
 .panaf-scroll .portfolio-tabs{gap:.5rem}
}

`;
