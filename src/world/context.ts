// 模拟上下文：世界数据 + 区域/锚点/航点 + 种子 RNG。
import { createEcs, type Ecs } from '../core/ecs';
import { Rng } from '../core/rng';
import type { WorldData } from '../core/types';
import { Anchors } from './anchors';
import { Waypoints } from './waypoints';
import { Zones } from './zones';

export interface SimContext extends Ecs {
  data: WorldData;
  zones: Zones;
  anchors: Anchors;
  waypoints: Waypoints;
  rng: Rng;
}

export function createContext(data: WorldData, seed: number): SimContext {
  return {
    ...createEcs(),
    data,
    zones: new Zones(data.zones),
    anchors: new Anchors(data.anchors),
    waypoints: new Waypoints(data),
    rng: new Rng(seed),
  };
}
