// 固定步长循环（Gaffer 累加器 + 渲染插值，ADR-0001 / [E1]）。
import { tuning } from './config';

export class Loop {
  readonly dt: number;
  private acc = 0;
  private last = 0;
  private simTime = 0;
  private rafId = 0;
  private running = false;

  constructor(
    private step: (dt: number, time: number) => void,
    private render: (alpha: number, time: number, frameDt: number) => void,
    simHz: number = tuning.simHz,
  ) {
    this.dt = 1 / simHz;
  }

  draw(): void {
    this.render(this.acc / this.dt, this.simTime, 0);
  }

  start(): void {
    if (this.running) return;
    this.running = true;
    this.last = performance.now();
    const frame = (now: number): void => {
      if (!this.running) return;
      let frameTime = (now - this.last) / 1000;
      this.last = now;
      if (frameTime > tuning.maxFrameTime) frameTime = tuning.maxFrameTime;
      this.acc += frameTime;
      while (this.acc >= this.dt) {
        this.step(this.dt, this.simTime);
        this.simTime += this.dt;
        this.acc -= this.dt;
      }
      this.render(this.acc / this.dt, this.simTime, frameTime);
      this.rafId = requestAnimationFrame(frame);
    };
    this.rafId = requestAnimationFrame(frame);
  }

  stop(): void {
    this.running = false;
    cancelAnimationFrame(this.rafId);
  }
}
