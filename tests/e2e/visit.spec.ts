import {test,expect} from '@playwright/test';
test('visite statique accessible avec réduction du mouvement',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');await expect(page.locator('#visite')).toBeAttached();await expect(page.locator('.visit-static figure')).toHaveCount(3);await expect(page.locator('.visit-static')).toBeVisible();await expect(page.locator('.visit-world canvas')).toHaveCount(0);
 for(const name of ['interieur','facade','exterieur']){const r=await page.request.get('/images/visit/'+name+'.webp');expect(r.ok()).toBe(true)}
});
test('visite réversible, progression native, changement des images',async({page},info)=>{
 test.setTimeout(90000);await page.emulateMedia({reducedMotion:'no-preference'});await page.goto('/');
 const section=page.locator('#visite');await expect(section).toHaveClass(/is-visit-scroll/);
 const seek=async(p:number)=>{await section.evaluate((el,p)=>scrollTo(0,el.getBoundingClientRect().top+scrollY+(el.getBoundingClientRect().height-innerHeight)*p),p);await expect.poll(async()=>Number(await section.getAttribute('data-visit-progress')),{timeout:15000}).toBeCloseTo(p,2)};
 await seek(.35);await expect(section.getByRole('button',{name:'02 Salon'})).toHaveAttribute('aria-current','step');
 const canvas=section.locator('canvas');if(info.project.name==='chromium'){const supported=await page.evaluate(()=>{try{const gl=document.createElement('canvas').getContext('webgl2');const ok=!!gl;gl?.getExtension('WEBGL_lose_context')?.loseContext();return ok}catch{return false}});if(supported){await expect(canvas).toBeVisible({timeout:30000});await expect.poll(async()=>Number(await canvas.getAttribute('data-visit-y'))).toBeGreaterThan(1.6);await info.attach('salon-3d',{body:await section.locator('.visit-sticky').screenshot(),contentType:'image/png'})}}
 await seek(.80);await expect(section.locator('.visit-photo-facade')).toHaveCSS('opacity',/0\.9|1/);
 await seek(.99);await expect(section.locator('.visit-photo-exterior')).toHaveCSS('opacity','1');
 await section.getByRole('button',{name:'01 Salle à manger'}).click();await expect.poll(async()=>Number(await section.getAttribute('data-visit-progress'))).toBeCloseTo(0,2);
 await expect(section.locator('.visit-photo-interior')).toHaveCSS('opacity','1');
});
