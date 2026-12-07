import {test,expect} from '@playwright/test';
test.use({reducedMotion:'reduce'});
test('parcours cinématographique et navigation métier',async({page})=>{await page.goto('/');await expect(page.locator('.cinema-story [data-story-chapter]')).toHaveCount(12);await expect(page.locator('.cinema-story .story-service-list>a')).toHaveCount(6);await expect(page.locator('.story-land-list>a')).toHaveCount(3);await expect(page.locator('.selection-options>button')).toHaveCount(5);await expect(page.locator('img[src*="originals"]')).toHaveCount(0);await page.getByRole('link',{name:'Découvrir nos services'}).click();await expect(page).toHaveURL(/services$/)});
test('galerie des concepts et contrôles vidéo',async({page})=>{await page.goto('/');await expect(page.locator('.era-film video')).toHaveCount(2);await expect(page.locator('.era-film video').first()).not.toHaveAttribute('src',/.+/);const gallery=page.getByRole('region',{name:'Galerie des intérieurs'});await gallery.getByRole('button',{name:'Image suivante'}).click();await expect(gallery.getByText(/02 \/ 03/)).toBeVisible();await page.getByRole('link',{name:'Voir la galerie'}).click();await expect(page).toHaveURL(/galerie$/);await expect(page.locator('.gallery-grid button')).toHaveCount(7);await expect(page.locator('img[src*="originals"]')).toHaveCount(0)});

test('séquences vidéo locales disponibles sans requête externe',async({page,request})=>{
 await page.goto('/');
 for(const file of ['vie-preview.mp4','interieur-preview.mp4']){
  const response=await request.get('/videos/'+file,{headers:{Range:'bytes=0-1023'}});
  expect([200,206]).toContain(response.status());
  expect(response.headers()['content-type']).toContain('video/mp4');
 }
 const film=page.locator('.era-film').first();
 await film.scrollIntoViewIfNeeded();
 await film.getByRole('button',{name:'Lire la vidéo'}).click();
 const video=film.locator('video');
 await expect.poll(async()=>video.evaluate(v=>(v as HTMLVideoElement).readyState)).toBeGreaterThan(1);
 await expect(video).toHaveAttribute('src',/^\/videos\//);
 await expect.poll(async()=>video.evaluate(v=>(v as HTMLVideoElement).paused)).toBe(false);
 await film.getByRole('button',{name:'Mettre la vidéo en pause'}).click();
 await expect.poll(async()=>video.evaluate(v=>(v as HTMLVideoElement).paused)).toBe(true);
});

test('sélection immobilière réelle et carousel de quatre scènes',async({page})=>{await page.goto('/');const selection=page.getByRole('region',{name:'Sélection immobilière'});await selection.getByRole('button',{name:'Par critères'}).click();await selection.getByLabel('Type de bien').selectOption('land');await selection.getByLabel('Superficie minimale du terrain').selectOption('5000');await expect(selection.locator('.selection-options>button')).toHaveCount(1);await expect(selection.getByRole('heading',{name:'Ngali II'})).toBeVisible();await selection.getByRole('link',{name:'Découvrir le bien'}).click();await expect(page).toHaveURL(/terrains\/ngali-ii$/);await page.goto('/');const carousel=page.getByRole('region',{name:'Scènes de vie'});await carousel.getByRole('button',{name:'Scène suivante'}).click();await expect(carousel.getByRole('heading',{name:'Bouger'})).toBeVisible();await expect(carousel.getByText('02 / 04')).toBeVisible();await carousel.getByRole('button',{name:'Scène précédente'}).click();await expect(carousel.getByRole('heading',{name:'Se retrouver'})).toBeVisible()});

test('palette sans héritage de fonds noirs',async({page})=>{await page.goto('/');for(const name of ['cinema-intro','cinema-land','cinema-industry','cinema-finale'])await expect(page.locator('.'+name)).toHaveCSS('background-color','rgb(5, 25, 54)');await expect(page.locator('.story-expertise')).toHaveCSS('background-color','rgb(248, 240, 232)');await expect(page.locator('.story-expertise .story-service-list>a').first()).toHaveCSS('color','rgb(5, 25, 54)')});

test('ornements de secours et carrousel fini en mouvement réduit',async({page})=>{await page.goto('/');await expect(page.locator('.deco-ornament')).toHaveCount(3);await expect(page.locator('.deco-webgl')).toHaveCount(0);const c=page.getByRole('region',{name:'Scènes de vie'});await expect(c.getByRole('button',{name:'Scène précédente'})).toBeDisabled();for(let i=0;i<3;i++)await c.getByRole('button',{name:'Scène suivante'}).click();await expect(c.getByRole('button',{name:'Scène suivante'})).toBeDisabled();await expect(c.getByText('04 / 04')).toBeVisible();await expect(page.locator('.cinema-architecture-film video')).toHaveCount(1)});

test('la tour garde son illustration sans WebGL ou en mouvement réduit',async({page})=>{await page.goto('/');const tower=page.locator('.cinema-tower-image');await expect(tower.locator('.tower-perspective')).toHaveAttribute('data-mode','poster');await expect(tower.locator('img')).toBeVisible();await expect(tower.locator('canvas')).toHaveCount(0)});

test('galerie intérieure : navigation directe et retour circulaire',async({page})=>{await page.goto('/');const gallery=page.getByRole('region',{name:'Galerie des intérieurs'});await gallery.getByRole('button',{name:'03 — Afficher : Entrée et détail architectural'}).click();await expect(gallery.getByText(/03 \/ 03 —/)).toBeVisible();await expect(gallery.getByRole('button',{name:'03 — Afficher : Entrée et détail architectural'})).toHaveAttribute('aria-pressed','true');await gallery.getByRole('button',{name:'Image suivante'}).click();await expect(gallery.getByText(/01 \/ 03 —/)).toBeVisible();await gallery.getByRole('button',{name:'Image précédente'}).click();await expect(gallery.getByText(/03 \/ 03 —/)).toBeVisible()});

test('chapitres éditoriaux : accès direct aux offres et image intérieure',async({page})=>{await page.goto('/');await expect(page.locator('.cinema-prologue-stage')).toHaveCount(1);await expect(page.locator('.cinema-interior-window img')).toHaveCount(1);await expect(page.locator('.cinema-interior-window-copy')).toBeVisible();await page.getByRole('link',{name:'Explorer les offres'}).click();await expect(page).toHaveURL(/#selection-biens$/);await expect(page.getByRole('region',{name:'Sélection immobilière'})).toBeVisible();await expect(page.locator('.cinema-prologue-stage')).toHaveCSS('position','relative')});
