'use client';
import {Canvas,useFrame} from '@react-three/fiber';
import {Environment,Lightformer} from '@react-three/drei';
import {useRef,useMemo} from 'react';
import * as THREE from 'three';
type V=[number,number,number];
function Block({p,s,c,metal=0,rough=.65,rotation=[0,0,0]}:{p:V;s:V;c:string;metal?:number;rough?:number;rotation?:V}){return <mesh position={p} rotation={rotation} castShadow receiveShadow><boxGeometry args={s}/><meshStandardMaterial color={c} metalness={metal} roughness={rough}/></mesh>}
function Palm({p,height=2.8}:{p:V;height?:number}){const leaf=useMemo(()=>{const shape=new THREE.Shape();shape.moveTo(0,0);shape.quadraticCurveTo(.32,.2,1.25,0);shape.quadraticCurveTo(.35,-.23,0,0);return new THREE.ShapeGeometry(shape,8)},[]);return <group position={p}><mesh position={[0,height/2,0]} castShadow><cylinderGeometry args={[.055,.13,height,8]}/><meshStandardMaterial color="#80694a" roughness={1}/></mesh>{Array.from({length:9},(_,i)=><group key={i} position={[0,height,0]} rotation={[0,i*Math.PI*2/9,0]}><mesh geometry={leaf} rotation={[-Math.PI/2,0,-.28-(i%3)*.12]} castShadow><meshStandardMaterial color={i%2?'#435d39':'#65734a'} side={THREE.DoubleSide} roughness={.9}/></mesh><mesh geometry={leaf} position={[.23,-.05,.05]} rotation={[-Math.PI/2,.15,-.42]}><meshStandardMaterial color="#536c3e" side={THREE.DoubleSide}/></mesh></group>)}</group>}
function Water(){const mat=useRef<THREE.MeshPhysicalMaterial>(null);useFrame(({clock})=>{if(mat.current)mat.current.roughness=.15+Math.sin(clock.elapsedTime*.8)*.04});return <mesh position={[2.35,.23,3.12]} rotation={[-Math.PI/2,0,0]} receiveShadow><planeGeometry args={[3.4,1.45]}/><meshPhysicalMaterial ref={mat} color="#4c9298" metalness={.38} roughness={.13} clearcoat={1} clearcoatRoughness={.16}/></mesh>}
function Villa(){const g=useRef<THREE.Group>(null);useFrame(({pointer,clock},dt)=>{if(!g.current)return;g.current.rotation.y=THREE.MathUtils.damp(g.current.rotation.y,Math.sin(clock.elapsedTime*.18)*.035+pointer.x*.10,2.5,dt);g.current.position.y=THREE.MathUtils.damp(g.current.position.y,0,2.2,dt)});
return <group ref={g} position={[0,-1.2,0]}>
<Block p={[0,-.20,0]} s={[10.2,.42,7.9]} c="#9d9687"/><Block p={[0,.04,0]} s={[10,.12,7.7]} c="#cfc7b7"/>
<Block p={[0,.16,-.35]} s={[7.4,.24,4.8]} c="#ede7dc"/>
{/* Continuous porcelain terrace, precise expansion joints */}
{Array.from({length:11},(_,i)=><Block key={i} p={[-4.5+i*.82,.105,2.9]} s={[.012,.016,1.9]} c="#9e988c"/>)}
<Block p={[-3.35,1.37,-.35]} s={[.38,2.2,4.6]} c="#ede6d8"/>
<Block p={[0,1.37,-2.45]} s={[6.7,2.2,.28]} c="#e5dccc"/>
<Block p={[3.34,1.37,-.95]} s={[.32,2.2,3.3]} c="#e8dfcf"/>
<Block p={[-.9,1.4,-.75]} s={[.20,2.18,3.2]} c="#d9cbb9"/>
{/* Cantilever and shadow gap */}
<Block p={[0,2.55,-.25]} s={[7.75,.13,5.25]} c="#564e43"/>
<Block p={[.12,2.74,-.22]} s={[8.15,.25,5.6]} c="#fff8e9"/>
<Block p={[-1.35,3.35,-1.1]} s={[3.65,1.02,2.55]} c="#e9dfcc"/>
<Block p={[-1.35,3.98,-1.1]} s={[4.05,.24,2.95]} c="#fff9ec"/>
<Block p={[-1.35,3.35,.19]} s={[3.12,.65,.055]} c="#4e6668" metal={.72} rough={.15}/>
{/* Warm light glazing */}
{Array.from({length:6},(_,i)=><group key={i}><mesh position={[-2.83+i*1.08,1.37,1.88]}><boxGeometry args={[1.02,2.03,.045]}/><meshPhysicalMaterial color="#9ab2b4" metalness={.25} roughness={.14} transparent opacity={.48} depthWrite={false} clearcoat={1}/></mesh><Block p={[-3.36+i*1.08,1.38,1.94]} s={[.065,2.2,.10]} c="#3b3732" metal={.25}/></group>)}
<Block p={[3.2,1.37,1.94]} s={[.09,2.2,.1]} c="#3b3732" metal={.25}/>
<Block p={[0,.35,1.93]} s={[6.6,.06,.1]} c="#55483e"/><Block p={[0,2.45,1.93]} s={[6.6,.06,.1]} c="#55483e"/>
{/* Vertical timber screen and side entry */}
{Array.from({length:12},(_,i)=><Block key={i} p={[-3.12+i*.18,1.38,2.12]} s={[.085,2.28,.14]} c={i%3===0?'#9c7651':'#72533a'} rough={.9}/>)}
<Block p={[-3.32,1.3,-.2]} s={[.05,1.9,.94]} c="#694b34"/>
{/* Furnished interiors visible through façade */}
<Block p={[1.5,.59,.8]} s={[2.35,.46,.85]} c="#c7b49a"/><Block p={[1.5,.94,.42]} s={[2.35,.42,.18]} c="#bda78b"/><Block p={[.45,.88,.8]} s={[.22,.40,.85]} c="#bda78b"/><Block p={[2.55,.88,.8]} s={[.22,.40,.85]} c="#bda78b"/>
<Block p={[1.35,.53,1.45]} s={[1.1,.12,.4]} c="#664f3c"/><Block p={[1.35,.36,1.45]} s={[.12,.25,.32]} c="#3c3934"/>
<mesh position={[1.0,2.40,.85]}><boxGeometry args={[2.6,.035,.035]}/><meshStandardMaterial color="#f8ddb1" emissive="#ffbb75" emissiveIntensity={2.8}/></mesh>
{/* Pool terrace */}
<Block p={[2.35,.15,3.12]} s={[3.65,.20,1.72]} c="#e0d4bf"/>
<Water/>
{Array.from({length:3},(_,i)=><Block key={i} p={[.75+i*.28,.24,3.12]} s={[.25,.035,1.39]} c="#aac1ba"/>)}
<Block p={[-2.0,.15,3.12]} s={[2.25,.12,1.05]} c="#a5957d"/>
{Array.from({length:4},(_,i)=><Block key={i} p={[-2.83+i*.55,.24,3.12]} s={[.42,.035,.77]} c="#bdb0a0"/>)}
{/* Low planting beds and sculptural tropical landscape */}
<Block p={[-4.23,.18,-1.15]} s={[1.1,.32,4.4]} c="#7c8064"/><Block p={[4.16,.18,-1.52]} s={[1.06,.32,3.4]} c="#89906d"/><Block p={[0,.15,-3.35]} s={[7.1,.26,.85]} c="#89906d"/>
<Palm p={[-4.15,.28,-1.8]} height={3.55}/><Palm p={[4.1,.28,-1.9]} height={3.1}/><Palm p={[4.1,.28,.25]} height={2.35}/>
{Array.from({length:13},(_,i)=><mesh key={i} position={[-3.8+i*.58,.42,-3.28]} castShadow><icosahedronGeometry args={[.27+(i%3)*.055,1]}/><meshStandardMaterial color={i%2?'#62734d':'#7e8560'} roughness={.95}/></mesh>)}
<Block p={[-4.35,.32,2.8]} s={[.75,.52,.9]} c="#b2a38c"/>
{[0,1,2].map(i=><mesh key={i} position={[-4.35+(i-1)*.18,.7,2.8]}><icosahedronGeometry args={[.26,1]}/><meshStandardMaterial color="#6b7951"/></mesh>)}
</group>}
function CameraRig(){const started=useRef(false);const elapsed=useRef(0);useFrame(({camera,pointer,size},dt)=>{elapsed.current+=Math.min(dt,.05);const t=THREE.MathUtils.smoothstep(elapsed.current,0,2.8);const a=THREE.MathUtils.lerp(.98,.67,t)+pointer.x*.035;const aspect=size.width/Math.max(1,size.height);const fit=Math.max(1,1.10/aspect);const radius=THREE.MathUtils.lerp(19,17.1,t)*fit;const targetX=Math.sin(a)*radius;const targetZ=Math.cos(a)*radius;const targetY=THREE.MathUtils.lerp(9,5.9,t)+pointer.y*.25;if(!started.current){camera.position.set(targetX,targetY,targetZ);started.current=true}else{camera.position.x=THREE.MathUtils.damp(camera.position.x,targetX,3,dt);camera.position.y=THREE.MathUtils.damp(camera.position.y,targetY,3,dt);camera.position.z=THREE.MathUtils.damp(camera.position.z,targetZ,3,dt)}camera.lookAt(0,1.1,0)});return null}
export default function HeroScene(){return <Canvas shadows dpr={[1,1.5]} camera={{position:[11,9,10],fov:41}} gl={{antialias:true,alpha:false,powerPreference:'high-performance'}}><color attach="background" args={['#e8e4dc']}/><ambientLight intensity={.9}/><directionalLight castShadow position={[-6,9,6]} color="#fff2da" intensity={3.1} shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-camera-left={-9} shadow-camera-right={9} shadow-camera-top={9} shadow-camera-bottom={-9} shadow-normalBias={.025}/><directionalLight position={[6,4,-5]} color="#dceaf3" intensity={.8}/><Environment resolution={128} frames={1}><Lightformer intensity={3.5} color="#fff0dc" position={[0,6,0]} rotation={[Math.PI/2,0,0]} scale={[12,8,1]}/><Lightformer intensity={2} color="#d5e7ef" position={[7,3,5]} scale={[5,8,1]}/></Environment><mesh rotation={[-Math.PI/2,0,0]} position={[0,-.43,0]} receiveShadow><planeGeometry args={[100,100]}/><meshStandardMaterial color="#e8e4dc" roughness={.9}/></mesh><Villa/><CameraRig/></Canvas>}
