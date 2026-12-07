'use client';
import {useEffect,useRef,useState} from 'react';
export default function Film({src,poster,source,title}:{src:string;poster:string;source:string;title:string}){
 const ref=useRef<HTMLVideoElement>(null),root=useRef<HTMLElement>(null),[playing,setPlaying]=useState(false),[failed,setFailed]=useState(false);
 useEffect(()=>{const video=ref.current,el=root.current;if(!video||!el)return;const reduced=matchMedia('(prefers-reduced-motion: reduce)');const connection=(navigator as Navigator&{connection?:{saveData?:boolean}}).connection;
 const io=new IntersectionObserver(entries=>{if(entries[0].isIntersecting&&!reduced.matches&&!connection?.saveData&&!document.hidden){if(!video.getAttribute('src'))video.src=src;void video.play().catch(()=>{})}else video.pause()},{threshold:.35});io.observe(el);
 const pause=()=>{if(document.hidden||reduced.matches)video.pause()};document.addEventListener('visibilitychange',pause);reduced.addEventListener('change',pause);return()=>{io.disconnect();document.removeEventListener('visibilitychange',pause);reduced.removeEventListener('change',pause);video.pause()}},[src]);
 function toggle(){const v=ref.current;if(!v)return;if(!v.paused){v.pause();return}if(!v.getAttribute('src'))v.src=src;void v.play().catch(()=>{})}
 return <figure ref={root} className="era-film"><video ref={ref} poster={poster} muted loop playsInline preload="none" aria-label={title} onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onError={()=>setFailed(true)}/><figcaption>{title} · séquence illustrative <a href={source} target="_blank" rel="noreferrer">Pexels ↗</a></figcaption>{!failed&&<button type="button" className="era-film-control" onClick={toggle} aria-label={playing?'Mettre la vidéo en pause':'Lire la vidéo'}>{playing?'Ⅱ':'▶'}</button>}{failed&&<a className="era-film-control" href={source} target="_blank" rel="noreferrer" aria-label="Voir la vidéo sur Pexels">↗</a>}</figure>
}
