import Link from 'next/link';
import {navigation} from '@/data/content';
export function Header(){return <header className="site-header"><Link className="brand" href="/">PANAF<span>GROUPE PANAFRICAIN</span></Link><nav aria-label="Navigation principale" className="desktop-nav">{navigation.map(n=><Link key={n.href} href={n.href}>{n.label}</Link>)}</nav><details className="mobile-nav"><summary>Menu</summary><nav aria-label="Navigation mobile">{navigation.map(n=><Link key={n.href} href={n.href}>{n.label}</Link>)}</nav></details></header>}
