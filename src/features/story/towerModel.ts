// Original conceptual architecture, not a representation of a PANAF property.
export type BoxPart={position:[number,number,number];size:[number,number,number]};
export type Surface='stone'|'trim'|'glass'|'warm'|'metal'|'dark';
export const towerParts:Record<Surface,BoxPart[]>={stone:[],trim:[],glass:[],warm:[],metal:[],dark:[]};
const add=(surface:Surface,x:number,y:number,z:number,w:number,h:number,d:number)=>towerParts[surface].push({position:[x,y,z],size:[w,h,d]});
const floorH=.76;
add('stone',0,.19,0,5.6,.38,4.1);
add('trim',0,.42,0,5.48,.13,4.05);
const tiers=[{floors:8,w:4.8,d:3.5,bays:7,side:5},{floors:5,w:3.85,d:2.85,bays:5,side:4},{floors:3,w:2.85,d:2.1,bays:3,side:3}];
let bottom=.49;
for(const [tierIndex,tier] of tiers.entries()){
 const {floors,w,d,bays,side}=tier;
 const height=floors*floorH;
 add('stone',0,bottom+height/2,0,w,height,d);
 for(let f=0;f<floors;f++){
  const y=bottom+(f+.51)*floorH;
  for(const sign of [-1,1]){
   for(let i=0;i<bays;i++){
    const x=((i+.5)/bays-.5)*w;
    const z=sign*(d/2+.018);
    add('dark',x,y,z,w/bays*.66,.58,.045);
    const lit=(i*7+f*3+tierIndex*5+(sign===1?2:0))%9<3;
    add(lit?'warm':'glass',x,y,z+sign*.027,w/bays*.50,.47,.025);
    add('metal',x,y,z+sign*.045,.025,.49,.022);
    add('trim',x,y-.29,z+sign*.035,w/bays*.71,.055,.14);
   }
   for(let i=0;i<side;i++){
    const z=((i+.5)/side-.5)*d;
    const x=sign*(w/2+.018);
    add('dark',x,y,z,.045,.58,d/side*.66);
    add((i+f*5+tierIndex)%7<2?'warm':'glass',x+sign*.027,y,z,.025,.47,d/side*.50);
    add('metal',x+sign*.045,y,z,.022,.49,.025);
    add('trim',x+sign*.035,y-.29,z,.14,.055,d/side*.71);
   }
  }
  add('trim',0,bottom+(f+1)*floorH,0,w+.12,.05,d+.12);
 }
 for(const sign of [-1,1]){
  for(let i=0;i<=bays;i++)add('trim',(i/bays-.5)*w,bottom+height/2,sign*(d/2+.065),.12,height,.19);
  for(let i=0;i<=side;i++)add('trim',sign*(w/2+.065),bottom+height/2,(i/side-.5)*d,.19,height,.12);
 }
 bottom+=height;
 add('trim',0,bottom+.06,0,w+.28,.14,d+.28);
 add('metal',0,bottom+.16,0,w+.08,.065,d+.08);
 bottom+=.19;
}
add('stone',0,bottom+.42,0,1.84,.84,1.3);
add('trim',0,bottom+.89,0,2.02,.16,1.5);
for(let i=0;i<5;i++)add('metal',(i-2)*.28,bottom+.44,.68,.045,.72,.045);
add('metal',0,bottom+1.27,0,.13,.62,.13);
export const TOWER_HEIGHT=bottom+1.58;
export function towerCameraPose(progress:number,aspect:number){
 const p=Math.max(0,Math.min(1,progress));const s=p*p*(3-2*p);
 const angle=.53-.92*s;
 const targetY=TOWER_HEIGHT*(.48+.035*s);
 const distance=Math.max(TOWER_HEIGHT/2,3.5/Math.max(.3,aspect))/Math.tan(35*Math.PI/360)*(1.21-.14*s);
 return {position:[Math.sin(angle)*distance,targetY+(-.11+.24*s)*distance,Math.cos(angle)*distance] as [number,number,number],targetY,angle,progress:p};
}
