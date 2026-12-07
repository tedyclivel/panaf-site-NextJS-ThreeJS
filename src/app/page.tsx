import {OrganizationData} from '@/components/ui/OrganizationData';
import {pageMetadata} from '@/lib/pageMetadata';
import Link from 'next/link';
import Image from 'next/image';
import BlueprintHero from '@/scenes/blueprint/BlueprintHero';
import LaunchIntro from '@/features/launch/LaunchIntro';
import MaterialsExperience from '@/scenes/materials/MaterialsExperience';
import StoryMotion from '@/features/story/StoryMotion';
import {StoryLine} from '@/features/story/StoryLine';
import {services,projects,lands} from '@/data/content';
import {company} from '@/data/company';
import {formatPrice,totalPrice} from '@/lib/land';
import {suppliedGallery,type GalleryItem} from '@/lib/media';

export const metadata=pageMetadata('Immobilier et construction','Le Groupe Panafricain et la SCI PANAF vous accompagnent dans vos projets immobiliers et constructifs.','/');

function Photo({item}:{item:GalleryItem}){
 return <figure className={"story-visual-frame documentary-photo"+(item.width<=200?" documentary-small":"")}>
   <Image src={item.src} alt={item.title} width={item.width} height={item.height} sizes="(max-width: 767px) 88vw, 50vw"/>
   <figcaption>{item.title}</figcaption>
 </figure>;
}
function Chapter({number,label}:{number:string;label:string}){
 return <div className="studio-label"><span>{number} — {label}</span><span>PANAF / YAOUNDÉ</span></div>;
}

export default function Home(){
 const media=suppliedGallery();
 const team=media.find(m=>m.category==='Équipes'&&!m.illustrative);
 const field=media.find(m=>m.category==='Chantiers'&&!m.illustrative);
 const factory=media.find(m=>m.category==='Industrie'&&!m.illustrative);
 const perspective=media.find(m=>m.src.endsWith('/perspective-batiment.webp'));
 const fieldSeries=media.filter(m=>m.category==='Chantiers').slice(0,4);
 return <><OrganizationData/><div className="launch-blueprint-sequence"><LaunchIntro/><BlueprintHero/></div><StoryMotion>
 <section className="story-chapter story-prologue studio-intro" data-story-chapter>
   <StoryLine variant="angle"/>
   <Chapter number="01" label="Le groupe"/>
   <div className="studio-intro-grid">
     <div><h2 data-story-title>Immobilier et construction<br/>au Cameroun.</h2><p>Le Groupe Panafricain intervient dans la construction et la production de matériaux. La SCI PANAF accompagne les projets fonciers, la gestion immobilière et la recherche de logements.</p><Link className="story-link" href="/a-propos">À propos de PANAF ↗</Link></div>
     {team?<Photo item={team}/>:<div className="studio-location"><span>Implantation</span><strong>Yaoundé</strong><span>Ebang · Cameroun</span></div>}
   </div>
   <div className="studio-entities">
     <article><small>GROUPE PANAFRICAIN</small><h3>Tout pour la construction.</h3><p>Architecture, réalisation de bâtiments et activités industrielles.</p></article>
     <article><small>SCI PANAF</small><h3>Tout pour vous loger.</h3><p>Terrains, services immobiliers et location de logements.</p></article>
   </div>
   <div className="studio-values">{company.values.map(v=><span key={v.name}>{v.name}</span>)}</div>
 </section>
 <section className="story-chapter story-expertise studio-services" data-story-chapter>
   <Chapter number="02" label="Expertise"/>
   <div className="studio-services-grid">
     <div className="studio-services-intro"><h2 data-story-title>Nos métiers</h2><p>Six activités, de l’acquisition d’un terrain à la fourniture des matériaux de construction.</p>{field&&<div className="documentary-strip">{fieldSeries.map(m=><Photo key={m.src} item={m}/>)}</div>}<Link href="/services" className="story-link" aria-label="Découvrir nos services">Découvrir nos services ↗</Link></div>
     <div className="story-service-list">{services.map((s,i)=><Link key={s.slug} href={'/services/'+s.slug}><span>0{i+1}</span><div><h3>{s.title}</h3><p>{s.category}</p></div><span aria-hidden="true">↗</span></Link>)}</div>
   </div>
 </section>
 <section className="story-chapter story-projects studio-projects" data-story-chapter>
   <Chapter number="03" label="Projets"/>
   <div className="studio-section-head"><h2 data-story-title>À Ekabita</h2><p>Deux projets présentés par PANAF : une villa individuelle et un lotissement résidentiel.</p></div>
   <div className="studio-project-list">{[projects[1],projects[0]].map((p,i)=><article className="story-project studio-project" key={p.slug}>
     <div className="studio-project-heading"><span>0{i+1} / {p.category}</span><h3>{p.title}</h3><p>{p.location}</p><Link className="story-link" href={'/projets/'+p.slug}>Découvrir le projet ↗</Link></div>
     <div className="studio-project-data"><p>{p.description}</p><dl>{p.features.slice(0,4).map(f=><div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl><small>{p.status}</small></div>
   </article>)}</div>
   {perspective&&<div className="studio-portfolio-reference"><Photo item={perspective}/><div><small>ARCHIVE VISUELLE / PANAF</small><h3>Étude architecturale</h3><p>Perspective fournie dans le dossier de présentation. Son rattachement à un projet précis reste à confirmer.</p></div></div>}<div className="studio-project-links"><Link className="story-link" href="/projets">Tous nos projets ↗</Link><Link className="story-link" href="/galerie">Voir la galerie ↗</Link></div>
 </section>
 <section className="story-chapter story-land studio-land" data-story-chapter>
   <Chapter number="04" label="Foncier"/>
   <div className="studio-section-head"><h2 data-story-title>Les terrains</h2><p>À Nkozoa, Ebang et Ngali II. Les prix et disponibilités doivent être confirmés auprès de PANAF.</p></div>
   <div className="studio-land-head"><span>Localisation</span><span>Superficie</span><span>Prix indicatif</span></div>
   <div className="story-land-list">{lands.map((l,i)=><Link key={l.slug} href={'/terrains/'+l.slug}><span>0{i+1}</span><h3>{l.title}<small>{l.usageLabel}</small></h3><div>{l.area.toLocaleString('fr-FR')} m²</div><div>{formatPrice(totalPrice(l.area,l.unitPrice))}</div><span aria-hidden="true">↗</span></Link>)}</div>
   <Link className="story-link" href="/terrains">Consulter les offres ↗</Link>
 </section>
 <section className="story-chapter story-materials studio-industry" data-story-chapter>
   <Chapter number="05" label="Industrie"/>
   <div className="studio-section-head"><h2 data-story-title>Les matériaux</h2><p>Profilage de tôles en aluminium et fabrication industrielle de parpaings simples et vibrés.</p></div>
   <div className={'studio-industry-layout'+(factory?' has-photo':'')}>{factory&&<Photo item={factory}/>}<MaterialsExperience/></div>
   <div className="studio-project-links"><Link className="story-link" href="/services/toles">Profilage de tôles ↗</Link><Link className="story-link" href="/services/parpaings">Fabrication de parpaings ↗</Link></div>
 </section>
 <section className="story-chapter story-finale studio-contact" data-story-chapter>
   <Chapter number="06" label="Contact"/>
   <div className="studio-contact-grid"><h2 data-story-title>Parlons de<br/>votre projet.</h2><div><p>{company.address}</p><a href={'mailto:'+company.email}>{company.email}</a>{company.phones.map(p=><a key={p} href={'tel:'+p.replace(/ /g,'')}>{p}</a>)}<Link href="/contact" className="story-contact">Contacter PANAF <span aria-hidden="true">↗</span></Link></div></div>
 </section>
 </StoryMotion></>;
}
