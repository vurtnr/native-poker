// 航点图：Dijkstra 全对最短路表（启动一次）+ 拐角圆角 + 弧长参数化路径。
import type { Rect, SmoothPath, Vec2, WorldData } from '../core/types';
import { add, dist, lerpVec, normalize, quadBezier, scale, segIntersectsRect, sub } from '../core/math';

interface Node {
  id: string;
  pos: Vec2;
  edges: string[];
}

export class Waypoints {
  private nodes = new Map<string, Node>();
  private paths = new Map<string, Map<string, string[]>>();

  constructor(private data: WorldData) {
    for (const w of data.waypoints) this.nodes.set(w.id, { id: w.id, pos: w.pos, edges: w.edges });
    for (const a of data.anchors) this.nodes.set(a.id, { id: a.id, pos: a.pos, edges: a.edges });
    this.computeAllPairs();
  }

  pos(id: string): Vec2 {
    return this.nodes.get(id)!.pos;
  }

  ids(): string[] {
    return [...this.nodes.keys()];
  }

  nearest(p: Vec2): string {
    let best = '';
    let bd = Infinity;
    for (const n of this.nodes.values()) {
      const d = dist(p, n.pos);
      if (this.data.obstacles.some((o) => segIntersectsRect(p, n.pos, o.rect))) continue;
      if (d < bd) {
        bd = d;
        best = n.id;
      }
    }
    return best;
  }

  nodePath(from: string, to: string): string[] | undefined {
    return this.paths.get(from)?.get(to);
  }

  findPath(from: Vec2, to: string, radius: number): SmoothPath | undefined {
    const seq = this.nodePath(this.nearest(from), to);
    if (!seq) return undefined;
    const points = seq.map((id) => this.pos(id));
    if (dist(from, points[0]) > 0.001) points.unshift(from);
    return buildSmoothPath(points, radius, 1, this.data.obstacles.map((o) => o.rect));
  }

  private computeAllPairs(): void {
    for (const from of this.nodes.keys()) {
      const distMap = new Map<string, number>([[from, 0]]);
      const prev = new Map<string, string>();
      const visited = new Set<string>();
      while (visited.size < this.nodes.size) {
        let u = '';
        let ud = Infinity;
        for (const [id, d] of distMap) {
          if (!visited.has(id) && d < ud) {
            ud = d;
            u = id;
          }
        }
        if (u === '') break;
        visited.add(u);
        const node = this.nodes.get(u)!;
        for (const v of node.edges) {
          if (visited.has(v) || !this.nodes.has(v)) continue;
          const nd = ud + dist(node.pos, this.nodes.get(v)!.pos);
          if (nd < (distMap.get(v) ?? Infinity)) {
            distMap.set(v, nd);
            prev.set(v, u);
          }
        }
      }
      const table = new Map<string, string[]>();
      for (const to of this.nodes.keys()) {
        if (to === from) {
          table.set(to, [from]);
          continue;
        }
        if (!distMap.has(to)) continue;
        const seq: string[] = [];
        let cur: string | undefined = to;
        while (cur !== undefined) {
          seq.unshift(cur);
          if (cur === from) break;
          cur = prev.get(cur);
        }
        if (seq[0] === from) table.set(to, seq);
      }
      this.paths.set(from, table);
    }
  }
}

/** 折线 → 拐角二次 Bézier 圆角 → 等弧长采样（含切线）。 */
export function buildSmoothPath(pts: Vec2[], radius: number, step = 1, obstacles: Rect[] = []): SmoothPath {
  if (pts.length === 0) return { samples: [], length: 0 };
  if (pts.length === 1)
    return { samples: [{ pos: pts[0], tangent: { x: 0, y: 1 }, dist: 0 }], length: 0 };

  const dense: Vec2[] = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const p0 = pts[i - 1];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const l1 = dist(p0, p1);
    const l2 = dist(p1, p2);
    const r = Math.min(radius, l1 / 2, l2 / 2);
    if (r < 0.5) {
      dense.push(p1);
      continue;
    }
    const a = add(p1, scale(normalize(sub(p0, p1)), r));
    const b = add(p1, scale(normalize(sub(p2, p1)), r));
    const segs = Math.max(2, Math.ceil(r / step));
    const arc = [a];
    for (let s = 1; s <= segs; s++) arc.push(quadBezier(a, p1, b, s / segs));
    const blocked = arc.some((p, j) => j > 0 && obstacles.some((o) => segIntersectsRect(arc[j - 1], p, o, 2)));
    if (blocked) dense.push(p1);
    else dense.push(...arc);
  }
  dense.push(pts[pts.length - 1]);
  return resample(dense, step);
}

function resample(dense: Vec2[], step: number): SmoothPath {
  const cum: number[] = [0];
  let total = 0;
  for (let i = 1; i < dense.length; i++) {
    total += dist(dense[i - 1], dense[i]);
    cum.push(total);
  }
  const samples: SmoothPath['samples'] = [];
  let seg = 1;
  for (let d = 0; d < total; d += step) {
    while (seg < cum.length - 1 && cum[seg] < d) seg++;
    const segLen = cum[seg] - cum[seg - 1] || 1;
    const t = (d - cum[seg - 1]) / segLen;
    samples.push({
      pos: lerpVec(dense[seg - 1], dense[seg], t),
      tangent: normalize(sub(dense[seg], dense[seg - 1])),
      dist: d,
    });
  }
  const last = dense[dense.length - 1];
  const tangent =
    dense.length > 1 ? normalize(sub(last, dense[dense.length - 2])) : { x: 0, y: 1 };
  samples.push({ pos: last, tangent, dist: total });
  return { samples, length: total };
}

/** 按弧长取路径上的位置与切线（二分）。 */
export function samplePath(path: SmoothPath, d: number): { pos: Vec2; tangent: Vec2 } {
  const s = path.samples;
  if (s.length === 0) return { pos: { x: 0, y: 0 }, tangent: { x: 0, y: 1 } };
  if (s.length === 1) return s[0];
  const cd = Math.max(0, Math.min(d, path.length));
  let lo = 0;
  let hi = s.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (s[mid].dist < cd) lo = mid + 1;
    else hi = mid;
  }
  const i = Math.max(1, lo);
  const a = s[i - 1];
  const b = s[i];
  const span = b.dist - a.dist || 1;
  const t = (cd - a.dist) / span;
  return { pos: lerpVec(a.pos, b.pos, t), tangent: b.tangent };
}
