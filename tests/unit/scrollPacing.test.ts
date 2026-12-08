import {describe,it,expect} from 'vitest';
import {scrollPacing,scrollVariables} from '@/lib/scrollPacing';
describe('native application scroll pacing',()=>{
 it('keeps CSS distances synchronized with the central configuration',()=>{
 expect(scrollVariables['--app-opening-desktop']).toBe(scrollPacing.openingDesktop*100+'svh');
 expect(scrollVariables['--app-opening-mobile']).toBe(scrollPacing.openingMobile*100+'svh');
 expect(scrollVariables['--app-blueprint-travel']).toBe(scrollPacing.blueprint*100+'svh');
 expect(scrollVariables['--app-prelude-desktop']).toBe(scrollPacing.preludeDesktop*100+'svh');
 expect(scrollVariables['--app-prelude-mobile']).toBe(scrollPacing.preludeMobile*100+'svh');
 expect(scrollVariables['--app-reveal-desktop']).toBe(scrollPacing.revealDesktop*100+'svh');
 expect(scrollVariables['--app-reveal-mobile']).toBe(scrollPacing.revealMobile*100+'svh');
 expect(scrollVariables['--app-outro-desktop']).toBe(scrollPacing.outroDesktop*100+'svh');
 expect(scrollVariables['--app-outro-mobile']).toBe(scrollPacing.outroMobile*100+'svh');
 expect(scrollVariables['--app-visit-travel']).toBe(scrollPacing.visitDesktop*100+'svh');
 expect(scrollVariables['--app-visit-mobile']).toBe(scrollPacing.visitMobile*100+'svh');
 });
});
