// Generate the editable club layout in LDtk 1.5.3 format.
// 数据驱动：区域/锚点/障碍/灯光手工规格；航点边由可见性自动计算（避开障碍）。
// 运行：node tools/gen-world.mjs
import { writeFileSync, mkdirSync } from 'node:fs';

const W = 640, H = 360;
const zones = [
  { id: 'poker-table', name: '牌桌', rect: { x: 300, y: 165, w: 260, h: 140 } },
  { id: 'bar', name: '吧台', rect: { x: 240, y: 30, w: 280, h: 65 } },
  { id: 'board', name: '公告板', rect: { x: 60, y: 18, w: 90, h: 70 } },
  { id: 'entry', name: '入口门厅', rect: { x: 20, y: 290, w: 50, h: 60 } },
  { id: 'lounge', name: '休息区', rect: { x: 90, y: 240, w: 140, h: 85 } },
  { id: 'cashier', name: '筹码兑换处', rect: { x: 555, y: 30, w: 70, h: 75 } },
];
const obstacles = [
  { id: 'table-long', rect: { x: 323, y: 215, w: 214, h: 40 } },
  { id: 'table-mid', rect: { x: 343, y: 194, w: 174, h: 82 } },
  { id: 'table-core', rect: { x: 377, y: 178, w: 106, h: 114 } },
  { id: 'bar-counter', rect: { x: 240, y: 30, w: 280, h: 40 } },
  { id: 'board-wall', rect: { x: 60, y: 18, w: 90, h: 42 } },
  { id: 'sofas', rect: { x: 95, y: 245, w: 130, h: 50 } },
  { id: 'cashier-counter', rect: { x: 555, y: 30, w: 70, h: 55 } },
];
const lights = [
  { id: 'bar-l', pos: { x: 300, y: 55 }, color: '#FFB060', radius: 95, intensity: 0.9, flicker: 'candle' },
  { id: 'bar-r', pos: { x: 450, y: 55 }, color: '#FFB060', radius: 95, intensity: 0.9, flicker: 'candle' },
  { id: 'table-spot', pos: { x: 430, y: 235 }, color: '#E8FFE8', radius: 140, intensity: 1.0, flicker: 'none' },
  { id: 'neon-magenta', pos: { x: 150, y: 42 }, color: '#FF40C0', radius: 75, intensity: 0.85, flicker: 'neon' },
  { id: 'neon-cyan', pos: { x: 560, y: 120 }, color: '#40E0FF', radius: 75, intensity: 0.85, flicker: 'neon' },
  { id: 'entry-l', pos: { x: 45, y: 300 }, color: '#FFC080', radius: 65, intensity: 0.5, flicker: 'none' },
  { id: 'lounge-l', pos: { x: 160, y: 285 }, color: '#FFA060', radius: 85, intensity: 0.6, flicker: 'candle' },
  { id: 'cashier-l', pos: { x: 585, y: 60 }, color: '#E0F0FF', radius: 65, intensity: 0.7, flicker: 'none' },
];

// 锚点（全部位于障碍之外，保证可达）
const anchors = [];
const C = { x: 430, y: 235 };
// 座位编号从桌前顺时针环绕，桌后中间留给荷官。
const seatAngles = [90, 110, 150, 190, 230, 310, 350, 30, 70];
for (const [i, angle] of seatAngles.entries()) {
  const th = angle * Math.PI / 180;
  anchors.push({
    id: `seat${i}`, zone: 'poker-table',
    pos: { x: Math.round(C.x + 124 * Math.cos(th)), y: Math.round(C.y + (i === 0 ? 84 : 68) * Math.sin(th)) },
    capacity: 1, facing: Math.sin(th) < -0.45 ? 'down' : Math.sin(th) > 0.45 ? 'up' : Math.cos(th) > 0 ? 'left' : 'right', activity: 'sit-at-table',
  });
}
anchors.push(
  { id: 'dealer', zone: 'poker-table', pos: { x: 430, y: 170 }, capacity: 1, facing: 'down', activity: 'deal-at-table' },
  { id: 'stool0', zone: 'bar', pos: { x: 290, y: 98 }, capacity: 1, facing: 'up', activity: 'stand-at-bar' },
  { id: 'stool1', zone: 'bar', pos: { x: 380, y: 98 }, capacity: 1, facing: 'up', activity: 'stand-at-bar' },
  { id: 'stool2', zone: 'bar', pos: { x: 470, y: 98 }, capacity: 1, facing: 'up', activity: 'stand-at-bar' },
  { id: 'bartender', zone: 'bar', pos: { x: 530, y: 66 }, capacity: 1, facing: 'down', activity: 'stand-at-bar' },
  { id: 'read0', zone: 'board', pos: { x: 85, y: 92 }, capacity: 1, facing: 'up', activity: 'read-board' },
  { id: 'read1', zone: 'board', pos: { x: 125, y: 92 }, capacity: 1, facing: 'up', activity: 'read-board' },
  { id: 'entry', zone: 'entry', pos: { x: 57, y: 344 }, capacity: 1, facing: 'up', activity: 'lounge' },
  { id: 'sofa0', zone: 'lounge', pos: { x: 120, y: 302 }, capacity: 1, facing: 'up', activity: 'lounge' },
  { id: 'sofa1', zone: 'lounge', pos: { x: 190, y: 302 }, capacity: 1, facing: 'up', activity: 'lounge' },
  { id: 'loungeStand', zone: 'lounge', pos: { x: 160, y: 328 }, capacity: 1, facing: 'up', activity: 'lounge' },
  { id: 'cashier', zone: 'cashier', pos: { x: 585, y: 110 }, capacity: 1, facing: 'up', activity: 'cashier' },
);

const waypoints = [
  { x: 45, y: 250 }, { x: 160, y: 335 }, { x: 70, y: 160 }, { x: 105, y: 120 },
  { x: 200, y: 150 }, { x: 280, y: 120 }, { x: 360, y: 120 }, { x: 440, y: 120 },
  { x: 560, y: 150 }, { x: 600, y: 235 }, { x: 290, y: 235 }, { x: 430, y: 335 },
  { x: 575, y: 255 }, { x: 200, y: 210 }, { x: 300, y: 305 },
].map((p, i) => ({ id: `wp${i}`, pos: p }));

// —— 可见性图 ——
function segRect(a, b, r, m = 3) {
  const rx = r.x - m, ry = r.y - m, rw = r.w + 2 * m, rh = r.h + 2 * m;
  const dx = b.x - a.x, dy = b.y - a.y;
  let t0 = 0, t1 = 1;
  const p = [-dx, dx, -dy, dy], q = [a.x - rx, rx + rw - a.x, a.y - ry, ry + rh - a.y];
  for (let i = 0; i < 4; i++) {
    if (p[i] === 0) { if (q[i] < 0) return false; }
    else {
      const t = q[i] / p[i];
      if (p[i] < 0) { if (t > t1) return false; if (t > t0) t0 = t; }
      else { if (t < t0) return false; if (t < t1) t1 = t; }
    }
  }
  return true;
}
const clear = (a, b) => !obstacles.some((o) => segRect(a, b, o.rect));
const edges = new Map();
const addEdge = (a, b) => {
  if (!edges.has(a)) edges.set(a, new Set());
  edges.get(a).add(b);
};
// 航点↔航点：可见即连
for (let i = 0; i < waypoints.length; i++)
  for (let j = i + 1; j < waypoints.length; j++)
    if (clear(waypoints[i].pos, waypoints[j].pos)) {
      addEdge(waypoints[i].id, waypoints[j].id);
      addEdge(waypoints[j].id, waypoints[i].id);
    }
// 锚点→最近航点（接入段，允许靠近家具）
for (const a of anchors) {
  let best = null, bd = Infinity;
  for (const w of waypoints) {
    if (!clear(a.pos, w.pos)) continue;
    const d = Math.hypot(a.pos.x - w.pos.x, a.pos.y - w.pos.y);
    if (d < bd) { bd = d; best = w; }
  }
  if (!best) throw new Error(`Anchor ${a.id} has no clear route`);
  addEdge(a.id, best.id);
  addEdge(best.id, a.id);
}
const edgesOf = (id) => [...(edges.get(id) ?? [])];

// —— LDtk JSON ——
const fi = (identifier, value, type) => ({ __identifier: identifier, __value: value, __type: type });
const entityInstances = [];
for (const z of zones)
  entityInstances.push({
    __identifier: 'Zone', x: z.rect.x, y: z.rect.y, width: z.rect.w, height: z.rect.h,
    fieldInstances: [fi('zid', z.id, 'String'), fi('name', z.name, 'String')],
  });
for (const o of obstacles)
  entityInstances.push({
    __identifier: 'Obstacle', x: o.rect.x, y: o.rect.y, width: o.rect.w, height: o.rect.h,
    fieldInstances: [fi('oid', o.id, 'String')],
  });
for (const a of anchors)
  entityInstances.push({
    __identifier: 'Anchor', x: a.pos.x, y: a.pos.y, width: 0, height: 0,
    fieldInstances: [
      fi('aid', a.id, 'String'), fi('zone', a.zone, 'String'), fi('capacity', a.capacity, 'Int'),
      fi('facing', a.facing, 'String'), fi('activity', a.activity, 'String'),
      fi('edges', edgesOf(a.id), 'Array<String>'),
    ],
  });
for (const w of waypoints)
  entityInstances.push({
    __identifier: 'Waypoint', x: w.pos.x, y: w.pos.y, width: 0, height: 0,
    fieldInstances: [fi('wid', w.id, 'String'), fi('edges', edgesOf(w.id), 'Array<String>')],
  });
for (const l of lights)
  entityInstances.push({
    __identifier: 'Light', x: l.pos.x, y: l.pos.y, width: 0, height: 0,
    fieldInstances: [
      fi('lid', l.id, 'String'), fi('color', l.color, 'Color'), fi('radius', l.radius, 'Float'),
      fi('intensity', l.intensity, 'Float'), fi('flicker', l.flicker, 'String'),
    ],
  });

const gridSize = 4;
const iid = (id) => `c10b0000-0000-4000-8000-${String(id).padStart(12, '0')}`;
const levelId = 1;
const layerId = 2;
const paint = ['#CA9959', '#AC5861', '#67B884', '#4FA8BB', '#DDC57B'];
let nextUid = 10;
const definitions = ['Zone', 'Obstacle', 'Anchor', 'Waypoint', 'Light'].map((identifier, index) => {
  const sample = entityInstances.find((entity) => entity.__identifier === identifier);
  const resizable = identifier === 'Zone' || identifier === 'Obstacle';
  return {
    identifier, uid: nextUid++, tags: [], exportToToc: false, allowOutOfBounds: false,
    width: sample.width || 8, height: sample.height || 8, resizableX: resizable, resizableY: resizable,
    keepAspectRatio: false, tileOpacity: 1, fillOpacity: 0.15, lineOpacity: 0.66,
    hollow: resizable, color: paint[index], renderMode: 'Rectangle', showName: true,
    tileRenderMode: 'FitInside', nineSliceBorders: [], maxCount: 0,
    limitScope: 'PerWorld', limitBehavior: 'MoveLastOne', pivotX: 0, pivotY: 0,
    fieldDefs: sample.fieldInstances.map((field) => {
      const isArray = field.__type.startsWith('Array<');
      const type = isArray ? field.__type.slice(6, -1) : field.__type;
      return {
        identifier: field.__identifier, __type: field.__type, type: `F_${type}`, uid: nextUid++,
        isArray, canBeNull: false, editorDisplayMode: 'Hidden', editorDisplayScale: 1,
        editorDisplayPos: 'Above', editorLinkStyle: 'CurvedArrow', editorAlwaysShow: false,
        editorShowInWorld: true, editorCutLongValues: true, useForSmartColor: false,
        exportToToc: false, searchable: false, symmetricalRef: false, autoChainRef: false,
        allowOutOfLevelRef: true, allowedRefs: 'OnlySame', allowedRefTags: [],
      };
    }),
  };
});
const instances = entityInstances.map(({ x, y, width, height, __identifier, fieldInstances }, i) => {
  const def = definitions.find((definition) => definition.identifier === __identifier);
  return {
    __identifier, __grid: [Math.floor(x / gridSize), Math.floor(y / gridSize)], __pivot: [0, 0],
    __tags: [], __tile: null, __smartColor: def.color, iid: iid(100 + i), defUid: def.uid,
    px: [x, y], width: width || 8, height: height || 8,
    fieldInstances: fieldInstances.map((field, index) => {
      const fieldDef = def.fieldDefs[index];
      const values = fieldDef.isArray ? field.__value : [field.__value];
      const type = fieldDef.type.slice(2);
      return {
        ...field, __tile: null, defUid: fieldDef.uid,
        realEditorValues: values.map((value) => type === 'Color'
          ? { id: 'V_Int', params: [Number.parseInt(value.slice(1), 16)] }
          : { id: `V_${type}`, params: [value] }),
      };
    }),
  };
});
const ldtk = {
  __header__: { fileType: 'LDtk Project JSON', app: 'LDtk', doc: 'https://ldtk.io/json', schema: 'https://ldtk.io/files/JSON_SCHEMA.json', appVersion: '1.5.3' },
  iid: iid(0), dummyWorldIid: iid(3), jsonVersion: '1.5.3', appBuildId: 473702, nextUid,
  identifierStyle: 'Capitalize', worldLayout: 'Free', worldGridWidth: W, worldGridHeight: H,
  defaultLevelWidth: W, defaultLevelHeight: H, defaultGridSize: gridSize, defaultEntityWidth: 8, defaultEntityHeight: 8,
  defaultPivotX: 0, defaultPivotY: 0, bgColor: '#201820', defaultLevelBgColor: '#211820',
  externalLevels: false, minifyJson: false, simplifiedExport: false, exportTiled: false,
  exportLevelBg: true, imageExportMode: 'None', levelNamePattern: 'Club_%idx',
  backupLimit: 10, backupOnSave: false, customCommands: [], flags: [], toc: [], worlds: [],
  defs: {
    layers: [{
      __type: 'Entities', identifier: 'Entities', type: 'Entities', uid: layerId, gridSize,
      displayOpacity: 1, inactiveOpacity: 0.45, hideInList: false, hideFieldsWhenInactive: false,
      canSelectWhenInactive: true, renderInWorldView: true, guideGridWid: 0, guideGridHei: 0,
      pxOffsetX: 0, pxOffsetY: 0, parallaxFactorX: 0, parallaxFactorY: 0, parallaxScaling: true,
      requiredTags: [], excludedTags: [], uiFilterTags: [], useAsyncRender: false,
      intGridValues: [], intGridValuesGroups: [], autoRuleGroups: [], tilePivotX: 0, tilePivotY: 0,
    }],
    entities: definitions, tilesets: [], enums: [], externalEnums: [], levelFields: [],
  },
  levels: [{
    identifier: 'Club', uid: levelId, iid: iid(levelId), worldX: 0, worldY: 0, worldDepth: 0, pxWid: W, pxHei: H,
    __bgColor: '#211820', __smartColor: '#CA9959', bgRelPath: '../public/assets/bg.png', bgPos: 'Unscaled',
    bgPivotX: 0, bgPivotY: 0, __bgPos: { topLeftPx: [0, 0], scale: [1, 1], cropRect: [0, 0, W, H] },
    useAutoIdentifier: false, fieldInstances: [], __neighbours: [],
    layerInstances: [{
      __identifier: 'Entities', __type: 'Entities', __cWid: W / gridSize, __cHei: H / gridSize,
      __gridSize: gridSize, __opacity: 1, __pxTotalOffsetX: 0, __pxTotalOffsetY: 0,
      iid: iid(layerId), levelId, layerDefUid: layerId, pxOffsetX: 0, pxOffsetY: 0,
      visible: true, optionalRules: [], seed: 0, intGridCsv: [], autoLayerTiles: [], gridTiles: [], entityInstances: instances,
    }],
  }],
};

mkdirSync('data', { recursive: true });
writeFileSync('data/club.ldtk', JSON.stringify(ldtk, null, 2) + '\n');
console.log(`club.ldtk: ${zones.length} zones, ${anchors.length} anchors, ${waypoints.length} waypoints, ${lights.length} lights, ${obstacles.length} obstacles`);
// 连通性自检：每个锚点必须有边
const isolated = anchors.filter((a) => edgesOf(a.id).length === 0).map((a) => a.id);
console.log(isolated.length ? `ISOLATED ANCHORS: ${isolated}` : 'all anchors connected');
