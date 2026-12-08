'use client';
import dynamic from 'next/dynamic';
import {useEffect,useRef,useState} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {SceneGate} from '../shared/SceneGate';
import {phaseAt} from './model';
const Scene=dynamic(()=>import('./BlueprintScene'),{ssr:false,loading:()=>null});
const stages=[
 {label:'PLAN',title:'Toute résidence commence par un tracé.',detail:'Le site, les espaces et la lumière se dessinent avant la construction.'},
 {label:'STRUCTURE',title:'Des volumes pensés pour la vie.',detail:'Les espaces prennent forme autour des usages et de la lumière naturelle.'},
 {label:'MATÉRIAUX',title:'Béton, pierre, bois et verre.',detail:'Des matières qui donnent à l’architecture son caractère.'},
 {label:'RÉALISATION',title:'Du plan à la réalité.',detail:'Étude conceptuelle d’une résidence contemporaine PANAF.'},
];
export default function BlueprintHero(){
 const root=useRef<HTMLElement>(null),sticky=useRef<HTMLDivElement>(null),progress=useRef(0);
 const [stage,setStage]=useState(0),[active,setActive]=useState(false),[finalVisible,setFinalVisible]=useState(false);
 useEffect(()=>{gsap.registerPlugin(ScrollTrigger);const section=root.current,node=sticky.current;if(!section||!node)return;
 const conn=navigator as Navigator&{connection?:{saveData?:boolean};deviceMemory?:number};let gl:WebGL2RenderingContext|null=null;try{gl=document.createElement('canvas').getContext('webgl2')}catch{}
 const capable=Boolean(gl)&&!conn.connection?.saveData&&(conn.deviceMemory===undefined||conn.deviceMemory>2)&&(navigator.hardwareConcurrency===0||navigator.hardwareConcurrency>2);gl?.getExtension('WEBGL_lose_context')?.loseContext();
 const mm=gsap.matchMedia();mm.add('(prefers-reduced-motion: no-preference)',()=>{if(!capable)return;
 section.classList.add('is-scroll-story');setActive(true);
 const update=(p:number)=>{progress.current=p;node.style.setProperty('--hero-progress',String(p));node.dataset.progress=p.toFixed(4);setStage(phaseAt(p));const ramp=(a:number,b:number)=>{const t=Math.max(0,Math.min(1,(p-a)/(b-a)));return t*t*(3-2*t)};const layers={intro:1-ramp(.04,.10),plan:ramp(.08,.12)*(1-ramp(.17,.21)),structure:ramp(.18,.23)*(1-ramp(.39,.44)),materials:ramp(.41,.46)*(1-ramp(.64,.70)),final:ramp(.67,.76)};for(const [key,value] of Object.entries(layers))node.style.setProperty('--bp-'+key,String(value));setFinalVisible(p>=.76)};
 const st=ScrollTrigger.create({trigger:section,start:()=>{const intro=section.parentElement?.querySelector<HTMLElement>('.launch-intro.is-launch-story');const opening=intro?intro.offsetHeight-(intro.querySelector<HTMLElement>('.launch-sticky')?.offsetHeight||0):0;return section.getBoundingClientRect().top+window.scrollY+opening},end:'bottom bottom',invalidateOnRefresh:true,onUpdate:self=>{node.dataset.targetProgress=self.progress.toFixed(4);update(self.progress)},onRefresh:self=>{node.dataset.targetProgress=self.progress.toFixed(4);update(self.progress)}});
 st.refresh();update(st.progress);
 const stop=()=>{st.kill();section.classList.remove('is-scroll-story');setActive(false);update(0)};
 section.addEventListener('webglcontextlost',stop,true);return()=>{section.removeEventListener('webglcontextlost',stop,true);stop()}});
 return()=>mm.revert()},[]);
 return <section ref={root} id="hero-construction" className="hero blueprint-hero" aria-label="Du plan à la réalité"><span id="construction-start" className="construction-start-anchor" aria-hidden="true"/><div ref={sticky} className="blueprint-sticky" data-stage={stage} style={{'--hero-progress':0} as React.CSSProperties}>
 <div className="blueprint-visual"><SceneGate poster="/images/blueprint-night.svg" label="Illustration conceptuelle d’une villa — plan architectural" caption="ÉTUDE CONCEPTUELLE · NON CONTRACTUELLE"><Scene progress={progress}/></SceneGate></div>
 <div className="blueprint-top"><span className="sheet-index">0{stage+1} / 04 — {stages[stage].label}</span><span className="sheet-meta">ÉTUDE A–01<br/>DU PLAN À LA RÉALITÉ</span></div>
 <div className="blueprint-content"><h1>Bâtir avec<br/><em>ambition.</em></h1></div>
 <div className="blueprint-description"><p>Immobilier, architecture et construction. Des espaces pensés pour vos ambitions, du premier dessin à la réalisation.</p></div>
 {stages.slice(0,3).map((s,i)=><div className={'blueprint-chapter blueprint-chapter-'+i} key={s.label} aria-hidden="true"><span className="blueprint-chapter-index">0{i+1} — {s.label}</span><p className="blueprint-chapter-title">{s.title}</p><p className="blueprint-chapter-description">{s.detail}</p></div>)}
 <div className="blueprint-finale" inert={!finalVisible} aria-hidden={!finalVisible}>
 <span className="blueprint-chapter-index">04 — RÉALISATION</span>
 <p className="blueprint-finale-title">Du plan<br/>à la<br/>réalité.</p>
 <div className="blueprint-finale-bottom"><a href="#construction-start" className="blueprint-replay"><span className="replay-fill" aria-hidden="true"/><svg className="replay-border" aria-hidden="true" focusable="false"><rect x="0" y="0" width="100%" height="100%" pathLength="100" fill="none"/></svg><span className="replay-marker replay-marker-top" aria-hidden="true"/><span className="replay-marker replay-marker-right" aria-hidden="true"/><span className="replay-marker replay-marker-bottom" aria-hidden="true"/><span className="replay-marker replay-marker-left" aria-hidden="true"/><span className="replay-text">Revoir l’animation</span><span className="replay-arrow" aria-hidden="true">↗</span></a><span className="blueprint-finale-label">RÉSIDENCE CONTEMPORAINE — ÉTUDE PANAF</span></div>
 </div>
 <div className="blueprint-footer" inert={finalVisible}><a className="blueprint-scroll" href={active?'#decouvrir':'#contenu'} aria-label={active?'Passer à la fin de l’animation':'Retour au début de l’accueil'}>{active?'DÉFILER':'RETOUR'}<span aria-hidden="true"/></a></div>
 <div className="sheet-bottom"><span>CONCEPT / A–01</span><span>REV. 2026.12</span></div>
 </div><div className="blueprint-transcript">{stages.map(s=><p key={s.label}><strong>{s.label}.</strong> {s.title} {s.detail}</p>)}</div></section>
}
