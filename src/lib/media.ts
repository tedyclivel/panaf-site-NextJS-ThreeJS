import {existsSync} from 'node:fs';import {join} from 'node:path';
export type GalleryItem={src:string;title:string;category:string;illustrative:boolean;width:number;height:number};
const media:GalleryItem[]=[
  {
    "src": "/images/originals/equipe-terrain.webp",
    "title": "Équipe sur le terrain",
    "category": "Équipes",
    "illustrative": false,
    "width": 1020,
    "height": 765
  },
  {
    "src": "/images/originals/perspective-batiment.webp",
    "title": "Perspective de bâtiment — projet non identifié",
    "category": "Architecture",
    "illustrative": true,
    "width": 1080,
    "height": 607
  },
  {
    "src": "/images/originals/topographie.webp",
    "title": "Intervention topographique",
    "category": "Chantiers",
    "illustrative": false,
    "width": 200,
    "height": 200
  },
  {
    "src": "/images/originals/geometre.webp",
    "title": "Relevé topographique",
    "category": "Chantiers",
    "illustrative": false,
    "width": 200,
    "height": 200
  },
  {
    "src": "/images/originals/plan-terrain.webp",
    "title": "Consultation d’un plan sur le terrain",
    "category": "Chantiers",
    "illustrative": false,
    "width": 200,
    "height": 200
  },
  {
    "src": "/images/originals/chantier.webp",
    "title": "Engin et intervention de chantier",
    "category": "Chantiers",
    "illustrative": false,
    "width": 200,
    "height": 200
  },
  {
    "src": "/images/originals/bobines.webp",
    "title": "Bobines métalliques",
    "category": "Industrie",
    "illustrative": false,
    "width": 200,
    "height": 200
  },
  {
    "src": "/images/originals/atelier.webp",
    "title": "Atelier industriel",
    "category": "Industrie",
    "illustrative": false,
    "width": 200,
    "height": 200
  },
  {
    "src": "/images/originals/interieur.webp",
    "title": "Intérieur résidentiel — référence fournie",
    "category": "Immobilier",
    "illustrative": true,
    "width": 200,
    "height": 200
  },
  {
    "src": "/images/originals/chambre.webp",
    "title": "Chambre — référence fournie",
    "category": "Immobilier",
    "illustrative": true,
    "width": 200,
    "height": 200
  },
  {
    "src": "/images/originals/sejour.webp",
    "title": "Séjour — référence fournie",
    "category": "Immobilier",
    "illustrative": true,
    "width": 200,
    "height": 200
  },
  {
    "src": "/images/originals/perspective-maison.webp",
    "title": "Perspective de maison — étude fournie",
    "category": "Architecture",
    "illustrative": true,
    "width": 200,
    "height": 200
  },
  {
    "src": "/images/originals/perspective-logement.webp",
    "title": "Perspective de logement — étude fournie",
    "category": "Architecture",
    "illustrative": true,
    "width": 200,
    "height": 200
  },
  {
    "src": "/images/originals/equipe-chantier.webp",
    "title": "Équipe en tenue de chantier",
    "category": "Équipes",
    "illustrative": false,
    "width": 200,
    "height": 200
  }
];
function present(src:string){return existsSync(join(process.cwd(),'public',src.slice(1)))}
const concepts:GalleryItem[]=[
 {src:'/images/concepts/tower.webp',title:'Architecture Art déco — illustration générée',category:'Architecture',illustrative:true,width:1080,height:1350},
 {src:'/images/concepts/entrance.webp',title:'Entrée architecturale — illustration générée',category:'Architecture',illustrative:true,width:1080,height:1350},
 {src:'/images/concepts/lifestyle.webp',title:'Scène de vie — illustration générée',category:'Immobilier',illustrative:true,width:1350,height:1013},
 {src:'/images/concepts/interior.webp',title:'Intérieur — illustration générée',category:'Immobilier',illustrative:true,width:1350,height:1013}
];
const originalsEnabled=process.env.PANAF_SHOW_ORIGINALS==='true';
export function suppliedGallery(){return (originalsEnabled?media:concepts).filter(m=>present(m.src))}
export function serviceVisual(slug:string,fallback:string):GalleryItem{
 if(!originalsEnabled){const name=slug==='architecture'?'entrance':slug==='immobilier'||slug==='location'?'interior':null;const match=concepts.find(m=>m.src==='/images/concepts/'+name+'.webp');return match&&present(match.src)?match:{src:fallback,title:'Illustration conceptuelle',category:'',illustrative:true,width:1000,height:900}}
 const lookup:Record<string,string>={foncier:'topographie',architecture:'plan-terrain',immobilier:'interieur',location:'chambre',toles:'bobines'};
 const match=media.find(m=>m.src==='/images/originals/'+lookup[slug]+'.webp');
 return match&&present(match.src)?match:{src:fallback,title:'Illustration conceptuelle',category:'',illustrative:true,width:1000,height:900};
}
export function teamVisual(){return suppliedGallery().find(m=>m.category==='Équipes')}
