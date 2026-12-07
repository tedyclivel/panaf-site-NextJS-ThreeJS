'use client';
import {Canvas,useFrame} from '@react-three/fiber';
import {useMemo,useRef,useEffect} from 'react';
import * as THREE from 'three';
type Variant='fan'|'helix'|'stone';
type Props={variant:Variant;onReady:()=>void;readProgress:()=>number};
// Original PANAF shader: a moving band of warm light on a procedural tube.
const vertex=`
 varying vec2 pathUv;
 void main(){pathUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}
`;
const fragment=`
 varying vec2 pathUv;
 uniform float time;
 uniform float progress;
 uniform float seed;
 float grain(float x){return fract(sin(x*127.1+seed*73.7)*43758.5453);}
 float noise(float x){float k=floor(x);float f=fract(x);return mix(grain(k),grain(k+1.),f*f*(3.-2.*f));}
 void main(){
  float u=pathUv.x;
  float front=smoothstep(u-.10,u+.10,progress*1.3);
  float taper=smoothstep(0.,.10,u)*(1.-smoothstep(.84,1.,u));
  float wave=.36+.64*noise(u*13.-time*.38+seed*4.);
  float filament=pow(abs(sin(pathUv.y*6.2831853)),1.4);
  float glint=pow(.5+.5*cos(6.2831853*(u*1.35-time*.12+seed)),12.);
  float alpha=front*taper*(.16+.44*wave+.35*glint)*(.30+.70*filament);
  vec3 copper=vec3(.76,.32,.20);
  vec3 gold=vec3(1.,.82,.56);
  gl_FragColor=vec4(mix(copper,gold,clamp(wave*.55+glint*.65,0.,1.)),alpha);
 }
`;
function Sculpture({variant,onReady,readProgress}:Props){
 const group=useRef<THREE.Group>(null),ready=useRef(false),p=useRef(0);
 const count=variant==='stone'?24:16;
 const lines=useMemo(()=>Array.from({length:count},(_,i)=>{
  const pts=Array.from({length:81},(_,j)=>{const t=j/80,a=i/(count-1)*Math.PI*1.7,phase=t*Math.PI*2;
   if(variant==='helix'){const r=1.15+.32*Math.sin(phase);return new THREE.Vector3(r*Math.cos(phase+a*.42),2.6*(t-.5),r*Math.sin(phase+a*.42))}
   if(variant==='stone')return new THREE.Vector3((1.55+i*.018)*Math.cos(phase),.25*Math.sin(phase*2+i*.16)+.018*i,(.70+i*.018)*Math.sin(phase));
   const spread=(i-(count-1)/2)*.15;return new THREE.Vector3(spread*(.4+1.3*Math.sin(Math.PI*t)),2.55*(t-.5),.75*Math.sin(Math.PI*t+a*.35));
  });
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),80,variant==='stone'?.012:.025+(i%5===0?.009:0),6,false)
 }),[variant,count]);
 const uniforms=useMemo(()=>Array.from({length:count},(_,i)=>({time:{value:0},progress:{value:0},seed:{value:i/count}})),[count]);
 useEffect(()=>()=>lines.forEach(g=>g.dispose()),[lines]);
 useFrame(({clock},dt)=>{
  if(!group.current)return;const t=clock.elapsedTime;
  p.current=THREE.MathUtils.damp(p.current,readProgress(),3.2,dt);
  group.current.rotation.y=THREE.MathUtils.damp(group.current.rotation.y,(p.current-.5)*.9+Math.sin(t*.24)*.18,3,dt);
  group.current.rotation.z=Math.sin(t*.18)*.06;
  group.current.traverse(object=>{if(object instanceof THREE.Mesh && object.material instanceof THREE.ShaderMaterial){object.material.uniforms.time.value=t;object.material.uniforms.progress.value=.18+.82*p.current}});
  if(!ready.current){ready.current=true;onReady()}
 });
 return <group ref={group} rotation={[variant==='stone'?.35:.12,0,-.18]}>
 {lines.map((g,i)=><mesh key={i} geometry={g}>{variant==='stone'?<meshStandardMaterial color={i%5===0?'#cf8f7d':'#8c7562'} metalness={.55} roughness={.42}/>:<shaderMaterial vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms[i]} transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false}/>}</mesh>)}
 </group>;
}
export default function OrnamentScene(props:Props){return <Canvas camera={{position:[0,0,6.2],fov:40}} dpr={[1,1.35]} gl={{alpha:true,antialias:true,powerPreference:'low-power'}}><ambientLight intensity={1.25}/><directionalLight position={[-3,4,5]} intensity={3} color="#fff0d8"/><directionalLight position={[3,-2,-2]} intensity={2} color="#d58469"/><Sculpture {...props}/></Canvas>}
