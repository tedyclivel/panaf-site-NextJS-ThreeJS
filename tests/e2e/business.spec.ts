import {test,expect} from '@playwright/test';

test('catalogue foncier, contact prérempli et formulaire sans envoi réel',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const width of [1440,390]){
  await page.setViewportSize({width,height:850});
  await page.goto('/terrains');
  await expect(page.getByRole('heading',{name:'Nos terrains.'})).toBeVisible();
  await expect(page.locator('.land-index-row:not(.land-index-labels)')).toHaveCount(3);
  await expect(page.locator('.land-note')).toContainText('à confirmer');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
  await page.locator('.land-index-row').filter({hasText:'Nkozoa'}).getByRole('link',{name:'Se renseigner'}).click();
  await expect(page).toHaveURL(/\/contact\?objet=/);
  const form=page.locator('.contact-form');
  await expect(form.locator('input[name=subject]')).toHaveValue('Terrain — Nkozoa');
  await page.route('**/api/contact',route=>route.fulfill({status:503,json:{error:'Formulaire temporairement indisponible.'}}));
  await form.locator('input[name=name]').fill('Test local');
  await form.locator('input[name=phone]').fill('600000000');
  await form.locator('textarea[name=message]').fill('Message de test automatisé, sans envoi.');
  await form.locator('input[name=consent]').check();
  await form.getByRole('button',{name:'Envoyer ma demande'}).click();
  await expect(form.getByRole('alert')).toContainText('temporairement indisponible');
  await page.unroute('**/api/contact');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
  const footer=page.locator('.panaf-footer');
  await expect(footer).toHaveCount(1);
  await expect(footer.getByRole('link',{name:'Demander un rappel'})).toHaveAttribute('href','/contact?objet=Demande%20de%20rappel');
  expect(await footer.locator('.panaf-footer-disc').evaluate(el=>{const b=el.getBoundingClientRect();return Math.abs(b.width-b.height)<2})).toBeTruthy();
 }
});
test('footer sur accueil et accès au chantier',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
 const footer=page.locator('.panaf-footer');await expect(footer).toHaveCount(1);
 await expect(footer.getByRole('link',{name:'Suivi des chantiers'})).toHaveAttribute('href','/#portfolio-chantiers');
 await expect(footer.getByRole('link',{name:'Retour en haut de page'})).toHaveAttribute('href','#contenu');
 await expect(footer.locator('a[href^="tel:"]')).toHaveCount(2);
});
