'use client';
import {Component,useEffect,useRef,useState,type ReactNode} from 'react';
import dynamic from 'next/dynamic';
const TowerScene=dynamic(()=>import('./TowerPerspectiveScene'),{ssr:false,loading:()=>null});
class TowerBoundary extends Component<{children:ReactNode;onError:()=>void},{failed:boolean}>{state={failed:false};static getDerivedStateFromError(){return {failed:true}}componentDidCatch(){this.props.onError()}render(){return this.state.failed?null:this.props.children}}
export default function TowerPerspective(){
 const host=useRef<HTMLDivElement>(null);const [active,setActive]=useState(false),[failed,setFailed]=useState(false);
 useEffect(()=>{const el=host.current;if(!el)return;const section=el.closest<HTMLElement>('[data-cinema="architecture"]');if(!section)return;
  const mq=matchMedia('(prefers-reduced-motion: reduce)');const nav=navigator as Navigator&{deviceMemory?:number;connection?:{saveData?:boolean}};
  let visible=false,capable=false,checked=false;
  const update=()=>{
   const motionAllowed=!mq.matches&&!nav.connection?.saveData&&(nav.deviceMemory===undefined||nav.deviceMemory>2)&&(!nav.hardwareConcurrency||nav.hardwareConcurrency>2);
   const progress=Number(section.dataset.cinemaProgress||0);
   if(visible&&motionAllowed&&!checked){checked=true;try{const gl=document.createElement('canvas').getContext('webgl2');capable=!!gl;gl?.getExtension('WEBGL_lose_context')?.loseContext()}catch{}}
   const next=visible&&motionAllowed&&capable&&!document.hidden&&progress<.64;
   if(!next)el.removeAttribute('data-rendered');
   setActive(next);
  };
  const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;update()},{rootMargin:'60px'});io.observe(el);
  const observer=new MutationObserver(update);observer.observe(section,{attributes:true,attributeFilter:['data-cinema-progress']});
  const lost=(e:Event)=>{e.preventDefault();setFailed(true)};
  el.addEventListener('webglcontextlost',lost,true);mq.addEventListener('change',update);document.addEventListener('visibilitychange',update);
  return()=>{io.disconnect();observer.disconnect();el.removeEventListener('webglcontextlost',lost,true);mq.removeEventListener('change',update);document.removeEventListener('visibilitychange',update)};
 },[]);
 return <div ref={host} className="tower-perspective" data-mode={active&&!failed?'webgl':'poster'} aria-hidden="true">
 {active&&!failed&&<TowerBoundary onError={()=>setFailed(true)}><TowerScene readProgress={()=>Math.max(0,Math.min(1,Number(host.current?.closest<HTMLElement>('[data-cinema]')?.dataset.cinemaProgress||0)/.48))} onFrame={(p,angle)=>{const el=host.current;if(el){el.dataset.rendered='true';el.dataset.towerProgress=p.toFixed(3);el.dataset.cameraAngle=angle.toFixed(3)}}}/></TowerBoundary>}
 </div>;
}
