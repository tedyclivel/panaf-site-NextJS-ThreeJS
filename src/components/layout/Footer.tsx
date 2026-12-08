import Link from 'next/link';
import {company} from '@/data/company';

export function Footer(){
 return <footer className="panaf-footer" aria-label="Pied de page PANAF">
  <div className="panaf-footer-call"><Link href="/contact?objet=Demande%20de%20rappel" className="panaf-footer-disc">Demander<br/>un rappel</Link></div>
  <div className="panaf-footer-info">
   <div className="panaf-footer-office"><small>Groupe Panafricain / SCI PANAF</small><address>{company.address}</address><div className="panaf-footer-contacts">{company.phones.map(phone=><a key={phone} href={'tel:'+phone.replace(/ /g,'')}>{phone}</a>)}<a href={'mailto:'+company.email}>{company.email}</a></div></div>
   <p className="panaf-footer-note">Les informations et les perspectives architecturales présentées sur le site sont indicatives et non contractuelles. Les caractéristiques, prix et disponibilités des biens sont à confirmer auprès de PANAF.</p>
  </div>
  <div className="panaf-footer-bottom"><small className="panaf-footer-hours">{company.hours}</small><small className="panaf-footer-copyright">© {new Date().getFullYear()} Groupe Panafricain</small><div className="panaf-footer-actions"><Link href="/#portfolio-chantiers" className="panaf-footer-pill"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="13" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.4"/><path d="m16 9 5-3v12l-5-3" stroke="currentColor" strokeWidth="1.4"/></svg>Suivi des chantiers</Link><a href="#contenu" className="panaf-footer-top" aria-label="Retour en haut de page"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 15 7-7 7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></a></div></div>
 </footer>
}
