import {test,expect} from '@playwright/test';

test('visite automatique : démarrage, interruption manuelle, reprise et arrêt au footer',async({page})=>{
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
 await control.getByRole('button',{name:'Rejouer la visite automatique'}).click();
 await expect(control).toHaveAttribute('data-mode','playing');
 expect(await page.evaluate(()=>scrollY)).toBeLessThan(150);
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
 test.setTimeout(90000);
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
 await expect.poll(async()=>Number(await section.getAttribute('data-visit-progress')),{timeout:25000}).toBeGreaterThan(.04);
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
