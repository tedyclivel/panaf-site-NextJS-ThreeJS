import {test,expect} from '@playwright/test';

test('révélation circulaire, maintien et assombrissement réversibles',async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.goto('/');
 const root=page.locator('#art-de-vivre'),track=root.locator('.sr-arch-track'),stage=track.locator('.sr-stage');
 await expect(root).toHaveClass(/sr-motion/);
 const read=(n:string)=>stage.evaluate((el,n)=>Number(getComputedStyle(el).getPropertyValue(n)),n);
 const seek=async(p:number)=>{
  await track.evaluate((el,p)=>scrollTo(0,el.getBoundingClientRect().top+scrollY+(el.getBoundingClientRect().height-innerHeight)*p),p);
  await expect.poll(()=>read('--sr-p'),{timeout:15000}).toBeCloseTo(p,2);
 };
 await seek(.25);expect(await read('--sr-ring')).toBeGreaterThan(await read('--sr-reveal'));
 await seek(.72);expect(await read('--sr-reveal')).toBe(1);expect(await read('--sr-dark')).toBe(0);
 await seek(.98);expect(await read('--sr-dark')).toBeGreaterThan(.9);
 await seek(.02);expect(await read('--sr-reveal')).toBe(0);
});

test('galeries, plan illustratif et accès à la visite',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
 const root=page.locator('#art-de-vivre');
 const life=root.getByRole('region',{name:'Scènes de vie'}),gallery=root.getByRole('region',{name:'Galerie des intérieurs'});
 await expect(life.getByRole('button',{name:'Scène précédente'})).toBeDisabled();
 await life.getByRole('button',{name:'Scène suivante'}).click();
 await expect(life.getByRole('heading',{name:'S’ouvrir à la culture'})).toBeVisible();
 await expect(gallery).toHaveAttribute('data-opened','false');
 await gallery.getByRole('button',{name:'Intérieur suivant'}).click();
 await expect(gallery).toHaveAttribute('data-opened','true');
 await expect(gallery.locator('.sr-gallery-caption')).toContainText('02 / 04');
 await gallery.getByRole('button',{name:'Intérieur précédent'}).click();
 await expect(gallery.locator('.sr-gallery-caption')).toContainText('Explorer les quatre ambiances');
 const map=root.getByRole('button',{name:'Agrandir le plan'});await map.click();await expect(root.getByRole('button',{name:'Réduire le plan'})).toHaveAttribute('aria-expanded','true');
 await expect(root.getByRole('link',{name:'Entrer dans la résidence'})).toHaveAttribute('href','#visite');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
});


for(const mode of ['no-preference','reduce'] as const){
 test('marbre entièrement visible avant le texte — '+mode,async({page})=>{
  await page.emulateMedia({reducedMotion:mode});await page.goto('/');
  const stage=page.locator('.sr-material-stage'),art=stage.locator('.sr-marble img');
  await art.scrollIntoViewIfNeeded();
  await expect.poll(()=>art.evaluate(e=>(e as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await expect.poll(()=>stage.evaluate(el=>{
   const title=el.querySelector('h2')!.getBoundingClientRect();
   const image=el.querySelector('.sr-marble')!.getBoundingClientRect();
   const frame=el.getBoundingClientRect();
   const copy=document.querySelector('.sr-interior-editorial')!.getBoundingClientRect();
   return image.top<title.bottom&&image.bottom<=frame.bottom+1&&image.bottom<copy.top;
  })).toBe(true);
 });
}


test('galerie intérieure : ouverture large, boucle infinie et curseur directionnel',async({page},info)=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
 const gallery=page.locator('.sr-carousel-interior .sr-gallery-window');
 const next=gallery.getByRole('button',{name:'Intérieur suivant'}),prev=gallery.getByRole('button',{name:'Intérieur précédent'});
 await gallery.scrollIntoViewIfNeeded();
 const split=()=>gallery.evaluate(el=>{
  const left=el.querySelector('[data-position="-1"]')!.getBoundingClientRect();
  const right=el.querySelector('[data-position="1"]')!.getBoundingClientRect();
  const frame=el.getBoundingClientRect();
  return (right.left-left.right)/frame.width;
 });
 const expectedGap=await page.evaluate(()=>matchMedia('(max-width:767px)').matches?.20:.49);
 expect(await split()).toBeCloseTo(expectedGap,2);
 await expect(gallery.locator('[data-position="0"]')).toHaveCount(0);
 if(info.project.name==='chromium'){
  const box=(await gallery.boundingBox())!;
  await page.mouse.move(box.x+box.width*.3,box.y+box.height*.5);
  await expect(gallery).toHaveAttribute('data-direction','prev');
  await expect(gallery.locator('.sr-follow-cursor')).toHaveCSS('opacity','1');
  await page.mouse.move(box.x+box.width*.7,box.y+box.height*.5);
  await expect(gallery).toHaveAttribute('data-direction','next');
  await page.mouse.click(box.x+box.width*.7,box.y+box.height*.5);
 }else await next.click();
 await expect(gallery).toHaveAttribute('data-interior-index','1');
 const center=gallery.locator('[data-position="0"]');
 await expect(center).toHaveCount(1);
 const centered=()=>center.evaluate(el=>{const card=el.getBoundingClientRect(),frame=el.parentElement!.getBoundingClientRect();return Math.abs(card.left+card.width/2-frame.left-frame.width/2)});
 await expect.poll(centered).toBeLessThan(2);
 await expect(page.locator('.sr-gallery-caption')).toContainText('02 / 04');
 for(const i of [2,3,4,5,6,7,8,9,10]){
  await next.click();await expect(gallery).toHaveAttribute('data-interior-index',String(i));
  await expect(center).toHaveCount(i%5===0?0:1);
  if(i%5===0){expect(await split()).toBeCloseTo(expectedGap,2);await expect(gallery).toHaveAttribute('data-interior-phase','opening')}
  else {await expect.poll(centered).toBeLessThan(2);await expect(center).toHaveAttribute('data-photo-index',String(i%5===4?0:i%5))}
  await expect(next).toBeEnabled();await expect(prev).toBeEnabled();
 }
 for(let i=9;i>=-6;i--){
  await prev.click();await expect(gallery).toHaveAttribute('data-interior-index',String(i));
  const phase=(i%5+5)%5;
  await expect(center).toHaveCount(phase===0?0:1);
  if(phase!==0)await expect(center).toHaveAttribute('data-photo-index',String(phase===4?0:phase));
  await expect(prev).toBeEnabled();
 }
 expect(await gallery.locator('.sr-slide').count()).toBeLessThanOrEqual(9);
});

test('marbre HD : résolution originale et parallaxe réversible',async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'});await page.goto('/');
 const root=page.locator('#art-de-vivre'),track=root.locator('.sr-material-track'),stage=track.locator('.sr-material-stage');
 await expect(root).toHaveClass(/sr-motion/);
 const img=stage.locator('.sr-marble img');await img.scrollIntoViewIfNeeded();
 await expect.poll(()=>img.evaluate(el=>(el as HTMLImageElement).naturalWidth)).toBeGreaterThanOrEqual(896);
 const seek=async(p:number)=>{
  await track.evaluate((el,p)=>scrollTo(0,el.getBoundingClientRect().top+scrollY-innerHeight+(el.getBoundingClientRect().height+innerHeight)*p),p);
  await expect.poll(()=>stage.evaluate(el=>Number(getComputedStyle(el).getPropertyValue('--sr-p'))),{timeout:15000}).toBeCloseTo(p,2);
 };
 const transforms=()=>stage.evaluate(el=>({
  artwork:new DOMMatrix(getComputedStyle(el.querySelector('.sr-marble')!).transform).m42,
  title:parseFloat(getComputedStyle(el.querySelector('h2')!).translate.split(' ')[1]||'0')
 }));
 await seek(.25);const first=await transforms();
 await seek(.75);const second=await transforms();
 expect(second.artwork).toBeGreaterThan(first.artwork);expect(second.title).toBeLessThan(first.title);
 await seek(.25);expect((await transforms()).artwork).toBeCloseTo(first.artwork,0);
 await page.emulateMedia({reducedMotion:'reduce'});
 await expect(stage.locator('.sr-marble')).toHaveCSS('transform','none');
 await expect(stage.locator('h2')).toHaveCSS('translate','none');
});

test('photographies : parallaxe indépendante, réversible et sans bords vides',async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'});await page.goto('/');
 await expect(page.locator('#art-de-vivre')).toHaveClass(/sr-motion/);
 for(const selector of ['.sr-architecture-image','.sr-atelier .sr-photo','.sr-life-large','.sr-carousel-interior .sr-gallery-window']){
  const frame=page.locator(selector);
  const image=frame.locator(selector.includes('gallery-window')?'[data-position="-1"] img':'img');
  const mask=image.locator('..');
  const seek=async(p:number)=>{
   await frame.evaluate((el,p)=>scrollTo({top:el.getBoundingClientRect().top+scrollY-innerHeight+(el.getBoundingClientRect().height+innerHeight)*p,behavior:'instant'}),p);
   await expect.poll(()=>frame.evaluate(el=>Number(getComputedStyle(el).getPropertyValue('--sr-photo-depth'))),{timeout:15000}).toBeCloseTo(p,2);
  };
  const read=()=>image.evaluate(el=>getComputedStyle(el).translate);
  await seek(.25);const first=await read();
  await seek(.75);expect(await read()).not.toBe(first);
  const covered=await mask.evaluate(el=>{const frame=el.getBoundingClientRect(),image=el.querySelector('img')!.getBoundingClientRect();return image.top<=frame.top+1&&image.bottom>=frame.bottom-1});
  expect(covered).toBe(true);
  await seek(.25);await expect.poll(read).toBe(first);
 }
 await page.emulateMedia({reducedMotion:'reduce'});
 await expect(page.locator('.sr-architecture-image img')).toHaveCSS('translate','none');
});


test('plan urbain : visuels chargés, bouton en angle et agrandissement réversible',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
 const section=page.getByRole('region',{name:'Plan d’ambiance'}),map=section.locator('.sr-map img'),tower=section.locator('.sr-map-towers img');
 await section.scrollIntoViewIfNeeded();
 await expect.poll(()=>map.evaluate(e=>(e as HTMLImageElement).naturalWidth)).toBe(1600);
 await expect.poll(()=>tower.evaluate(e=>(e as HTMLImageElement).naturalWidth)).toBe(159);
 const button=section.getByRole('button',{name:'Agrandir le plan'});
 const bounds=()=>section.evaluate(e=>{const b=e.getBoundingClientRect(),c=e.querySelector('button')!.getBoundingClientRect();return {height:b.height,right:b.right-c.right,bottom:b.bottom-c.bottom,width:b.width}});
 const initial=await bounds();expect(initial.right).toBeLessThan(initial.width*.1);expect(initial.bottom).toBeLessThan(60);
 await button.click();await expect(section).toHaveAttribute('data-expanded','true');
 await expect.poll(async()=>(await bounds()).height).toBeGreaterThan(initial.height);
 await section.getByRole('button',{name:'Réduire le plan'}).click();
 await expect(section).toHaveAttribute('data-expanded','false');
});


test('dégradés éditoriaux ciblés et commandes de scènes synchronisées',async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'});await page.goto('/');
 for(const selector of ['.prelude-manifesto','.sr-joy-title>span','.sr-soph-stage h2']){
  const elements=page.locator(selector);
  for(const node of await elements.all()){
   await expect(node).toHaveCSS('background-clip','text');
   await expect(node).toHaveCSS('background-image',/linear-gradient.*rgb\(255, 139, 155\).*rgb\(200, 16, 46\)/);
  }
 }
 await expect(page.locator('.sr-material-stage h2')).not.toHaveCSS('background-clip','text');
 const life=page.getByRole('region',{name:'Scènes de vie'}),next=life.getByRole('button',{name:'Scène suivante'}),prev=life.getByRole('button',{name:'Scène précédente'});
 await expect(prev).toBeDisabled();await expect(next.locator('svg')).toHaveCount(1);
 await next.click();
 await expect(life.locator('.sr-life-nav>span')).toHaveText('02 / 05');
 await expect(life.getByRole('heading',{name:'S’ouvrir à la culture'})).toBeVisible();
 await expect(life.locator('.sr-slide[data-position="0"]')).toHaveCSS('transition-duration','1.35s, 1.35s');
 await expect(life.locator('.sr-life-description')).toHaveCSS('animation-duration','1.35s');
 await expect.poll(()=>life.locator('.sr-life-description').evaluate(el=>getComputedStyle(el).opacity)).toBe('1');
 await prev.click();await expect(prev).toBeDisabled();
});
