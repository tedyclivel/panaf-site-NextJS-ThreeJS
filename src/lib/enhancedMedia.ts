// Only media supplied for public editorial use. Land-title documents are excluded.
export const enhancedSrc=(name:string)=>'/api/panaf-media/'+name;
export type EnhancedItem={file:string;title:string;category:'Architecture'|'Chantiers'|'Industrie'|'Intérieurs'|'Publications';illustrative:boolean;width:number;height:number};
const entry=(file:string,title:string,category:EnhancedItem['category'],illustrative=false,width=800,height=800):EnhancedItem=>({file,title,category,illustrative,width,height});
export const enhancedMedia:EnhancedItem[]=[
 entry('perspective-batiment.webp','Perspective de bâtiment','Architecture',true,1920,1079),
 entry('maison-toit-bleu.webp','Maison à toiture bleue','Architecture',true),
 entry('villa-toit-rouge.webp','Villa à toiture rouge','Architecture',true),
 entry('perspective-residence.webp','Perspective de résidence','Architecture',true),
 entry('equipe-terrain.webp','Équipe sur le terrain','Chantiers',false,1920,1440),
 entry('equipe-terrain-1.webp','Intervention sur site','Chantiers'),
 entry('equipe-terrain-2.webp','Échanges sur le terrain','Chantiers'),
 entry('equipe-chantier.webp','Équipe en tenue de chantier','Chantiers'),
 entry('plan-terrain.webp','Consultation d’un plan','Chantiers'),
 entry('geometre.webp','Relevé topographique','Chantiers'),
 entry('chantier.webp','Travaux de terrassement','Chantiers'),
 entry('atelier.webp','Atelier de production','Industrie'),
 entry('bobines.webp','Bobines métalliques','Industrie'),
 entry('agence-construction.webp','Agence de construction','Industrie'),
 entry('interieur.webp','Ambiance de salon','Intérieurs',true),
 entry('chambre.webp','Ambiance de chambre','Intérieurs',true),
 entry('sejour.webp','Ambiance de salle à manger','Intérieurs',true),
 entry('services-sci.webp','Présentation des services SCI PANAF','Publications',true),
 entry('topographie-affiche.webp','Présentation de la topographie','Publications',true),
 entry('tole-metrobonde.webp','Présentation de la tôle Métrobonde','Publications',true),
 entry('services-topographie.webp','Présentation des prestations techniques','Publications',true),
 entry('studio-moderne-affiche.webp','Ancien support de présentation d’un studio','Publications',true),
 entry('affiche-fetes-2026.webp','Publication de fin d’année 2026','Publications',true)
];
