'use client';
import dynamic from 'next/dynamic';
import {useEffect,useRef,useState} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {SceneGate} from '../shared/SceneGate';
import {phaseAt} from './model';
const Scene=dynamic(()=>import('./BlueprintScene'),{ssr:false,loading:()=>null});
const stages=[{label:'PLAN',title:'Tout commence par un tracé.',detail:'Le site, la structure et la lumière se dessinent avant que les premiers murs ne prennent forme.'},{label:'STRUCTURE',title:'Des volumes pensés pour la vie.',detail:'Les espaces s’organisent autour des ouvertures, des usages et de la lumière naturelle.'},{label:'MATÉRIAUX',title:'La matière donne vie au dessin.',detail:'Béton, pierre, bois et verre composent une architecture aux lignes durables.'},{label:'RÉALISATION',title:'Du plan à la réalité.',detail:'Les matériaux et la lumière révèlent une étude de résidence contemporaine.'}];
export default function BlueprintHero(){
 const root=useRef<HTMLElement>(null),sticky=useRef<HTMLDivElement>(null),progress=useRef(0);
 const [stage,setStage]=useState(0),[active,setActive]=useState(false),[final,setFinal]=useState(false);
 useEffect(()=>{gsap.registerPlugin(ScrollTrigger);const section=root.current,node=sticky.current;if(!section||!node)return;
 const conn=navigator as Navigator&{connection?:{saveData?:boolean};deviceMemory?:number};let gl:WebGL2RenderingContext|null=null;try{gl=document.createElement('canvas').getContext('webgl2')}catch{}
 const capable=Boolean(gl)&&!conn.connection?.saveData&&(conn.deviceMemory===undefined||conn.deviceMemory>2)&&(navigator.hardwareConcurrency===0||navigator.hardwareConcurrency>2);gl?.getExtension('WEBGL_lose_context')?.loseContext();
 const mm=gsap.matchMedia();mm.add('(prefers-reduced-motion: no-preference)',()=>{if(!capable)return;
 section.classList.add('is-scroll-story');setActive(true);
 const update=(p:number)=>{progress.current=p;node.style.setProperty('--hero-progress',String(p));node.dataset.progress=p.toFixed(4);setStage(phaseAt(p));setFinal(p>=.88);const ramp=(a:number,b:number)=>{const t=Math.max(0,Math.min(1,(p-a)/(b-a)));return t*t*(3-2*t)};const values={intro:1-ramp(.035,.12),plan:ramp(.08,.12)*(1-ramp(.18,.22)),structure:ramp(.20,.24)*(1-ramp(.41,.45)),material:ramp(.43,.48)*(1-ramp(.82,.88)),final:ramp(.84,.90),marks:1-ramp(.18,.46)};for(const [key,value] of Object.entries(values))node.style.setProperty('--sheet-'+key,String(value))};
 const st=ScrollTrigger.create({trigger:section,start:()=>{const intro=section.parentElement?.querySelector<HTMLElement>('.launch-intro.is-launch-story');const opening=intro?intro.offsetHeight-(intro.querySelector<HTMLElement>('.launch-sticky')?.offsetHeight||0):0;return section.getBoundingClientRect().top+window.scrollY-(document.querySelector('.site-header')?.getBoundingClientRect().height||0)+opening},end:'bottom bottom',invalidateOnRefresh:true,onUpdate:self=>{node.dataset.targetProgress=self.progress.toFixed(4);update(self.progress)},onRefresh:self=>{node.dataset.targetProgress=self.progress.toFixed(4);update(self.progress)}});
 st.refresh();update(st.progress);
 const stop=()=>{st.kill();section.classList.remove('is-scroll-story');setActive(false);update(0)};
 section.addEventListener('webglcontextlost',stop,true);return()=>{section.removeEventListener('webglcontextlost',stop,true);stop()}});
 return()=>mm.revert()},[]);
 return <section ref={root} id="hero-construction" className="hero blueprint-hero" aria-label="Du plan à la réalité"><span id="construction-start" className="construction-start-anchor" aria-hidden="true"/><div ref={sticky} className="blueprint-sticky" data-stage={stage} style={{'--hero-progress':0} as React.CSSProperties}>
 <div className="blueprint-visual"><SceneGate poster="/images/blueprint-night.svg" label="Illustration conceptuelle d’une villa — plan architectural" caption="ÉTUDE CONCEPTUELLE · NON CONTRACTUELLE"><Scene progress={progress}/></SceneGate></div>
 <div className="blueprint-top" aria-hidden="true"><div className="sheet-stage"><span className="sheet-index">0{stage+1} / 04 — {stages[stage].label}</span><span className="sheet-track"><span/></span></div><span className="sheet-meta"><strong>PLANCHE A–101</strong><span>DU PLAN À LA RÉALITÉ</span></span></div>
 <div className="blueprint-content sheet-intro-copy"><h1>Bâtir avec<br/><em>ambition.</em></h1><p>Immobilier, architecture et construction. Des espaces pensés pour vos ambitions, du premier dessin à la réalisation.</p></div>
 {stages.slice(0,3).map((s,i)=><div className={'sheet-caption sheet-caption-'+(i+1)} key={s.label} aria-hidden="true"><span className="sheet-kicker">0{i+1} — {s.label}</span><p className="sheet-caption-title">{s.title}</p><p className="sheet-caption-body">{s.detail}</p></div>)}
 <div className="sheet-final" aria-hidden={!final} inert={!final}><span className="sheet-kicker">04 — RÉALISATION</span><p className="sheet-final-title">Du plan<br/>à la réalité.</p><div className="sheet-final-actions"><a href="#construction-start" className="sheet-final-link">Revoir l’animation <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor"><path d="M2 8h11M9 4l4 4-4 4"/></svg></a><span>VILLA CONTEMPORAINE<br/>ÉTUDE CONCEPTUELLE PANAF</span></div></div>
 <div className="blueprint-footer"><a className="blueprint-scroll" href={active?'#decouvrir':'#contenu'} aria-label={active?'Passer à la fin de l’animation':'Retour au début de l’accueil'}>{active?'DÉFILER':'RETOUR'}<span aria-hidden="true"/></a></div>
 <div className="sheet-bottom" aria-hidden="true"><span className="sheet-orientation"><svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10.5" opacity=".5"/><path d="M12 3.5v17M12 3.5 8.5 11h7L12 3.5Z"/></svg> ÉCHELLE INDICATIVE</span><span>REV. 2026.12</span></div>
 </div><div className="blueprint-transcript">{stages.map(s=><p key={s.label}><strong>{s.label}.</strong> {s.detail}</p>)}</div></section>
}
