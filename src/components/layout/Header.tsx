'use client';
import Link from 'next/link';
import Image from 'next/image';
import {usePathname} from 'next/navigation';
import {useEffect,useRef,useState} from 'react';
import {MenuArtwork} from './MenuArtwork';
import {company} from '@/data/company';
import {lands} from '@/data/content';
type MenuPanel='location'|'lands'|'buy'|'contact'|'documents'|'commercial';
type MenuItem={label:string;href?:string;panel?:MenuPanel};
const menuLinks:MenuItem[]=[
 {href:'/#art-de-vivre',label:'À propos du projet'},
 {panel:'location',label:'Localisation'},
 {href:'/#plan-urbain',label:'Plan urbain'},
 {href:'/#architecture',label:'Architecture'},
 {href:'/#sr-interieurs',label:'Équipements'},
 {href:'/#visite',label:'Panorama'},
 {href:'/#panaf-activites',label:'Galerie'},
 {panel:'buy',label:'Comment acheter'},
];
const secondaryLinks:MenuItem[]=[
 {href:'/#portfolio-chantiers',label:'Suivi des chantiers'},
 {href:'/#portfolio-publications',label:'Actualités'},
 {href:'/#panaf-activites',label:'Le groupe'},
 {panel:'documents',label:'Documents'},
 {panel:'contact',label:'Contacts'},
];
const panelTitles:Record<MenuPanel,string>={location:'Localisation',lands:'Nos terrains',buy:'Comment acheter',contact:'Nous contacter',documents:'Documents',commercial:'Projets commerciaux'};
const mail=(subject:string)=>'mailto:'+company.email+'?subject='+encodeURIComponent(subject);
function Logo({onClick}:{onClick?:()=>void}){return <Link className="brand era-brand" href="/" onClick={onClick} aria-label="Groupe Panafricain — Accueil"><Image src="/images/panaf-logo-white.svg" alt="Groupe Panafricain" width={200} height={54} unoptimized priority/></Link>}
export function Header(){
 const path=usePathname(),dialog=useRef<HTMLDialogElement>(null),trigger=useRef<HTMLButtonElement>(null),[open,setOpen]=useState(false);
 const [hidden,setHidden]=useState(false),[hash,setHash]=useState(''),[panel,setPanel]=useState<MenuPanel|null>(null);
 const detailHeading=useRef<HTMLHeadingElement>(null);
 useEffect(()=>{if(panel)detailHeading.current?.focus({preventScroll:true})},[panel]);
 useEffect(()=>{const sync=()=>setHash(window.location.hash);sync();window.addEventListener('hashchange',sync);return()=>window.removeEventListener('hashchange',sync)},[path]);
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
 const show=()=>{if(dialog.current&&!dialog.current.open){setHash(window.location.hash);setPanel(null);setHidden(false);dialog.current.showModal();setOpen(true)}};
 const close=()=>dialog.current?.close();
 const showPanel=(next:MenuPanel)=>{setPanel(next);dialog.current?.scrollTo({top:0,behavior:'instant'})};
 const menuItem=(item:MenuItem)=>item.href?<a key={item.label} href={item.href} aria-current={path==='/'&&('/'+hash)===item.href?'location':undefined} onClick={close}>{item.label}</a>:<button key={item.label} type="button" onClick={()=>item.panel&&showPanel(item.panel)}>{item.label}</button>;
 const onClose=()=>{setHidden(false);setOpen(false);trigger.current?.focus({preventScroll:true})};
 return <header className="site-header panaf-header" data-drawer={hidden&&!open?'hidden':'visible'} onFocusCapture={()=>setHidden(false)}>
 <div className="era-header-left"><button ref={trigger} className="era-pill era-menu-trigger" onClick={show} aria-expanded={open} aria-controls="panaf-menu"><span className="era-hamburger" aria-hidden="true"/><span>Menu</span></button></div>
 <Logo/>
 <div className="era-header-right"><Link className="era-pill era-contact-pill" href="/#construction-start">Découvrir</Link></div>
 <dialog id="panaf-menu" ref={dialog} className="era-menu-dialog" aria-label="Menu PANAF" onClose={onClose}>
 <div className="era-menu-header"><div className="era-header-left"><button type="button" className="era-circle era-close" onClick={close} aria-label="Fermer le menu" autoFocus>×</button><button type="button" className="era-pill era-menu-shortcut" onClick={()=>showPanel('lands')}>Nos terrains</button><a className="era-pill era-menu-shortcut" href="/#portfolio-architecture" onClick={close}>Nos projets</a></div><Logo onClick={close}/><div className="era-header-right"><button type="button" className="era-pill era-contact-pill" onClick={()=>showPanel('contact')}>Nous contacter</button></div></div>
 <div className="era-menu-art"><MenuArtwork animated/></div>
 {panel===null?<div className="era-menu-body">
  <div className="era-menu-links">
   <nav aria-label="Navigation principale">{menuLinks.map(menuItem)}</nav>
   <nav className="era-menu-secondary" aria-label="Informations complémentaires">{secondaryLinks.map(menuItem)}</nav>
   <button type="button" className="era-pill era-commercial" onClick={()=>showPanel('commercial')}>Projets commerciaux</button>
  </div>
  <div className="era-menu-actions"><button type="button" className="era-menu-disc primary" onClick={()=>showPanel('lands')}>Découvrir<br/>les terrains</button><button type="button" className="era-menu-disc" onClick={()=>showPanel('contact')}>Demander<br/>un devis</button></div>
 </div>:<div className="era-menu-detail">
  <button type="button" className="era-pill" onClick={()=>{setPanel(null);requestAnimationFrame(()=>dialog.current?.querySelector<HTMLElement>('.era-menu-links nav a')?.focus({preventScroll:true}))}}>← Retour au menu</button>
  <h2 ref={detailHeading} tabIndex={-1}>{panelTitles[panel]}</h2>
  {panel==='location'&&<><p>Siège et contact : {company.address}.</p><p>Les dossiers du groupe mentionnent notamment Ekabita, Nkozoa, Ebang et Ngali II. Les emplacements exacts et les accès aux parcelles sont à confirmer auprès de PANAF.</p><a href="/#plan-urbain" className="era-pill" onClick={close}>Voir le plan d’ambiance illustratif</a><button type="button" className="era-pill" onClick={()=>showPanel('contact')}>Demander un itinéraire</button></>}
  {(panel==='lands'||panel==='commercial')&&<><p>Références foncières présentées dans les dossiers PANAF. Disponibilités, limites, prix et documents à confirmer avant tout engagement.</p><div className="era-land-grid">{lands.filter(land=>panel!=='commercial'||land.usage==='commercial').map(land=><article key={land.slug}><small>{land.reference}</small><h3>{land.title}</h3><p>{land.area.toLocaleString('fr-FR')} m² · {land.usageLabel}</p><p>{land.location}</p><a className="era-pill" href={mail('Renseignements — '+land.reference)}>Se renseigner</a></article>)}</div></>}
  {panel==='buy'&&<><ol><li>Définir votre projet et contacter PANAF.</li><li>Confirmer les disponibilités, le prix et organiser une visite.</li><li>Faire vérifier les titres, les limites et les conditions de la transaction avant signature.</li></ol><button type="button" className="era-pill" onClick={()=>showPanel('lands')}>Voir les terrains</button><button type="button" className="era-pill" onClick={()=>showPanel('contact')}>Contacter PANAF</button></>}
  {panel==='documents'&&<><p>Les titres fonciers et les documents contractuels ne sont pas publiés dans ce menu. Demandez au groupe les pièces relatives au projet qui vous intéresse.</p><a className="era-pill" href={mail('Demande de documents')}>Demander les documents</a></>}
  {panel==='contact'&&<><p>{company.address}</p><p>{company.hours}</p><div className="era-detail-contact"><a href={mail('Demande de devis')}>{company.email} — demander un devis ↗</a>{company.phones.map(phone=><a key={phone} href={'tel:'+phone.replace(/[^+\d]/g,'')}>{phone} ↗</a>)}</div></>}
 </div>}

 </dialog></header>
}
