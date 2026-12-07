export function MenuArtwork({animated=false}:{animated?:boolean}){
 return <svg className={'era-artwork'+(animated?' era-artwork-animated':'')} viewBox="0 0 1600 820" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <defs><linearGradient id={animated?'menu-line':'launch-line'} x1="0" y1="1" x2="1" y2="0"><stop stopColor="#c8102e" stopOpacity=".08"/><stop offset=".35" stopColor="#f16d7f" stopOpacity=".9"/><stop offset=".65" stopColor="#fff1e9"/><stop offset="1" stopColor="#c8102e" stopOpacity=".12"/></linearGradient></defs>
 <g fill="none" stroke="#b7a6ae" strokeWidth=".75" opacity=".16">
 <path d="M800 -80V900M-80 410H1680M800 410C800 235 660 110 400 -40M800 410C800 235 940 110 1200 -40M800 820C800 645 660 520 400 370M800 820C800 645 940 520 1200 370"/>
 <path d="M0 125Q0 535 400 535Q800 535 800 125Q800 535 1200 535Q1600 535 1600 125M400 535Q400 720 200 900M400 535Q400 720 600 900M1200 535Q1200 720 1000 900M1200 535Q1200 720 1400 900"/>
 </g>
 {animated&&<g className="era-ribbon" fill="none" stroke={'url(#menu-line)'} strokeLinecap="round">
 <path className="ribbon-glow" d="M666 661C360 767 338 581 546 357C740 147 1155 75 1192 206C1227 329 1049 477 930 569" strokeWidth="13"/>
 <path className="ribbon-core" d="M666 661C360 767 338 581 546 357C740 147 1155 75 1192 206C1227 329 1049 477 930 569" strokeWidth="3"/>
 <path className="ribbon-secondary" d="M484 555C679 316 1109 87 1204 202C1264 276 1135 426 976 556" strokeWidth="2"/>
 </g>}
 </svg>
}
