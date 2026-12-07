'use client';
import Link from 'next/link';
import Image from 'next/image';
import {usePathname} from 'next/navigation';
import {useRef,useState} from 'react';
import {navigation} from '@/data/content';
import {MenuArtwork} from './MenuArtwork';
function Logo({onClick}:{onClick?:()=>void}){return <Link className="brand era-brand" href="/" onClick={onClick} aria-label="Groupe Panafricain — Accueil"><Image src="/images/panaf-logo-white.svg" alt="Groupe Panafricain" width={200} height={54} unoptimized priority/></Link>}
function GridIcon(){return <svg width="17" height="17" viewBox="0 0 20 20" aria-hidden="true" fill="currentColor"><path d="M2 3h4v4H2zM8 3h4v4H8zM14 3h4v4h-4zM2 9h4v4H2zM8 9h4v4H8zM14 9h4v4h-4zM2 15h4v3H2zM8 15h4v3H8zM14 15h4v3h-4z"/></svg>}
export function Header(){
 const path=usePathname(),dialog=useRef<HTMLDialogElement>(null),trigger=useRef<HTMLButtonElement>(null),[open,setOpen]=useState(false);
 const show=()=>{if(dialog.current&&!dialog.current.open){dialog.current.showModal();setOpen(true)}};
 const close=()=>dialog.current?.close();
 const onClose=()=>{setOpen(false);trigger.current?.focus({preventScroll:true})};
 const current=(href:string)=>(href==='/'?path==='/':path.startsWith(href))?'page' as const:undefined;
 const entries=navigation.filter(n=>n.href!=='/contact');
 return <header className="site-header panaf-header">
 <div className="era-header-left"><button ref={trigger} className="era-pill era-menu-trigger" onClick={show} aria-expanded={open} aria-controls="panaf-menu"><span className="era-hamburger" aria-hidden="true"/><span>Menu</span></button><Link className="era-pill era-header-shortcut" href="/terrains">Nos terrains</Link><Link className="era-pill era-header-shortcut" href="/projets">Nos projets</Link></div>
 <Logo/>
 <div className="era-header-right"><Link className="era-pill era-contact-pill" href="/contact">Nous contacter</Link><Link className="era-circle era-gallery-trigger" href="/galerie" aria-label="Galerie"><GridIcon/></Link></div>
 <dialog id="panaf-menu" ref={dialog} className="era-menu-dialog" aria-label="Menu PANAF" onClose={onClose}>
 <div className="era-menu-header"><div className="era-header-left"><button type="button" className="era-circle era-close" onClick={close} aria-label="Fermer le menu" autoFocus>×</button><Link className="era-pill era-header-shortcut" href="/terrains" onClick={close}>Nos terrains</Link><Link className="era-pill era-header-shortcut" href="/projets" onClick={close}>Nos projets</Link></div><Logo onClick={close}/><div className="era-header-right"><Link href="/contact" className="era-pill era-contact-pill" onClick={close}>Nous contacter</Link></div></div>
 <div className="era-menu-art"><MenuArtwork animated/></div>
 <div className="era-menu-body"><div className="era-menu-links"><nav aria-label="Navigation principale">{entries.map(n=><Link key={n.href} href={n.href} aria-current={current(n.href)} onClick={close}>{n.label}</Link>)}<Link href="/contact" aria-current={current('/contact')} onClick={close}>Contact</Link></nav><div className="era-menu-secondary"><Link href="/services/architecture" onClick={close}>Architecture</Link><Link href="/services/toles" onClick={close}>Profilage de tôles</Link><Link href="/services/parpaings" onClick={close}>Fabrication de parpaings</Link><Link href="/mentions-legales" onClick={close}>Mentions légales</Link></div></div>
 <div className="era-menu-actions"><Link className="era-menu-disc primary" href="/terrains" onClick={close}>Découvrir<br/>les terrains</Link><Link className="era-menu-disc" href="/contact" onClick={close}>Demander<br/>un devis</Link></div></div>
 </dialog></header>
}
