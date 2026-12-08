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


test('portfolio: chaque filtre occupe toutes les colonnes, sans chevauchement des légendes',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
 const portfolio=page.locator('#panaf-activites');
 for(const width of [1440,768,600,390]){
  await page.setViewportSize({width,height:900});
  for(const category of ['Architecture','Chantiers','Industrie','Intérieurs','Publications'] as const){
   await portfolio.getByRole('button',{name:category,exact:true}).click();
   const aligned=await portfolio.locator('.portfolio-grid').evaluate(grid=>{
    const frame=grid.getBoundingClientRect();
    const gap=parseFloat(getComputedStyle(grid).columnGap);
    const rows:DOMRect[][]=[];
    for(const card of grid.querySelectorAll('.portfolio-card')){
     const box=card.getBoundingClientRect();
     const row=rows.find(items=>Math.abs(items[0].top-box.top)<2);
     if(row)row.push(box);else rows.push([box]);
     if(card.querySelector('figcaption')!.getBoundingClientRect().top<card.querySelector('.portfolio-image')!.getBoundingClientRect().bottom-1)return false;
    }
    return rows.every(row=>Math.abs(row[0].left-frame.left)<2&&Math.abs(row[row.length-1].right-frame.right)<2&&row.every((b,i)=>i===0||Math.abs(b.left-row[i-1].right-gap)<2));
   });
   expect(aligned,category+' / '+width).toBe(true);
  }
 }
});

test('le manifeste est sans image dupliquée et le nouveau projet remplace l’entrée',async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'});await page.goto('/');
 const prelude=page.locator('.architecture-prelude');
 await expect(prelude).toHaveClass(/is-prelude-scroll/);
 for(const p of [.34,.46,.60,.34]){
  await prelude.evaluate((el,p)=>scrollTo({top:el.getBoundingClientRect().top+scrollY+(el.getBoundingClientRect().height-innerHeight)*p,behavior:'instant'}),p);
  await expect.poll(async()=>Number(await prelude.getAttribute('data-prelude-progress'))).toBeCloseTo(p,2);
  const visual=await prelude.evaluate(el=>{
   const tower=el.querySelector('.prelude-tower')!,text=el.querySelector('.prelude-manifesto')!;
   const rect=text.getBoundingClientRect(),ribbon=el.querySelector('.prelude-reading-ribbon')!.getBoundingClientRect(),reading=el.querySelector('.prelude-reading')!;
   return {tower:Number(getComputedStyle(tower).opacity),text:Number(getComputedStyle(reading).opacity),separated:rect.bottom<=ribbon.top+1&&!reading.querySelector('.prelude-reading-photo')};
  });
  expect(visual.tower===0||visual.text===0).toBe(true);
  if(p===.60){expect(visual.text).toBe(1);expect(visual.separated).toBe(true)}
 }
 const image=page.locator('.sr-arch-reveal img');
 await image.scrollIntoViewIfNeeded();
 await expect(image).toHaveAttribute('src','/images/reference-scroll/panaf-projet-hd.svg');
 await expect.poll(()=>image.evaluate(el=>(el as HTMLImageElement).naturalWidth)).toBe(2048);
 await expect(image).toHaveCSS('object-fit','cover');
});

test('photos: soft edges, real company carousel, full-screen project and independent caption',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
 const project=page.locator('.sr-arch-stage'),caption=page.locator('.sr-project-caption');
 await expect(project.locator('.sr-arch-reveal img')).toHaveAttribute('src','/images/reference-scroll/panaf-projet-hd.svg');
 expect(await project.evaluate(el=>Math.abs(el.getBoundingClientRect().width-innerWidth)<2&&Math.abs(el.getBoundingClientRect().height-innerHeight)<2)).toBeTruthy();
 expect(await caption.evaluate(el=>el.getBoundingClientRect().top>=document.querySelector('.sr-arch-stage')!.getBoundingClientRect().bottom-1)).toBeTruthy();
 const life=page.getByRole('region',{name:'Scènes de vie'});
 for(let i=0;i<5;i++){
  const image=life.locator('.sr-slide[data-position="0"] img');
  await expect(image).toHaveAttribute('src',/^(\/api\/panaf-media\/|\/images\/reference-scroll\/panaf-projet-hd\.svg)/);
  await image.scrollIntoViewIfNeeded();
  await expect.poll(()=>image.evaluate(el=>(el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  if(i<4)await life.getByRole('button',{name:'Scène suivante'}).click();
 }
 for(const selector of ['.sr-photo-media','.portfolio-intro-photo','.portfolio-image:not(.portfolio-document)','.sr-carousel-interior .sr-photo-media','.visit-photo-art']){
  const node=page.locator(selector).first();await expect(node).toHaveCSS('mask-image',/linear-gradient/);
 }
 await expect(page.locator('.portfolio-logo')).toHaveCSS('mask-image','none');
});

test('introduction visite : même plan architectural que le deuxième hero',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
 const prelude=page.locator('.architecture-prelude');
 await expect(prelude.locator('.prelude-reading-photo')).toHaveCount(0);
 await expect(prelude.locator('.prelude-tower-photo')).toHaveCount(1);
 const outro=page.locator('.sr-outro-blueprint');
 await expect(outro).toHaveCSS('background-image',/blueprint-night\.svg/);
 await expect(page.locator('.blueprint-visual .scene-poster')).toHaveCSS('background-image',/blueprint-night\.svg/);
 await expect(page.locator('.sr-outro-content a')).toHaveAttribute('href','#visite');
});
