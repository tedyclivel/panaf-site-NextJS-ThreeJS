import {describe,it,expect} from 'vitest';
import {advanceScroll,scrollPacing,wheelPixels} from '@/lib/scrollPacing';
describe('application scroll pacing',()=>{
 it('normalizes pixel, line and page wheel deltas',()=>{expect(wheelPixels(100,0,800)).toBe(100);expect(wheelPixels(3,1,800)).toBe(48);expect(wheelPixels(1,2,800)).toBe(800)});
 it('caps speed in both directions at normal frame rates',()=>{const max=scrollPacing.maxPixelsPerSecond/60;expect(advanceScroll(0,1000,1/60)).toBeLessThanOrEqual(max);expect(1000-advanceScroll(1000,0,1/60)).toBeLessThanOrEqual(max+.001)});
 it('converges and never crosses the target',()=>{let y=0;for(let i=0;i<300;i++)y=advanceScroll(y,270,1/60);expect(y).toBe(270);expect(advanceScroll(270,270,1/60)).toBe(270)});
});
