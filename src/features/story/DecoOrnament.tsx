'use client';
import {Component,useEffect,useRef,useState,type ReactNode} from 'react';
import dynamic from 'next/dynamic';
const OrnamentScene=dynamic(()=>import('./OrnamentScene'),{ssr:false,loading:()=>null});
class OrnamentBoundary extends Component<{children:ReactNode;onError:()=>void},{failed:boolean}>{
 state={failed:false};static getDerivedStateFromError(){return {failed:true}}componentDidCatch(){this.props.onError()}render(){return this.state.failed?null:this.props.children}
}
export default function DecoOrnament({variant='fan'}:{variant?:'fan'|'helix'|'stone'}){
 const host=useRef<HTMLDivElement>(null);const [enabled,setEnabled]=useState(false);const [failed,setFailed]=useState(false);
 useEffect(()=>{const node=host.current;if(!node)return;const mq=matchMedia('(prefers-reduced-motion: reduce)');const nav=navigator as Navigator&{deviceMemory?:number;connection?:{saveData?:boolean}};let visible=false,capable=false,checked=false;
 const update=()=>{if(visible&&!checked&&!mq.matches&&!nav.connection?.saveData){checked=true;try{const gl=document.createElement('canvas').getContext('webgl2');capable=!!gl;gl?.getExtension('WEBGL_lose_context')?.loseContext()}catch{}}
 if(!visible||document.hidden||mq.matches)node.removeAttribute('data-rendered');
 setEnabled(visible&&capable&&!mq.matches&&!document.hidden&&!nav.connection?.saveData&&(nav.deviceMemory===undefined||nav.deviceMemory>2)&&(!nav.hardwareConcurrency||nav.hardwareConcurrency>2))};
 const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()},{rootMargin:'80px'});io.observe(node);
 const lost=(e:Event)=>{e.preventDefault();setFailed(true)};node.addEventListener('webglcontextlost',lost,true);mq.addEventListener('change',update);document.addEventListener('visibilitychange',update);
 return()=>{io.disconnect();node.removeEventListener('webglcontextlost',lost,true);mq.removeEventListener('change',update);document.removeEventListener('visibilitychange',update)};
 },[]);
 return <div ref={host} className={'deco-ornament deco-'+variant} aria-hidden="true" data-webgl={enabled&&!failed?'active':'fallback'}>
  <svg viewBox="0 0 400 400" fill="none" className="deco-fallback">
   {Array.from({length:19},(_,i)=><path key={i} d={'M '+(35+i*9)+' 320 C '+(40+i*7)+' 165 '+(200+i*8)+' 90 '+(200+i*5)+' 35 C '+(205+i*7)+' 145 '+(350-i*5)+' 230 '+(365-i*9)+' 320'} stroke={variant==='stone'?'#8d7160':'#d6a08a'} strokeWidth={i%5===0?1.8:.65} opacity={.35+i*.026}/>)}
  </svg>
  {enabled&&!failed&&<div className="deco-webgl"><OrnamentBoundary onError={()=>setFailed(true)}><OrnamentScene variant={variant} onReady={()=>host.current?.setAttribute('data-rendered','true')} readProgress={()=>{const el=host.current;if(!el)return 0;const stage=el.closest<HTMLElement>('[data-cinema]');if(stage?.dataset.cinemaProgress)return Number(stage.dataset.cinemaProgress);const section=el.closest('section')||el;const r=section.getBoundingClientRect();return Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight+r.height)))}}/></OrnamentBoundary></div>}
 </div>;
}
