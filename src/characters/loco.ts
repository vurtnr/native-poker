// loco：沿弧长路径推进，梯形速度曲线，步态锁相，走廊让行，朝向迟滞。
import { characters, tuning } from '../core/config';
import type { Entity } from '../core/ecs';
import { rad2deg, sub } from '../core/math';
import type { Dir, Vec2 } from '../core/types';
import type { SimContext } from '../world/context';
import { samplePath } from '../world/waypoints';
import { activityPose } from './brain';

const DIR_ANGLE: Record<Dir, number> = { right: 0, down: 90, left: 180, up: -90 };

function dirFromTangent(t: Vec2, current: Dir, hystDeg: number): Dir {
  const ang = rad2deg(Math.atan2(t.y, t.x));
  let best: Dir = current;
  let bestDiff = Infinity;
  for (const d of Object.keys(DIR_ANGLE) as Dir[]) {
    let diff = Math.abs(ang - DIR_ANGLE[d]);
    if (diff > 180) diff = 360 - diff;
    if (diff < bestDiff) {
      bestDiff = diff;
      best = d;
    }
  }
  if (best === current) return current;
  let curDiff = Math.abs(ang - DIR_ANGLE[current]);
  if (curDiff > 180) curDiff = 360 - curDiff;
  return curDiff - bestDiff > hystDeg ? best : current;
}

function arrive(e: Entity, time: number, ctx: SimContext): void {
  const b = e.brain!;
  const l = e.loco!;
  const t = e.transform;
  const def = characters.find((c) => c.id === e.defId)!;
  const anchor = b.anchorId ? ctx.anchors.get(b.anchorId) : undefined;
  if (anchor) {
    t.pos = { ...anchor.pos };
    t.facing = anchor.facing;
  }
  l.path = undefined;
  l.dist = 0;
  l.speed = 0;
  l.prevSpeed = 0;
  b.state = 'activity';
  const dwell = (b.activity && def.dwell[b.activity]) || tuning.dwell.idle;
  b.dwellUntil = time + ctx.rng.range(dwell[0], dwell[1]);
  e.rig!.pose = activityPose(def, b.activity!);
}

export function locoSystem(dt: number, time: number, ctx: SimContext): void {
  const m = tuning.movement;
  for (const e of ctx.actors) {
    const b = e.brain!;
    const l = e.loco!;
    const t = e.transform;
    t.prevPos.x = t.pos.x;
    t.prevPos.y = t.pos.y;
    l.prevSpeed = l.speed;
    if (b.state !== 'walk') {
      l.speed = 0;
      continue;
    }
    const def = characters.find((c) => c.id === e.defId)!;
    const path = l.path;
    if (!path) continue;

    if (time < b.yieldUntil) {
      l.targetSpeed = 0;
    } else {
      l.targetSpeed = def.speed;
      const fwd = samplePath(path, l.dist).tangent;
      for (const o of ctx.actors) {
        if (o === e) continue;
        // Stable priority prevents two walking actors from waiting on each other.
        if (o.brain!.state === 'walk' && e.id < o.id) continue;
        const d = sub(o.transform.pos, t.pos);
        const dd = Math.hypot(d.x, d.y);
        if (dd > 0.001 && dd < m.yieldDist && (d.x * fwd.x + d.y * fwd.y) / dd > 0.5) {
          b.yieldUntil = time + ctx.rng.range(m.yieldTime[0], m.yieldTime[1]);
          l.targetSpeed = 0;
          break;
        }
      }
    }

    const remaining = path.length - l.dist;
    const stopSpeed = Math.sqrt(2 * m.accel * remaining);
    const desired = Math.min(l.targetSpeed, stopSpeed);
    const delta = m.accel * dt;
    l.speed = l.speed < desired ? Math.min(l.speed + delta, desired) : Math.max(l.speed - delta, desired);
    const step = Math.min(l.speed * dt, remaining);
    l.dist += step;
    l.gaitPhase += (step / tuning.gait.strideLen) * Math.PI * 2;

    if (remaining <= step + 0.001) {
      arrive(e, time, ctx);
      continue;
    }
    const s = samplePath(path, l.dist);
    t.pos = s.pos;
    t.facing = dirFromTangent(s.tangent, t.facing, m.facingHysteresisDeg);
  }
}
