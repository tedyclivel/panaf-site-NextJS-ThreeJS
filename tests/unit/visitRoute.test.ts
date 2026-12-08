import {describe,it,expect} from 'vitest';
import {chapterAt,photoLayers,viewAngles,routePoints,canWalk,freeSpawns} from '@/features/visit/route';
describe('visite conceptuelle',()=>{
 it('ordonne les sept étapes',()=>expect([0,.2,.43,.58,.7,.85,1].map(chapterAt)).toEqual([0,1,2,3,4,5,6]));
 it('fond les images sans dépendance temporelle',()=>{expect(photoLayers(0).interior).toBe(1);expect(photoLayers(.22).kitchen).toBe(1);expect(photoLayers(.45).bedroom).toBe(1);expect(photoLayers(.60).lounge).toBe(1);expect(photoLayers(.90).facade).toBe(1);expect(photoLayers(1).exterior).toBe(1);expect(photoLayers(.73).interior).toBe(0)});
 it('reste à hauteur humaine et franchit la fenêtre',()=>{expect(routePoints.every(p=>p[1]===1.65)).toBe(true);expect(routePoints[11]).toEqual([1.8,1.65,-4.55]);expect(viewAngles(1).yaw).toBeCloseTo(-Math.PI)});
 it('respecte les ouvertures et obstacles en mode libre',()=>{expect(freeSpawns.every(p=>canWalk(p[0],p[2]))).toBe(true);expect(canWalk(3.65,2.7)).toBe(true);expect(canWalk(3.65,0)).toBe(false);expect(canWalk(1.8,-4.55)).toBe(true);expect(canWalk(7.1,2.7)).toBe(false);expect(canWalk(99,0)).toBe(false)});
});
