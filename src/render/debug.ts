import { BufferGeometry, Color, Float32BufferAttribute, Group, LineBasicMaterial, LineSegments, Points, PointsMaterial, Vector3 } from 'three';
import { characters } from '../core/config';
import type { SimContext } from '../world/context';

export class Debug {
  readonly root = new Group();
  readonly summary = document.createElement('pre');
  private readonly anchorColors: Float32BufferAttribute;
  private readonly available = new Color(0xffc97f);
  private readonly occupied = new Color(0xff5879);

  constructor(host: HTMLElement, private ctx: SimContext) {
    const { anchors, waypoints } = ctx.data;
    const edges: Vector3[] = [];
    const seen = new Set<string>();
    for (const node of [...anchors, ...waypoints]) {
      for (const target of node.edges) {
        const key = node.id < target ? `${node.id}:${target}` : `${target}:${node.id}`;
        if (seen.has(key)) continue;
        seen.add(key);
        const pos = ctx.waypoints.pos(target);
        edges.push(new Vector3(node.pos.x, 1.5, node.pos.y), new Vector3(pos.x, 1.5, pos.y));
      }
    }
    const segments = new LineSegments(new BufferGeometry().setFromPoints(edges), new LineBasicMaterial({
      color: 0x68e1df, opacity: 0.42, transparent: true, depthTest: false, depthWrite: false,
    }));
    segments.renderOrder = 3;
    this.root.add(segments);
    const waypointGeometry = new BufferGeometry().setFromPoints(waypoints.map(({ pos }) => new Vector3(pos.x, 1.5, pos.y)));
    const anchorGeometry = new BufferGeometry().setFromPoints(anchors.map(({ pos }) => new Vector3(pos.x, 1.5, pos.y)));
    this.anchorColors = new Float32BufferAttribute(new Float32Array(anchors.length * 3), 3);
    anchorGeometry.setAttribute('color', this.anchorColors);
    const waypointDots = new Points(waypointGeometry, new PointsMaterial({
      color: 0x93f1ea, size: 2.5, sizeAttenuation: false, transparent: true, depthTest: false, depthWrite: false,
    }));
    const anchorDots = new Points(anchorGeometry, new PointsMaterial({
      vertexColors: true, size: 4, sizeAttenuation: false, transparent: true, depthTest: false, depthWrite: false,
    }));
    waypointDots.renderOrder = anchorDots.renderOrder = 4;
    this.root.add(waypointDots, anchorDots);
    this.root.visible = false;
    this.summary.className = 'debug-summary';
    this.summary.hidden = true;
    host.append(this.summary);
  }

  toggle(): void {
    this.root.visible = !this.root.visible;
    this.summary.hidden = !this.root.visible;
  }

  update(fps: number): void {
    if (this.summary.hidden) return;
    this.ctx.data.anchors.forEach(({ id }, i) => {
      const { r, g, b } = this.ctx.anchors.count(id) ? this.occupied : this.available;
      this.anchorColors.setXYZ(i, r, g, b);
    });
    this.anchorColors.needsUpdate = true;
    let lines = `FPS ${fps.toFixed(0)} · 人偶 ${this.ctx.actors.entities.length}`;
    for (const { defId, brain, loco } of this.ctx.actors) {
      const name = characters.find(({ id }) => id === defId)?.name;
      lines += `\n${name} · ${brain.state} ${brain.anchorId ?? ''} · ${loco.speed.toFixed(0)}`;
    }
    this.summary.textContent = lines;
  }
}
