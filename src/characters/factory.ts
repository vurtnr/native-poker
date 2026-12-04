// 错开活动角色的起点和节奏，荷官从固定站位开始。
import { characters } from '../core/config';
import { mkTransform, zeroAngles } from '../core/ecs';
import type { SimContext } from '../world/context';

export function spawnActors(ctx: SimContext): void {
  const startingAnchors: Record<string, string> = {
    chen: 'seat0', bartender: 'bartender', zhou: 'seat5', le: 'entry', host: 'seat1', dealer: 'dealer',
  };
  characters.forEach((def, i) => {
    const anchor = ctx.anchors.get(startingAnchors[def.id])!;
    ctx.anchors.reserve(anchor.id, def.id);
    ctx.world.add({
      id: def.id,
      defId: def.id,
      transform: mkTransform(anchor.pos, anchor.facing),
      brain: {
        state: anchor.zone === 'entry' ? 'idle' : 'activity',
        anchorId: anchor.id, zone: anchor.zone, activity: anchor.activity,
        dwellUntil: 3.8 + i * 0.9, yieldUntil: 0,
      },
      loco: { dist: 0, speed: 0, prevSpeed: 0, targetSpeed: def.speed, gaitPhase: 0 },
      rig: {
        angles: zeroAngles(),
        prevAngles: zeroAngles(),
        angVel: zeroAngles(),
        pose: anchor.activity === 'sit-at-table' ? 'hold-cards' : 'stand',
        bob: 0,
        prevBob: 0,
        blink: 0,
        nextBlink: 2 + i * 0.7,
      },
      palette: def.palette,
    });
  });
}
