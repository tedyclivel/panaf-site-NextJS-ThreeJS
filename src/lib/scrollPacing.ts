// One application-wide pacing profile. Values are viewport heights, pixels and seconds.
export const scrollPacing={
 openingDesktop:4.2,
 openingMobile:3.6,
 blueprint:12,
 wheelMultiplier:.85,
 smoothingSeconds:.24,
 maxPixelsPerSecond:1500,
 maxQueuedViewports:1.8,
 scrub:true,
} as const;
export const scrollVariables={
 '--app-opening-desktop':(scrollPacing.openingDesktop*100)+'svh',
 '--app-opening-mobile':(scrollPacing.openingMobile*100)+'svh',
 '--app-blueprint-travel':(scrollPacing.blueprint*100)+'svh',
};
export function wheelPixels(delta:number,mode:number,viewport:number){
 return delta*(mode===1?16:mode===2?viewport:1);
}
export function advanceScroll(current:number,target:number,seconds:number){
 const dt=Math.max(0,Math.min(seconds,.05));
 const remaining=target-current;
 if(Math.abs(remaining)<=1)return target;
 const step=Math.min(Math.abs(remaining),Math.max(1,Math.min(Math.abs(remaining)*(1-Math.exp(-dt/scrollPacing.smoothingSeconds)),scrollPacing.maxPixelsPerSecond*dt)));
 return current+Math.sign(remaining)*step;
}
