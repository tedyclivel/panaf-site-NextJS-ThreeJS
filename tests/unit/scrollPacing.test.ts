import {describe,it,expect} from 'vitest';
import {scrollPacing,scrollVariables} from '@/lib/scrollPacing';
describe('native application scroll pacing',()=>{
 it('keeps CSS distances synchronized with the central configuration',()=>{
 expect(scrollVariables['--app-opening-desktop']).toBe(scrollPacing.openingDesktop*100+'svh');
 expect(scrollVariables['--app-opening-mobile']).toBe(scrollPacing.openingMobile*100+'svh');
 expect(scrollVariables['--app-blueprint-travel']).toBe(scrollPacing.blueprint*100+'svh');
 });
});
