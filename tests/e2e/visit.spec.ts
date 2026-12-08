import {test,expect} from '@playwright/test';
test('visuels HD et alternative statique',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');await expect(page.locator('.visit-static figure')).toHaveCount(6);await expect(page.locator('.visit-static')).toBeVisible();await expect(page.locator('.visit-world canvas')).toHaveCount(0);
 for(const name of ['dining','kitchen','bedroom','lounge','facade','exterior']){const r=await page.request.get('/images/visit/hd-'+name+'.webp');expect(r.ok()).toBe(true)}
});
test('visite réversible et navigation discrète',async({page},info)=>{
 test.setTimeout(90000);await page.emulateMedia({reducedMotion:'no-preference'});await page.goto('/');
 const section=page.locator('#visite');await expect(section).toHaveClass(/is-visit-scroll/);
 const seek=async(p:number)=>{await section.evaluate((el,p)=>scrollTo(0,el.getBoundingClientRect().top+scrollY+(el.getBoundingClientRect().height-innerHeight)*p),p);await expect.poll(async()=>Number(await section.getAttribute('data-visit-progress')),{timeout:15000}).toBeCloseTo(p,2)};
 await seek(.22);await expect(section.getByRole('heading',{name:'Le cœur du foyer.'})).toBeVisible();await expect(section.locator('.visit-photo-kitchen')).toHaveCSS('opacity','1');
 await seek(.45);await expect(section.locator('.visit-photo-bedroom')).toHaveCSS('opacity','1');
 await seek(.72);const canvas=section.locator('canvas');
 if(info.project.name==='chromium'){const supported=await page.evaluate(()=>{try{const gl=document.createElement('canvas').getContext('webgl2');const ok=!!gl;gl?.getExtension('WEBGL_lose_context')?.loseContext();return ok}catch{return false}});if(supported){await expect(canvas).toBeVisible({timeout:30000});await expect.poll(async()=>Number(await canvas.getAttribute('data-visit-y'))).toBeGreaterThan(1.6);await section.getByRole('button',{name:'Visite libre'}).click();await expect(section.locator('.visit-sticky')).toHaveAttribute('data-free','true');const before=Number(await canvas.getAttribute('data-visit-z'));await page.keyboard.down('ArrowUp');await expect.poll(async()=>Math.abs(Number(await canvas.getAttribute('data-visit-z'))-before)).toBeGreaterThan(.08);await page.keyboard.up('ArrowUp');await page.keyboard.press('Escape');await expect(section.locator('.visit-sticky')).toHaveAttribute('data-free','false');await info.attach('visite-3d',{body:await section.locator('.visit-sticky').screenshot(),contentType:'image/png'})}}
 await seek(.90);await expect(section.locator('.visit-photo-facade')).toHaveCSS('opacity','1');
 await seek(.995);await expect(section.locator('.visit-photo-exterior')).toHaveCSS('opacity','1');
 await section.getByRole('button',{name:'Explorer les pièces'}).click();await section.getByRole('button',{name:'01 Salle à manger'}).click();await expect.poll(async()=>Number(await section.getAttribute('data-visit-progress'))).toBeCloseTo(0,2);
});
