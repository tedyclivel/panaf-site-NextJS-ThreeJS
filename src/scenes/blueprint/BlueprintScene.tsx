'use client';
import {Canvas,useFrame} from '@react-three/fiber';
import {Environment,Lightformer} from '@react-three/drei';
import {useEffect,useMemo,useRef,type RefObject} from 'react';
import * as THREE from 'three';
import {parts,type Part,type Vec} from './model';
const palette:Record<Part['kind'],string>={stone:'#c4bdb0',concrete:'#f4efe5',wood:'#8c6447',glass:'#72989e',metal:'#303437',water:'#4c9197',green:'#6e8061'};
// Warm, subdued residence finish, applied only in the final chapter.
const duskPalette:Record<Part['kind'],string>={stone:'#9e8a70',concrete:'#b1a38e',wood:'#77563c',glass:'#3e4b4b',metal:'#292b2b',water:'#36585a',green:'#4d6043'};
const ink=new THREE.Color('#b4a79a'),draftMass=new THREE.Color('#101014'),edgeNeutral=new THREE.Color('#d2bfb0');
const smooth=(p:number,a:number,b:number)=>THREE.MathUtils.smoothstep(p,a,b);
function PartMesh({part,progress}:{part:Part;progress:RefObject<number>}){
 const group=useRef<THREE.Group>(null),solid=useRef<THREE.MeshStandardMaterial>(null),edge=useRef<THREE.LineBasicMaterial>(null),mesh=useRef<THREE.Mesh>(null);
 const geo=useMemo(()=>new THREE.BoxGeometry(...part.s),[part.s]);const edges=useMemo(()=>new THREE.EdgesGeometry(geo),[geo]);const color=useMemo(()=>new THREE.Color(palette[part.kind]),[part.kind]);const duskColor=useMemo(()=>new THREE.Color(duskPalette[part.kind]),[part.kind]);
 useEffect(()=>()=>{edges.dispose();geo.dispose()},[geo,edges]);
 useFrame(()=>{const p=progress.current,t=smooth(p,.14+part.start*.62,.37+part.start*.52),flat=.018;const mass=smooth(p,.22+part.start*.24,.38+part.start*.23);const finish=smooth(p,.43+part.start*.10,.70+part.start*.08);const material=mass;const line=1-smooth(p,.50,.79);
 if(group.current){group.current.position.set(part.p[0],THREE.MathUtils.lerp(.04+part.start*.015,part.p[1],t),part.p[2]);group.current.scale.set(1,THREE.MathUtils.lerp(flat,1,t),1)}
 if(mesh.current)mesh.current.visible=material>.005;
 if(solid.current){solid.current.color.copy(draftMass).lerp(color,finish).lerp(duskColor,smooth(p,.70,.90));solid.current.opacity=material*(part.kind==='glass'?THREE.MathUtils.lerp(1,.68,finish):1);solid.current.depthWrite=part.kind!=='glass'&&material>.97}
 if(edge.current){const upper=part.id.startsWith('upper-')||part.id==='canopy'||part.id==='shadow-gap';edge.current.opacity=line*.72*(upper?smooth(p,.17,.40):1);edge.current.color.copy(ink).lerp(edgeNeutral,smooth(p,.38,.68))}
 });
 return <group ref={group} position={[part.p[0],.04,part.p[2]]} scale={[1,.018,1]}><mesh ref={mesh} geometry={geo} castShadow receiveShadow visible={false}><meshStandardMaterial ref={solid} color="#f6f4ef" transparent opacity={0} depthWrite={false} roughness={part.kind==='glass'?.16:part.kind==='water'?.13:part.kind==='metal'?.35:.76} metalness={part.kind==='glass'?.4:part.kind==='water'?.52:part.kind==='metal'?.65:.03}/></mesh><lineSegments geometry={edges}><lineBasicMaterial ref={edge} color="#b4a79a" transparent opacity={.94} depthWrite={false}/></lineSegments></group>
}
function Plan({progress}:{progress:RefObject<number>}){
 const mat=useRef<THREE.LineBasicMaterial>(null);const geom=useMemo(()=>{const coords:number[]=[];const line=(a:Vec,b:Vec)=>coords.push(...a,...b);for(let x=-12;x<=12;x++)for(let z=-9;z<=9;z++){line([x-.045,.01,z],[x+.045,.01,z]);line([x,.01,z-.045],[x,.01,z+.045])}for(const x of [-6,-3,0,3,6])for(let z=-8;z<8;z+=.7)line([x,.012,z],[x,.012,z+.32]);for(const z of [-5,-2.5,0,2.5,5])for(let x=-10;x<10;x+=.7)line([x,.012,z],[x+.32,.012,z]);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(coords,3));return g},[]);
 const dims=useMemo(()=>{const coords:number[]=[];const l=(a:Vec,b:Vec)=>coords.push(...a,...b);l([-5.4,.025,4.3],[5.4,.025,4.3]);l([-5.4,.025,3.8],[-5.4,.025,4.6]);l([5.4,.025,3.8],[5.4,.025,4.6]);l([-6.0,.025,-3.7],[-6.0,.025,3.7]);l([-6.3,.025,-3.7],[-5.5,.025,-3.7]);l([-6.3,.025,3.7],[-5.5,.025,3.7]);for(const x of [-5.4,5.4])l([x-.12,.025,4.16],[x+.12,.025,4.44]);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(coords,3));return g},[]);
 const dm=useRef<THREE.LineBasicMaterial>(null);useEffect(()=>()=>{geom.dispose();dims.dispose()},[geom,dims]);useFrame(()=>{const p=progress.current;if(mat.current)mat.current.opacity=.32*(1-smooth(p,.22,.60));if(dm.current)dm.current.opacity=.65*(1-smooth(p,.35,.7))});return <group><lineSegments geometry={geom}><lineBasicMaterial ref={mat} color="#9d8e81" transparent opacity={.24} depthWrite={false}/></lineSegments><lineSegments geometry={dims}><lineBasicMaterial ref={dm} color="#b4a79a" transparent opacity={.86} depthWrite={false}/></lineSegments></group>
}
function DraftDetails({progress}:{progress:RefObject<number>}){
 const material=useRef<THREE.LineBasicMaterial>(null);
 const geometry=useMemo(()=>{const v:number[]=[];const y=.072;const line=(x:number,z:number,a:number,b:number)=>v.push(x,y,z,a,y,b);
 const rect=(x:number,z:number,w:number,h:number)=>{line(x,z,x+w,z);line(x+w,z,x+w,z+h);line(x+w,z+h,x,z+h);line(x,z+h,x,z)};
 const arc=(x:number,z:number,r:number,start:number,end:number)=>{for(let j=0;j<24;j++){const a=start+(end-start)*j/24,b=start+(end-start)*(j+1)/24;line(x+Math.cos(a)*r,z+Math.sin(a)*r,x+Math.cos(b)*r,z+Math.sin(b)*r)}};
 // Ground floor furniture, door swings and axis reference rings, all conceptual.
 rect(-3.4,-2.55,1.6,.8);rect(-3.4,-1.5,.72,1.35);rect(.55,-2.35,2.75,.78);rect(1.1,.44,2.3,.82);rect(1.8,1.48,1.1,.46);
 rect(-3.25,2.45,2.65,.82);rect(.05,2.45,4.24,1.15);
 line(-1.6,-.9,-.75,-.9);arc(-1.6,-.9,.85,0,Math.PI/2);line(3.1,-3.02,3.1,-2.18);arc(3.1,-3.02,.84,Math.PI/2,Math.PI);
 line(-4.22,2.03,-4.22,2.85);arc(-4.22,2.03,.82,0,Math.PI/2);
 for(const x of [-5.4,0,5.4]){arc(x,-4.65,.17,0,Math.PI*2);line(x,-4.48,x,-3.7)}
 for(const z of [-3.7,0,3.7]){arc(-6.65,z,.17,0,Math.PI*2);line(-6.48,z,-6,z)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));return g},[]);
 useEffect(()=>()=>geometry.dispose(),[geometry]);
 useFrame(()=>{if(material.current)material.current.opacity=.62*(1-smooth(progress.current,.20,.52))});
 return <lineSegments geometry={geometry}><lineBasicMaterial ref={material} color="#c0b1a1" transparent depthWrite={false} opacity={.62}/></lineSegments>
}
function Landscape({progress}:{progress:RefObject<number>}){const group=useRef<THREE.Group>(null);useFrame(()=>{if(group.current){const t=smooth(progress.current,.72,.88);group.current.scale.setScalar(Math.max(.001,t));group.current.visible=t>.01}});return <group ref={group} scale={.001}>{[[-4.85,0,-2.4],[4.85,0,-2.2],[4.85,0,.2],[-4.85,0,1.2]].map(([x,y,z],i)=><group key={i} position={[x,y,z]}><mesh position={[0,1.15,0]} castShadow><cylinderGeometry args={[.045,.085,2,7]}/><meshStandardMaterial color="#765c43"/></mesh>{Array.from({length:8},(_,j)=><group key={j} position={[0,2.12,0]} rotation={[0,j*Math.PI/4,0]}><mesh position={[.40,.02,0]} rotation={[0,0,-.30]} castShadow><sphereGeometry args={[.52,8,5]}/><meshStandardMaterial color={j%2?'#4b6445':'#66815a'}/></mesh></group>)}</group>)}</group>}
const footprint=[-5.4,5.4,-3.7,3.7] as const;
function Rig({progress}:{progress:RefObject<number>}){
 const bounds=useMemo(()=>{
  const points:THREE.Vector3[]=[];
  // Fit the actual villa silhouette rather than an oversized empty bounding box.
  for(const part of parts){for(const x of [-1,1])for(const y of [-1,1])for(const z of [-1,1])points.push(new THREE.Vector3(part.p[0]+x*part.s[0]/2,part.p[1]+y*part.s[1]/2,part.p[2]+z*part.s[2]/2))}
  // Preserve the full conceptual landscape at the completed keyframe.
  for(const [x,z] of [[-4.85,-2.4],[4.85,-2.2],[4.85,.2],[-4.85,1.2]])for(const dx of [-.94,.94])for(const dz of [-.94,.94])points.push(new THREE.Vector3(x+dx,2.7,z+dz));
  return points
 },[]);
 const groundBounds=useMemo(()=>[new THREE.Vector3(footprint[0],0,footprint[2]),new THREE.Vector3(footprint[1],0,footprint[2]),new THREE.Vector3(footprint[0],0,footprint[3]),new THREE.Vector3(footprint[1],0,footprint[3])],[]);
 const projected=useMemo(()=>new THREE.Vector3(),[]);const last=useRef({p:-1,width:0,height:0});
 const direction=useMemo(()=>new THREE.Vector3(),[]);
 const target=useMemo(()=>new THREE.Vector3(),[]);
 const pointer=useRef({x:0,y:0}),follow=useRef({x:0,y:0});
 const pose=useRef({angle:0,elevation:0,radius:18});
 useEffect(()=>{
  const fine=matchMedia('(hover: hover) and (pointer: fine)'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const reset=()=>{pointer.current={x:0,y:0}};
  const move=(event:PointerEvent)=>{
   if(!fine.matches||reduced.matches||event.pointerType!=='mouse'||progress.current<.78){reset();return}
   const box=document.querySelector('.blueprint-sticky')?.getBoundingClientRect();
   if(!box||event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom){reset();return}
   pointer.current={x:THREE.MathUtils.clamp((event.clientX-box.left)/box.width*2-1,-1,1),y:THREE.MathUtils.clamp((event.clientY-box.top)/box.height*2-1,-1,1)};
  };
  const leave=(event:PointerEvent)=>{if(!event.relatedTarget)reset()};
  window.addEventListener('pointermove',move,{passive:true});window.addEventListener('pointerout',leave,{passive:true});window.addEventListener('blur',reset);fine.addEventListener('change',reset);reduced.addEventListener('change',reset);
  return()=>{window.removeEventListener('pointermove',move);window.removeEventListener('pointerout',leave);window.removeEventListener('blur',reset);fine.removeEventListener('change',reset);reduced.removeEventListener('change',reset);reset()};
 },[progress]);
 useFrame(({camera,size,gl},dt)=>{
 if(!(camera instanceof THREE.PerspectiveCamera))return;
 const p=progress.current,changed=last.current.p!==p||last.current.width!==size.width||last.current.height!==size.height;
 const gain=smooth(p,.78,.90);
 if(p<.78){pointer.current.x=0;pointer.current.y=0;follow.current.x=0;follow.current.y=0}
 const mx=THREE.MathUtils.damp(follow.current.x,pointer.current.x*gain,7,Math.min(dt,.05));
 const my=THREE.MathUtils.damp(follow.current.y,pointer.current.y*gain,7,Math.min(dt,.05));
 const moving=Math.abs(mx-follow.current.x)+Math.abs(my-follow.current.y)>.00001;
 follow.current.x=mx;follow.current.y=my;
 if(!changed&&!moving)return;
 if(changed){
 last.current={p,width:size.width,height:size.height};const turn=smooth(p,.12,.72),reveal=smooth(p,.18,.68),aspect=size.width/Math.max(1,size.height),mobile=aspect<1;
 // Start with an oversize oblique drafting sheet, then return to the existing residence camera.
 const sheetBlend=smooth(p,.08,.46);
 const angle=THREE.MathUtils.lerp(.46,THREE.MathUtils.lerp(-.62,.58,turn),sheetBlend);
 const elevation=THREE.MathUtils.lerp(1.43,THREE.MathUtils.lerp(.60,.34,turn),sheetBlend);
 direction.set(Math.sin(angle)*Math.cos(elevation),Math.sin(elevation),Math.cos(angle)*Math.cos(elevation));
 target.set(0,THREE.MathUtils.lerp(.06,THREE.MathUtils.lerp(mobile?1.0:2.65,2.35,reveal),sheetBlend),0);
 // A modest rightward composition for the final left-hand editorial text.
 const offset=mobile?0:-.85*smooth(p,.66,.88);target.x+=Math.cos(angle)*offset;target.z-=Math.sin(angle)*offset;
 const place=(radius:number)=>{camera.position.copy(direction).multiplyScalar(radius).add(target);camera.lookAt(target);camera.updateMatrixWorld()};
 const extent=(onlyGround:boolean)=>{let minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity;for(const v of (onlyGround?groundBounds:bounds)){projected.copy(v).project(camera);minX=Math.min(minX,projected.x);maxX=Math.max(maxX,projected.x);minY=Math.min(minY,projected.y);maxY=Math.max(maxY,projected.y)}return {width:(maxX-minX)/2,height:(maxY-minY)/2,minY,maxY}};
 // Fit to the projected geometry, never shrink to a miniature at the final keyframe.
 // The final shot occupies as much of the viewport as its aspect ratio permits.
 camera.fov=mobile?43:39;camera.updateProjectionMatrix();
 const wantedWidth=mobile?.99:1.08,wantedHeight=mobile?.79:1.12;
 const fit=(ground:boolean,width:number,height:number)=>{let lo=7,hi=60;for(let i=0;i<16;i++){const mid=(lo+hi)/2;place(mid);const e=extent(ground);if(e.width>width||e.height>height)lo=mid;else hi=mid}return hi};
 const residenceRadius=fit(false,wantedWidth,wantedHeight);
 // The plan intentionally extends beyond the top/bottom on wide displays.
 const sheetRadius=fit(true,mobile?1.35:1.30,mobile?1.28:1.62);
 const initial=mobile?Math.max(residenceRadius*.87,9):9.8;
 const residenceView=THREE.MathUtils.lerp(initial,residenceRadius,reveal);
 const radius=THREE.MathUtils.lerp(sheetRadius,residenceView,sheetBlend);
 pose.current={angle,elevation,radius};place(radius);
 const e=extent(p<.12);gl.domElement.dataset.modelWidth=e.width.toFixed(3);gl.domElement.dataset.modelHeight=e.height.toFixed(3);gl.domElement.dataset.cameraDistance=radius.toFixed(3);
 }
 // Orbit around the actual house, not a CSS translation. No pointer-driven refitting.
 const base=pose.current,yaw=base.angle-mx*.105,pitch=base.elevation+my*.065;
 direction.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch));
 camera.position.copy(direction).multiplyScalar(base.radius).add(target);camera.lookAt(target);camera.updateMatrixWorld();
 gl.domElement.dataset.pointerX=mx.toFixed(3);gl.domElement.dataset.pointerY=my.toFixed(3);gl.domElement.dataset.cameraYaw=yaw.toFixed(4);
 });return null}
function TraceLight({progress}:{progress:RefObject<number>}){const light=useRef<THREE.Group>(null);const material=useRef<THREE.MeshBasicMaterial>(null);const path=useMemo(()=>{const curve=new THREE.CurvePath<THREE.Vector3>();const corners:Vec[]=[[-5.4,0,-3.7],[5.4,0,-3.7],[5.4,0,3.7],[-5.4,0,3.7],[-5.4,0,-3.7]];for(let i=0;i<4;i++)curve.add(new THREE.LineCurve3(new THREE.Vector3(...corners[i]),new THREE.Vector3(...corners[i+1])));return curve},[]);useFrame(()=>{if(!light.current||!material.current||!path.curves.length)return;const p=progress.current,t=Math.min(1,p/.62),v=path.getPointAt(t);light.current.position.set(v.x,.08,v.z);const fade=smooth(p,.12,.23)*(1-smooth(p,.46,.69));material.current.opacity=fade;light.current.visible=fade>.01});return <group ref={light}><mesh><sphereGeometry args={[.065,12,8]}/><meshBasicMaterial ref={material} color="#ff9bad" transparent depthWrite={false}/></mesh><pointLight color="#ff224a" intensity={.7} distance={1.8}/></group>}
function Ground({progress}:{progress:RefObject<number>}){const mat=useRef<THREE.ShadowMaterial>(null);useFrame(()=>{if(mat.current)mat.current.opacity=.20*smooth(progress.current,.50,1)});return <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.035,0]} receiveShadow><planeGeometry args={[200,200]}/><shadowMaterial ref={mat} transparent opacity={0}/></mesh>}
function ResidenceLighting({progress}:{progress:RefObject<number>}){
 const ambient=useRef<THREE.AmbientLight>(null),key=useRef<THREE.DirectionalLight>(null),fill=useRef<THREE.DirectionalLight>(null),inside=useRef<THREE.PointLight>(null);
 const originalFill=useMemo(()=>new THREE.Color('#ff526b'),[]),warmFill=useMemo(()=>new THREE.Color('#c4ad8d'),[]);
 useFrame(({gl})=>{
  const dusk=smooth(progress.current,.70,.90);
  if(ambient.current)ambient.current.intensity=THREE.MathUtils.lerp(.65,.24,dusk);
  if(key.current)key.current.intensity=THREE.MathUtils.lerp(2.5,1.18,dusk);
  if(fill.current){fill.current.intensity=THREE.MathUtils.lerp(1.2,.28,dusk);fill.current.color.copy(originalFill).lerp(warmFill,dusk)}
  if(inside.current)inside.current.intensity=1.15*dusk;
  gl.toneMappingExposure=THREE.MathUtils.lerp(1,.78,dusk);
 });
 return <><ambientLight ref={ambient} intensity={.65}/><directionalLight ref={key} position={[-7,12,8]} intensity={2.5} color="#ffe5cf" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-camera-left={-10} shadow-camera-right={10} shadow-camera-top={10} shadow-camera-bottom={-10} shadow-normalBias={.025}/><directionalLight ref={fill} position={[7,4,-6]} intensity={1.2} color="#ff526b"/><pointLight ref={inside} position={[.4,1.65,1.1]} intensity={0} color="#ffce8c" distance={6} decay={2}/></>
}
export default function BlueprintScene({progress}:{progress:RefObject<number>}){return <Canvas shadows dpr={[1,1.5]} camera={{position:[0,18,.3],fov:39,near:.1,far:150}} gl={{antialias:true,alpha:true,powerPreference:'high-performance'}}><ResidenceLighting progress={progress}/><Environment resolution={128} frames={1}><Lightformer intensity={3} position={[0,7,0]} rotation={[Math.PI/2,0,0]} scale={[14,10,1]}/><Lightformer intensity={2} position={[8,4,4]} scale={[6,8,1]}/></Environment><Ground progress={progress}/><TraceLight progress={progress}/><Plan progress={progress}/><DraftDetails progress={progress}/>{parts.map(part=><PartMesh key={part.id} part={part} progress={progress}/>)}<Landscape progress={progress}/><Rig progress={progress}/></Canvas>}
