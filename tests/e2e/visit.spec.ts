import {test,expect} from '@playwright/test';
test('références et alternative statique',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');await expect(page.locator('.visit-static figure')).toHaveCount(9);await expect(page.locator('.visit-static')).toBeVisible();await expect(page.locator('.visit-world canvas')).toHaveCount(0);
 for(const n of ['tower','interior','kitchen','bedroom','bedroom2','bathroom','bathroom2','lounge'])expect((await page.request.get('/images/visit/ref-'+n+'.webp')).ok()).toBe(true);
});
test('architecture : spirale, assombrissement et recouvrement réversibles',async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'});await page.goto('/');
 const el=page.locator('#architecture');await expect(el).toHaveClass(/is-prelude-scroll/);
 const seek=async(p:number)=>{await el.evaluate((e,p)=>scrollTo(0,e.getBoundingClientRect().top+scrollY+(e.getBoundingClientRect().height-innerHeight)*p),p);await expect.poll(async()=>Number(await el.getAttribute('data-prelude-progress'))).toBeCloseTo(p,2)};
 const value=(name:string)=>el.locator('.prelude-stage').evaluate((e,n)=>Number(getComputedStyle(e).getPropertyValue('--prelude-'+n)),name);
 await seek(.36);expect(await value('coil')).toBeGreaterThan(.7);expect(await value('coil')).toBeLessThan(.8);
 await seek(.60);expect(await value('rise')).toBe(1);expect(await value('coil')).toBe(1);
 await seek(.88);expect(await value('dark')).toBe(1);expect(await value('cover')).toBeGreaterThan(.5);
 await seek(.99);expect(await value('cover')).toBe(1);
 await seek(.01);expect(await value('dark')).toBe(0);
});
test('visite longue et réversible avec accès aux pièces',async({page},info)=>{
 test.setTimeout(120000);await page.emulateMedia({reducedMotion:'no-preference'});await page.goto('/');
 const section=page.locator('#visite');await expect(section).toHaveClass(/is-visit-scroll/);
 const distance=await section.evaluate(e=>(e.getBoundingClientRect().height-innerHeight)/innerHeight);
 expect(distance).toBeCloseTo(await page.evaluate(()=>matchMedia('(max-width:767px)').matches?24:32),1);
 const seek=async(p:number)=>{await section.evaluate((el,p)=>scrollTo(0,el.getBoundingClientRect().top+scrollY+(el.getBoundingClientRect().height-innerHeight)*p),p);await expect.poll(async()=>Number(await section.getAttribute('data-visit-progress')),{timeout:20000}).toBeCloseTo(p,2)};
 await seek(.155);await expect(section.getByRole('heading',{name:'Au cœur du foyer.'})).toBeVisible();await expect(section.locator('.visit-photo-kitchen')).toHaveCSS('opacity','1');
 await seek(.365);await expect(section.locator('.visit-photo-bathroom')).toHaveCSS('opacity','1');
 await seek(.47);await expect(section.locator('.visit-photo-bedroom2')).toHaveCSS('opacity','1');
 await seek(.575);await expect(section.locator('.visit-photo-bathroom2')).toHaveCSS('opacity','1');
 await seek(.80);const canvas=section.locator('canvas');
 if(info.project.name==='chromium'){
 const supported=await page.evaluate(()=>{try{const gl=document.createElement('canvas').getContext('webgl2');const ok=!!gl;gl?.getExtension('WEBGL_lose_context')?.loseContext();return ok}catch{return false}});
 if(supported){await expect(canvas).toBeVisible({timeout:30000});await expect.poll(async()=>Number(await canvas.getAttribute('data-visit-y'))).toBeGreaterThan(1.6);await section.getByRole('button',{name:'Visite libre'}).click();await expect(section.locator('.visit-sticky')).toHaveAttribute('data-free','true');const before=Number(await canvas.getAttribute('data-visit-z'));await page.keyboard.down('ArrowUp');await expect.poll(async()=>Math.abs(Number(await canvas.getAttribute('data-visit-z'))-before)).toBeGreaterThan(.08);await page.keyboard.up('ArrowUp');await page.keyboard.press('Escape');await expect(section.locator('.visit-sticky')).toHaveAttribute('data-free','false')}
 }
 await seek(.91);await expect(section.locator('.visit-photo-facade')).toHaveCSS('opacity','1');
 await seek(.995);await expect(section.locator('.visit-photo-exterior')).toHaveCSS('opacity','1');
 await section.getByRole('button',{name:'Explorer les pièces'}).click();await section.getByRole('button',{name:'01 Salle à manger'}).click();await expect.poll(async()=>Number(await section.getAttribute('data-visit-progress'))).toBeCloseTo(.0525,2);
});
