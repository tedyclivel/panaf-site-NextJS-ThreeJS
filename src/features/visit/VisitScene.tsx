'use client';
import {Canvas,useFrame} from '@react-three/fiber';
import {Environment,Lightformer,RoundedBox} from '@react-three/drei';
import {useEffect,useMemo,useRef,type RefObject} from 'react';
import * as THREE from 'three';
import {rooms,walls,guidedPose,smooth,canWalk,freeSpawns,type FreeControls} from './route';
type V=[number,number,number];
function Box({p,s,c,r=0,rough=.75,metal=0}:{p:V;s:V;c:string;r?:number;rough?:number;metal?:number}){
 return r>0?<RoundedBox position={p} args={s} radius={Math.min(r,...s.map(v=>v*.45))} smoothness={2} castShadow receiveShadow><meshStandardMaterial color={c} roughness={rough} metalness={metal}/></RoundedBox>:<mesh position={p} castShadow receiveShadow><boxGeometry args={s}/><meshStandardMaterial color={c} roughness={rough} metalness={metal}/></mesh>
}
// Deterministic procedural surface maps, with no third-party asset requests.
function surfaceTexture(kind:'wood'|'plaster'){
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=1024;
 const ctx=canvas.getContext('2d');if(!ctx)return null;
 let seed=kind==='wood'?47:83;
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 if(kind==='wood'){
  const count=12,width=canvas.width/count;
  for(let i=0;i<count;i++){
   const x=i*width,shade=rand()*18-9;
   ctx.fillStyle=`rgb(${Math.round(139+shade)},${Math.round(105+shade)},${Math.round(76+shade)})`;ctx.fillRect(x,0,width+1,1024);
   ctx.save();ctx.beginPath();ctx.rect(x,0,width,1024);ctx.clip();
   for(let j=0;j<135;j++){const px=x+rand()*width,drift=rand()*7-3.5;ctx.strokeStyle=rand()>.47?'rgba(58,35,20,.10)':'rgba(242,210,166,.08)';ctx.lineWidth=.4+rand()*1.4;ctx.beginPath();ctx.moveTo(px,0);ctx.bezierCurveTo(px+drift,300,px-drift,700,px+drift,1024);ctx.stroke()}
   const offset=Math.floor(rand()*420);for(let y=offset;y<1024;y+=420){ctx.fillStyle='rgba(46,31,22,.24)';ctx.fillRect(x,y,width,1.6)}
   ctx.restore();ctx.fillStyle='rgba(40,27,20,.29)';ctx.fillRect(x,0,1.2,1024);
  }
 }else{
  ctx.fillStyle='#c9c0b1';ctx.fillRect(0,0,1024,1024);
  for(let i=0;i<24000;i++){const x=rand()*1024,y=rand()*1024,s=.7+rand()*2.8;ctx.fillStyle=rand()>.5?'rgba(255,250,235,.028)':'rgba(66,53,42,.024)';ctx.fillRect(x,y,s,s)}
 }
 const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.anisotropy=4;texture.repeat.set(kind==='wood'?2:3,kind==='wood'?3:2);return texture;
}
function TexturedSurfaces(){
 const wood=useMemo(()=>surfaceTexture('wood'),[]),plaster=useMemo(()=>surfaceTexture('plaster'),[]);
 useEffect(()=>()=>{wood?.dispose();plaster?.dispose()},[wood,plaster]);
 return <><mesh position={[0,.012,-.3]} rotation={[-Math.PI/2,0,0]} receiveShadow><planeGeometry args={[10.78,16.76]}/><meshStandardMaterial color="#ffffff" map={wood} roughness={.81}/></mesh>
 {walls.map((w,i)=><mesh key={i} position={[w.x,1.48,w.z]} castShadow receiveShadow><boxGeometry args={[w.w,2.96,w.d]}/><meshStandardMaterial color="#ffffff" map={plaster} roughness={.96}/></mesh>)}</>
}
function Orb({p,s,c}:{p:V;s:V;c:string}){return <mesh position={p} scale={s} castShadow><sphereGeometry args={[1,16,10]}/><meshStandardMaterial color={c} roughness={.85}/></mesh>}
function Cylinder({p,r,h,c,metal=0}:{p:V;r:number;h:number;c:string;metal?:number}){return <mesh position={p} castShadow receiveShadow><cylinderGeometry args={[r,r,h,24]}/><meshStandardMaterial color={c} roughness={.55} metalness={metal}/></mesh>}
function Plant({p}:{p:V}){return <group position={p}><Cylinder p={[0,.18,0]} r={.20} h={.36} c="#977b61"/><Cylinder p={[0,.75,0]} r={.025} h={1.1} c="#65503c"/>{Array.from({length:12},(_,i)=><Orb key={i} p={[Math.cos(i*2.4)*.24,.65+i*.055,Math.sin(i*2.4)*.24]} s={[.18,.09,.11]} c={i%2?'#4a6340':'#63764b'}/>)}</group>}
function Art({p,rotation=0}:{p:V;rotation?:number}){return <group position={p} rotation={[0,rotation,0]}><Box p={[0,0,0]} s={[.85,.72,.05]} c="#382f28"/><Box p={[0,0,.035]} s={[.79,.66,.02]} c="#ded0b6"/><Box p={[-.17,.04,.052]} s={[.23,.4,.012]} c="#ad613d" r={.06}/><Box p={[.15,-.09,.052]} s={[.26,.25,.012]} c="#65554a" r={.04}/></group>}
function Lamp({p}:{p:V}){return <group position={p}><Cylinder p={[0,.09,0]} r={.13} h={.18} c="#a58a61"/><Cylinder p={[0,.28,0]} r={.025} h={.35} c="#a58a61"/><mesh position={[0,.48,0]}><cylinderGeometry args={[.16,.24,.25,24]}/><meshStandardMaterial color="#e0c7a0" emissive="#c79a60" emissiveIntensity={.55}/></mesh><pointLight position={[0,.47,0]} color="#ffd3a0" intensity={1.8} distance={3}/></group>}
function Chair({p,yaw=0}:{p:V;yaw?:number}){return <group position={p} rotation={[0,yaw,0]}><Box p={[0,.48,0]} s={[.48,.12,.47]} c="#bdb0a0" r={.04}/><Box p={[0,.85,.19]} s={[.48,.59,.1]} c="#342b25" r={.025}/>{[-.19,.19].flatMap(x=>[-.18,.18].map(z=><Box key={x+':'+z} p={[x,.23,z]} s={[.055,.46,.055]} c="#403026"/>))}</group>}
function Dining(){return <><Box p={[0,.025,0]} s={[2.6,.04,2.9]} c="#998b7a" r={.03}/><Box p={[0,.79,0]} s={[1.35,.08,1.85]} c="#58402d" r={.035}/>{[-.58,.58].flatMap(x=>[-.78,.78].map(z=><Box key={x+':'+z} p={[x,.37,z]} s={[.10,.74,.10]} c="#443025"/>))}{[-.95,.95].flatMap(x=>[-.53,.53].map(z=><Chair key={x+':'+z} p={[x,0,z]} yaw={x>0?Math.PI/2:-Math.PI/2}/>))}<Box p={[0,.84,0]} s={[.38,.025,1.8]} c="#cdbda2"/><Cylinder p={[0,.99,0]} r={.11} h={.27} c="#c0b3a0"/><Plant p={[.9,0,-1.55]}/><Art p={[0,1.85,-1.92]}/></>}
function Lounge(){return <><Box p={[0,.035,0]} s={[2.8,.05,2.8]} c="#a77d62" r={.03}/><Box p={[0,.27,-.91]} s={[2.6,.47,.9]} c="#624638" r={.12}/><Box p={[0,.76,-1.27]} s={[2.6,.73,.23]} c="#654b3d" r={.1}/>{[-.82,0,.82].map((x,i)=><group key={x}><Box p={[x,.56,-.86]} s={[.79,.20,.72]} c="#775849" r={.09}/><Box p={[x,.84,-1.03]} s={[.46,.43,.16]} c={i%2?'#b26943':'#c8a487'} r={.08}/></group>)}<Box p={[1.16,.33,-.13]} s={[.78,.55,1.5]} c="#624638" r={.1}/><Box p={[0,.43,.58]} s={[1.25,.09,.66]} c="#6d4c35" r={.04}/><Cylinder p={[0,.23,.58]} r={.13} h={.39} c="#4a3628"/><Box p={[.25,.51,.58]} s={[.29,.045,.21]} c="#d5bf9e"/><Plant p={[-1.2,0,-1.5]}/><Art p={[0,1.98,-1.94]}/></>}
function Kitchen(){return <><Box p={[.8,.46,0]} s={[.67,.92,3.5]} c="#44433f" r={.025}/><Box p={[.8,.95,0]} s={[.73,.07,3.55]} c="#e2d8c7" rough={.35}/><Box p={[.8,2.26,0]} s={[.6,.83,3.5]} c="#4c4943"/>{[-1.25,-.42,.42,1.25].map(z=><group key={z}><Box p={[.45,.51,z]} s={[.03,.73,.77]} c="#56534d"/><Box p={[.42,.72,z]} s={[.06,.04,.22]} c="#b8b2a7" metal={.7}/><Box p={[.49,2.21,z]} s={[.03,.73,.77]} c="#56534d"/><Box p={[.46,1.94,z]} s={[.06,.04,.21]} c="#b8b2a7" metal={.7}/></group>)}<Box p={[.8,1.01,-.8]} s={[.51,.035,.64]} c="#242629" rough={.25}/><Box p={[.8,1.0,.72]} s={[.50,.04,.57]} c="#353938" metal={.6}/><Cylinder p={[.99,1.17,.72]} r={.025} h={.32} c="#bbb6ab" metal={.8}/><Box p={[.44,.48,-.8]} s={[.05,.61,.65]} c="#222627" rough={.25}/><Box p={[-.08,1.03,1.52]} s={[.83,2.06,.65]} c="#888983" rough={.25} metal={.55}/><Box p={[.8,1.48,0]} s={[.04,.9,3.5]} c="#bdb2a2"/><pointLight position={[.35,1.65,0]} intensity={2} color="#ffe2b3" distance={3}/></>}
function Bedroom({second=false}:{second?:boolean}){return <><Box p={[0,.03,0]} s={[2.6,.04,3]} c="#a49a8c" r={.04}/><Box p={[0,.25,-.12]} s={[1.6,.43,2.12]} c="#423c36" r={.08}/><Box p={[0,.54,-.12]} s={[1.6,.24,2.12]} c="#dfd8ca" r={.07}/><Box p={[0,.86,-1.17]} s={[1.75,1.05,.17]} c="#474541" r={.04}/><Box p={[0,.71,.35]} s={[1.6,.10,1.3]} c="#5c5a58" r={.05}/>{[-.4,.4].map(x=><group key={x}><Box p={[x,.77,-.83]} s={[.68,.22,.43]} c="#e6dfd4" r={.10}/><Box p={[x,.85,-.51]} s={[.43,.18,.34]} c={second?'#625d59':'#c09b38'} r={.08}/></group>)}<Box p={[1.12,.34,-.95]} s={[.47,.64,.47]} c="#6e523c" r={.025}/><Lamp p={[1.12,.68,-.95]}/><Art p={[0,1.95,-1.93]}/>{second&&<><Box p={[1.18,.77,.85]} s={[.59,.08,1.02]} c="#d4cec4"/><Box p={[1.18,.35,.85]} s={[.49,.7,.45]} c="#d4cec4"/><Box p={[1.16,1.08,.85]} s={[.08,.46,.62]} c="#242628" rough={.2}/></>}</>}
function Bathroom({light=false}:{light?:boolean}){const tile=light?'#d4cfc3':'#77756e';return <><Box p={[0,.035,0]} s={[2.65,.06,3.95]} c={tile} rough={.35}/>{Array.from({length:7},(_,i)=><Box key={i} p={[0,.069,-1.8+i*.6]} s={[2.65,.003,.009]} c="#a49d92"/>)}<Box p={[0,1.48,-1.99]} s={[2.64,2.95,.08]} c={tile} rough={.32}/><Box p={[.52,.09,-.88]} s={[1.42,.15,1.5]} c="#8a857e" rough={.3}/><mesh position={[-.19,1.12,-.88]}><boxGeometry args={[.025,2.08,1.5]}/><meshPhysicalMaterial color="#d1dfdf" opacity={.18} transparent roughness={.06} depthWrite={false}/></mesh>{[-1.60,-.15].map(z=><Box key={z} p={[-.19,1.1,z]} s={[.045,2.2,.045]} c="#272727" metal={.5}/>)}<Box p={[-.19,2.18,-.88]} s={[.045,.04,1.5]} c="#272727"/><Cylinder p={[.55,2.03,-1.55]} r={.18} h={.035} c="#272727" metal={.6}/><Cylinder p={[.55,2.27,-1.55]} r={.022} h={.48} c="#272727"/><Box p={[.75,.40,.76]} s={[.86,.75,.64]} c="#dfd8ca" r={.035}/><Box p={[.75,.79,.76]} s={[.93,.08,.71]} c="#3c3a35" rough={.3}/><Orb p={[.75,.88,.76]} s={[.30,.12,.23]} c="#f0ece3"/><Cylinder p={[.94,1.06,.76]} r={.025} h={.32} c="#252525" metal={.6}/><mesh rotation={[0,-Math.PI/2,0]} position={[1.24,1.55,.76]}><circleGeometry args={[.43,48]}/><meshStandardMaterial color="#bfc6c4" metalness={.9} roughness={.09}/></mesh><pointLight position={[1,1.75,.76]} intensity={2.8} color="#ffdaa5" distance={3}/><Orb p={[.75,.41,1.66]} s={[.29,.25,.35]} c="#f0ece4"/><Box p={[.93,.66,1.82]} s={[.42,.38,.19]} c="#ede7dc" r={.05}/><Box p={[.05,.07,1.3]} s={[.62,.04,.82]} c="#c8c1b3" r={.025}/></>}
function Window({progress,controls}:{progress:RefObject<number>;controls:RefObject<FreeControls>}){const pane=useRef<THREE.Group>(null);useFrame(()=>{if(pane.current)pane.current.position.set(1.85*(controls.current.active?1:smooth(progress.current,.745,.80)),0,0)});return <group position={[0,0,-8.7]}><Box p={[-.91,1.35,0]} s={[.09,2.7,.12]} c="#53483d"/><Box p={[.91,1.35,0]} s={[.09,2.7,.12]} c="#53483d"/><Box p={[0,2.68,0]} s={[1.9,.1,.12]} c="#53483d"/><group ref={pane}><mesh position={[0,1.35,0]}><boxGeometry args={[1.78,2.65,.025]}/><meshPhysicalMaterial color="#b6c9ca" transparent opacity={.20} roughness={.06} depthWrite={false}/></mesh>{[-.86,.86].map(x=><Box key={x} p={[x,1.35,0]} s={[.045,2.65,.07]} c="#53483d"/>)}</group></group>}
function House({progress,controls}:{progress:RefObject<number>;controls:RefObject<FreeControls>}){return <>
 <Box p={[0,-.11,-.3]} s={[10.8,.22,16.9]} c="#a08769"/>
 <TexturedSurfaces/>
 {walls.map((w,i)=><group key={i}><Box p={[w.x,.075,w.z]} s={[w.w+.035,.15,w.d+.035]} c="#998978"/></group>)}
 {[-1,1].flatMap(side=>[6,1.8,-2.4,-6.6].map(z=><group key={side+':'+z}><Box p={[side*.95,2.68,z]} s={[.16,.56,1.6]} c="#d3c8b7"/>{[-.78,.78].map(d=><Box key={d} p={[side*.95,1.18,z+d]} s={[.2,2.36,.07]} c="#9e8a73"/>)}<Box p={[side*.95,2.34,z]} s={[.21,.08,1.63]} c="#9e8a73"/></group>))}
 <Box p={[0,3.04,-.3]} s={[10.8,.17,16.9]} c="#d9d0c2"/>
 {rooms.map((r,i)=><group key={r.key} position={[r.side*3.85,0,r.z]} rotation={[0,r.side===-1?Math.PI:0,0]}>{i===0?<Dining/>:i===1?<Kitchen/>:i===2?<Bedroom/>:i===3?<Bathroom/>:i===4?<Bedroom second/>:i===5?<Bathroom light/>:<Lounge/>}<Cylinder p={[0,2.92,0]} r={.23} h={.08} c="#e3d5ba"/><pointLight position={[0,2.65,0]} intensity={2.9} color="#ffdfb1" distance={5} decay={2}/></group>)}
 {[6,1.8,-2.4,-6.6].map(z=><group key={z}><Box p={[0,2.92,z]} s={[.45,.05,.25]} c="#e8d5b0"/><pointLight position={[0,2.65,z]} intensity={1.2} color="#ffe1bf" distance={4}/></group>)}
 <Window progress={progress} controls={controls}/>
 <Box p={[0,-.12,-14.5]} s={[13,.22,12]} c="#747b66"/><Box p={[0,-.005,-14.5]} s={[2.7,.04,12]} c="#b0a496"/>
 {[-4.5,4.5].flatMap(x=>[-10,-14,-18].map(z=><group key={x+':'+z} position={[x,0,z]}><Cylinder p={[0,1.1,0]} r={.12} h={2.2} c="#695642"/><Orb p={[0,2.6,0]} s={[.65,1.6,.65]} c="#526447"/></group>))}
 <group position={[0,3.19,-.3]}><mesh rotation={[0,0,.19]} position={[-2.72,.52,0]}><boxGeometry args={[5.55,.18,17.5]}/><meshStandardMaterial color="#97533f" roughness={.8}/></mesh><mesh rotation={[0,0,-.19]} position={[2.72,.52,0]}><boxGeometry args={[5.55,.18,17.5]}/><meshStandardMaterial color="#97533f" roughness={.8}/></mesh></group>
 </>}
function CameraWalk({progress,pointer,controls}:{progress:RefObject<number>;pointer:RefObject<{x:number;y:number}>;controls:RefObject<FreeControls>}){
 const position=useMemo(()=>new THREE.Vector3(),[]),look=useMemo(()=>new THREE.Vector3(),[]);
 const free=useRef({spawn:-1,x:0,z:0}),gaze=useRef({x:0,y:0});
 useFrame(({camera,gl},dt)=>{
  const p=progress.current,c=controls.current;let yaw:number,pitch:number;
  if(c.active){if(free.current.spawn!==c.spawn){const s=freeSpawns[c.spawn];free.current={spawn:c.spawn,x:s[0],z:s[2]}}
   const step=Math.min(dt,.05)*1.25,f=Number(c.keys.has('forward'))-Number(c.keys.has('back')),s=Number(c.keys.has('right'))-Number(c.keys.has('left')),n=Math.max(1,Math.hypot(f,s));
   const dx=(-Math.sin(c.yaw)*f+Math.cos(c.yaw)*s)*step/n,dz=(-Math.cos(c.yaw)*f-Math.sin(c.yaw)*s)*step/n;
   if(canWalk(free.current.x+dx,free.current.z))free.current.x+=dx;if(canWalk(free.current.x,free.current.z+dz))free.current.z+=dz;
   position.set(free.current.x,1.65,free.current.z);yaw=c.yaw;pitch=c.pitch
  }else{free.current.spawn=-1;const a=guidedPose(p);const bob=.016*Math.sin(p*420)*(1-smooth(p,.86,.94));position.set(a.x,1.65+bob,a.z);gaze.current.x=THREE.MathUtils.damp(gaze.current.x,pointer.current.x,8,dt);gaze.current.y=THREE.MathUtils.damp(gaze.current.y,pointer.current.y,8,dt);yaw=a.yaw+gaze.current.x*.09;pitch=a.pitch+gaze.current.y*.05}
  look.set(-Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch)).add(position);camera.position.copy(position);camera.lookAt(look);camera.updateMatrixWorld();
  gl.domElement.dataset.visitX=position.x.toFixed(3);gl.domElement.dataset.visitZ=position.z.toFixed(3);gl.domElement.dataset.visitY=position.y.toFixed(3);
  if(gl.domElement.dataset.visitRendered!=='true')gl.domElement.dataset.visitRendered='true';
 });
 return null
}
export default function VisitScene({progress,pointer,controls}:{progress:RefObject<number>;pointer:RefObject<{x:number;y:number}>;controls:RefObject<FreeControls>}){return <Canvas shadows dpr={[1,1.5]} camera={{position:[0,1.65,6],fov:65,near:.05,far:65}} gl={{antialias:true,powerPreference:'high-performance'}} onCreated={({gl})=>{gl.toneMappingExposure=.80}}><color attach="background" args={['#a4a7a1']}/><ambientLight intensity={.29}/><directionalLight position={[2,7,-12]} intensity={1.35} color="#ffe1bd" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-camera-left={-12} shadow-camera-right={12} shadow-camera-top={12} shadow-camera-bottom={-12}/><Environment resolution={64} frames={1}><Lightformer intensity={1.4} position={[0,7,0]} rotation={[Math.PI/2,0,0]} scale={[9,8,1]}/></Environment><House progress={progress} controls={controls}/><CameraWalk progress={progress} pointer={pointer} controls={controls}/></Canvas>}
