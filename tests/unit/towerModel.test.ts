import {describe,it,expect} from 'vitest';
import {towerParts,towerCameraPose,TOWER_HEIGHT} from '@/features/story/towerModel';
describe('concept architectural post-hero',()=>{
 it('contains original positive geometry and no invalid coordinates',()=>{const parts=Object.values(towerParts).flat();expect(parts.length).toBeGreaterThan(500);expect(TOWER_HEIGHT).toBeGreaterThan(10);for(const part of parts){expect(part.position.every(Number.isFinite)).toBe(true);expect(part.size.every(v=>Number.isFinite(v)&&v>0)).toBe(true)}});
 it('moves in actual perspective and clamps reverse progress',()=>{const first=towerCameraPose(0,1),last=towerCameraPose(1,1);expect(first.angle).toBeGreaterThan(last.angle);expect(first.position).not.toEqual(last.position);expect(towerCameraPose(-2,1)).toEqual(first);expect(towerCameraPose(2,1)).toEqual(last);expect(towerCameraPose(0,1).position).toEqual(first.position)});
 it('increases camera distance in a very narrow frame',()=>{const wide=towerCameraPose(.5,1.5),narrow=towerCameraPose(.5,.35);expect(Math.hypot(narrow.position[0],narrow.position[2])).toBeGreaterThan(Math.hypot(wide.position[0],wide.position[2]))});
});
