import {existsSync} from 'node:fs';
import {join} from 'node:path';
import {OrganizationData} from '@/components/ui/OrganizationData';
import {pageMetadata} from '@/lib/pageMetadata';
import BlueprintHero from '@/scenes/blueprint/BlueprintHero';
import ArchitecturePrelude from '@/features/story/ArchitecturePrelude';
import ReferenceScroll from '@/features/story/ReferenceScroll';
import VisitExperience from '@/features/visit/VisitExperience';
import LaunchIntro from '@/features/launch/LaunchIntro';
import AutoScroll from '@/features/story/AutoScroll';
import './auto-scroll.css';
export const metadata=pageMetadata('Immobilier et construction','Le Groupe Panafricain et la SCI PANAF vous accompagnent dans vos projets immobiliers et constructifs.','/');
export default function Home(){
 const marbleSrc=existsSync(join(process.cwd(),'public','images','reference-scroll','marble.webp'))?'/images/reference-scroll/marble.webp':'/images/reference-scroll/marble-hd.svg';
 return <><OrganizationData/><div className="launch-blueprint-sequence"><LaunchIntro/><BlueprintHero/><span id="decouvrir" aria-hidden="true" style={{position:'absolute',bottom:0,left:0,width:1,height:1,pointerEvents:'none'}}/></div><ArchitecturePrelude/><ReferenceScroll marbleSrc={marbleSrc}/><VisitExperience/><AutoScroll/></>;
}
