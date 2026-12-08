export default function LightRibbon({id,variant='sweep'}:{id:string;variant?:'sweep'|'curve'}){
 const curve=(i:number)=>variant==='curve'
  ? 'M '+(1120+i*5)+' '+(110+i*5)+' C '+(540-i*7)+' '+(40+i*9)+', '+(110+i*9)+' '+(140+i*5)+', '+(190+i*8)+' '+(345+i*7)+' S '+(710+i*13)+' '+(590+i*5)+', '+(1110+i*6)+' '+(490+i*10)
  : 'M -80 '+(390+i*7)+' C '+(240+i*5)+' '+(550+i*5)+', '+(480-i*4)+' '+(135+i*9)+', '+(790+i*6)+' '+(260+i*7)+' S 1120 '+(120+i*5)+', 1510 '+(55+i*8);
 return <svg className="cinema-ribbon-svg" viewBox="0 0 1440 650" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
  <defs>
   <linearGradient id={id+'-gold'} x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#a55546" stopOpacity=".12"/><stop offset=".3" stopColor="#df9470"/><stop offset=".55" stopColor="#ffdfac"/><stop offset=".7" stopColor="#fff3dc"/><stop offset="1" stopColor="#cb725b" stopOpacity=".1"/></linearGradient>
   <filter id={id+'-blur'} x="-30%" y="-50%" width="160%" height="200%"><feGaussianBlur stdDeviation="13"/></filter>
   <filter id={id+'-soft'} x="-30%" y="-50%" width="160%" height="200%"><feGaussianBlur stdDeviation="3.2"/></filter>
  </defs>
  <g fill="none" strokeLinecap="round">
   <path d={curve(5)} stroke={'url(#'+id+'-gold)'} strokeWidth="31" filter={'url(#'+id+'-blur)'} opacity=".65" className="ribbon-draw" pathLength="1"/>
   {Array.from({length:12},(_,i)=><path key={i} className="ribbon-draw" d={curve(i)} pathLength="1" stroke={'url(#'+id+'-gold)'} strokeWidth={i%3===0?2.8:1.15} opacity={.38+i*.045}/>)}
   {[2,5,8].map(i=><path key={i} className="ribbon-pulse" d={curve(i)} pathLength="1" stroke="#ffe0b2" strokeWidth="5" filter={'url(#'+id+'-soft)'} strokeDasharray=".20 1.8" strokeDashoffset="-.42"/>)}
  </g>
 </svg>;
}
