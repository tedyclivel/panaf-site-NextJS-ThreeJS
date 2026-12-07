'use client';
import dynamic from 'next/dynamic';
import {Component,useEffect,useRef,useState,type ReactNode} from 'react';
const Scene=dynamic(()=>import('./HeroScene'),{ssr:false,loading:()=>null});
class Boundary extends Component<{children:ReactNode},{failed:boolean}>{state={failed:false};static getDerivedStateFromError(){return {failed:true}};render(){return this.state.failed?null:this.props.children}}
export default function HeroExperience(){const host=useRef<HTMLDivElement>(null);const [enabled,setEnabled]=useState(false);
useEffect(()=>{const element=host.current;if(!element)return;const media=window.matchMedia('(prefers-reduced-motion: reduce)');let visible=false;const check=()=>{const canvas=document.createElement('canvas');const connection=(navigator as Navigator & {connection?:{saveData?:boolean}}).connection;let gl:WebGL2RenderingContext|null=null;try{gl=canvas.getContext('webgl2');setEnabled(Boolean(visible&&!media.matches&&!connection?.saveData&&gl));gl?.getExtension('WEBGL_lose_context')?.loseContext();}catch{setEnabled(false)}};
const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;check()},{rootMargin:'0px'});observer.observe(element);media.addEventListener('change',check);return()=>{observer.disconnect();media.removeEventListener('change',check)}},[]);
return <div className="scene-shell" ref={host}><div className="scene-poster" style={{background:'url(/images/concept-villa.svg) center/cover'}} role="img" aria-label="Illustration conceptuelle d’une villa contemporaine"/>{enabled&&<div className="scene-canvas" aria-hidden="true" onContextMenu={e=>e.preventDefault()}><Boundary><Scene/></Boundary></div>}<span className="scene-caption">ÉTUDE ARCHITECTURALE · CONCEPT 01</span></div>}
