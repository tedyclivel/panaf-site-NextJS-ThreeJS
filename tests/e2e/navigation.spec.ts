import {test,expect} from '@playwright/test';
test.use({reducedMotion:'reduce'});
test('accueil : ouverture, hero et visite',async({page})=>{
 await page.goto('/');await expect(page.getByRole('heading',{level:1})).toContainText('Bâtir avec');
 await expect(page.getByRole('img',{name:/Illustration conceptuelle d’une villa/})).toBeVisible();
 await expect(page.locator('#contenu .launch-blueprint-sequence')).toHaveCount(1);
 await expect(page.locator('.launch-blueprint-sequence .launch-intro')).toHaveCount(1);
 await expect(page.locator('.launch-blueprint-sequence #hero-construction')).toHaveCount(1);
 await expect(page.locator('#contenu #architecture + #art-de-vivre + #visite')).toHaveCount(1);
 await expect(page.locator('.panaf-footer')).toHaveCount(1);
 await expect(page.locator('.cinema-story, .cinema-architecture-sequence, footer.footer')).toHaveCount(0);
 const invalid=await page.locator('a[href]').evaluateAll(links=>links.map(a=>a.getAttribute('href')||'').filter(h=>h.startsWith('/')&&h!=='/'&&!h.startsWith('/#')&&!/^\/(terrains|contact)(\?|$)/.test(h)));
 expect(invalid).toEqual([]);
});
for(const path of ['/a-propos','/services','/services/architecture','/projets','/projets/villa-ekabita','/terrains/ebang','/galerie','/mentions-legales','/confidentialite','/introuvable-test']){
 test('route retirée '+path,async({page})=>{const response=await page.goto(path);expect(response?.status()).toBe(404);await expect(page.getByRole('heading',{level:1})).toContainText('Page introuvable')});
}
for(const [path,heading] of [['/terrains','Nos terrains.'],['/contact','Contact.']]){
 test('route publique '+path,async({page})=>{const response=await page.goto(path);expect(response?.status()).toBe(200);await expect(page.getByRole('heading',{level:1})).toHaveText(heading)});
}
test('API de contact désactivée sans configuration',async({request})=>{const response=await request.post('/api/contact',{data:{name:'Client Test',phone:'+237 600000000',email:'',subject:'Test',message:'Message de test valide.',website:'',consent:true}});expect(response.status()).toBe(503)});
test('SEO et contenu sans JavaScript',async({browser})=>{const context=await browser.newContext({javaScriptEnabled:false});const page=await context.newPage();await page.goto('/');await expect(page.getByRole('heading',{level:1})).toBeVisible();await context.close()});
