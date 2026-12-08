'use client';
import Image from 'next/image';import {useRef,useState} from 'react';import Film from './Film';
type FilmProps={src:string;fallback:string;original:boolean;poster:string;source:string;title:string};
const slides=[
 {title:'Se retrouver',description:'La promenade et les moments partagés.',src:'/images/concepts/lifestyle.webp',width:1350,height:1013},
 {title:'Bouger',description:'Prendre le temps de vivre et de pratiquer une activité.',src:'/images/concepts/sport.webp',width:244,height:162},
 {title:'Respirer',description:'Une aspiration à des espaces de vie proches de la nature.',src:'/images/concepts/garden.webp',width:189,height:162},
 {title:'Habiter',description:'Imaginer un lieu à soi, calme et confortable.',src:'/images/concepts/interior.webp',width:1350,height:1013}
];
export default function LifestyleCarousel({film}:{film:FilmProps}){
 const [index,setIndex]=useState(0);const touch=useRef<number|null>(null);const move=(n:number)=>setIndex(i=>Math.max(0,Math.min(slides.length-1,i+n)));
 return <section className="cinema-lifestyle-carousel" aria-label="Scènes de vie" onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}}} onTouchStart={e=>{touch.current=e.touches[0]?.clientX??null}} onTouchEnd={e=>{const x=e.changedTouches[0]?.clientX;if(x!==undefined&&touch.current!==null&&Math.abs(x-touch.current)>50)move(x>touch.current?-1:1);touch.current=null}}>
  <div className="lifestyle-index"><span className="lifestyle-total">0{slides.length}</span><span>SCÈNES DE VIE</span><div key={index} className="lifestyle-text-change" aria-live="polite"><h3>{slides[index].title}</h3><p>{slides[index].description}</p></div><div className="lifestyle-controls"><span>0{index+1} / 0{slides.length}</span><button className="cinema-outline-disc" type="button" disabled={index===0} onClick={()=>move(-1)} aria-label="Scène précédente">←</button><button className="cinema-outline-disc" type="button" disabled={index===slides.length-1} onClick={()=>move(1)} aria-label="Scène suivante">→</button></div></div>
  <div className="lifestyle-track">
   <div className="lifestyle-strip" style={{transform:'translateX(-'+(index*100)+'%)'}}>
    {slides.map((s,i)=><div key={s.title} className={'lifestyle-slide'+(i===index?' active':'')} aria-hidden={i!==index}>
     {i===0&&index===0?<Film {...film}/>:<figure className={s.width<500?'lifestyle-small-photo':''}><Image src={s.src} alt={s.title+' — illustration générée'} fill sizes={s.width<500?'244px':'(max-width: 767px) 90vw, 55vw'} unoptimized={s.width<500}/><figcaption>Illustration générée · ambiance</figcaption></figure>}
    </div>)}
   </div>
  </div>
 </section>
}
