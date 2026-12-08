// Conceptual, navigable layout. Coordinates in metres, not a survey.
export const visitImages={interior:'/images/visit/hd-dining.webp',kitchen:'/images/visit/hd-kitchen.webp',bedroom:'/images/visit/hd-bedroom.webp',lounge:'/images/visit/hd-lounge.webp',facade:'/images/visit/hd-facade.webp',exterior:'/images/visit/hd-exterior.webp'} as const;
export const chapters=[
 {name:'Salle à manger',title:'L’art de vivre.',detail:'Des espaces qui invitent à partager.',start:0,image:visitImages.interior},
 {name:'Cuisine',title:'Le cœur du foyer.',detail:'La convivialité au quotidien.',start:.16,image:visitImages.kitchen},
 {name:'Chambre',title:'Un lieu à soi.',detail:'Intimité, douceur et lumière naturelle.',start:.38,image:visitImages.bedroom},
 {name:'Salon',title:'Habiter la lumière.',detail:'Un espace ouvert sur le jardin.',start:.55,image:visitImages.lounge},
 {name:'Fenêtre',title:'Vers le dehors.',detail:'Une continuité entre intérieur et extérieur.',start:.67,image:visitImages.lounge},
 {name:'Façade',title:'Une présence.',detail:'L’architecture se révèle au fil du regard.',start:.82,image:visitImages.facade},
 {name:'Extérieur',title:'Voir plus grand.',detail:'La résidence dans son ensemble.',start:.93,image:visitImages.exterior},
] as const;
export const clamp=(n:number)=>Math.max(0,Math.min(1,n));
export function smooth(p:number,a:number,b:number){const t=clamp((p-a)/(b-a));return t*t*(3-2*t)}
export function chapterAt(p:number){return chapters.reduce((index,c,i)=>p>=c.start?i:index,0)}
const glimpse=(p:number,a:number,b:number,c:number,d:number)=>smooth(p,a,b)*(1-smooth(p,c,d));
export function photoLayers(p:number){return {interior:1-smooth(p,.025,.09),kitchen:glimpse(p,.16,.20,.25,.29),bedroom:glimpse(p,.39,.43,.47,.51),lounge:glimpse(p,.55,.59,.62,.65),facade:smooth(p,.82,.89)*(1-smooth(p,.93,.99)),exterior:smooth(p,.93,.99)}}
export const routePoints:[number,number,number][]=[
 [2.35,1.65,4],[2.35,1.65,2.7],[3.65,1.65,2.7],[4.9,1.65,2.7],[4.9,1.65,1.5],[4.9,1.65,.6],[4.9,1.65,-.9],[4.9,1.65,-2],[3.65,1.65,-2],[2.35,1.65,-2],[1.8,1.65,-3.3],[1.8,1.65,-4.55],[1.8,1.65,-6.3],[1.8,1.65,-8.2],[.4,1.65,-11.5],[0,1.65,-15]
];
const orientations:[number,number,number][]=[[0,.7,-.09],[.07,.1,0],[.13,-Math.PI/2,0],[.22,-Math.PI/2,0],[.31,0,0],[.42,-Math.PI/2,0],[.48,Math.PI/2,0],[.57,Math.PI/2,0],[.65,0,0],[.74,0,0],[.82,-1.1,.025],[.90,-Math.PI,.055],[1,-Math.PI,.055]];
export function viewAngles(p:number){const q=clamp(p);for(let i=1;i<orientations.length;i++){const [b,y2,x2]=orientations[i],[a,y1,x1]=orientations[i-1];if(q<=b){const t=smooth(q,a,b);return {yaw:y1+(y2-y1)*t,pitch:x1+(x2-x1)*t}}}return {yaw:-Math.PI,pitch:.055}}
export type FreeControls={active:boolean;keys:Set<string>;yaw:number;pitch:number;spawn:number};
export const freeSpawns:[number,number,number][]=[[2.35,1.65,4],[4.9,1.65,2.7],[4.9,1.65,-2],[2.35,1.65,-2],[1.8,1.65,-3.3],[1.8,1.65,-8.2],[0,1.65,-15]];
// Openings in the shared wall and along the central corridor stay passable.
const obstacles:[number,number,number,number][]=[
 [-3.77,-3.53,-4.55,4.55],[3.53,3.77,-4.55,-2.75],[3.53,3.77,-1.25,1.95],[3.53,3.77,3.45,4.55],
 [-3.75,3.75,4.44,4.67],[-3.75,.825,-4.65,-4.37],[2.78,3.77,-4.65,-4.37],
 [7.65,7.88,-4.65,4.67],[3.65,7.88,4.44,4.67],[3.65,7.88,-4.65,-4.37],[5.65,7.88,.48,.72],
 [-2.65,.85,.65,4.0],[-3.48,.35,-4.2,-.55],[5.65,7.6,1.08,4.3],[5.65,7.6,-4.35,-.45]
];
export function canWalk(x:number,z:number){if(x< -5.7||x>8.1||z< -16||z>4.35)return false;const r=.18;return !obstacles.some(([a,b,c,d])=>x>a-r&&x<b+r&&z>c-r&&z<d+r)}
