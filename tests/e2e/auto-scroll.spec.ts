import {test,expect} from '@playwright/test';

test('visite automatique : démarrage, interruption manuelle, reprise et arrêt au footer',async({page})=>{
 test.setTimeout(90000);
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.goto('/');
 const control=page.locator('.panaf-autoscroll');
 await expect(control).toHaveAttribute('data-mode','playing',{timeout:10000});
 const initial=await page.evaluate(()=>scrollY);
 await expect.poll(()=>page.evaluate(()=>scrollY)).toBeGreaterThan(initial+30);
 await page.mouse.wheel(0,100);
 await expect(control).toHaveAttribute('data-mode','paused');
 await page.waitForTimeout(250);
 const stopped=await page.evaluate(()=>scrollY);
 await page.waitForTimeout(350);
 expect(Math.abs(await page.evaluate(()=>scrollY)-stopped)).toBeLessThan(3);
 await control.getByRole('button',{name:'Lancer le défilement automatique'}).click();
 await expect(control).toHaveAttribute('data-mode','playing');
 await expect.poll(()=>page.evaluate(()=>scrollY)).toBeGreaterThan(stopped+20);
 await control.getByRole('button',{name:'Mettre en pause le défilement automatique'}).click();
 await expect(control).toHaveAttribute('data-mode','paused');
 await page.evaluate(()=>scrollTo({top:document.documentElement.scrollHeight-innerHeight-100,behavior:'instant'}));
 await control.getByRole('button',{name:'Lancer le défilement automatique'}).click();
 await expect(control).toHaveAttribute('data-mode','finished',{timeout:10000});
 expect(await page.evaluate(()=>document.documentElement.scrollHeight-innerHeight-scrollY)).toBeLessThan(3);
 await expect(page.locator('.panaf-footer')).toBeInViewport();
 // Record real native scroll events in the browser, not a late snapshot
 // delivered after the renderer has already resumed the tour.
 await page.evaluate(()=>{
  const trace=document.createElement('script');
  trace.id='replay-scroll-trace';trace.type='application/json';trace.textContent='[]';
  document.body.appendChild(trace);
  const samples:number[]=[];
  window.addEventListener('scroll',()=>{samples.push(window.scrollY);trace.textContent=JSON.stringify(samples)},{passive:true});
 });
 await control.getByRole('button',{name:'Rejouer la visite automatique'}).click();
 await expect(control).toHaveAttribute('data-mode','playing');
 const trace=page.locator('#replay-scroll-trace');
 const samples=async()=>JSON.parse((await trace.textContent())||'[]') as number[];
 await expect.poll(async()=>(await samples()).some(y=>y<=4),{timeout:12000}).toBe(true);
 await expect.poll(async()=>{const values=await samples();const first=values.findIndex(y=>y<=4);return first>=0&&values.slice(first+1).some(y=>y>150)},{timeout:20000}).toBe(true);
 await page.keyboard.press('Escape');
 await expect(control).toHaveAttribute('data-mode','paused');
});

test('visite automatique : respect du mouvement réduit et des liens directs',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
 const control=page.locator('.panaf-autoscroll');
 await expect(control).toHaveAttribute('data-mode','paused');
 await page.waitForTimeout(4200);
 expect(await page.evaluate(()=>scrollY)).toBeLessThan(5);
 await page.emulateMedia({reducedMotion:'no-preference'});await page.goto('/#architecture');
 await expect(control).toHaveAttribute('data-mode','paused');
 await page.goto('/contact');await expect(control).toHaveCount(0);
});


test('visite automatique : le parcours 3D est chargé et la caméra avance réellement',async({page})=>{
 test.setTimeout(120000);
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.goto('/#visite');
 const control=page.locator('.panaf-autoscroll'),section=page.locator('#visite'),stage=section.locator('.visit-sticky'),gate=stage.locator('.scene-shell'),canvas=stage.locator('canvas');
 await expect(section).toHaveClass(/is-visit-scroll/);
 await expect(gate).not.toHaveAttribute('data-scene-state','checking');
 test.skip(await gate.getAttribute('data-scene-state')==='unavailable','WebGL or device capability unavailable');
 // Approach the scene from the previous section, rather than starting inside it.
 await section.evaluate(el=>scrollTo({top:el.getBoundingClientRect().top+scrollY-150,behavior:'instant'}));
 await expect(gate).toHaveAttribute('data-scene-state','loading',{timeout:10000});
 await control.getByRole('button',{name:'Lancer le défilement automatique'}).click();
 await expect(canvas).toHaveAttribute('data-visit-rendered','true',{timeout:30000});
 await expect(stage).toHaveAttribute('data-visit-ready','true');
 await expect(stage.locator('.visit-fallback')).toHaveCount(0);
 await expect(stage.locator('.scene-poster')).toHaveCSS('opacity','0');
 const start=await canvas.evaluate(el=>({x:Number(el.dataset.visitX),z:Number(el.dataset.visitZ)}));
 await expect.poll(async()=>Number(await section.getAttribute('data-visit-progress')),{timeout:45000}).toBeGreaterThan(.04);
 await expect.poll(async()=>canvas.evaluate((el,p)=>Math.hypot(Number(el.dataset.visitX)-p.x,Number(el.dataset.visitZ)-p.z),start),{timeout:20000}).toBeGreaterThan(.05);
 expect(await stage.locator('.visit-photo-interior').evaluate(el=>Number(getComputedStyle(el).opacity))).toBeLessThanOrEqual(.53);
 await expect(control).toHaveAttribute('data-mode','playing');
 await page.keyboard.press('Escape');await expect(control).toHaveAttribute('data-mode','paused');
});

test('visite automatique : le mode images continue si la 3D est indisponible',async({page})=>{
 await page.addInitScript(()=>Object.defineProperty(navigator,'hardwareConcurrency',{get:()=>2}));
 await page.emulateMedia({reducedMotion:'no-preference'});await page.goto('/#visite');
 const section=page.locator('#visite'),control=page.locator('.panaf-autoscroll');
 await expect(section.locator('.scene-shell')).toHaveAttribute('data-scene-state','unavailable');
 await section.evaluate(el=>scrollTo({top:el.getBoundingClientRect().top+scrollY+20,behavior:'instant'}));
 const initial=await page.evaluate(()=>scrollY);
 await control.getByRole('button',{name:'Lancer le défilement automatique'}).click();
 await expect(control).toHaveAttribute('data-visit-state','fallback');
 await expect.poll(()=>page.evaluate(()=>scrollY)).toBeGreaterThan(initial+20);
 await expect(section.locator('.visit-fallback')).toHaveCount(1);
 await page.keyboard.press('Escape');
 await expect(control).toHaveAttribute('data-mode','paused');
});


test('démo : chaque carrousel est présenté une fois avant la reprise verticale',async({page})=>{
 test.setTimeout(120000);
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.goto('/#art-de-vivre');
 const control=page.locator('.panaf-autoscroll');
 for(const kind of ['life','interior']){
  const carousel=page.locator('[data-auto-carousel="'+kind+'"]');
  const steps=kind==='life'?5:6;
  await expect(carousel).toHaveAttribute('data-auto-steps',String(steps));
  await carousel.evaluate(el=>{
   const rect=el.getBoundingClientRect();
   const focus=rect.height>innerHeight?(el.querySelector('.sr-gallery-window')?.getBoundingClientRect()??rect):rect;
   scrollTo({top:Math.max(0,scrollY+focus.top+(focus.height-innerHeight)/2-70),behavior:'instant'});
  });
  // Start from a manually selected slide; the demo must still show the whole collection.
  await carousel.evaluate(el=>el.dispatchEvent(new CustomEvent('panaf:auto-carousel',{detail:2})));
  await expect(carousel).toHaveAttribute('data-auto-step','2');
  await control.getByRole('button',{name:'Lancer le défilement automatique'}).click();
  await expect(control).toHaveAttribute('data-carousel-state',kind,{timeout:10000});
  await expect(carousel).toHaveAttribute('data-auto-step','0');
  const y=await page.evaluate(()=>scrollY);
  for(let step=1;step<steps;step++){
   await expect(carousel).toHaveAttribute('data-auto-step',String(step),{timeout:12000});
   expect(Math.abs(await page.evaluate(()=>scrollY)-y)).toBeLessThan(6);
   if(kind==='life')await expect(carousel.locator('.sr-life-nav>span')).toHaveText('0'+(step+1)+' / 05');
   else if(step<5)await expect(carousel.locator('.sr-slide[data-position="0"]')).toHaveCount(1);
   else await expect(carousel.locator('.sr-gallery-window')).toHaveAttribute('data-interior-phase','opening');
   if(step===2){
    await control.getByRole('button',{name:'Mettre en pause le défilement automatique'}).click();
    await expect(control).toHaveAttribute('data-mode','paused');
    await page.waitForTimeout(4200);
    await expect(carousel).toHaveAttribute('data-auto-step','2');
    await control.getByRole('button',{name:'Lancer le défilement automatique'}).click();
   }
  }
  await expect(control).not.toHaveAttribute('data-carousel-state',kind,{timeout:12000});
  await expect.poll(()=>page.evaluate(()=>scrollY)).toBeGreaterThan(y+20);
  await expect(carousel).toHaveAttribute('data-auto-step',String(steps-1));
  await page.keyboard.press('Escape');
  await expect(control).toHaveAttribute('data-mode','paused');
 }
 // Infinite manual mode is unaffected at the end of the automatic cycle.
 const interior=page.locator('[data-auto-carousel="interior"]');
 await interior.getByRole('button',{name:'Intérieur suivant'}).click();
 await expect(interior).toHaveAttribute('data-auto-step','6');
});
