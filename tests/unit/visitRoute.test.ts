import {describe,it,expect} from 'vitest';
import {chapterAt,photoLayers,viewAngles,routePoints} from '@/features/visit/route';
describe('visite conceptuelle',()=>{
 it('ordonne les cinq étapes',()=>expect([0,.3,.55,.8,1].map(chapterAt)).toEqual([0,1,2,3,4]));
 it('fond les images sans dépendance temporelle',()=>{expect(photoLayers(0)).toEqual({interior:1,facade:0,exterior:0});expect(photoLayers(.45)).toEqual({interior:0,facade:0,exterior:0});expect(photoLayers(.81).facade).toBeGreaterThan(.9);expect(photoLayers(1).exterior).toBe(1);expect(photoLayers(0).interior).toBe(1)});
 it('reste à hauteur humaine et franchit la fenêtre',()=>{expect(routePoints.every(p=>p[1]===1.65)).toBe(true);expect(routePoints[4]).toEqual([1.8,1.65,-4.55]);expect(viewAngles(1).yaw).toBeCloseTo(-Math.PI);expect(viewAngles(.57).yaw).toBe(0)});
});
