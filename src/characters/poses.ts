// 活动对应的目标关节角（度）。
import type { RigAngles } from '../core/ecs';
import type { PoseId } from '../core/types';

export function poseAngles(pose: PoseId): RigAngles {
  switch (pose) {
    case 'sit':
      return { legL: 90, legR: 90, armL: -20, armR: -20, head: 0 };
    case 'hold-cards':
      return { legL: 80, legR: 80, armL: -35, armR: -35, head: 0 };
    case 'read':
      return { legL: 0, legR: 0, armL: -50, armR: -10, head: 0 };
    case 'bar-stand':
      return { legL: 0, legR: 0, armL: -35, armR: -35, head: 0 };
    case 'hold-cup':
      return { legL: 0, legR: 0, armL: -45, armR: 0, head: 0 };
    case 'deal':
      return { legL: 0, legR: 0, armL: -92, armR: -30, head: -9 };
    case 'reveal':
      return { legL: 0, legR: 0, armL: -35, armR: -95, head: 8 };
    case 'wave':
      return { legL: 0, legR: 0, armL: -120, armR: 0, head: 0 };
    case 'stand':
    default:
      return { legL: 0, legR: 0, armL: 0, armR: 0, head: 0 };
  }
}
