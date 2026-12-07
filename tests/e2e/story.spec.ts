import {test,expect} from '@playwright/test';
test.use({reducedMotion:'reduce'});
test('parcours cinématographique et navigation métier',async({page})=>{await page.goto('/');await expect(page.locator('.cinema-story [data-story-chapter]')).toHaveCount(12);await expect(page.locator('.cinema-story .story-service-list>a')).toHaveCount(6);await expect(page.locator('.story-land-list>a')).toHaveCount(3);await expect(page.locator('.cinema-project-panel .story-project')).toHaveCount(2);await expect(page.locator('img[src*="originals"]')).toHaveCount(0);await page.getByRole('link',{name:'Découvrir nos services'}).click();await expect(page).toHaveURL(/services$/)});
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
