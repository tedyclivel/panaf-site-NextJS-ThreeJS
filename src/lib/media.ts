import {existsSync} from 'node:fs';import {join} from 'node:path';
export type GalleryItem={src:string;title:string;category:string;illustrative:boolean};
const reviewEnabled=process.env.PANAF_ORIGINAL_MEDIA_APPROVED==='true';
const media:GalleryItem[]=[
{src:'/images/originals/equipe-terrain.webp',title:'Équipe sur le terrain — visuel fourni',category:'Équipes',illustrative:false},
{src:'/images/originals/topographie.webp',title:'Activité topographique — visuel fourni',category:'Chantiers',illustrative:false},
{src:'/images/originals/plan-terrain.webp',title:'Consultation d’un plan — visuel fourni',category:'Chantiers',illustrative:false},
{src:'/images/originals/chantier.webp',title:'Travaux sur le terrain — visuel fourni',category:'Chantiers',illustrative:false},
{src:'/images/originals/bobines.webp',title:'Bobines métalliques — visuel fourni',category:'Industrie',illustrative:false},
{src:'/images/originals/atelier.webp',title:'Activité industrielle — visuel fourni',category:'Industrie',illustrative:false},
{src:'/images/originals/interieur.webp',title:'Intérieur résidentiel — référence visuelle fournie',category:'Immobilier',illustrative:true},
{src:'/images/originals/chambre.webp',title:'Chambre — référence visuelle fournie',category:'Immobilier',illustrative:true},
{src:'/images/originals/sejour.webp',title:'Séjour — référence visuelle fournie',category:'Immobilier',illustrative:true},
{src:'/images/originals/perspective-batiment.webp',title:'Perspective de bâtiment — contexte à confirmer',category:'Architecture',illustrative:true},
{src:'/images/originals/perspective-maison.webp',title:'Perspective de maison — étude fournie',category:'Architecture',illustrative:true},
{src:'/images/originals/perspective-logement.webp',title:'Perspective de logement — étude fournie',category:'Architecture',illustrative:true}];
function present(src:string){return reviewEnabled&&existsSync(join(process.cwd(),'public',src.slice(1)))}
export function suppliedGallery(){return media.filter(m=>present(m.src))}
export function serviceVisual(slug:string,fallback:string):GalleryItem{
 const lookup:Record<string,string>={foncier:'topographie',architecture:'plan-terrain',immobilier:'interieur',location:'chambre',toles:'bobines'};
 const match=media.find(m=>m.src==='/images/originals/'+lookup[slug]+'.webp');
 return match&&present(match.src)?match:{src:fallback,title:'Illustration conceptuelle',category:'',illustrative:true};
}
export function teamVisual(){return suppliedGallery().find(m=>m.category==='Équipes')}
