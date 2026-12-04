// 环境生命（模拟侧，确定性）：灯光闪烁调制。吊扇/纸片相位由渲染侧按 time 驱动。
import type { SimContext } from './context';

export function ambientSystem(time: number, lights: SimContext['lights']): void {
  for (const e of lights) {
    const l = e.light!;
    let f = 1;
    if (l.flicker === 'neon') {
      f = 0.85 + 0.15 * Math.sin(time * 7 + l.phase);
      if (Math.sin(time * 13 + l.phase * 3) > 0.97) f *= 0.3; // 偶发 dropout
    } else if (l.flicker === 'candle') {
      f = 0.92 + 0.08 * Math.sin(time * 3 + l.phase);
    }
    l.intensity = l.baseIntensity * f;
  }
}
