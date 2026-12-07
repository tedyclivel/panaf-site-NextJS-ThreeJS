'use client';
import {Canvas,useFrame} from '@react-three/fiber';
import {useLayoutEffect,useRef} from 'react';
import * as THREE from 'three';
import {towerParts,towerCameraPose,type BoxPart,type Surface} from './towerModel';
const surfaces:Record<Surface,{color:string;roughness:number;metalness:number;emissive?:string;emissiveIntensity?:number}>={
 stone:{color:'#b49a7c',roughness:.82,metalness:0},trim:{color:'#d6bc9a',roughness:.61,metalness:.08},
 glass:{color:'#294353',roughness:.19,metalness:.35},warm:{color:'#b88b54',roughness:.38,metalness:.12,emissive:'#f0ac65',emissiveIntensity:.65},
 metal:{color:'#78553a',roughness:.37,metalness:.66},dark:{color:'#22303a',roughness:.85,metalness:0}
};
function Batch({parts,surface}:{parts:BoxPart[];surface:Surface}){
 const ref=useRef<THREE.InstancedMesh>(null);
 useLayoutEffect(()=>{const mesh=ref.current;if(!mesh)return;const dummy=new THREE.Object3D();
 parts.forEach((part,i)=>{dummy.position.set(...part.position);dummy.scale.set(...part.size);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix)});
 mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingSphere();},[parts]);
 return <instancedMesh ref={ref} args={[undefined,undefined,parts.length]}><boxGeometry args={[1,1,1]}/><meshStandardMaterial {...surfaces[surface]}/></instancedMesh>;
}
type Props={readProgress:()=>number;onFrame:(progress:number,angle:number)=>void};
function Building({readProgress,onFrame}:Props){
 const current=useRef<number|null>(null);
 useFrame(({camera,size},dt)=>{
  const target=readProgress();current.current=current.current===null?target:THREE.MathUtils.damp(current.current,target,3.5,Math.min(dt,.1));
  const pose=towerCameraPose(current.current,size.width/Math.max(1,size.height));
  camera.position.set(...pose.position);camera.lookAt(0,pose.targetY,0);camera.updateMatrixWorld();
  onFrame(pose.progress,pose.angle);
 });
 return <group>{(Object.keys(towerParts) as Surface[]).map(s=><Batch key={s} surface={s} parts={towerParts[s]}/>)}</group>;
}
export default function TowerPerspectiveScene(props:Props){
 return <Canvas camera={{position:[16,8,27],fov:35,near:.1,far:160}} dpr={[1,1.4]} gl={{alpha:true,antialias:true,powerPreference:'low-power'}}>
 <ambientLight intensity={1.05}/><hemisphereLight args={['#e1e9f5','#8c6a51',1.45]}/><directionalLight position={[-8,16,12]} intensity={2.7} color="#ffe0b7"/><directionalLight position={[9,10,-6]} intensity={1.3} color="#819cbd"/>
 <Building {...props}/></Canvas>;
}
