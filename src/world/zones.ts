import type { ZoneDef, ZoneId } from '../core/types';

export class Zones {
  private byId = new Map<ZoneId, ZoneDef>();

  constructor(defs: ZoneDef[]) {
    for (const d of defs) this.byId.set(d.id, d);
  }

  get(id: ZoneId): ZoneDef | undefined {
    return this.byId.get(id);
  }

  all(): ZoneDef[] {
    return [...this.byId.values()];
  }

  name(id: ZoneId): string {
    return this.byId.get(id)?.name ?? id;
  }
}
