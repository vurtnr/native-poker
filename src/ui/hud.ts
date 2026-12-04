import type { ZoneDef, ZoneId } from '../core/types';
import type { createStage } from '../render/stage';

const zoneMarks: Record<ZoneId, [number, number, number]> = {
  'poker-table': [465, 3, 147], bar: [380, 5, 120], board: [108, 5, 104],
  entry: [61, 4, 351], lounge: [159, 4, 230], cashier: [589, 5, 132],
};

export class Hud {
  readonly names = document.createElement('div');
  private readonly zones: { tag: HTMLSpanElement; id: ZoneId }[] = [];

  constructor(host: HTMLElement, private place: ReturnType<typeof createStage>['placeLabel'], zones: ZoneDef[]) {
    const landmarks = document.createElement('div');
    landmarks.className = 'zone-tags';
    landmarks.setAttribute('aria-hidden', 'true');
    for (const zone of zones) {
      const tag = document.createElement('span');
      tag.className = 'zone-tag';
      tag.textContent = zone.name;
      landmarks.append(tag);
      this.zones.push({ tag, id: zone.id });
    }
    this.names.id = 'actor-tags';
    this.names.setAttribute('aria-hidden', 'true');
    host.append(landmarks, this.names);
  }

  resize(): void {
    for (const { tag, id } of this.zones) this.place(tag, ...zoneMarks[id]);
  }

  tag(name: string): HTMLSpanElement {
    const tag = document.createElement('span');
    tag.className = 'actor-tag';
    tag.textContent = name;
    this.names.append(tag);
    return tag;
  }

  update(tag: HTMLElement, x: number, y: number, z: number): void {
    if (!this.names.hidden) this.place(tag, x, y, z);
  }
}
