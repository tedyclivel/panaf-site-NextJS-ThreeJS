'use client';
import {useEffect,useRef,useState} from 'react';

export default function Film({src,fallback,original,poster,source,title}:{src:string;fallback:string;original:boolean;poster:string;source:string;title:string}){
 const ref=useRef<HTMLVideoElement>(null),root=useRef<HTMLElement>(null);
 const [playing,setPlaying]=useState(false),[failed,setFailed]=useState(false),[isStock,setIsStock]=useState(original);
 const manualPause=useRef(false),visible=useRef(false);
 useEffect(()=>{
  const video=ref.current,el=root.current;if(!video||!el)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const connection=(navigator as Navigator&{connection?:{saveData?:boolean}}).connection;
  const sync=()=>{
   if(!visible.current||document.hidden||reduced.matches||connection?.saveData||manualPause.current){video.pause();return}
   if(!video.getAttribute('src'))video.src=src;
   void video.play().catch(()=>{});
  };
  const io=new IntersectionObserver(entries=>{visible.current=entries[0].isIntersecting;sync()},{threshold:.35});
  io.observe(el);document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);
  return()=>{io.disconnect();document.removeEventListener('visibilitychange',sync);reduced.removeEventListener('change',sync);video.pause()};
 },[src]);
 function toggle(){
  const v=ref.current;if(!v)return;
  if(!v.paused){manualPause.current=true;v.pause();return}
  manualPause.current=false;if(!v.getAttribute('src'))v.src=src;void v.play().catch(()=>{});
 }
 function recover(){
  const v=ref.current;if(!v)return;
  if(v.getAttribute('src')!==fallback){setIsStock(false);v.src=fallback;v.load();if(visible.current&&!manualPause.current&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!document.hidden)void v.play().catch(()=>{});return}
  v.pause();setFailed(true);setPlaying(false);
 }
 return <figure ref={root} className="era-film" data-media-kind={isStock?'pexels':'generated-preview'}>
  <video ref={ref} poster={poster} muted loop playsInline preload="none" aria-label={title} onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onError={recover}/>
  <figcaption>{title} · {isStock?'vidéo illustrative Pexels':'image générée animée'} <a href={source} target="_blank" rel="noreferrer">{isStock?'Source Pexels ↗':'Clip Pexels de référence ↗'}</a></figcaption>
  {!failed&&<button type="button" className="era-film-control" onClick={toggle} aria-label={playing?'Mettre la vidéo en pause':'Lire la vidéo'}>{playing?'Ⅱ':'▶'}</button>}
  {failed&&<a className="era-film-control" href={source} target="_blank" rel="noreferrer" aria-label="Voir la vidéo sur Pexels">↗</a>}
 </figure>;
}
