import {test,expect} from '@playwright/test';import AxeBuilder from '@axe-core/playwright';
test('écran d’ouverture et transition vers le plan',async({page})=>{await page.emulateMedia({reducedMotion:'no-preference'});await page.goto('/');const intro=page.locator('.launch-intro');await expect(intro).toHaveClass(/is-launch-story/);await expect(page.getByText('BÂTIR',{exact:true})).toBeVisible();const top=await page.locator('#construction-start').evaluate(el=>el.getBoundingClientRect().top+scrollY);await page.evaluate(y=>scrollTo(0,y*.5),top);await expect.poll(async()=>Number(await intro.getAttribute('data-launch-progress'))).toBeGreaterThan(.3);await page.evaluate(y=>scrollTo(0,y),top);await expect.poll(async()=>Number(await intro.getAttribute('data-launch-progress'))).toBeGreaterThan(.94);await expect(page.locator('.blueprint-sticky')).toBeInViewport()});
test('menu plein écran, navigation et fermeture clavier',async({page})=>{await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');const trigger=page.getByRole('button',{name:'Menu',exact:true});await trigger.click();const dialog=page.getByRole('dialog',{name:'Menu PANAF'});await expect(dialog).toBeVisible();await expect(trigger).toHaveAttribute('aria-expanded','true');const report=await new AxeBuilder({page}).include('#panaf-menu').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();expect(report.violations.filter(v=>v.impact==='critical'||v.impact==='serious').map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))).toEqual([]);await page.keyboard.press('Escape');await expect(dialog).not.toBeVisible();await expect(trigger).toBeFocused();await trigger.click();await dialog.getByRole('link',{name:'Groupe Panafricain — Accueil',exact:true}).click();await expect(page).toHaveURL(/\/$/);await expect(dialog).not.toBeVisible()});

test('proportions desktop et continuité de la barre de navigation',async({page})=>{await page.setViewportSize({width:1920,height:944});await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');const header=page.locator('.panaf-header'),intro=page.locator('.launch-sticky');const h=await header.boundingBox(),s=await intro.boundingBox();expect(h).not.toBeNull();expect(s).not.toBeNull();expect(h!.height).toBeCloseTo(120,0);expect(Math.abs(s!.y)).toBeLessThan(2);expect(Math.abs(s!.height-944)).toBeLessThan(2);await expect(header.getByRole('button',{name:'Menu',exact:true})).toHaveCSS('background-image',/linear-gradient/);await header.getByRole('button',{name:'Menu',exact:true}).click();await expect(page.locator('.era-menu-disc.primary')).toHaveCSS('background-color','rgb(200, 16, 46)');await expect(page.locator('.ribbon-core')).toBeVisible()});

test('course de révélation prolongée',async({page})=>{await page.emulateMedia({reducedMotion:'no-preference'});await page.goto('/');const intro=page.locator('.launch-intro');await expect(intro).toHaveClass(/is-launch-story/);const distance=await intro.evaluate(el=>{const sticky=el.querySelector('.launch-sticky')!;return (el.getBoundingClientRect().height-sticky.getBoundingClientRect().height)/innerHeight});const expected=await page.evaluate(()=>matchMedia('(max-width:600px)').matches?2.9:3.4);expect(distance).toBeCloseTo(expected,1);await page.evaluate(()=>scrollTo(0,innerHeight*.25));await expect.poll(async()=>Number(await intro.getAttribute('data-launch-progress'))).toBeGreaterThan(.06);await expect.poll(async()=>Number(await intro.getAttribute('data-launch-progress'))).toBeLessThan(.10)});

test('aucun écran vide pendant le fondu de l’ouverture',async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'});await page.goto('/');
 const intro=page.locator('.launch-intro'),hero=page.locator('.blueprint-sticky');
 await expect(intro).toHaveClass(/is-launch-story/);
 const travel=await intro.evaluate(el=>el.getBoundingClientRect().height-el.querySelector('.launch-sticky')!.getBoundingClientRect().height);
 for(const p of [.25,.5,.75,.95,1]){
  await page.evaluate(y=>scrollTo(0,y),travel*p);
  await expect.poll(async()=>Number(await intro.getAttribute('data-launch-progress')),{timeout:10000}).toBeCloseTo(p,1);
  const b=await hero.boundingBox(),h=await page.locator('.site-header').boundingBox();
  expect(b).not.toBeNull();expect(h).not.toBeNull();expect(Math.abs(b!.y)).toBeLessThan(3);expect(Math.abs(b!.height-(page.viewportSize()?.height||0))).toBeLessThan(3);
  await expect(hero.getByRole('heading',{level:1})).toBeVisible();
 }
});

test('boutons plats : illustration fournie et halo extérieur sans changement de surface',async({page},info)=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
 const cta=page.locator('.launch-project');await expect(cta.locator('img')).toHaveAttribute('src','/images/launch-building.webp');
 await expect(cta).toHaveCSS('box-shadow','none');const fill=await cta.evaluate(el=>getComputedStyle(el).backgroundImage);
 const size=await cta.boundingBox();expect(size!.width/size!.height).toBeGreaterThan(3.3);
 if(info.project.name==='chromium'){await cta.hover();await expect(cta).not.toHaveCSS('box-shadow','none');await expect(cta).toHaveCSS('background-image',fill)}
 await expect(page.locator('.era-menu-trigger')).toHaveCSS('min-height','44px');
});

test('navbar tiroir : retrait en descendant, retour en remontant sans changement de hauteur',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
 const header=page.locator('.site-header.panaf-header');
 await expect(header).toHaveAttribute('data-drawer','visible');
 const height=(await header.boundingBox())!.height;
 await page.evaluate(()=>scrollTo(0,180));
 await expect(header).toHaveAttribute('data-drawer','hidden');
 await expect.poll(()=>header.evaluate(el=>el.getBoundingClientRect().bottom)).toBeLessThanOrEqual(0);
 expect((await header.boundingBox())!.height).toBeCloseTo(height,1);
 await page.evaluate(()=>scrollTo(0,130));
 await expect(header).toHaveAttribute('data-drawer','visible');
 await expect.poll(()=>header.evaluate(el=>el.getBoundingClientRect().top)).toBeCloseTo(0,1);
 await page.getByRole('button',{name:'Menu',exact:true}).click();
 await expect(page.getByRole('dialog',{name:'Menu PANAF'})).toBeVisible();
 await expect(header).toHaveAttribute('data-drawer','visible');
 await page.keyboard.press('Escape');
 await page.evaluate(()=>scrollTo(0,0));
 await expect(header).toHaveAttribute('data-drawer','visible');
});

test('scroll natif : aucune file d’attente et progression synchronisée',async({page},info)=>{
 test.skip(info.project.name!=='chromium','Molette desktop');
 await page.emulateMedia({reducedMotion:'no-preference'});await page.goto('/');
 await expect(page.locator('html')).toHaveAttribute('data-scroll-engine','native');
 const intro=page.locator('.launch-intro');await expect(intro).toHaveClass(/is-launch-story/);
 await page.mouse.move(500,350);await page.mouse.wheel(0,600);
 await expect.poll(()=>page.evaluate(()=>scrollY)).toBeGreaterThanOrEqual(590);
 const read=()=>intro.evaluate(el=>({progress:Number((el as HTMLElement).dataset.launchProgress),target:Number((el as HTMLElement).dataset.launchTarget)}));
 await expect.poll(async()=>{const s=await read();return Math.abs(s.progress-s.target)}).toBeLessThan(.002);
 const y=await page.evaluate(()=>scrollY);
 await page.waitForTimeout(250);
 expect(await page.evaluate(()=>scrollY)).toBe(y);
 await page.mouse.wheel(0,-600);
 await expect.poll(()=>page.evaluate(()=>scrollY)).toBeLessThan(10);
 await expect.poll(async()=>{const s=await read();return Math.abs(s.progress-s.target)}).toBeLessThan(.002);
});

test('palette de référence et absence de bande réservée au header',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
 await expect(page.locator('.launch-sticky')).toHaveCSS('background-color','rgb(5, 25, 54)');
 await expect(page.locator('.panaf-header')).toHaveCSS('position','fixed');
 await expect(page.locator('.launch-project')).toHaveCSS('background-image','linear-gradient(90deg, rgb(200, 16, 46), rgb(163, 13, 37))');
 await page.locator('.blueprint-sticky').scrollIntoViewIfNeeded();
 await expect.poll(()=>page.locator('.blueprint-sticky').evaluate(el=>Math.abs(el.getBoundingClientRect().height-innerHeight))).toBeLessThan(3);
});
test('menu : intitulés exacts de la capture et actions fonctionnelles',async({page})=>{
 test.setTimeout(90000);
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const width of [1744,390]){
  await page.setViewportSize({width,height:864});await page.goto('/');
  await page.getByRole('button',{name:'Menu',exact:true}).click();
  const dialog=page.getByRole('dialog',{name:'Menu PANAF'});
  const main=dialog.getByRole('navigation',{name:'Navigation principale'});
  const secondary=dialog.getByRole('navigation',{name:'Informations complémentaires'});
  await expect(main.locator(':scope > a, :scope > button')).toHaveText(['Accueil','À propos','Services','Projets','Terrains','Galerie','Contact']);
  await expect(secondary.locator(':scope > a, :scope > button')).toHaveText(['Architecture','Profilage de tôles','Fabrication de parpaings','Mentions légales']);
  await expect(dialog.locator('.era-menu-actions a')).toHaveText([/Découvrir\s*les terrains/,/Demander\s*un devis/]);
  expect(await dialog.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBeTruthy();
  const missing=await dialog.locator('a[href^="/#"]').evaluateAll(links=>links.map(link=>link.getAttribute('href')!.slice(2)).filter(id=>!document.getElementById(id)));
  expect(missing).toEqual([]);
  await main.getByRole('button',{name:'Services',exact:true}).click();
  await expect(dialog.locator('.era-land-grid article')).toHaveCount(6);
  await dialog.getByRole('button',{name:'Retour au menu'}).click();
  await secondary.getByRole('button',{name:'Profilage de tôles',exact:true}).click();
  await expect(dialog.getByRole('heading',{name:'Profilage de tôles',exact:true})).toBeVisible();
  await dialog.getByRole('button',{name:'Retour au menu'}).click();
  await dialog.locator('.era-menu-disc.primary').click();
  await expect(page).toHaveURL(/\/terrains$/);
  await expect(page.locator('.land-index-row:not(.land-index-labels)')).toHaveCount(3);
  await page.getByRole('button',{name:'Menu',exact:true}).click();
  await dialog.getByRole('link',{name:'Demander un devis'}).click();
  await expect(page).toHaveURL(/\/contact\?objet=/);
  await expect(page.locator('input[name="subject"]')).toHaveValue('Demande de devis');
  await page.getByRole('button',{name:'Menu',exact:true}).click();
  await main.getByRole('link',{name:'Projets',exact:true}).click();
  await expect(dialog).not.toBeVisible();
  await expect(page).toHaveURL(/#portfolio-architecture$/,{timeout:15000});
  await expect(page.locator('#portfolio-architecture')).toHaveAttribute('aria-pressed','true');
 }
});


test('logo PANAF : navigation complète et retour au début de l’accueil',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/');
 for(const insideMenu of [false,true]){
  await page.evaluate(()=>{document.documentElement.dataset.reloadProbe='old';window.history.replaceState(window.history.state,'','/#architecture')});
  if(insideMenu)await page.getByRole('button',{name:'Menu',exact:true}).click();
  const logo=(insideMenu?page.getByRole('dialog',{name:'Menu PANAF'}):page.locator('.panaf-header')).getByRole('link',{name:'Groupe Panafricain — Accueil',exact:true});
  await Promise.all([page.waitForEvent('domcontentloaded'),logo.click()]);
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator('html')).not.toHaveAttribute('data-reload-probe','old');
  await expect.poll(()=>page.evaluate(()=>scrollY)).toBeLessThan(5);
 }
 await page.goto('/contact');
 await page.locator('.panaf-header').getByRole('link',{name:'Groupe Panafricain — Accueil',exact:true}).click();
 await expect(page).toHaveURL(/\/$/);
});
