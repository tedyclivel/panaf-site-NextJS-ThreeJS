import Link from 'next/link';
import {navigation} from '@/data/content';
export function Footer(){return <footer className="footer"><div><strong className="brand">PANAF</strong><p>Immobilier · Construction · Industrie</p></div><nav aria-label="Navigation pied de page">{navigation.map(n=><Link key={n.href} href={n.href}>{n.label}</Link>)}</nav><div><Link href="/mentions-legales">Mentions légales</Link><br/><Link href="/confidentialite">Confidentialité</Link></div></footer>}
