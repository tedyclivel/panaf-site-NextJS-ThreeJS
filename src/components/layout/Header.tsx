'use client';
import Link from 'next/link';
import Image from 'next/image';
import {usePathname} from 'next/navigation';
import {useEffect,useRef,useState} from 'react';
import {MenuArtwork} from './MenuArtwork';
function Logo({onClick}:{onClick?:()=>void}){return <Link className="brand era-brand" href="/" onClick={onClick} aria-label="Groupe Panafricain — Accueil"><Image src="/images/panaf-logo-white.svg" alt="Groupe Panafricain" width={200} height={54} unoptimized priority/></Link>}
export function Header(){
 const path=usePathname(),dialog=useRef<HTMLDialogElement>(null),trigger=useRef<HTMLButtonElement>(null),[open,setOpen]=useState(false);
 const [hidden,setHidden]=useState(false);
 useEffect(()=>{
  let previous=Math.max(0,window.scrollY),distance=0,direction=0,frame=0;
  const update=()=>{
   frame=0;
   const max=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
   const y=Math.min(max,Math.max(0,window.scrollY));const delta=y-previous;previous=y;
   if(open||y<=16){distance=0;direction=0;setHidden(false);return}
   if(Math.abs(delta)<1)return;
   const nextDirection=Math.sign(delta);
   if(nextDirection!==direction){direction=nextDirection;distance=0}
   distance+=Math.abs(delta);
   if(distance>=12){setHidden(direction>0);distance=0}
  };
  const onScroll=()=>{if(!frame)frame=requestAnimationFrame(update)};
  window.addEventListener('scroll',onScroll,{passive:true});
  return()=>{window.removeEventListener('scroll',onScroll);if(frame)cancelAnimationFrame(frame)};
 },[open,path]);
 const show=()=>{if(dialog.current&&!dialog.current.open){setHidden(false);dialog.current.showModal();setOpen(true)}};
 const close=()=>dialog.current?.close();
 const onClose=()=>{setHidden(false);setOpen(false);trigger.current?.focus({preventScroll:true})};
 return <header className="site-header panaf-header" data-drawer={hidden&&!open?'hidden':'visible'} onFocusCapture={()=>setHidden(false)}>
 <div className="era-header-left"><button ref={trigger} className="era-pill era-menu-trigger" onClick={show} aria-expanded={open} aria-controls="panaf-menu"><span className="era-hamburger" aria-hidden="true"/><span>Menu</span></button></div>
 <Logo/>
 <div className="era-header-right"><Link className="era-pill era-contact-pill" href="/#construction-start">Découvrir</Link></div>
 <dialog id="panaf-menu" ref={dialog} className="era-menu-dialog" aria-label="Menu PANAF" onClose={onClose}>
 <div className="era-menu-header"><div className="era-header-left"><button type="button" className="era-circle era-close" onClick={close} aria-label="Fermer le menu" autoFocus>×</button></div><Logo onClick={close}/><div className="era-header-right"/></div>
 <div className="era-menu-art"><MenuArtwork animated/></div>
 <div className="era-menu-body"><div className="era-menu-links"><nav aria-label="Navigation principale"><Link href="/" aria-current={path==='/'?'page':undefined} onClick={close}>Accueil</Link></nav></div>
 <div className="era-menu-actions"><Link className="era-menu-disc primary" href="/#construction-start" onClick={close}>Du plan<br/>à la réalité</Link></div></div>
 </dialog></header>
}
