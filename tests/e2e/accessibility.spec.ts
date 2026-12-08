import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
test.use({reducedMotion:'reduce'});
for(const route of ['/','/introuvable-test']){
 test('accessibilité '+route,async({page})=>{await page.goto(route);const results=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();expect(results.violations.filter(v=>v.impact==='critical'||v.impact==='serious').map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))).toEqual([])});
}
test('menu mobile et absence de débordement',async({page})=>{await page.setViewportSize({width:375,height:812});await page.goto('/');await page.getByRole('button',{name:'Menu',exact:true}).click();const nav=page.getByRole('navigation',{name:'Navigation principale'});await expect(nav).toBeVisible();await expect(nav.locator(':scope > a, :scope > button')).toHaveCount(7);await page.getByRole('dialog',{name:'Menu PANAF'}).getByRole('link',{name:'Groupe Panafricain — Accueil',exact:true}).click();await expect(page).toHaveURL(/\/$/);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true)});
