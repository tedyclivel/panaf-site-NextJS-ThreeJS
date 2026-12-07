import type {Metadata} from 'next';
import {Header} from '@/components/layout/Header';
import {Footer} from '@/components/layout/Footer';
import './globals.css';
export const metadata:Metadata={title:{default:'PANAF — Immobilier et construction',template:'%s | PANAF'},description:'Découvrez les activités du Groupe Panafricain et de la SCI PANAF.',robots:{index:false,follow:false}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="fr"><body><a className="skip" href="#contenu">Aller au contenu</a><Header/><main id="contenu">{children}</main><Footer/></body></html>}
