'use client';
import {Component,useEffect,useRef,useState,type ReactNode} from 'react';

class Boundary extends Component<{children:ReactNode;onFailure:()=>void},{failed:boolean}>{
 state={failed:false};
 static getDerivedStateFromError(){return {failed:true}}
 componentDidCatch(){this.props.onFailure()}
 render(){return this.state.failed?null:this.props.children}
}

type GateState='checking'|'standby'|'loading'|'unavailable';
export function SceneGate({children,poster,label,caption,preloadMargin='0px'}:{children:ReactNode;poster:string;label:string;caption:string;preloadMargin?:string}){
 const host=useRef<HTMLDivElement>(null);
 const [state,setState]=useState<GateState>('checking'),[failed,setFailed]=useState(false);
 useEffect(()=>{
  const node=host.current;if(!node)return;
  const mq=matchMedia('(prefers-reduced-motion: reduce)');
  const conn=(navigator as Navigator&{connection?:{saveData?:boolean};deviceMemory?:number}).connection;
  let capable=false;
  try{const gl=document.createElement('canvas').getContext('webgl2');capable=Boolean(gl);gl?.getExtension('WEBGL_lose_context')?.loseContext()}catch{}
  const deviceMemory=(navigator as Navigator&{deviceMemory?:number}).deviceMemory;
  const limited=(deviceMemory!==undefined&&deviceMemory<=2)||(navigator.hardwareConcurrency>0&&navigator.hardwareConcurrency<=2);
  let near=false;
  const update=()=>setState(!capable||limited||mq.matches||conn?.saveData?'unavailable':near&&!document.hidden?'loading':'standby');
  const onLost=(event:Event)=>{event.preventDefault();setFailed(true)};
  const io=new IntersectionObserver(entries=>{near=entries[0].isIntersecting;update()},{rootMargin:preloadMargin});
  io.observe(node);update();
  node.addEventListener('webglcontextlost',onLost,true);mq.addEventListener('change',update);document.addEventListener('visibilitychange',update);
  return()=>{io.disconnect();node.removeEventListener('webglcontextlost',onLost,true);mq.removeEventListener('change',update);document.removeEventListener('visibilitychange',update)};
 },[preloadMargin]);
 return <div ref={host} className="scene-shell" data-scene-state={failed?'error':state}>
  <div className="scene-poster" style={{background:'url('+poster+') center/cover'}} role="img" aria-label={label}/>
  {state==='loading'&&!failed&&<div className="scene-canvas" aria-hidden="true"><Boundary onFailure={()=>setFailed(true)}>{children}</Boundary></div>}
  <span className="scene-caption">{caption}</span>
 </div>
}
