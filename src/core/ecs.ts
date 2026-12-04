// ECS 世界与模拟组件。渲染层按角色 ID 保存对应视图。
import { World, type Query, type With } from 'miniplex';
import type {
  ActivityKind,
  BrainState,
  Dir,
  FlickerKind,
  PaletteSlots,
  PoseId,
  SmoothPath,
  Vec2,
  ZoneId,
} from './types';

export interface Transform {
  pos: Vec2;
  prevPos: Vec2;
  facing: Dir;
}
export interface RigAngles {
  legL: number;
  legR: number;
  armL: number;
  armR: number;
  head: number;
}
export const zeroAngles = (): RigAngles => ({ legL: 0, legR: 0, armL: 0, armR: 0, head: 0 });

export interface Brain {
  state: BrainState;
  zone?: ZoneId;
  anchorId?: string;
  activity?: ActivityKind;
  dwellUntil: number;
  yieldUntil: number;
}
export interface Loco {
  path?: SmoothPath;
  dist: number;
  speed: number;
  prevSpeed: number;
  targetSpeed: number;
  gaitPhase: number;
}
export interface Rig {
  angles: RigAngles;
  prevAngles: RigAngles;
  angVel: RigAngles;
  pose: PoseId;
  bob: number;
  prevBob: number;
  blink: number;
  nextBlink: number;
}
export interface LightComp {
  color: string;
  radius: number;
  intensity: number;
  baseIntensity: number;
  flicker: FlickerKind;
  phase: number;
}

export interface Entity {
  id: string;
  transform: Transform;
  defId?: string;
  brain?: Brain;
  loco?: Loco;
  rig?: Rig;
  palette?: PaletteSlots;
  light?: LightComp;
}

export interface Ecs {
  world: World<Entity>;
  actors: Query<With<Entity, 'brain' | 'loco' | 'rig'>>;
  lights: Query<With<Entity, 'light'>>;
}

export function createEcs(): Ecs {
  const world = new World<Entity>();
  return { world, actors: world.with('brain', 'loco', 'rig'), lights: world.with('light') };
}

export const mkTransform = (pos: Vec2, facing: Dir = 'down'): Transform => ({
  pos: { ...pos },
  prevPos: { ...pos },
  facing,
});
