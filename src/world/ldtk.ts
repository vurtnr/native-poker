// 导入 club.ldtk（LDtk JSON）→ WorldData。只读 defs/levels/entityInstances。
import ldtkJson from '../../data/club.ldtk?raw';
import type {
  ActivityKind,
  Dir,
  FlickerKind,
  WorldData,
  ZoneId,
} from '../core/types';

interface LdtkEntity {
  __identifier: string;
  px: [x: number, y: number];
  width: number;
  height: number;
  fieldInstances: { __identifier: string; __value: unknown }[];
}
interface LdtkFile {
  levels: { layerInstances: { __type: string; entityInstances: LdtkEntity[] }[] }[];
}

const json = JSON.parse(ldtkJson) as LdtkFile;

function fields(e: LdtkEntity): Record<string, unknown> {
  const o: Record<string, unknown> = {};
  for (const f of e.fieldInstances) o[f.__identifier] = f.__value;
  return o;
}

export function loadWorld(): WorldData {
  const ents = json.levels[0].layerInstances.flatMap((layer) => layer.__type === 'Entities' ? layer.entityInstances : []);
  const data: WorldData = { zones: [], anchors: [], waypoints: [], lights: [], obstacles: [] };
  for (const e of ents) {
    const v = fields(e);
    const [x, y] = e.px;
    const rect = { x, y, w: e.width, h: e.height };
    const pos = { x, y };
    switch (e.__identifier) {
      case 'Zone':
        data.zones.push({ id: v.zid as ZoneId, name: v.name as string, rect });
        break;
      case 'Obstacle':
        data.obstacles.push({ id: v.oid as string, rect });
        break;
      case 'Anchor':
        data.anchors.push({
          id: v.aid as string,
          zone: v.zone as ZoneId,
          pos,
          capacity: v.capacity as number,
          facing: v.facing as Dir,
          activity: v.activity as ActivityKind,
          edges: (v.edges as string[]) ?? [],
        });
        break;
      case 'Waypoint':
        data.waypoints.push({ id: v.wid as string, pos, edges: (v.edges as string[]) ?? [] });
        break;
      case 'Light':
        data.lights.push({
          id: v.lid as string,
          pos,
          color: v.color as string,
          radius: v.radius as number,
          intensity: v.intensity as number,
          flicker: v.flicker as FlickerKind,
        });
        break;
    }
  }
  return data;
}
