'use client';
import {Canvas,useFrame} from '@react-three/fiber';
import {useMemo,useRef,useEffect} from 'react';
import * as THREE from 'three';
type Variant='fan'|'helix'|'stone';
function Sculpture({variant,onReady}:{variant:Variant;onReady:()=>void}){
 const group=useRef<THREE.Group>(null);
 const lines=useMemo(()=>Array.from({length:24},(_,i)=>{
  const pts=Array.from({length:81},(_,j)=>{const t=j/80,a=i/23*Math.PI*1.7,phase=t*Math.PI*2;
   if(variant==='helix'){const r=1.15+.32*Math.sin(phase);return new THREE.Vector3(r*Math.cos(phase+a),2.6*(t-.5),r*Math.sin(phase+a))}
   if(variant==='stone')return new THREE.Vector3((1.55+i*.018)*Math.cos(phase),.25*Math.sin(phase*2+i*.16)+.018*i,(.70+i*.018)*Math.sin(phase));
   const spread=(i-11.5)*.115;return new THREE.Vector3(spread*(.4+1.3*Math.sin(Math.PI*t)),2.55*(t-.5),.75*Math.sin(Math.PI*t+a*.35));
  });
  const curve=new THREE.CatmullRomCurve3(pts);
  return new THREE.TubeGeometry(curve,80,.009+(i%5===0?.006:0),5,false)
 }),[variant]);
 useEffect(()=>()=>lines.forEach(g=>g.dispose()),[lines]);
 useFrame(({clock},dt)=>{if(!group.current)return;const t=clock.elapsedTime;group.current.rotation.y=THREE.MathUtils.damp(group.current.rotation.y,Math.sin(t*.32)*.65,3,dt);group.current.rotation.z=Math.sin(t*.22)*.10;});
 return <group ref={group} rotation={[variant==='stone'?.35:.12,0,-.18]} onUpdate={()=>onReady()}>
 {lines.map((g,i)=><mesh key={i} geometry={g}><meshStandardMaterial color={i%5===0?'#fff0d4':'#d38b72'} emissive={i%5===0?'#d18c61':'#723e30'} emissiveIntensity={i%5===0?.8:.24} metalness={.65} roughness={.32}/></mesh>)}
 </group>;
}
export default function OrnamentScene({variant,onReady}:{variant:Variant;onReady:()=>void}){return <Canvas camera={{position:[0,0,6.2],fov:40}} dpr={[1,1.35]} gl={{alpha:true,antialias:true,powerPreference:'low-power'}} onCreated={()=>onReady()}><ambientLight intensity={1.25}/><directionalLight position={[-3,4,5]} intensity={3} color="#fff0d8"/><directionalLight position={[3,-2,-2]} intensity={2} color="#d58469"/><Sculpture variant={variant} onReady={onReady}/></Canvas>}
