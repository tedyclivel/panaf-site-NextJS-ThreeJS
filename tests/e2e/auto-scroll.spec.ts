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
