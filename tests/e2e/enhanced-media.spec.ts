import {test,expect} from '@playwright/test';
import {enhancedMedia,enhancedSrc} from '../../src/lib/enhancedMedia';

test('restored media loads and remains outside the final virtual visit',async({page,request})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/');
 const portfolio=page.getByRole('region',{name:'De la vision à la réalité.'});
 await expect(portfolio).toBeVisible();
 const hero=portfolio.locator('.portfolio-featured img');
 await hero.scrollIntoViewIfNeeded();
 await expect.poll(()=>hero.evaluate(el=>(el as HTMLImageElement).naturalWidth)).toBe(1920);
 for(const category of ['Architecture','Chantiers','Industrie','Intérieurs','Publications'] as const){
  await portfolio.getByRole('button',{name:category,exact:true}).click();
  await expect(portfolio.locator('.portfolio-card')).toHaveCount(enhancedMedia.filter(item=>item.category===category).length);
 }
 for(const item of enhancedMedia){
  const response=await request.get(enhancedSrc(item.file));
  expect(response.ok(),item.file).toBeTruthy();
  expect(response.headers()['content-type']).toBe('image/webp');
 }
 const logo=await request.get(enhancedSrc('logo.png'));expect(logo.ok()).toBeTruthy();expect(logo.headers()['content-type']).toBe('image/png');
 const privateDocument=await request.get(enhancedSrc('document-foncier-1.webp'));expect(privateDocument.status()).toBe(404);
 const visit=page.locator('#visite');
 await expect(visit).toHaveCount(1);
 expect(await visit.evaluate(el=>el.querySelector('[src*="/api/panaf-media/"],[style*="/api/panaf-media/"]')===null)).toBe(true);
 expect(await page.evaluate(()=>Boolean(document.querySelector('#panaf-activites')!.compareDocumentPosition(document.querySelector('#visite')!)&Node.DOCUMENT_POSITION_FOLLOWING))).toBe(true);
});
