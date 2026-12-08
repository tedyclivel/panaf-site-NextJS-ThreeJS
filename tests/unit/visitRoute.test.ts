import {describe,it,expect} from 'vitest';
import {chapterAt,photoLayers,guidedPose,canWalk,freeSpawns,chapters} from '@/features/visit/route';
describe('visite résidentielle',()=>{
 it('présente sept pièces et trois étapes extérieures',()=>{expect(chapters).toHaveLength(10);expect(chapters.map(c=>chapterAt(c.start))).toEqual([0,1,2,3,4,5,6,7,8,9])});
 it('préserve les références à chaque halte',()=>{expect(photoLayers(0).interior).toBe(1);expect(photoLayers(.155).kitchen).toBe(1);expect(photoLayers(.365).bathroom).toBe(1);expect(photoLayers(.47).bedroom2).toBe(1);expect(photoLayers(.575).bathroom2).toBe(1);expect(photoLayers(1).exterior).toBe(1)});
 it('respecte la circulation et les murs à chaque point du trajet',()=>{expect(freeSpawns.every(p=>canWalk(p[0],p[2]))).toBe(true);for(let i=0;i<=1000;i++){const p=guidedPose(i/1000);expect(canWalk(p.x,p.z)).toBe(true)}expect(guidedPose(1).yaw).toBeCloseTo(-Math.PI);expect(canWalk(.95,4.55)).toBe(false)});
});
