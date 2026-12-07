'use client';
import dynamic from 'next/dynamic';
import {useEffect,useRef,useState} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {scrollPacing} from '@/lib/scrollPacing';
import {SceneGate} from '../shared/SceneGate';
import {phaseAt} from './model';
const Scene=dynamic(()=>import('./BlueprintScene'),{ssr:false,loading:()=>null});
const stages=[{label:'PLAN',detail:'Le dessin architectural.'},{label:'STRUCTURE',detail:'Les lignes deviennent des volumes.'},{label:'VOLUME',detail:'La structure prend corps.'},{label:'RÉALISATION',detail:'Les matériaux et la lumière révèlent la maison.'}];
export default function BlueprintHero(){
 const root=useRef<HTMLElement>(null),sticky=useRef<HTMLDivElement>(null),progress=useRef(0);
 const [stage,setStage]=useState(0),[active,setActive]=useState(false);
 useEffect(()=>{gsap.registerPlugin(ScrollTrigger);const section=root.current,node=sticky.current;if(!section||!node)return;
 const conn=navigator as Navigator&{connection?:{saveData?:boolean};deviceMemory?:number};let gl:WebGL2RenderingContext|null=null;try{gl=document.createElement('canvas').getContext('webgl2')}catch{}
 const capable=Boolean(gl)&&!conn.connection?.saveData&&(conn.deviceMemory===undefined||conn.deviceMemory>2)&&(navigator.hardwareConcurrency===0||navigator.hardwareConcurrency>2);gl?.getExtension('WEBGL_lose_context')?.loseContext();
 const mm=gsap.matchMedia();mm.add('(prefers-reduced-motion: no-preference)',()=>{if(!capable)return;
 section.classList.add('is-scroll-story');setActive(true);
 const update=(p:number)=>{progress.current=p;node.style.setProperty('--hero-progress',String(p));node.dataset.progress=p.toFixed(4);setStage(phaseAt(p))};
 const state={p:0};
 const animation=gsap.to(state,{p:1,duration:1,ease:'none',paused:true,onUpdate:()=>update(state.p)});
 const st=ScrollTrigger.create({trigger:section,start:()=>{const intro=section.parentElement?.querySelector<HTMLElement>('.launch-intro.is-launch-story');const opening=intro?intro.offsetHeight-(intro.querySelector<HTMLElement>('.launch-sticky')?.offsetHeight||0):0;return section.getBoundingClientRect().top+window.scrollY-(document.querySelector('.site-header')?.getBoundingClientRect().height||0)+opening},end:'bottom bottom',animation,scrub:scrollPacing.scrub,invalidateOnRefresh:true,onUpdate:self=>{node.dataset.targetProgress=self.progress.toFixed(4)}});
 st.refresh();update(state.p);
 const stop=()=>{st.kill();animation.kill();section.classList.remove('is-scroll-story');setActive(false);update(0)};
 section.addEventListener('webglcontextlost',stop,true);return()=>{section.removeEventListener('webglcontextlost',stop,true);stop()}});
 return()=>mm.revert()},[]);
 return <section ref={root} id="hero-construction" className="hero blueprint-hero" aria-label="Du plan à la réalité"><span id="construction-start" className="construction-start-anchor" aria-hidden="true"/><div ref={sticky} className="blueprint-sticky" data-stage={stage} style={{'--hero-progress':0} as React.CSSProperties}>
 <div className="blueprint-visual"><SceneGate poster="/images/blueprint-night.svg" label="Illustration conceptuelle d’une villa — plan architectural" caption="ÉTUDE CONCEPTUELLE · NON CONTRACTUELLE"><Scene progress={progress}/></SceneGate></div>
 <div className="blueprint-top"><span className="sheet-index">0{stage+1} / 04 — {stages[stage].label}</span><span className="sheet-meta">ÉTUDE A–01<br/>DU PLAN À LA RÉALITÉ</span></div>
 <div className="blueprint-content"><h1>Bâtir avec<br/><em>ambition.</em></h1></div>
 <div className="blueprint-description"><p>Immobilier, architecture et construction. Des espaces pensés pour vos ambitions, du premier dessin à la réalisation.</p></div>
 <div className="blueprint-footer"><a className="blueprint-scroll" href={active?'#decouvrir':'#contenu'} aria-label={active?'Passer à la fin de l’animation':'Retour au début de l’accueil'}>{active?'DÉFILER':'RETOUR'}<span aria-hidden="true"/></a></div>
 <div className="sheet-bottom"><span>CONCEPT / A–01</span><span>REV. 2026.12</span></div>
 </div><div className="blueprint-transcript">{stages.map(s=><p key={s.label}><strong>{s.label}.</strong> {s.detail}</p>)}</div></section>
}
