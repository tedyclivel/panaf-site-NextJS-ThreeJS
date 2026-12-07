'use client';
import {useState} from 'react';import Link from 'next/link';import Image from 'next/image';
import {lands,projects} from '@/data/content';import {formatPrice,totalPrice} from '@/lib/land';
const items=[
 ...projects.map(p=>({id:p.slug,kind:'project',title:p.title,category:p.category,location:p.location,description:p.description,detail:p.features[0].value+' · '+p.status,visual:p.visual,href:'/projets/'+p.slug,area:0})),
 ...lands.map(l=>({id:l.slug,kind:'land',title:l.title,category:l.usageLabel,location:l.location,description:'Offre foncière — disponibilités et documents à confirmer auprès de PANAF.',detail:l.area.toLocaleString('fr-FR')+' m² · '+formatPrice(totalPrice(l.area,l.unitPrice)),visual:'/images/concept-plan.svg',href:'/terrains/'+l.slug,area:l.area}))
];
export default function PropertySelection(){
 const [mode,setMode]=useState<'criteria'|'visual'>('visual');const [kind,setKind]=useState('all');const [area,setArea]=useState('0');const [selected,setSelected]=useState(items[0].id);
 const filtered=items.filter(i=>(kind==='all'||i.kind===kind)&&(Number(area)===0||(i.kind==='land'&&i.area>=Number(area))));
 const current=filtered.find(i=>i.id===selected)||filtered[0];
 return <section className="cinema-selection" aria-label="Sélection immobilière">
  <div className="selection-mode"><button type="button" aria-pressed={mode==='criteria'} onClick={()=>setMode('criteria')}>Par critères <span>↗</span></button><button type="button" aria-pressed={mode==='visual'} onClick={()=>setMode('visual')}>Sélection visuelle <span>↗</span></button></div>
  {mode==='criteria'&&<div className="selection-filters"><label>Type de bien<select value={kind} onChange={e=>setKind(e.target.value)}><option value="all">Tous les biens</option><option value="project">Projets</option><option value="land">Terrains</option></select></label><label>Superficie minimale du terrain<select value={area} onChange={e=>setArea(e.target.value)}><option value="0">Toutes les superficies</option><option value="500">500 m²</option><option value="1000">1 000 m²</option><option value="5000">5 000 m²</option></select></label><button type="button" onClick={()=>{setKind('all');setArea('0')}}>Réinitialiser</button></div>}
  <div className="selection-main"><div className="selection-options" aria-label="Biens disponibles dans la présentation">{filtered.map((i,n)=><button key={i.id} type="button" aria-pressed={current?.id===i.id} onClick={()=>setSelected(i.id)}><span>0{n+1}</span><span>{i.title}<small>{i.category}</small></span><span>↗</span></button>)}</div>
  {current?<article className="selection-detail" aria-live="polite"><figure><Image src={current.visual} alt="Schéma conceptuel, non contractuel" fill sizes="(max-width: 767px) 90vw, 45vw" unoptimized/><figcaption>Illustration conceptuelle · non contractuelle</figcaption></figure><div><span>{current.category}</span><h3>{current.title}</h3><p>{current.location}</p><p>{current.detail}</p><p>{current.description}</p><Link className="cinema-link" href={current.href}>Découvrir le bien ↗</Link></div></article>:<p role="status">Aucun bien ne correspond aux critères. Réinitialisez la recherche.</p>}</div>
  <p className="cinema-small">{filtered.length} résultat{filtered.length===1?'':'s'} · Prix, statut et disponibilités à confirmer.</p>
 </section>;
}
