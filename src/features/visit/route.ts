// Conceptual route, in metres. No architectural survey is implied.
export const chapters=[
 {name:'Salle à manger',title:'Entrez.',detail:'Un espace ouvert sur la lumière.',start:0},
 {name:'Salon',title:'Habiter la lumière.',detail:'Une promenade au cœur des espaces de vie.',start:.23},
 {name:'Fenêtre',title:'Au-delà du vitrage.',detail:'Le regard rejoint progressivement l’extérieur.',start:.48},
 {name:'Façade',title:'L’architecture se révèle.',detail:'Un nouveau regard sur la résidence.',start:.70},
 {name:'Extérieur',title:'Prenez du recul.',detail:'Découvrez la composition dans son ensemble.',start:.86},
] as const;
export const visitImages={interior:'/images/visit/interieur.webp',facade:'/images/visit/facade.webp',exterior:'/images/visit/exterieur.webp'} as const;
export const clamp=(n:number)=>Math.max(0,Math.min(1,n));
export function smooth(p:number,a:number,b:number){const t=clamp((p-a)/(b-a));return t*t*(3-2*t)}
export function chapterAt(p:number){return chapters.reduce((index,c,i)=>p>=c.start?i:index,0)}
export function photoLayers(p:number){return {interior:1-smooth(p,.04,.20),facade:smooth(p,.70,.82),exterior:smooth(p,.84,.98)}}
export const routePoints: [number,number,number][]=[
 [2.35,1.65,4.0],[2.35,1.65,2.1],[2.35,1.65,.1],[1.8,1.65,-2.2],[1.8,1.65,-4.55],[1.8,1.65,-6.3],[1.8,1.65,-8.2],[.4,1.65,-11.5],[0,1.65,-15]
];
// Rotation is a continuous yaw, measured from looking down -Z. The turn
// happens after the window; the camera then retreats facing the facade.
const orientations:[number,number,number][]=[[0,.7,-.09],[.14,.48,-.035],[.34,.12,0],[.57,0,0],[.66,-.65,.025],[.76,-Math.PI,.06],[1,-Math.PI,.055]];
export function viewAngles(p:number){const q=clamp(p);for(let i=1;i<orientations.length;i++){const [b,y2,x2]=orientations[i], [a,y1,x1]=orientations[i-1];if(q<=b){const t=smooth(q,a,b);return {yaw:y1+(y2-y1)*t,pitch:x1+(x2-x1)*t}}}return {yaw:-Math.PI,pitch:.055}}
