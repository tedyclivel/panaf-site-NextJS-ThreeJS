'use client';
import {Canvas,useFrame} from '@react-three/fiber';
import {useRef} from 'react';
import * as THREE from 'three';
function Block({position,size,color,metal=0}:{position:[number,number,number];size:[number,number,number];color:string;metal?:number}){return <mesh position={position} castShadow receiveShadow><boxGeometry args={size}/><meshStandardMaterial color={color} metalness={metal} roughness={0.62}/></mesh>}
function Villa(){const group=useRef<THREE.Group>(null);useFrame(({clock,pointer},delta)=>{if(group.current){group.current.rotation.y=THREE.MathUtils.damp(group.current.rotation.y,Math.sin(clock.elapsedTime*.25)*.12+pointer.x*.2,3,delta);group.current.position.y=THREE.MathUtils.damp(group.current.position.y,0,2,delta);}});
return <group ref={group} position={[0,-.7,0]}>
<Block position={[0,-.14,0]} size={[10,.28,7.8]} color="#c7c2b6"/>
<Block position={[0,.12,0]} size={[7.4,.24,4.8]} color="#e3d9c9"/>
<Block position={[-3.3,1.15,0]} size={[.35,2.1,4.4]} color="#e1d7c7"/>
<Block position={[0,1.15,-2.05]} size={[6.6,2.1,.35]} color="#e9e1d3"/>
<Block position={[2.9,1.15,-.25]} size={[.4,2.1,3.6]} color="#dfd7c7"/>
<Block position={[0,2.35,0]} size={[7.5,.32,5.1]} color="#f9f4e9"/>
<Block position={[-1.3,3, -1.1]} size={[3.4,1.2,2.4]} color="#eee6d9"/>
<Block position={[-1.3,3.69,-1.1]} size={[3.8,.24,2.8]} color="#fffaf0"/>
{Array.from({length:6},(_,i)=><group key={i}><Block position={[-2.8+i*1.03,1.15,2.02]} size={[.98,1.95,.045]} color="#536f73" metal={.45}/><Block position={[-3.3+i*1.03,1.15,2.06]} size={[.06,2.1,.09]} color="#44372b"/></group>)}
{Array.from({length:10},(_,i)=><Block key={i} position={[-3.1+i*.21,1.15,2.22]} size={[.08,2.12,.13]} color="#785c43"/>)}
<Block position={[2.15,.12,3.1]} size={[3,.12,1.4]} color="#557e83" metal={.25}/>
{Array.from({length:5},(_,i)=><group key={i} position={[-4+i*1.8,0,-3]}><mesh position={[0,.65,0]}><cylinderGeometry args={[.07,.1,1.3,8]}/><meshStandardMaterial color="#77634e"/></mesh><mesh position={[0,1.5,0]} castShadow><icosahedronGeometry args={[.56,1]}/><meshStandardMaterial color="#617353"/></mesh></group>)}
</group>}
function CameraRig(){useFrame(({camera,pointer},delta)=>{camera.position.x=THREE.MathUtils.damp(camera.position.x,8+pointer.x*.7,2,delta);camera.position.y=THREE.MathUtils.damp(camera.position.y,5+pointer.y*.35,2,delta);camera.lookAt(0,1,0);});return null}
export default function HeroScene(){return <Canvas shadows dpr={[1,1.5]} camera={{position:[8,5,10],fov:38}} gl={{antialias:true,alpha:false}}><color attach="background" args={['#e8e4dc']}/><ambientLight intensity={1.4}/><directionalLight castShadow position={[-5,9,6]} intensity={3} shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={8} shadow-camera-bottom={-8}/><Villa/><CameraRig/></Canvas>}
