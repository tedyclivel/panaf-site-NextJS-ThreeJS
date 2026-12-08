// Conceptual floorplan, metres. Seven furnished rooms along a central hall.
export const visitImages={interior:'/images/visit/ref-interior.webp',kitchen:'/images/visit/ref-kitchen.webp',bedroom:'/images/visit/ref-bedroom.webp',bathroom:'/images/visit/ref-bathroom.webp',bedroom2:'/images/visit/ref-bedroom2.webp',bathroom2:'/images/visit/ref-bathroom2.webp',lounge:'/images/visit/ref-lounge.webp',facade:'/images/visit/facade.webp',exterior:'/images/visit/exterieur.webp'} as const;
export const rooms=[
 {key:'interior',side:-1,z:6,title:'Le plaisir de partager.',name:'Salle à manger',detail:'Des moments simples, des espaces chaleureux.'},
 {key:'kitchen',side:1,z:6,title:'Au cœur du foyer.',name:'Cuisine',detail:'Le bois sombre et les matières du quotidien.'},
 {key:'bedroom',side:-1,z:1.8,title:'Un lieu à soi.',name:'Chambre principale',detail:'Un refuge intime, aux accents chaleureux.'},
 {key:'bathroom',side:1,z:1.8,title:'Prendre soin de soi.',name:'Salle de douche 1',detail:'Pierre grise, lumière douce et transparence.'},
 {key:'bedroom2',side:-1,z:-2.4,title:'Le temps pour soi.',name:'Chambre 2',detail:'Un espace de repos et de travail.'},
 {key:'bathroom2',side:1,z:-2.4,title:'Un instant de calme.',name:'Salle de douche 2',detail:'Des nuances minérales et des détails soignés.'},
 {key:'lounge',side:-1,z:-6.6,title:'Habiter la lumière.',name:'Salon',detail:'Des matières douces et une atmosphère accueillante.'},
] as const;
export const chapters=[
 ...rooms.map((r,i)=>({name:r.name,title:r.title,detail:r.detail,start:i*.105,image:visitImages[r.key]})),
 {name:'Fenêtre',title:'Vers le jardin.',detail:'Le seuil s’ouvre progressivement.',start:.735,image:visitImages.lounge},
 {name:'Façade',title:'Une présence.',detail:'La résidence, vue depuis l’extérieur.',start:.86,image:visitImages.facade},
 {name:'Extérieur',title:'Voir plus grand.',detail:'L’architecture dans son ensemble.',start:.94,image:visitImages.exterior},
];
export const clamp=(n:number)=>Math.max(0,Math.min(1,n));
export function smooth(p:number,a:number,b:number){const t=clamp((p-a)/(b-a));return t*t*(3-2*t)}
export function chapterAt(p:number){return chapters.reduce((i,c,j)=>p>=c.start?j:i,0)}
const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
export function photoLayers(p:number){
 const values:Record<keyof typeof visitImages,number>={interior:0,kitchen:0,bedroom:0,bathroom:0,bedroom2:0,bathroom2:0,lounge:0,facade:0,exterior:0};
 for(let i=0;i<rooms.length;i++){const q=(p-chapters[i].start)/.105;values[rooms[i].key]=smooth(q,.17,.31)*(1-smooth(q,.67,.81))}
 values.interior=Math.max(values.interior,1-smooth(p,0,.025));
 values.facade=smooth(p,.86,.89)*(1-smooth(p,.94,.99));values.exterior=smooth(p,.94,.99);return values;
}
export function guidedPose(p:number){
 const i=chapterAt(p);if(i<rooms.length){
  const r=rooms[i],q=clamp((p-chapters[i].start)/.105),previous=rooms[Math.max(0,i-1)],entryY=-r.side*Math.PI/2;
  let x=0,z:number=r.z,yaw=0;
  if(q<.2){const t=smooth(q,0,.2);z=mix(previous.z,r.z,t);yaw=0}
  else if(q<.36){const t=smooth(q,.2,.36);x=r.side*1.85*t;yaw=entryY*t}
  else if(q<.66){const t=smooth(q,.36,.66);x=r.side*(1.85+.24*t);yaw=entryY+.10*Math.sin(t*Math.PI)}
  else {const t=smooth(q,.66,.96);x=r.side*2.09*(1-t);yaw=entryY*(1-t)}
  return {x,z,yaw,pitch:-.025};
 }
 if(i===7){const t=smooth(p,.735,.86);return {x:0,z:mix(-6.6,-11.3,t),yaw:0,pitch:0}}
 const t=smooth(p,.86,1);return {x:0,z:mix(-11.3,-19,t),yaw:-Math.PI*smooth(p,.86,.91),pitch:.04};
}
export function viewAngles(p:number){const {yaw,pitch}=guidedPose(p);return {yaw,pitch}}
export type FreeControls={active:boolean;keys:Set<string>;yaw:number;pitch:number;spawn:number};
export const freeSpawns:[number,number,number][]=[...rooms.map(r=>[r.side*1.85,1.65,r.z] as [number,number,number]),[0,1.65,-7.7],[0,1.65,-11.3],[0,1.65,-19]];
// Identical opening coordinates are used by the meshes and the collision map.
export const walls:{x:number;z:number;w:number;d:number}[]=[];
for(const side of [-1,1]){
 for(const z of [6,1.8,-2.4,-6.6]){
  walls.push({x:side*.95,z:z-1.45,w:.16,d:1.3},{x:side*.95,z:z+1.45,w:.16,d:1.3});
 }
 for(const z of [3.9,-.3,-4.5])walls.push({x:side*3.12,z,w:4.34,d:.16});
 walls.push({x:side*5.3,z:-.3,w:.18,d:16.8});
 walls.push({x:side*3.12,z:-8.7,w:4.34,d:.18});
}
walls.push({x:0,z:8.1,w:10.6,d:.18});
export function canWalk(x:number,z:number){if(x< -5.1||x>5.1||z< -20||z>7.9)return false;const r=.18;if(walls.some(w=>Math.abs(x-w.x)<w.w/2+r&&Math.abs(z-w.z)<w.d/2+r))return false;
 return !rooms.some(room=>Math.abs(z-room.z)<1.85&&x*room.side>2.65&&z>-8.7);
}
