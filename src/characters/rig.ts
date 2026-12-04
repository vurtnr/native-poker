// 程序化 rig：步态锁相与姿态弹簧，输出连续关节角。
import { tuning } from '../core/config';
import type { Rig, RigAngles } from '../core/ecs';
import { smoothDamp } from '../core/math';
import { poseAngles } from './poses';

const KEYS: (keyof RigAngles)[] = ['legL', 'legR', 'armL', 'armR', 'head'];

/** 步行目标角：腿摆与位移锁相（phase 由 loco 按距离推进），臂反相。 */
export function walkAngles(phase: number): RigAngles {
  const s = Math.sin(phase);
  const leg = tuning.gait.legAmpDeg * s;
  const arm = tuning.gait.armAmpDeg * s;
  return { legL: leg, legR: -leg, armL: -arm, armR: arm, head: 0 };
}

/**
 * 推进 rig 一 tick。walking 时用短弹簧紧跟步态振荡；静止时用长弹簧平滑逼近姿态。
 * idleT 驱动头/臂微动（确定性）。
 */
export function updateRig(rig: Rig, walking: boolean, phase: number, dt: number, idleT: number): void {
  rig.prevAngles = { ...rig.angles };
  rig.prevBob = rig.bob;
  const target = walking ? walkAngles(phase) : poseAngles(rig.pose);
  if (!walking) {
    target.head += Math.sin(idleT * 0.7) * tuning.idle.headSwivelDeg;
    target.armL += Math.sin(idleT * 0.9) * tuning.idle.armSwayDeg;
    target.armR -= Math.sin(idleT * 0.9) * tuning.idle.armSwayDeg;
  }
  const st = walking ? 0.04 : tuning.pose.springTime;
  for (const k of KEYS) {
    const r = smoothDamp(rig.angles[k], target[k], rig.angVel[k], st, dt);
    rig.angles[k] = r.value;
    rig.angVel[k] = r.velocity;
  }
  rig.bob = walking ? tuning.gait.bobPx * Math.abs(Math.sin(phase)) : 0;
}
