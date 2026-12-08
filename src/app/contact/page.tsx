import Link from 'next/link';
import {company,whatsappUrl} from '@/data/company';
import {ContactForm} from '@/features/contact/ContactForm';
import {pageMetadata} from '@/lib/pageMetadata';
export const metadata=pageMetadata('Contact','Contacter le Groupe Panafricain et la SCI PANAF.','/contact');
export default async function Contact({searchParams}:{searchParams:Promise<{objet?:string|string[]}>}){
 const query=await searchParams;const subject=typeof query.objet==='string'?query.objet.trim().slice(0,150):'';
 const wa=whatsappUrl('votre projet');
 return <div className="panaf-business-page">
  <section className="business-heading"><div className="business-breadcrumb"><Link href="/">Accueil</Link><span>/</span>Contact</div><h1>Contact.</h1><p>Renseignements, visites et demandes de devis.</p></section>
  <section className="business-content business-contact" aria-label="Contact PANAF">
   <div className="business-contact-info"><h2>Nos coordonnées</h2><dl>
    <div><dt>Adresse</dt><dd>{company.address}</dd></div>
    <div><dt>Téléphone</dt><dd>{company.phones.map(phone=><a key={phone} href={'tel:'+phone.replace(/ /g,'')}>{phone}</a>)}</dd></div>
    <div><dt>E-mail</dt><dd><a href={'mailto:'+company.email}>{company.email}</a></dd></div>
    <div><dt>Horaires</dt><dd>{company.hours}</dd></div>
   </dl>{wa&&<a className="business-link" href={wa} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>}</div>
   <div className="business-contact-form"><h2>Votre demande</h2><ContactForm key={subject} subject={subject}/></div>
  </section>
 </div>
}
