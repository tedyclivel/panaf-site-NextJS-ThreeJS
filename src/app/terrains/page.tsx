import Link from 'next/link';
import {lands} from '@/data/content';
import {pageMetadata} from '@/lib/pageMetadata';
export const metadata=pageMetadata('Terrains','Références foncières du Groupe Panafricain et demandes de renseignements.','/terrains');
const number=(value:number)=>value.toLocaleString('fr-FR');
export default function Terrains(){
 return <div className="panaf-business-page">
  <section className="business-heading"><div className="business-breadcrumb"><Link href="/">Accueil</Link><span>/</span>Terrains</div><h1>Nos terrains.</h1><p>Consultez les références foncières du dossier PANAF et contactez-nous pour connaître les disponibilités.</p></section>
  <section className="business-content" aria-label="Références foncières">
   <div className="land-index-heading"><h2>Références foncières</h2><span>{String(lands.length).padStart(2,'0')} références</span></div>
   <div className="land-index" role="table" aria-label="Terrains présentés dans le dossier PANAF">
    <div className="land-index-row land-index-labels" role="row"><span role="columnheader">Localité</span><span role="columnheader">Superficie</span><span role="columnheader">Prix indicatif</span><span role="columnheader">Renseignements</span></div>
    {lands.map(land=><div className="land-index-row" role="row" key={land.slug}>
     <div role="cell" className="land-name"><span>{land.title}</span><small>{land.location}</small></div>
     <div role="cell"><small className="land-mobile-label">Superficie</small><strong>{number(land.area)} <small>m²</small></strong></div>
     <div role="cell"><small className="land-mobile-label">Prix indicatif</small><strong>{land.unitPrice===null?'À confirmer':number(land.area*land.unitPrice)+' FCFA'}</strong>{land.unitPrice!==null&&<small>{number(land.unitPrice)} FCFA / m²</small>}</div>
     <div role="cell"><Link className="business-link" href={'/contact?objet='+encodeURIComponent('Terrain — '+land.title)}>Se renseigner <span aria-hidden="true">↗</span></Link></div>
    </div>)}
   </div>
   <p className="land-note">Informations issues du dossier de présentation PANAF, non contractuelles. Prix, superficies, localisation exacte, statut foncier et disponibilités à confirmer auprès de l’entreprise. Aucun terrain n’est présenté comme disponible sans confirmation.</p>
  </section>
 </div>
}
