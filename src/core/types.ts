// 共享模拟类型与数据形状，不依赖渲染器或 DOM。
export type Vec2 = { x: number; y: number };
export type Rect = { x: number; y: number; w: number; h: number };
export type Dir = 'down' | 'up' | 'left' | 'right';

export type ZoneId = 'poker-table' | 'bar' | 'board' | 'entry' | 'lounge' | 'cashier';
export type BrainState = 'idle' | 'choose' | 'walk' | 'activity';
export type ActivityKind = 'sit-at-table' | 'deal-at-table' | 'stand-at-bar' | 'read-board' | 'lounge' | 'cashier';
export type PoseId =
  | 'stand'
  | 'sit'
  | 'read'
  | 'bar-stand'
  | 'deal'
  | 'reveal'
  | 'wave'
  | 'hold-cards'
  | 'hold-cup';

export type FlickerKind = 'none' | 'neon' | 'candle';

// —— 数据定义（来自 data/*.json 与 club.ldtk）——
export interface PaletteSlots {
  torso: string;
  legs: string;
  hair: string;
  accessory: string;
}
export interface CharacterDef {
  id: string;
  name: string;
  role: string;
  palette: PaletteSlots;
  hairStyle: string;
  weights: Partial<Record<ZoneId, number>>;
  speed: number;
  pose: PoseId;
  dwell: Partial<Record<ActivityKind | 'idle', [number, number]>>;
}
export interface ZoneDef {
  id: ZoneId;
  name: string;
  rect: Rect;
}
export interface AnchorDef {
  id: string;
  zone: ZoneId;
  pos: Vec2;
  capacity: number;
  facing: Dir;
  activity: ActivityKind;
  edges: string[];
}
export interface WaypointDef {
  id: string;
  pos: Vec2;
  edges: string[];
}
export interface LightDef {
  id: string;
  pos: Vec2;
  color: string;
  radius: number;
  intensity: number;
  flicker: FlickerKind;
}
export interface ObstacleDef {
  id: string;
  rect: Rect;
}
export interface WorldData {
  zones: ZoneDef[];
  anchors: AnchorDef[];
  waypoints: WaypointDef[];
  lights: LightDef[];
  obstacles: ObstacleDef[];
}

// —— 路径 ——
export interface SmoothPath {
  /** 弧长参数化采样点（等距），含朝向切线 */
  samples: { pos: Vec2; tangent: Vec2; dist: number }[];
  length: number;
}

// —— 牌局 ——
export type Suit = 's' | 'h' | 'd' | 'c';
export interface Card {
  rank: number; // 2..14 (A=14)
  suit: Suit;
}
export type Street = 'idle' | 'deal' | 'preflop' | 'flop' | 'turn' | 'river' | 'showdown' | 'collect';

// —— 调参 ——
export interface Tuning {
  simHz: number;
  maxFrameTime: number;
  world: { w: number; h: number };
  render: { scale: number };
  movement: {
    accel: number;
    cornerRadius: number;
    decelDist: number;
    yieldDist: number;
    yieldTime: [number, number];
    facingHysteresisDeg: number;
  };
  gait: { strideLen: number; legAmpDeg: number; armAmpDeg: number; bobPx: number; angleStepDeg: number };
  pose: { springTime: number };
  idle: { headSwivelDeg: number; armSwayDeg: number; blinkInterval: [number, number] };
  dwell: { idle: [number, number] };
  poker: { roundSeconds: [number, number]; flipMs: number; chipCascadeMs: number };
  lighting: { ambient: string; bloomThreshold: number; bloomStrength: number };
  particles: { dustCount: number };
  seed: number;
}
