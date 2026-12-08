'use client';
import {useEffect,useRef} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
const clamp=(p:number)=>Math.max(0,Math.min(1,p));
const ease=(p:number,a:number,b:number)=>{const t=clamp((p-a)/(b-a));return t*t*(3-2*t)};
export default function ArchitecturePrelude(){
 const root=useRef<HTMLElement>(null),stage=useRef<HTMLDivElement>(null);
 useEffect(()=>{const el=root.current,view=stage.current;if(!el||!view)return;gsap.registerPlugin(ScrollTrigger);const mm=gsap.matchMedia();mm.add('(prefers-reduced-motion: no-preference)',()=>{
 el.classList.add('is-prelude-scroll');
 const update=(p:number)=>{el.dataset.preludeProgress=p.toFixed(4);const values={rise:ease(p,0,.36),coil:ease(p,.02,.34),exit:ease(p,.29,.43),manifesto:ease(p,.44,.54),dark:ease(p,.70,.88),cover:ease(p,.75,.97)};for(const [k,v] of Object.entries(values))view.style.setProperty('--prelude-'+k,String(v));const cover=view.querySelector<HTMLElement>('.prelude-cover');if(cover){cover.dataset.coverVisible=String(values.cover>0);cover.inert=values.cover<.85}};
 const st=ScrollTrigger.create({trigger:el,start:'top top',end:'bottom bottom',invalidateOnRefresh:true,onUpdate:s=>update(s.progress),onRefresh:s=>update(s.progress)});update(st.progress);return()=>{st.kill();el.classList.remove('is-prelude-scroll');const cover=view.querySelector<HTMLElement>('.prelude-cover');if(cover){cover.inert=false;delete cover.dataset.coverVisible}};
 });return()=>mm.revert()},[]);
 return <section ref={root} className="architecture-prelude" id="architecture" aria-labelledby="architecture-intro">
 <div className="prelude-stage" ref={stage}>
 <div className="prelude-story">
 <svg className="prelude-lines" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="#cf8f7d" strokeOpacity=".14"><path d="M0 100Q100 480 410 820V900M0 300Q90 690 410 900M410 900Q620 420 1440 0M410 900V0"/></g></svg>
 <h2 id="architecture-intro">UNE NOUVELLE<br/>FAÇON<br/>D’HABITER</h2>
 <figure className="prelude-tower"><div role="img" aria-label="Tour Art déco de référence, illustration extérieure" className="prelude-tower-photo"/><figcaption>INSPIRATION ARCHITECTURALE · VISUEL DE RÉFÉRENCE</figcaption></figure>
 <svg className="prelude-spiral" viewBox="0 0 1200 950" aria-hidden="true">
 <defs><linearGradient id="panaf-spiral-gradient" x1="0" x2="1" y1="0" y2=".4"><stop offset="0" stopColor="#cf8f7d" stopOpacity=".08"/><stop offset=".35" stopColor="#f5bb91"/><stop offset=".58" stopColor="#fff3ca"/><stop offset="1" stopColor="#cf8f7d" stopOpacity=".16"/></linearGradient><filter id="panaf-spiral-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="12"/></filter></defs>
 <g fill="none" stroke="url(#panaf-spiral-gradient)" strokeLinecap="round"><path className="prelude-coil-glow" pathLength="1" filter="url(#panaf-spiral-glow)" strokeWidth="32" d="M100 210C240 80 1050 60 1050 188S35 350 100 436 1120 443 1020 567 20 655 125 746 1120 750 1020 850"/><path className="prelude-coil-main" pathLength="1" strokeWidth="12" d="M100 210C240 80 1050 60 1050 188S35 350 100 436 1120 443 1020 567 20 655 125 746 1120 750 1020 850"/><path className="prelude-coil-core" pathLength="1" strokeWidth="2.5" stroke="#fff1cc" d="M100 210C240 80 1050 60 1050 188S35 350 100 436 1120 443 1020 567 20 655 125 746 1120 750 1020 850"/></g></svg>
 </div>
 <div className="prelude-reading">
  <div className="prelude-reading-photo" role="img" aria-label="Tour Art déco, inspiration architecturale non contractuelle"/>
  <p className="prelude-manifesto">Imaginer des espaces qui traversent le temps. Réunir la maîtrise du geste, la noblesse des matières et le plaisir d’habiter. PANAF, une vision de l’architecture au service de la vie.</p>
  <svg className="prelude-reading-ribbon" viewBox="0 0 1000 100" fill="none" aria-hidden="true" preserveAspectRatio="none"><defs><linearGradient id="reading-gold" x1="0" x2="1"><stop stopColor="#e9a579"/><stop offset=".5" stopColor="#fff2c7"/><stop offset="1" stopColor="#d5a578"/></linearGradient><filter id="reading-glow" x="-25%" y="-100%" width="150%" height="300%"><feGaussianBlur stdDeviation="6"/></filter></defs><path d="M340 9C-130 24 30 82 390 79S1070 65 930 96" stroke="url(#reading-gold)" strokeWidth="12" opacity=".7" filter="url(#reading-glow)"/><path d="M340 9C-130 24 30 82 390 79S1070 65 930 96" stroke="url(#reading-gold)" strokeWidth="3.5" strokeLinecap="round"/></svg>
 </div>
 <div className="prelude-dark" aria-hidden="true"/>
 <div className="prelude-cover"><h2>ARCHITECTURE</h2><p>De la conception à la réalisation, nous donnons forme à des espaces pensés pour les usages, la lumière et le confort. Découvrez notre univers architectural avant d’entrer dans une résidence conceptuelle, à votre rythme.</p><a href="#art-de-vivre" className="prelude-enter">Découvrir l’art de vivre <span aria-hidden="true">↘</span></a></div>
 </div></section>
}
