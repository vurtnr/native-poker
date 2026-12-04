// brain 状态机：idle → choose(加权选区+锚点预约) → walk → activity → idle。
import { characters, tuning } from '../core/config';
import type { ActivityKind, CharacterDef, PoseId, ZoneId } from '../core/types';
import type { SimContext } from '../world/context';

export function activityPose(def: CharacterDef, activity: ActivityKind): PoseId {
  switch (activity) {
    case 'sit-at-table':
      return 'hold-cards';
    case 'deal-at-table':
      return 'stand';
    case 'stand-at-bar':
      return def.role === 'bartender' ? 'bar-stand' : 'hold-cup';
    case 'read-board':
      return 'read';
    case 'lounge':
      return 'sit';
    case 'cashier':
      return 'stand';
  }
}

export function brainSystem(time: number, ctx: SimContext, handSeats: readonly number[] = []): void {
  for (const e of ctx.actors) {
    const b = e.brain;
    if (b.activity === 'deal-at-table') continue;
    if (b.state !== 'walk' && b.anchorId && /^seat\d+$/.test(b.anchorId)
      && handSeats.includes(Number(b.anchorId.slice(4)))) continue;
    const def = characters.find((c) => c.id === e.defId)!;
    switch (b.state) {
      case 'idle':
        if (time >= b.dwellUntil) b.state = 'choose';
        break;
      case 'choose': {
        const entries = (Object.entries(def.weights) as [ZoneId, number][])
          .map(([zone, weight]) => ({ zone, weight, anchors: ctx.anchors.freeInZone(zone).filter((anchor) =>
            def.role === 'bartender' && zone === 'bar' ? anchor.id === 'bartender'
              : anchor.activity !== 'deal-at-table' && anchor.id !== 'bartender') }))
          .filter(({ anchors }) => anchors.length > 0);
        if (entries.length) {
          const { zone, anchors } = ctx.rng.weighted(entries.map((entry) => [entry, entry.weight]));
          const anchor = ctx.rng.pick(anchors);
          const path = ctx.waypoints.findPath(e.transform.pos, anchor.id, tuning.movement.cornerRadius);
          if (path && ctx.anchors.reserve(anchor.id, e.id)) {
            if (b.anchorId) ctx.anchors.release(b.anchorId, e.id);
            b.anchorId = anchor.id;
            b.zone = zone;
            b.activity = anchor.activity;
            b.yieldUntil = time;
            e.loco!.path = path;
            e.loco!.dist = 0;
            e.loco!.targetSpeed = def.speed;
            b.state = 'walk';
            break;
          }
        }
        b.state = 'idle';
        b.dwellUntil = time + 0.5;
        break;
      }
      case 'activity':
        if (time >= b.dwellUntil) {
          b.state = 'idle';
          b.dwellUntil = time + ctx.rng.range(tuning.dwell.idle[0], tuning.dwell.idle[1]);
          e.rig!.pose = 'stand';
        }
        break;
      case 'walk':
        break; // 由 locoSystem 推进与到达判定
    }
  }
}
