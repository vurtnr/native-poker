// 锚点容量与独占预约（防重叠）。
import type { AnchorDef, ZoneId } from '../core/types';

export class Anchors {
  private byId = new Map<string, AnchorDef>();
  private occupants = new Map<string, Set<string>>();

  constructor(defs: AnchorDef[]) {
    for (const d of defs) {
      this.byId.set(d.id, d);
      this.occupants.set(d.id, new Set());
    }
  }

  get(id: string): AnchorDef | undefined {
    return this.byId.get(id);
  }

  all(): AnchorDef[] {
    return [...this.byId.values()];
  }

  inZone(zone: ZoneId): AnchorDef[] {
    return this.all().filter((a) => a.zone === zone);
  }

  count(id: string): number {
    return this.occupants.get(id)?.size ?? 0;
  }

  isFree(id: string): boolean {
    const a = this.byId.get(id);
    return a ? this.count(id) < a.capacity : false;
  }

  freeInZone(zone: ZoneId): AnchorDef[] {
    return this.inZone(zone).filter((a) => this.isFree(a.id));
  }

  reserve(id: string, entityId: string): boolean {
    const a = this.byId.get(id);
    const s = this.occupants.get(id);
    if (!a || !s || s.size >= a.capacity) return false;
    s.add(entityId);
    return true;
  }

  release(id: string, entityId: string): void {
    this.occupants.get(id)?.delete(entityId);
  }

  releaseAll(entityId: string): void {
    for (const s of this.occupants.values()) s.delete(entityId);
  }
}
