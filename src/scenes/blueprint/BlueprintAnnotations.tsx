'use client';
import {Html} from '@react-three/drei';
import type {Vec} from './model';
// Markers are attached to the existing conceptual drafting axes, not a surveyed parcel.
const marks:{label:string;position:Vec;dimension?:boolean}[]=[
 {label:'A',position:[-5.4,.075,-4.65]},{label:'B',position:[0,.075,-4.65]},{label:'C',position:[5.4,.075,-4.65]},
 {label:'1',position:[-6.65,.075,-3.7]},{label:'2',position:[-6.65,.075,0]},{label:'3',position:[-6.65,.075,3.7]},
 {label:'10,8',position:[0,.075,4.3],dimension:true},{label:'7,4',position:[-6,.075,0],dimension:true},
];
export default function BlueprintAnnotations(){
 return <>{marks.map(mark=><Html key={mark.label} position={mark.position} center zIndexRange={[2,1]} style={{pointerEvents:'none'}}><span className={mark.dimension?'sheet-dim':'sheet-bubble'} aria-hidden="true">{mark.label}</span></Html>)}</>;
}
