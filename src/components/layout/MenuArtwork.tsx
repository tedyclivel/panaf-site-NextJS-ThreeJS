export function MenuArtwork({animated=false}:{animated?:boolean}){
 const path='M660 650C400 730 360 600 500 420C670 200 1040 85 1118 165C1203 255 1078 404 930 512';
 const second='M490 530C690 292 1106 96 1152 192C1204 288 1105 414 973 502';
 return <svg className={'era-artwork'+(animated?' era-artwork-animated':'')} viewBox="0 0 1600 820" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <defs>
 <linearGradient id="ribbon-main" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#c34650" stopOpacity=".05"/><stop offset=".18" stopColor="#d57471" stopOpacity=".55"/><stop offset=".37" stopColor="#ffb28d"/><stop offset=".55" stopColor="#fff0cc"/><stop offset=".72" stopColor="#ffbb91"/><stop offset=".87" stopColor="#c86563" stopOpacity=".57"/><stop offset="1" stopColor="#bc4b55" stopOpacity=".12"/></linearGradient>
 <linearGradient id="ribbon-return" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#b94a55" stopOpacity=".03"/><stop offset=".42" stopColor="#e79d85" stopOpacity=".62"/><stop offset=".68" stopColor="#ffd0a1"/><stop offset="1" stopColor="#a64d56" stopOpacity=".1"/></linearGradient>
 <linearGradient id="ribbon-tip" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#a74750" stopOpacity="0"/><stop offset=".65" stopColor="#ffb98e"/><stop offset=".82" stopColor="#fff2cf"/><stop offset="1" stopColor="#ffd1aa" stopOpacity=".1"/></linearGradient>
 <linearGradient id={animated?'menu-grid-fade':'launch-grid-fade'} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#b78a80" stopOpacity=".07"/><stop offset=".51" stopColor="#ba9587" stopOpacity=".34"/><stop offset="1" stopColor="#b78a80" stopOpacity=".10"/></linearGradient>
 </defs>
 <g fill="none" stroke={animated?'url(#menu-grid-fade)':'url(#launch-grid-fade)'} strokeWidth=".85">
 {animated?<path d="M-50 232 Q-50 530 238 530 Q520 530 520 232 Q520 530 800 530 Q1085 530 1085 232 Q1085 530 1370 530 Q1650 530 1650 232 M238 530Q238 720 -50 900 M238 530Q238 720 520 900 M800 530Q800 720 520 900 M800 530Q800 720 1085 900 M1370 530Q1370 720 1085 900 M1370 530Q1370 720 1650 900"/>:<path d="M800 -90V820 M390 -25C650 150 800 330 800 510 M1210 -25C950 150 800 330 800 510 M390 350C650 525 800 660 800 820 M1210 350C950 525 800 660 800 820 M745 -45Q800 60 800 150 M855 -45Q800 60 800 150"/>}
 </g>
 {animated&&<g className="era-ribbon" fill="none" strokeLinecap="round">
 <path className="ribbon-ambient" d={path} stroke="url(#ribbon-main)" strokeWidth="35"/>
 <path className="ribbon-glow" d={path} stroke="url(#ribbon-main)" strokeWidth="11"/>
 <path className="ribbon-core" d={path} stroke="url(#ribbon-main)" strokeWidth="4.3"/>
 <path className="ribbon-secondary" d={second} stroke="url(#ribbon-return)" strokeWidth="2.6"/>
 <path d="M500 420C622 281 788 184 910 169" stroke="url(#ribbon-tip)" strokeWidth="3.8" className="ribbon-highlight"/>
 <path d="M429 637Q502 685 660 650" stroke="url(#ribbon-tip)" strokeWidth="6" className="ribbon-highlight"/>
 </g>}
 </svg>
}
