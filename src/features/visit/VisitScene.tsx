'use client';
import {Canvas,useFrame} from '@react-three/fiber';
import {Environment,Lightformer} from '@react-three/drei';
import {useMemo,useRef,type RefObject} from 'react';
import * as THREE from 'three';
import {routePoints,smooth,viewAngles,canWalk,freeSpawns,type FreeControls} from './route';
type V=[number,number,number];
function Box({p,s,c,roughness=.74,metalness=0}:{p:V;s:V;c:string;roughness?:number;metalness?:number}){return <mesh position={p} castShadow receiveShadow><boxGeometry args={s}/><meshStandardMaterial color={c} roughness={roughness} metalness={metalness}/></mesh>}
function Cylinder({p,r,h,c}:{p:V;r:number;h:number;c:string}){return <mesh position={p} castShadow receiveShadow><cylinderGeometry args={[r,r,h,32]}/><meshStandardMaterial color={c} roughness={.45}/></mesh>}
function Chair({p,rotation=0}:{p:V;rotation?:number}){return <group position={p} rotation={[0,rotation,0]}><Box p={[0,.48,0]} s={[.56,.13,.56]} c="#293e50"/><Box p={[0,.86,.23]} s={[.56,.68,.12]} c="#293e50"/>{[-.21,.21].flatMap(x=>[-.21,.21].map(z=><Box key={x+':'+z} p={[x,.24,z]} s={[.055,.48,.055]} c="#755c46"/>))}</group>}
function Dining(){return <group position={[-.9,0,2.35]}><mesh position={[0,.8,0]} castShadow><cylinderGeometry args={[1.04,1.04,.055,64]}/><meshPhysicalMaterial color="#b8d2d0" transparent opacity={.52} roughness={.08} metalness={.15} depthWrite={false}/></mesh><Cylinder p={[0,.39,0]} r={.10} h={.76} c="#ae9363"/><Cylinder p={[0,.06,0]} r={.55} h={.07} c="#ae9363"/>{Array.from({length:6},(_,i)=>{const a=i*Math.PI/3;return <Chair key={i} p={[Math.sin(a)*1.35,0,Math.cos(a)*1.35]} rotation={a}/>})}<Cylinder p={[0,3.04,0]} r={.025} h={.6} c="#9b835d"/><mesh position={[0,2.64,0]}><cylinderGeometry args={[.35,.38,.25,32]}/><meshStandardMaterial color="#f3dfbd" emissive="#e6c792" emissiveIntensity={.65} roughness={.27}/></mesh>{Array.from({length:24},(_,i)=>{const a=i*Math.PI/12;return <mesh key={i} position={[Math.cos(a)*.33,2.48+(i%3)*.035,Math.sin(a)*.33]}><cylinderGeometry args={[.026,.026,.23,5]}/><meshStandardMaterial color="#e7dbbe" metalness={.2} roughness={.22}/></mesh>})}<pointLight position={[0,2.45,0]} intensity={5} distance={6} color="#ffe3b7"/></group>}
function Lounge(){return <group position={[-1.5,0,-1.45]}><Box p={[0,.05,0]} s={[3.7,.035,2.55]} c="#b1a49a"/><Box p={[-.55,.32,-.55]} s={[2.85,.42,.98]} c="#e4dcd0"/><Box p={[-.55,.76,-.98]} s={[2.85,.64,.24]} c="#e4dcd0"/>{[-1.9,.8].map(x=><Box key={x} p={[x,.61,-.55]} s={[.24,.56,.98]} c="#e4dcd0"/>)}{[-1.35,-.48,.38].map(x=><Box key={x} p={[x,.59,-.55]} s={[.79,.17,.72]} c="#f1e9dc"/>)}<Box p={[-.55,.48,.75]} s={[1.45,.065,.66]} c="#c8b49e"/><Box p={[-.55,.23,.75]} s={[.13,.45,.13]} c="#594b3c"/><Box p={[-1.0,1.55,-2.83]} s={[1.9,1.05,.08]} c="#25282b"/><Box p={[-1.0,.38,-2.74]} s={[2.5,.48,.43]} c="#d4c4b1"/></group>}
function Window({progress,controls}:{progress:RefObject<number>;controls:RefObject<FreeControls>}){const pane=useRef<THREE.Group>(null);useFrame(()=>{if(pane.current)pane.current.position.set(2.04*(controls.current.active?1:smooth(progress.current,.60,.69)),0,0)});return <group position={[1.8,0,-4.5]}><Box p={[-.99,1.4,0]} s={[.09,2.8,.16]} c="#e8e1d5"/><Box p={[.99,1.4,0]} s={[.09,2.8,.16]} c="#e8e1d5"/><Box p={[0,2.77,0]} s={[2.06,.09,.16]} c="#e8e1d5"/><group ref={pane}><Box p={[-.91,1.4,.04]} s={[.07,2.66,.1]} c="#eee8df"/><Box p={[.91,1.4,.04]} s={[.07,2.66,.1]} c="#eee8df"/><Box p={[0,2.69,.04]} s={[1.9,.08,.1]} c="#eee8df"/><Box p={[0,.09,.04]} s={[1.9,.07,.1]} c="#eee8df"/><Box p={[0,1.38,.04]} s={[.06,2.62,.1]} c="#eee8df"/><mesh position={[0,1.38,0]}><boxGeometry args={[1.82,2.55,.035]}/><meshPhysicalMaterial color="#c2d9d8" transparent opacity={.19} roughness={.06} depthWrite={false}/></mesh></group></group>}
function Kitchen(){return <group position={[6.65,0,2.2]}><Box p={[.62,.45,0]} s={[.64,.9,3.6]} c="#ddd6c8"/><Box p={[.62,.94,0]} s={[.72,.08,3.65]} c="#d9cfc0" roughness={.32}/>{[-1.25,-.4,.45,1.3].map(z=><group key={z}><Box p={[.285,.48,z]} s={[.025,.63,.72]} c="#f2ece1"/><Box p={[.25,.73,z]} s={[.055,.045,.19]} c="#9c8357" metalness={.7}/><Box p={[.63,2.3,z]} s={[.62,.72,.78]} c="#e9e1d4"/></group>)}<Box p={[0,.45,1.7]} s={[1.2,.9,.58]} c="#93704e"/><Box p={[0,.94,1.7]} s={[1.3,.08,.66]} c="#f0e9df"/><Box p={[.63,.99,-.6]} s={[.46,.025,.61]} c="#303436" metalness={.3}/><Box p={[.63,1.0,.55]} s={[.42,.035,.5]} c="#9da6a6" metalness={.8}/><Cylinder p={[.79,1.19,.65]} r={.024} h={.38} c="#b89d6a"/><Box p={[-.65,.47,-.05]} s={[.65,.94,1.62]} c="#76543b"/><Box p={[-.65,.98,-.05]} s={[.76,.08,1.76]} c="#eee4d5" roughness={.3}/><Cylinder p={[-.65,2.56,-.05]} r={.23} h={.28} c="#e9cda2"/><pointLight position={[-.65,2.42,-.05]} intensity={6} distance={5} color="#ffe7c2"/></group>}
function Bedroom(){return <group position={[6.65,0,-2.1]}><Box p={[0,.05,0]} s={[1.8,.035,3.35]} c="#b3a393"/><Box p={[.18,.26,0]} s={[1.55,.43,2.1]} c="#73533d"/><Box p={[.18,.56,0]} s={[1.55,.25,2.1]} c="#f1e9da"/><Box p={[.18,.86,-1.04]} s={[1.7,.95,.15]} c="#c9bba9"/><Box p={[.18,.72,.40]} s={[1.55,.09,1.2]} c="#30485d"/>{[-.18,.52].map(x=><Box key={x} p={[x,.76,-.72]} s={[.61,.20,.47]} c="#f7eee0"/>)}<Box p={[-.73,.43,-.94]} s={[.45,.86,.51]} c="#866045"/><Cylinder p={[-.73,.98,-.94]} r={.10} h={.24} c="#a88758"/><mesh position={[-.73,1.19,-.94]}><cylinderGeometry args={[.13,.23,.24,24]}/><meshStandardMaterial color="#f1dcc0" emissive="#d8b483" emissiveIntensity={.4}/></mesh><pointLight position={[-.73,1.15,-.94]} intensity={2} distance={4} color="#ffe0a8"/><Box p={[.2,1.9,-1.92]} s={[1.1,.55,.06]} c="#bba38a"/></group>}
function House({progress,controls}:{progress:RefObject<number>;controls:RefObject<FreeControls>}){return <>
 <Box p={[0,-.11,0]} s={[7.6,.22,9.2]} c="#a28a70"/>
 {Array.from({length:19},(_,i)=><Box key={i} p={[-3.6+i*.4,.006,0]} s={[.393,.018,8.98]} c={i%3===0?'#ae9479':'#bda389'}/>)}
 <Box p={[-3.65,1.62,0]} s={[.2,3.24,9.1]} c="#eee8de"/>{[[-3.65,1.8],[.35,3.2],[4,.95]].map(([z,length])=><Box key={z} p={[3.65,1.62,z]} s={[.2,3.24,length]} c="#e4ded3"/>)}{[-2,2.7].map(z=><Box key={z} p={[3.65,2.92,z]} s={[.2,.64,1.5]} c="#e4ded3"/>)}
 <Box p={[5.72,-.11,0]} s={[4.16,.22,9.2]} c="#b29a7d"/><Box p={[5.72,3.29,0]} s={[4.16,.17,9.2]} c="#eee8dd"/>
 <Box p={[7.77,1.62,0]} s={[.20,3.24,9.2]} c="#eee8df"/><Box p={[5.72,1.62,4.55]} s={[4.16,3.24,.18]} c="#e9e2d5"/><Box p={[5.72,1.62,-4.55]} s={[4.16,3.24,.18]} c="#e9e2d5"/><Box p={[6.72,1.62,.6]} s={[2.16,3.24,.18]} c="#e9e2d5"/>
 <Kitchen/><Bedroom/><Box p={[0,1.62,4.55]} s={[7.5,3.24,.18]} c="#e9e2d5"/>
 <Box p={[-1.43,1.62,-4.5]} s={[4.51,3.24,.22]} c="#eee8df"/><Box p={[3.25,1.62,-4.5]} s={[.8,3.24,.22]} c="#eee8df"/><Box p={[1.8,3.02,-4.5]} s={[2.05,.44,.22]} c="#eee8df"/>
 <Box p={[0,3.29,0]} s={[7.55,.17,9.1]} c="#eee8dd"/>
 {[-3.2,3.2].map(x=><Box key={x} p={[x,3.05,0]} s={[.18,.22,8.9]} c="#d8cfc3"/>)}
 <Window progress={progress} controls={controls}/>
 <Dining/><Lounge/>
 {/* Ceiling and pitched roof are conceptual exterior volumes; the photos
    are the authoritative visual endpoints, not claims about the floorplan. */}
 <group position={[0,3.43,0]}><mesh rotation={[0,0,.23]} position={[-1.94,.46,0]} castShadow><boxGeometry args={[4.02,.15,9.95]}/><meshStandardMaterial color="#9c4936" roughness={.87}/></mesh><mesh rotation={[0,0,-.23]} position={[1.94,.46,0]} castShadow><boxGeometry args={[4.02,.15,9.95]}/><meshStandardMaterial color="#9c4936" roughness={.87}/></mesh></group>
 <Box p={[0,-.1,-5.5]} s={[7.5,.2,2]} c="#b9afa0"/><Box p={[0,-.23,-10.3]} s={[12,.2,8]} c="#778273"/>
 {[-4.1,4.1].map(x=><group key={x} position={[x,0,-5.6]}><Cylinder p={[0,1.15,0]} r={.13} h={2.3} c="#76614d"/><mesh position={[0,2.5,0]}><coneGeometry args={[.72,3.6,12]}/><meshStandardMaterial color="#506447"/></mesh></group>)}
 </>}
function CameraWalk({progress,pointer,controls}:{progress:RefObject<number>;pointer:RefObject<{x:number;y:number}>;controls:RefObject<FreeControls>}){
 const curve=useMemo(()=>new THREE.CatmullRomCurve3(routePoints.map(p=>new THREE.Vector3(...p)),false,'centripetal'),[]);
 const position=useMemo(()=>new THREE.Vector3(),[]),look=useMemo(()=>new THREE.Vector3(),[]);
 const gaze=useRef({x:0,y:0}),free=useRef({spawn:-1,x:0,z:0});
 useFrame(({camera,gl},delta)=>{
  const p=progress.current,c=controls.current;
  if(c.active){
   if(free.current.spawn!==c.spawn){const s=freeSpawns[c.spawn];free.current={spawn:c.spawn,x:s[0],z:s[2]}}
   const step=Math.min(delta,.05)*1.7,forward=Number(c.keys.has('forward'))-Number(c.keys.has('back')),side=Number(c.keys.has('right'))-Number(c.keys.has('left'));
   const norm=Math.max(1,Math.hypot(forward,side));
   const dx=(-Math.sin(c.yaw)*forward+Math.cos(c.yaw)*side)*step/norm,dz=(-Math.cos(c.yaw)*forward-Math.sin(c.yaw)*side)*step/norm;
   if(canWalk(free.current.x+dx,free.current.z))free.current.x+=dx;
   if(canWalk(free.current.x,free.current.z+dz))free.current.z+=dz;
   position.set(free.current.x,1.65,free.current.z);
   look.set(-Math.sin(c.yaw)*Math.cos(c.pitch),Math.sin(c.pitch),-Math.cos(c.yaw)*Math.cos(c.pitch)).add(position);
   camera.position.copy(position);camera.lookAt(look);camera.updateMatrixWorld();
   gl.domElement.dataset.visitX=position.x.toFixed(3);gl.domElement.dataset.visitZ=position.z.toFixed(3);gl.domElement.dataset.visitY='1.650';return
  }
  free.current.spawn=-1;
  curve.getPoint(p,position);const walk=smooth(p,.07,.18)*(1-smooth(p,.72,.82));
  position.set(position.x+Math.cos(p*70)*.012*walk,position.y+Math.sin(p*140)*.023*walk,position.z);
  const a=viewAngles(p);gaze.current.x=THREE.MathUtils.damp(gaze.current.x,pointer.current.x,9,delta);gaze.current.y=THREE.MathUtils.damp(gaze.current.y,pointer.current.y,9,delta);
  const yaw=a.yaw+gaze.current.x*.10,pitch=a.pitch+gaze.current.y*.065;
  look.set(-Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch)).add(position);
  camera.position.copy(position);camera.lookAt(look);camera.updateMatrixWorld();
  gl.domElement.dataset.visitX=position.x.toFixed(3);gl.domElement.dataset.visitZ=position.z.toFixed(3);gl.domElement.dataset.visitY=position.y.toFixed(3);
 });
 return null
}
function Daylight({progress}:{progress:RefObject<number>}){const ambient=useRef<THREE.AmbientLight>(null);useFrame(()=>{if(ambient.current)ambient.current.intensity=.55+smooth(progress.current,.72,.85)*.55});return <><ambientLight ref={ambient} intensity={.55}/><directionalLight position={[2,6,-8]} intensity={2.4} color="#fff0d6" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024}/><pointLight position={[1.8,2.1,-3.8]} intensity={5} distance={8} color="#d5e5ff"/></>}
export default function VisitScene({progress,pointer,controls}:{progress:RefObject<number>;pointer:RefObject<{x:number;y:number}>;controls:RefObject<FreeControls>}){return <Canvas shadows dpr={[1,1.5]} camera={{position:[2.35,1.65,4],fov:62,near:.05,far:65}} gl={{antialias:true,powerPreference:'high-performance'}}><color attach="background" args={['#b3c6d5']}/><Daylight progress={progress}/><Environment resolution={64} frames={1}><Lightformer intensity={2} position={[0,7,0]} rotation={[Math.PI/2,0,0]} scale={[9,8,1]}/></Environment><House progress={progress} controls={controls}/><CameraWalk progress={progress} pointer={pointer} controls={controls}/></Canvas>}
