export type Vec=[number,number,number];
export type Part={id:string;p:Vec;s:Vec;kind:'stone'|'concrete'|'wood'|'glass'|'metal'|'water'|'green';start:number};
const a=(id:string,p:Vec,s:Vec,kind:Part['kind'],start:number):Part=>({id,p,s,kind,start});
export const parts:Part[]=[
a('base',[0,.12,0],[10.8,.24,7.4],'stone',.05),a('slab',[0,.35,-.5],[8.8,.22,5.5],'concrete',.08),
a('wall-west',[-4.22,1.65,-.5],[.32,2.38,5.2],'concrete',.14),a('wall-north',[0,1.65,-3.02],[8.2,2.38,.30],'concrete',.15),a('wall-east',[4.22,1.65,-1.4],[.32,2.38,3.5],'concrete',.17),a('core',[-1.6,1.65,-.9],[.24,2.38,4.0],'wood',.19),
a('canopy',[.05,3.0,-.30],[9.25,.32,6.0],'concrete',.25),a('shadow-gap',[.05,2.80,-.30],[8.95,.09,5.7],'metal',.24),
a('upper-west',[-3.6,3.95,-1.15],[.28,1.56,3.2],'concrete',.30),a('upper-back',[-1.2,3.95,-2.65],[4.7,1.56,.26],'concrete',.31),a('upper-east',[1.1,3.95,-1.15],[.28,1.56,3.2],'concrete',.33),a('upper-cap',[-1.2,4.83,-1.13],[5.15,.26,3.65],'concrete',.37),
...Array.from({length:7},(_,i)=>a('glazing-'+i,[-3.57+i*1.19,1.65,2.03],[1.14,2.30,.055],'glass',.37+i*.009)),
...Array.from({length:8},(_,i)=>a('mullion-'+i,[-4.17+i*1.19,1.65,2.06],[.055,2.38,.12],'metal',.37)),
...Array.from({length:4},(_,i)=>a('upper-glass-'+i,[-2.97+i*1.17,3.95,.49],[1.11,1.46,.055],'glass',.43)),
...Array.from({length:5},(_,i)=>a('upper-frame-'+i,[-3.56+i*1.17,3.95,.52],[.055,1.57,.10],'metal',.43)),
...Array.from({length:15},(_,i)=>a('fins-'+i,[-4.02+i*.18,1.65,2.24],[.07,2.39,.19],'wood',.46+i*.003)),
a('pool-border',[2.05,.28,2.94],[4.5,.18,1.40],'stone',.52),a('pool',[2.05,.39,2.94],[4.24,.035,1.15],'water',.56),a('deck',[-2.65,.25,2.94],[3.7,.12,1.35],'wood',.52),a('garden-west',[-4.93,.23,-.55],[.68,.13,5.75],'green',.55),a('garden-east',[4.92,.23,-.6],[.68,.13,5.75],'green',.55),
a('sofa',[1.75,.69,.88],[2.30,.52,.82],'stone',.52),a('sofa-back',[1.75,1.04,.54],[2.30,.42,.18],'wood',.52),a('table',[1.75,.64,1.57],[1.10,.13,.46],'wood',.52),
];
export function phaseAt(p:number){return p<.20?0:p<.43?1:p<.67?2:3}

export const revealAt=.88;
