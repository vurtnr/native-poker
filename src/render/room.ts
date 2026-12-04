import {
  BoxGeometry, CanvasTexture, Color, CylinderGeometry, Group, InstancedMesh, LatheGeometry,
  Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, PlaneGeometry,
  SphereGeometry, SRGBColorSpace, TorusGeometry, Vector2, BufferGeometry, Float32BufferAttribute,
} from 'three';
import type { Material } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { Dir, WorldData } from '../core/types';

const WIDTH = 640;
const DEPTH = 360;
const FACING: Record<Dir, number> = { down: 0, right: Math.PI / 2, up: Math.PI, left: -Math.PI / 2 };

type Block = [x: number, y: number, z: number, width: number, height: number, depth: number, color: number];
type OvalRing = [radiusX: number, radiusZ: number, height: number];

function canvasTexture(width: number, height: number, paint: (ctx: CanvasRenderingContext2D) => void): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  paint(canvas.getContext('2d')!);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function spade(ctx: CanvasRenderingContext2D, x: number, y: number, size: number): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size);
  ctx.beginPath();
  ctx.moveTo(0, -0.54);
  ctx.bezierCurveTo(0.15, -0.31, 0.53, -0.16, 0.53, 0.12);
  ctx.bezierCurveTo(0.53, 0.36, 0.23, 0.44, 0.07, 0.27);
  ctx.quadraticCurveTo(0.11, 0.43, 0.26, 0.52);
  ctx.lineTo(-0.26, 0.52);
  ctx.quadraticCurveTo(-0.11, 0.43, -0.07, 0.27);
  ctx.bezierCurveTo(-0.23, 0.44, -0.53, 0.36, -0.53, 0.12);
  ctx.bezierCurveTo(-0.53, -0.16, -0.15, -0.31, 0, -0.54);
  ctx.fill();
  ctx.restore();
}

export function createRoom(data: WorldData): { root: Group; update(time: number): void } {
  const root = new Group();
  root.name = 'Club cutaway';
  const cube = new BoxGeometry();
  const plane = new PlaneGeometry();
  const sphere = new SphereGeometry(1, 12, 8);
  const rounded = new Map<string, RoundedBoxGeometry>();
  const cylinders = new Map<string, CylinderGeometry>();
  let seed = 3617;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 0x100000000;
  };

  const grain = canvasTexture(256, 128, (ctx) => {
    ctx.fillStyle = '#e5d9cd';
    ctx.fillRect(0, 0, 256, 128);
    for (let i = 0; i < 190; i++) {
      const y = random() * 128;
      const x = random() * 305 - 50;
      const length = 12 + random() * 230;
      ctx.strokeStyle = i % 3 ? 'rgba(90,48,26,.13)' : 'rgba(255,252,238,.45)';
      ctx.lineWidth = i % 11 ? 0.55 : 1.4;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.bezierCurveTo(x + length * 0.28, y + 3, x + length * 0.7, y - 3, x + length, y + 1);
      ctx.stroke();
    }
  });
  const weave = canvasTexture(128, 128, (ctx) => {
    ctx.fillStyle = '#e5e8de';
    ctx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 3800; i++) {
      ctx.fillStyle = i % 3 ? 'rgba(60,59,51,.13)' : 'rgba(255,255,243,.45)';
      ctx.fillRect(random() * 128, random() * 128, 0.5 + random() * 2.2, 0.65);
    }
  });
  const matte = (color: number, roughness = 0.79) => new MeshStandardMaterial({ color, roughness });
  const timber = (color: number, roughness = 0.73) => new MeshStandardMaterial({ color, roughness, map: grain });
  const cloth = (color: number) => new MeshStandardMaterial({ color, roughness: 0.94, map: weave });
  const base = matte(0x291b20);
  const mortaredWall = matte(0x4b3434);
  const brick = matte(0xffffff);
  const floor = timber(0xffffff);
  const darkWood = timber(0x4b2c25);
  const walnut = timber(0x79472d);
  const woodTrim = timber(0x9d643c, 0.58);
  const endGrain = timber(0x62382d);
  const oxblood = matte(0x4a202f, 0.63);
  const upholstery = cloth(0x9d405b);
  const upholsteryShade = cloth(0x702e47);
  const stitch = matte(0xcb7780);
  const jade = matte(0x1d4d42, 0.55);
  const darkJade = matte(0x142f31, 0.6);
  const brass = new MeshStandardMaterial({ color: 0xc89350, metalness: 0.38, roughness: 0.41 });
  const blackenedMetal = new MeshStandardMaterial({ color: 0x3d3437, metalness: 0.27, roughness: 0.59 });
  const gold = matte(0xe1ae68, 0.55);
  const candle = new MeshStandardMaterial({ color: 0xf8c378, emissive: 0xe68f35, emissiveIntensity: 0.75 });
  const cream = matte(0xe8cba3);

  function mesh(parent: Group, geometry: BufferGeometry, material: Material, x: number, y: number, z: number, cast = false): Mesh {
    const part = new Mesh(geometry, material);
    part.position.set(x, y, z);
    part.castShadow = cast;
    part.receiveShadow = true;
    parent.add(part);
    return part;
  }

  function box(parent: Group, material: Material, x: number, y: number, z: number, w: number, h: number, d: number, cast = false): Mesh {
    const part = mesh(parent, cube, material, x, y, z, cast);
    part.scale.set(w, h, d);
    return part;
  }

  function bevel(parent: Group, material: Material, x: number, y: number, z: number, w: number, h: number, d: number, radius: number, cast = false): Mesh {
    const key = `${w}/${h}/${d}/${radius}`;
    let geometry = rounded.get(key);
    if (!geometry) {
      geometry = new RoundedBoxGeometry(w, h, d, 1, radius);
      rounded.set(key, geometry);
    }
    return mesh(parent, geometry, material, x, y, z, cast);
  }

  function cylinder(parent: Group, material: Material, x: number, y: number, z: number, radius: number, height: number,
    { taper = 1, depthRadius = radius, sides = 20, cast = false } = {},
  ): Mesh {
    const key = `${taper}/${sides}`;
    let geometry = cylinders.get(key);
    if (!geometry) {
      geometry = new CylinderGeometry(taper, 1, 1, sides);
      cylinders.set(key, geometry);
    }
    const part = mesh(parent, geometry, material, x, y, z, cast);
    part.scale.set(radius, height, depthRadius);
    return part;
  }

  function ball(parent: Group, material: Material, x: number, y: number, z: number, rx: number, ry = rx, rz = rx): Mesh {
    const part = mesh(parent, sphere, material, x, y, z);
    part.scale.set(rx, ry, rz);
    return part;
  }

  function group(parent: Group, name: string, x: number, z: number, yaw = 0): Group {
    const child = new Group();
    child.name = name;
    child.position.set(x, 0, z);
    child.rotation.y = yaw;
    parent.add(child);
    return child;
  }

  function blocks(parent: Group, material: Material, pieces: Block[]): void {
    const batch = new InstancedMesh(cube, material, pieces.length);
    const pose = new Object3D();
    const tint = new Color();
    for (const [i, [x, y, z, w, h, d, color]] of pieces.entries()) {
      pose.position.set(x, y, z);
      pose.scale.set(w, h, d);
      pose.updateMatrix();
      batch.setMatrixAt(i, pose.matrix);
      batch.setColorAt(i, tint.setHex(color));
    }
    batch.receiveShadow = true;
    parent.add(batch);
  }

  function plaque(parent: Group, title: string, x: number, y: number, z: number, w: number, h: number, lit = false): void {
    bevel(parent, brass, x, y, z, w + 2, h + 2, 1.3, 0.48);
    const texture = canvasTexture(384, 128, (ctx) => {
      ctx.fillStyle = '#172f2b';
      ctx.fillRect(0, 0, 384, 128);
      ctx.strokeStyle = '#c29452';
      ctx.lineWidth = 2;
      ctx.strokeRect(11, 11, 362, 106);
      ctx.fillStyle = '#f6d89c';
      spade(ctx, 37, 64, 28);
      spade(ctx, 347, 64, 28);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '700 48px "Songti SC", "Noto Serif CJK SC", serif';
      ctx.fillText(title, 192, 66, 270);
    });
    const material = lit ? new MeshBasicMaterial({ map: texture }) : new MeshStandardMaterial({ map: texture, roughness: 0.88 });
    const face = mesh(parent, plane, material, x, y, z + 0.67);
    face.scale.set(w, h, 1);
  }

  function ovalBand(parent: Group, material: Material, rings: OvalRing[], cast = false): void {
    const segments = 64;
    const points: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];
    for (const [rx, rz, y] of rings) {
      for (let i = 0; i < segments; i++) {
        const angle = i * 2 * Math.PI / segments;
        const x = rx * Math.cos(angle);
        const z = rz * Math.sin(angle);
        points.push(x, y, z);
        uvs.push(0.5 + x / 300, 0.5 + z / 220);
      }
    }
    for (let r = 0; r < rings.length - 1; r++) {
      for (let i = 0; i < segments; i++) {
        const a = r * segments + i;
        const b = r * segments + (i + 1) % segments;
        indices.push(a, b, a + segments, b, b + segments, a + segments);
      }
    }
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute(points, 3));
    geometry.setAttribute('uv', new Float32BufferAttribute(uvs, 2));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    mesh(parent, geometry, material, 0, 0, 0, cast);
  }

  function oakFloor(): void {
    const structure = group(root, 'Timber floor and exposed joists', 0, 0);
    box(structure, base, WIDTH / 2, -4.98, DEPTH / 2, WIDTH, 8.44, DEPTH);
    box(structure, endGrain, WIDTH / 2, -2.8, DEPTH + 0.4, WIDTH, 4.3, 1.7);
    box(structure, endGrain, WIDTH + 0.4, -2.8, DEPTH / 2, 1.7, 4.3, DEPTH);
    box(structure, woodTrim, WIDTH / 2, -1, DEPTH + 1.3, WIDTH, 0.65, 0.6);
    box(structure, woodTrim, WIDTH + 1.3, -1, DEPTH / 2, 0.6, 0.65, DEPTH);
    const colors = [0x62432e, 0x765137, 0x6b4932, 0x865d41, 0x604333, 0x795339, 0x6c4a3d];
    const boards: Block[] = [];
    for (let row = 0; row < 30; row++) {
      let x = -((row * 29) % 71);
      while (x < WIDTH) {
        const end = Math.min(WIDTH, x + 56 + random() * 48);
        const start = Math.max(0, x);
        // The drawn ends at each cut stay flush with the foundation.
        if (end - start > 0.58) {
          boards.push([(start + end) / 2, -0.39, row * 12 + 6, end - start - 0.58, 0.78, 11.54,
            colors[Math.floor(random() * colors.length)]]);
        }
        x = end;
      }
    }
    blocks(structure, floor, boards);
  }

  function wall(name: string, x: number, z: number, yaw: number, length: number, height: number): void {
    const wall = group(root, name, x, z, yaw);
    box(wall, mortaredWall, length / 2, height / 2, 3.6, length, height, 7.2, true);
    const tones = [0x573a36, 0x634039, 0x67463f, 0x583431, 0x744940, 0x593735];
    const bricks: Block[] = [];
    for (let y = 16, row = 0; y + 5.5 < height; y += 6, row++) {
      for (let x = row % 2 ? -10 : 0; x < length; x += 20) {
        const start = Math.max(0, x);
        const end = Math.min(length, x + 20);
        bricks.push([(end + start) / 2, y + 2.8, 7.3, end - start - 0.7, 5.2,
          0.9 + random() * 0.4, tones[Math.floor(random() * tones.length)]]);
      }
    }
    blocks(wall, brick, bricks);
    box(wall, darkWood, length / 2, 7.8, 8.2, length, 15.6, 2.2);
    for (let start = 0; start < length; start += 26) {
      const width = Math.min(26, length - start);
      if (width < 5) break;
      box(wall, walnut, start + width / 2, 7.4, 9.4, width - 3, 9.9, 0.7);
      box(wall, endGrain, start + width / 2, 7.4, 9.8, width - 5.2, 8.1, 0.4);
    }
    box(wall, woodTrim, length / 2, 15.7, 9, length, 1.5, 3.8);
    box(wall, darkWood, length / 2, 1.65, 9.1, length, 3.3, 3.15);
    box(wall, darkWood, length / 2, height - 1.9, 4.4, length, 4.15, 9.2);
    box(wall, woodTrim, length / 2, height - 0.4, 5, length, 0.9, 10);
    for (const pier of [4, length - 4]) {
      bevel(wall, darkWood, pier, height / 2, 7.4, 7.2, height, 7.5, 0.7, true);
      box(wall, walnut, pier, height / 2, 11.3, 3.5, height - 7.2, 0.65);
    }
  }

  function cutEdges(): void {
    const cuts = group(root, 'Low cutaway edges', 0, 0);
    for (const [from, to] of [[0, 19], [74, WIDTH]]) {
      box(cuts, darkWood, (from + to) / 2, 2.25, DEPTH - 1.7, to - from, 4.5, 3.4);
      box(cuts, woodTrim, (to + from) / 2, 4.35, DEPTH - 1.6, to - from, 0.9, 3.7);
    }
    box(cuts, darkWood, WIDTH - 2.2, 3, DEPTH / 2, 4.4, 6, DEPTH);
    box(cuts, woodTrim, WIDTH - 2.4, 6.05, DEPTH / 2, 4.9, 0.9, DEPTH);
    box(cuts, darkWood, 1.9, 3, 326, 3.8, 6, 68);
    box(cuts, walnut, 2.4, 5.9, 326, 4.8, 0.9, 68);
  }

  function pokerTable(x: number, z: number): void {
    const table = group(root, 'Poker table', x, z);
    cylinder(table, cloth(0x3e252f), 0, 0.09, 0, 143, 0.16, { depthRadius: 103, sides: 72 });
    ovalBand(table, matte(0x865448), [[136, 96, 0.18], [137.4, 97.4, 0.18]]);
    ovalBand(table, matte(0x52323b), [[129.5, 89.5, 0.18], [132.8, 92.8, 0.18]]);
    for (const lx of [-70, 70]) {
      bevel(table, darkWood, lx, 1.5, 0, 21, 3, 41, 1.2, true);
      bevel(table, walnut, lx, 3.65, 0, 18, 1.3, 35, 0.4);
      bevel(table, darkWood, lx, 10.2, 0, 12.5, 15, 22, 1.6, true);
      bevel(table, brass, lx, 11.2, 11.05, 5, 10, 0.85, 0.3);
      bevel(table, walnut, lx, 17.1, 0, 26, 3.1, 35, 1, true);
    }
    bevel(table, darkWood, 0, 6.2, 0, 133, 5.5, 8.5, 1, true);
    cylinder(table, endGrain, 0, 18, 0, 102, 4.1, { depthRadius: 51, sides: 64, taper: 1.035, cast: true });
    ovalBand(table, walnut, [[102.9, 53.2, 23.8], [108, 57, 22.7], [107.6, 56.7, 19.5], [102.3, 51.5, 18.9]], true);
    ovalBand(table, brass, [[107.6, 56.6, 21.05], [108.05, 57.05, 20.84], [108, 57, 20.4], [107.55, 56.6, 20.24]]);
    ovalBand(table, oxblood, [[95.3, 44.2, 24.75], [96.5, 45.6, 25], [105.5, 54.5, 25],
      [108.1, 57.3, 24.4], [108.3, 57.5, 23.35], [107.9, 57.05, 22.7]], true);
    ovalBand(table, stitch, [[104.7, 53.9, 25.015], [105.05, 54.25, 25.015]]);
    cylinder(table, cloth(0x247e58), 0, 24.55, 0, 96.3, 0.9, { depthRadius: 45.45, sides: 64 });
    ovalBand(table, matte(0x76a581), [[82, 35.2, 25.015], [82.46, 35.66, 25.015]]);

    for (let i = 0; i < 9; i++) {
      const theta = (-90 + i * 40) * Math.PI / 180;
      const hx = Math.cos(theta) * 100.7;
      const hz = Math.sin(theta) * 49.75;
      cylinder(table, brass, hx, 25.07, hz, 2.25, 0.25, { sides: 12 });
      cylinder(table, base, hx, 25.23, hz, 1.53, 0.09, { sides: 12 });
    }
  }

  function pokerChair(parent: Group, name: string, x: number, z: number, yaw: number): void {
    const chair = group(parent, name, x, z, yaw);
    const width = 18.2;
    const legX = width / 2 - 2.1;
    for (const sx of [-1, 1]) {
      for (const lz of [-5.7, 5.5]) {
        const leg = bevel(chair, darkWood, sx * legX, 3.5, lz, 2.35, 7.1, 2.35, 0.4, true);
        leg.rotation.z = sx * 0.08;
        box(chair, brass, sx * (legX + 0.2), 0.65, lz, 2.4, 1.2, 2.4);
      }
      bevel(chair, walnut, sx * (width / 2 - 1.9), 12.4, -6.6, 2.7, 11.7, 2.7, 0.6, true).rotation.x = 0.09;
    }
    bevel(chair, walnut, 0, 6.2, 0, width - 0.2, 2.6, 14.4, 0.9, true);
    bevel(chair, upholstery, 0, 7.55, 0, width, 2.9, 14.2, 1.35, true);
    const back = bevel(chair, walnut, 0, 16.6, -7.2, width, 8.6, 3, 1.35, true);
    back.rotation.x = 0.11;
    bevel(chair, upholsteryShade, 0, 16.65, -5.85, width - 4.8, 6.5, 1.6, 0.76).rotation.x = 0.11;
    bevel(chair, upholstery, 0, 16.75, -8.73, width - 4.5, 5.85, 1, 0.44).rotation.x = 0.11;
    for (const tx of [-0.25 * width, 0, 0.25 * width]) {
      ball(chair, brass, tx, 16.9, -9.32, 0.35, 0.35, 0.3);
    }
    box(chair, brass, 0, 5.9, 7.3, width - 3.8, 0.55, 0.45);
  }

  function bar(x: number, z: number, width: number): void {
    const bar = group(root, 'Bar and bottle display', x, z);
    const span = width - 10;
    bevel(bar, darkWood, 0, 8.6, 28, span, 17.2, 21.2, 1.15, true);
    bevel(bar, walnut, 0, 17.8, 27, width, 3.4, 25.4, 1.1, true);
    bevel(bar, woodTrim, 0, 19.35, 27, width - 3.5, 1.5, 24.1, 0.7);
    box(bar, oxblood, 0, 8.5, 38.7, span - 5, 14, 1.5);
    for (let i = 0; i < 12; i++) {
      const pitch = (span - 9) / 12;
      const px = (i - 5.5) * pitch;
      bevel(bar, walnut, px, 8.65, 39.7, pitch - 2.7, 11.8, 1.1, 0.5);
      box(bar, endGrain, px, 8.65, 40.3, pitch - 5.2, 9.8, 0.65);
      box(bar, woodTrim, px, 12.7, 40.65, pitch - 5.4, 0.55, 0.25);
    }
    box(bar, darkWood, 0, 2.1, 40.4, span + 1, 3.4, 3.2);
    box(bar, brass, 0, 15.2, 40.75, span, 1, 0.86);
    for (const px of [-0.46, -0.23, 0, 0.23, 0.46]) box(bar, brass, px * span, 3.8, 42, 1.7, 1.9, 5.4);
    box(bar, brass, 0, 3.8, 44.7, span - 12, 1.25, 1.3);

    const shelf = group(bar, 'Backbar', 0, -20);
    bevel(shelf, darkWood, 0, 37, 3.7, span - 10, 39, 9, 1.25, true);
    box(shelf, darkJade, 0, 37.6, 8.4, span - 16, 33.7, 1.2);
    for (let i = 0; i < 6; i++) {
      const px = (i - 2.5) * (span - 17) / 5;
      bevel(shelf, walnut, px, 37.8, 10.8, 3.5, 36, 8.8, 0.55, true);
      box(shelf, brass, px, 37, 15.25, 0.75, 31.6, 0.4);
    }
    for (const sy of [22, 37, 53]) {
      bevel(shelf, walnut, 0, sy, 11.15, span - 10, 2.1, 12.6, 0.65, true);
      box(shelf, woodTrim, 0, sy - 0.15, 17.6, span - 10, 0.6, 0.45);
    }
    bevel(shelf, woodTrim, 0, 57, 8.9, span - 4, 3, 14.3, 0.9, true);
    for (let i = 0; i < 5; i++) {
      const px = (i - 2) * (span - 17) / 5;
      box(shelf, blackenedMetal, px, 51.8, 13.2, 26, 0.95, 2.5);
      box(shelf, candle, px, 51.3, 13.2, 24, 0.2, 1.3);
    }

    const bottleShapes = [
      [[0, 0], [0.79, 0], [1, 0.08], [1, 0.62], [0.87, 0.73], [0.42, 0.79], [0.39, 1], [0, 1]],
      [[0, 0], [0.86, 0], [1, 0.08], [1, 0.63], [0.58, 0.78], [0.33, 0.88], [0.33, 1], [0, 1]],
      [[0, 0], [0.66, 0], [1, 0.21], [0.94, 0.48], [0.51, 0.68], [0.47, 0.94], [0.57, 0.96], [0.57, 1], [0, 1]],
    ].map((outline) => new LatheGeometry(outline.map(([r, y]) => new Vector2(r, y)), 12));
    const bottleColors = [0x2b7553, 0xa95a2f, 0x944757, 0x3f8190, 0x7b8b43, 0xbd843b].map((color) => matte(color, 0.31));
    const labelInk = matte(0x865032);
    for (let row = 0; row < 2; row++) {
      for (let bay = 0; bay < 5; bay++) {
        const bayWidth = (span - 17) / 5;
        for (let i = 0; i < 4; i++) {
          const px = (bay - 2) * bayWidth + (i - 1.5) * (bayWidth / 5.4) + random() * 2.15;
          const py = row ? 38.05 : 23.05;
          const pz = 10.3 + random() * 2;
          const kind = (bay + row + i) % bottleShapes.length;
          const h = 7.8 + random() * 5.6;
          const r = 1.7 + random() * 1.2;
          const glass = mesh(shelf, bottleShapes[kind], bottleColors[(bay * 3 + i + row * 2) % bottleColors.length], px, py, pz);
          glass.scale.set(r, h, r);
          cylinder(shelf, i % 2 ? brass : oxblood, px, py + h + 0.06, pz, r * [0.43, 0.38, 0.57][kind], 0.96, { sides: 10 });
          box(shelf, i % 3 ? cream : oxblood, px, py + h * 0.39, pz + r * 0.94, r * 1.27, h * 0.23, r * 0.24);
          box(shelf, i % 3 ? labelInk : gold, px, py + h * 0.4, pz + r * 1.07, r * 0.71, 0.4, 0.08);
        }
      }
    }
    for (const px of [-width * 0.35, width * 0.3]) {
      bevel(bar, blackenedMetal, px, 20.35, 23, 11.5, 1.25, 8.6, 0.5);
      cylinder(bar, brass, px, 26, 23, 1.55, 11.1, { sides: 12, cast: true });
      bevel(bar, brass, px, 31, 24.85, 3.1, 3, 6.8, 1.2);
      cylinder(bar, brass, px, 29.7, 28, 0.9, 2.6, { sides: 12 });
      bevel(bar, darkWood, px, 32.4, 28.2, 1.4, 5.2, 1.6, 0.55).rotation.x = -0.42;
    }
    bevel(bar, darkWood, width * 0.08, 20.05, 28, 20, 0.85, 11.2, 0.4);
    for (const px of [-4.8, 0, 4.8]) {
      cylinder(bar, candle, width * 0.08 + px, 22.2, 28, 1.45, 3.6, { taper: 1.25, sides: 12 });
      cylinder(bar, gold, width * 0.08 + px, 24, 28, 1.75, 0.26, { sides: 12 });
    }
  }

  function stool(x: number, z: number, yaw: number): void {
    // Bar activities stand at the anchor, between the stool and counter.
    const stool = group(root, 'Bar stool', x - Math.sin(yaw) * 11, z - Math.cos(yaw) * 11, yaw);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const leg = bevel(stool, walnut, sx * 4.9, 4.8, sz * 4.9, 1.8, 9.8, 1.8, 0.45, true);
        leg.rotation.z = sx * 0.15;
        leg.rotation.x = -sz * 0.15;
      }
    }
    box(stool, brass, 0, 3.8, 5.2, 11, 1, 1);
    box(stool, brass, 0, 3.8, -5.2, 11, 1, 1);
    for (const x of [-5.2, 5.2]) box(stool, brass, x, 3.8, 0, 1, 1, 11);
    cylinder(stool, woodTrim, 0, 9.5, 0, 7.1, 2.15, { sides: 20, cast: true });
    cylinder(stool, upholstery, 0, 11.25, 0, 7.2, 2.2, { taper: 0.86, sides: 20, cast: true });
  }

  function noticeBoard(x: number, z: number, width: number): void {
    const board = group(root, 'Notice board', x, z);
    const cork = canvasTexture(192, 112, (ctx) => {
      ctx.fillStyle = '#886044';
      ctx.fillRect(0, 0, 192, 112);
      for (let i = 0; i < 2500; i++) {
        ctx.fillStyle = i % 2 ? 'rgba(57,34,28,.27)' : 'rgba(246,181,109,.29)';
        ctx.fillRect(random() * 192, random() * 112, 0.55 + random() * 2, 0.6 + random() * 1.6);
      }
    });
    bevel(board, darkWood, 0, 41.5, 0, width, 41, 5.8, 1.25, true);
    bevel(board, woodTrim, 0, 41.5, 2.8, width - 2.1, 38.7, 2.6, 0.95);
    box(board, new MeshStandardMaterial({ map: cork, roughness: 0.97 }), 0, 41.3, 4.12, width - 8.4, 33, 0.55);
    plaque(board, '公告栏', 0, 60.4, 5, 28, 6.5);
    box(board, walnut, 0, 24.2, 6, width - 5.5, 1.9, 5.6);

    const notices = [
      [-0.37, 45, 10.8, 16, 0.11, '#fae8bc', '牌局'],
      [-0.22, 38, 12, 14.2, -0.09, '#cee1c0', '须知'],
      [-0.07, 46, 14, 16.4, -0.065, '#efca97', '公告'],
      [0.1, 40, 12.6, 15, 0.12, '#fbe2b6', '本周'],
      [0.23, 46, 11, 15.8, -0.17, '#ddc8b4', '消息'],
      [0.36, 39, 12, 14.5, 0.08, '#efcc9d', '提醒'],
    ] as const;
    for (const [ratio, y, w, h, angle, color, title] of notices) {
      const paper = canvasTexture(64, 96, (ctx) => {
        ctx.fillStyle = color;
        ctx.fillRect(0, 0, 64, 96);
        ctx.fillStyle = '#613f37';
        ctx.font = 'bold 16px serif';
        ctx.fillText(title, 8, 23);
        ctx.fillStyle = '#8d6e4e';
        for (let row = 0; row < 6; row++) ctx.fillRect(8, 35 + 7 * row, 26 + random() * 21, 1.65);
        if (ratio > 0) {
          ctx.fillStyle = '#a34246';
          spade(ctx, 47, 79, 10);
        }
      });
      const page = box(board, new MeshStandardMaterial({ map: paper, roughness: 0.95 }), width * ratio, y, 4.65, w, h, 0.34);
      page.rotation.z = angle;
      const tackX = width * ratio - (h / 2 - 1.5) * Math.sin(angle);
      const tackY = y + (h / 2 - 1.5) * Math.cos(angle);
      ball(board, ratio > 0 ? brass : oxblood, tackX, tackY, 5.2, 0.48);
    }
  }

  function cashier(x: number, z: number, width: number): void {
    const kiosk = group(root, 'Cashier kiosk', x, z);
    bevel(kiosk, darkJade, 0, 9.2, 0, width, 18.4, 36, 1.45, true);
    bevel(kiosk, walnut, 0, 18.6, 1, width + 3.3, 3.3, 38, 0.96, true);
    bevel(kiosk, woodTrim, 0, 20, 0.8, width + 1.15, 1, 36.9, 0.45);
    box(kiosk, jade, 0, 9.8, 18.15, width - 5.7, 13.5, 1.2);
    box(kiosk, darkJade, 0, 3, 18.6, width, 4.2, 2.8);
    for (let i = -11; i <= 11; i++) {
      const bx = i * (width - 7) / 24;
      bevel(kiosk, i % 4 === 0 ? brass : jade, bx, 9.7, 18.95, 1.45, 11.6, 1.2, 0.45);
    }
    for (const sx of [-1, 1]) {
      for (const pz of [-16, 13]) {
        const px = sx * (width / 2 - 3);
        bevel(kiosk, darkJade, px, 33, pz, 4.8, 26, 4.8, 0.9, true);
        box(kiosk, brass, px, 33.1, pz + 2.5, 1.1, 23.2, 0.65);
      }
      box(kiosk, jade, sx * (width / 2 - 3), 25, -1.4, 2.6, 9, 24.5, true);
    }
    bevel(kiosk, darkJade, 0, 46, -1.6, width + 1.2, 5.6, 33.4, 1.2, true);
    box(kiosk, woodTrim, 0, 48.95, -1.6, width + 1.8, 0.95, 33.9);
    box(kiosk, darkJade, 0, 34.2, -16.8, width - 5.2, 24, 2.1, true);
    box(kiosk, candle, 0, 44.1, 14.65, width - 8, 0.75, 0.9);
    plaque(kiosk, '筹码兑换', 0, 45.8, 15.7, width * 0.74, 8, true);
    for (const sx of [-1, 1]) {
      const px = sx * (width / 2 - 7.2);
      bevel(kiosk, brass, px, 31.35, 13.75, 7.4, 15, 1.2, 0.58);
      box(kiosk, darkJade, px, 31.5, 14.45, 5.3, 13, 0.55);
      for (const offset of [-1.5, 0, 1.5]) box(kiosk, brass, px + offset, 31.5, 14.95, 0.56, 12.6, 0.55);
    }
    const register = bevel(kiosk, blackenedMetal, 11, 23.1, 9.1, 12, 5.2, 9.5, 0.92, true);
    register.rotation.y = -0.08;
    box(kiosk, darkJade, 11, 24.05, 13.9, 8.6, 1.85, 0.75);
    box(kiosk, brass, 11, 22.25, 14.27, 3.2, 0.55, 0.65);
    for (const position of [-2, 0, 2]) box(kiosk, cream, 11 + position, 25.8, 10, 1.15, 0.4, 1.15);
    bevel(kiosk, darkWood, -10, 21.1, 12, 11.1, 1.15, 7.8, 0.35).rotation.y = 0.22;
    box(kiosk, cream, -10, 21.76, 12, 9.2, 0.35, 6.5).rotation.y = 0.22;
  }

  function sofa(x: number, z: number, yaw: number): void {
    const sofa = group(root, 'Burgundy sofa', x, z, yaw);
    for (const lx of [-22, 22]) {
      for (const lz of [-7.9, 7.8]) bevel(sofa, walnut, lx, 1.8, lz, 3.8, 3.6, 3.7, 0.49, true);
      bevel(sofa, upholsteryShade, lx + Math.sign(lx) * 2.7, 8.2, -0.15, 6.1, 10.6, 20, 2.3, true);
      bevel(sofa, walnut, lx + Math.sign(lx) * 2.7, 11.7, 0.2, 4.6, 1.6, 16.4, 0.75);
    }
    bevel(sofa, walnut, 0, 4.65, 0, 53, 3.1, 19.4, 0.85, true);
    bevel(sofa, oxblood, 0, 6.2, 0, 46.5, 2.8, 19, 1.25, true);
    bevel(sofa, upholsteryShade, 0, 11.7, -8.75, 48, 11.4, 5.3, 2.15, true);
    bevel(sofa, upholstery, 0, 12.3, -6.9, 43, 9.7, 4.1, 1.9, true);
    bevel(sofa, walnut, 0, 8.2, -11.25, 44.4, 1.15, 1.05, 0.48);
    for (const sx of [-1, 1]) {
      bevel(sofa, upholstery, sx * 11.1, 7.55, 1.55, 21.65, 2.9, 15.15, 1.4, true);
      bevel(sofa, stitch, sx * 11.1, 8.1, 9, 17.2, 0.43, 0.55, 0.2);
    }
    for (let i = -4; i <= 4; i++) {
      ball(sofa, oxblood, i * 4.1, 13.8, -11.4, 0.64, 0.64, 0.5);
      ball(sofa, oxblood, i * 4.1 + 1.7, 12.2, -4.84, 0.55, 0.55, 0.37);
    }
  }

  function lounge(x: number, z: number, width: number, depth: number): void {
    const lounge = group(root, 'Lounge rug and coffee table', x, z);
    bevel(lounge, cloth(0x4c283a), 0, 0.13, 0, width + 8, 0.25, depth - 4, 0.12);
    const border = matte(0xa27552);
    for (const side of [-1, 1]) {
      box(lounge, border, 0, 0.28, side * (depth / 2 - 5), width + 1, 0.06, 0.82);
      box(lounge, border, side * (width / 2 + 1), 0.28, 0, 0.82, 0.06, depth - 10);
    }
    const table = group(lounge, 'Coffee table', -3, -depth / 2 + 24);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) bevel(table, darkWood, sx * 17, 3.8, sz * 5.2, 2.8, 7.8, 2.8, 0.6, true);
    }
    bevel(table, brass, 0, 7.15, 0, 44.3, 1.3, 16.2, 0.58);
    bevel(table, walnut, 0, 8.65, 0, 47, 2.1, 18.4, 0.99, true);
    bevel(table, darkJade, 0, 9.7, 0, 34, 0.4, 12.1, 0.19);
    const book = group(table, 'Closed notebook', -9, -0.85, 0.2);
    bevel(book, oxblood, 0, 10.68, 0, 8.8, 1.45, 6.6, 0.24);
    box(book, cream, 0, 10.62, 3.22, 8.35, 0.69, 0.5);
    box(book, gold, 0, 11.43, -0.5, 3, 0.15, 0.45);
    cylinder(table, cream, 8, 9.92, 1.7, 2.3, 0.55, { sides: 14 });
    cylinder(table, jade, 8, 11.25, 1.7, 1.55, 2.4, { taper: 1.05, sides: 14 });
    cylinder(table, darkWood, 8, 12.5, 1.7, 1.36, 0.18, { sides: 14 });
    const handle = mesh(table, new TorusGeometry(0.95, 0.2, 5, 12), jade, 9.75, 11.25, 1.7);
    handle.scale.x = 0.78;

    const pot = group(lounge, 'Potted rubber plant', width / 2 - 6, -depth / 2 + 18);
    cylinder(pot, walnut, 0, 4.15, 0, 4.7, 8.3, { taper: 1.36, cast: true, sides: 12 });
    cylinder(pot, brass, 0, 8.1, 0, 6.5, 1.35, { sides: 12 });
    cylinder(pot, base, 0, 8.83, 0, 5.7, 0.3, { sides: 12 });
    cylinder(pot, darkWood, 0, 13.7, 0, 0.57, 10, { taper: 0.68, sides: 8 });
    const leaf = matte(0x508355, 0.65);
    const leafShade = matte(0x326044, 0.69);
    for (let i = 0; i < 7; i++) {
      const angle = i * 2.4;
      const radius = i > 4 ? 2.5 : 4.1;
      const leafMesh = ball(pot, i % 2 ? leaf : leafShade, Math.cos(angle) * radius, 12.7 + i * 1.05,
        Math.sin(angle) * radius, 5.1 - i * 0.28, 0.75, 2.1);
      leafMesh.rotation.set(0, -angle, 0.41 + i * 0.026, 'YXZ');
    }
  }

  function entry(x: number, z: number): void {
    const door = group(root, 'Entrance door', x - 9, z + 46, 1.25);
    bevel(door, darkWood, 0, 23.7, 0, 37, 47.4, 5.4, 1.3, true);
    bevel(door, brass, 0, 23.7, 2.6, 32.8, 45, 1.8, 0.54);
    for (const sx of [-1, 1]) {
      const dx = sx * 7.35;
      bevel(door, darkJade, dx, 23.8, 3.6, 14.3, 43.1, 1.8, 0.75);
      bevel(door, jade, dx, 30.6, 4.5, 10.9, 21.2, 0.7, 0.3);
      bevel(door, candle, dx, 30.6, 4.85, 8.7, 18.8, 0.38, 0.18);
      box(door, darkWood, dx, 30.6, 5.1, 0.75, 19.4, 0.52);
      box(door, darkWood, dx, 31.2, 5.1, 9.35, 0.75, 0.52);
      bevel(door, jade, dx, 11.7, 4.72, 10.9, 10.8, 0.75, 0.34);
      box(door, brass, sx * 2.4, 19.6, 4.9, 1.65, 4.5, 0.6);
      ball(door, gold, sx * 2.4, 19.65, 5.65, 0.95);
    }
    bevel(door, woodTrim, 0, 47.7, 0.65, 40.3, 2.5, 7.5, 0.86, true);
    bevel(door, darkWood, 0, 52.2, 0.6, 39.3, 9.7, 4.6, 1.17);
    plaque(door, '黑桃俱乐部', 0, 52.25, 3.1, 34.6, 8.45, true);
    bevel(door, brass, 0, 0.65, 5.25, 35, 1.3, 5.5, 0.55);
    bevel(door, cloth(0x692f43), 0, 0.15, 11.5, 27, 0.28, 9.8, 0.13);
    for (const sx of [-1, 1]) {
      box(door, blackenedMetal, sx * 18.6, 40.4, 4, 2.1, 7.2, 1.25);
      box(door, brass, sx * 18.6, 41, 6.1, 1.3, 1.2, 5.5);
      cylinder(door, candle, sx * 18.6, 38.8, 7.75, 1.9, 4.4, { taper: 0.78, sides: 8 });
      cylinder(door, brass, sx * 18.6, 41.25, 7.75, 2.35, 0.9, { taper: 0.46, sides: 8 });
      cylinder(door, brass, sx * 18.6, 36.45, 7.75, 1.72, 0.55, { sides: 8 });
    }

    const pedestal = group(root, 'Mascot pedestal', 30, 310);
    cylinder(pedestal, darkWood, 0, 1.2, 0, 12.4, 2.4, { sides: 24, cast: true });
    cylinder(pedestal, brass, 0, 2.48, 0, 11.6, 0.76, { sides: 24 });
    cylinder(pedestal, jade, 0, 8.3, 0, 10.7, 11.2, { taper: 0.92, sides: 24, cast: true });
    cylinder(pedestal, brass, 0, 14, 0, 10.3, 1.05, { sides: 24 });
    cylinder(pedestal, walnut, 0, 14.85, 0, 11.2, 1.2, { sides: 24, cast: true });
    cylinder(pedestal, upholsteryShade, 0, 15.73, 0, 10.05, 0.54, { sides: 24 });
    plaque(pedestal, '黑桃', 0, 8.4, 10, 9.3, 3.25);
  }

  function fan(x: number, z: number): Group {
    const fan = group(root, 'Wall fan', x, z);
    fan.position.y = 45;
    bevel(fan, blackenedMetal, 0, 0, -2.2, 11.5, 14.8, 3.5, 1.2, true);
    cylinder(fan, darkWood, 0, 0, -0.7, 10.7, 2.85, { sides: 24 }).rotation.x = Math.PI / 2;
    cylinder(fan, darkJade, 0, 0, 0.4, 9.3, 1.5, { sides: 24 }).rotation.x = Math.PI / 2;
    const rotor = group(fan, 'Fan rotor', 0, 1.9);
    for (let i = 0; i < 4; i++) {
      const blade = group(rotor, 'Blade', 0, 0);
      blade.rotation.z = i * Math.PI / 2;
      bevel(blade, brass, 1.1, 4.2, 0, 3.2, 6.95, 0.87, 0.41).rotation.z = -0.34;
    }
    mesh(fan, new TorusGeometry(10.35, 0.75, 6, 28), brass, 0, 0, 3.2);
    mesh(fan, new TorusGeometry(7, 0.33, 5, 24), brass, 0, 0, 3.43);
    for (let i = 0; i < 8; i++) {
      const angle = i * Math.PI / 4;
      const spoke = box(fan, brass, -Math.sin(angle) * 6.1, Math.cos(angle) * 6.1, 3.4, 0.31, 8.1, 0.43);
      spoke.rotation.z = angle;
    }
    ball(fan, blackenedMetal, 0, 0, 3.6, 2.3, 2.3, 1.1);
    ball(fan, brass, 0, 0, 4.53, 0.9, 0.9, 0.54);
    return rotor;
  }

  function batchRepeatedParts(): void {
    // Preserve each object's transform and shadow flags while sharing draw calls.
    const runs = new Map<string, Mesh[]>();
    root.updateMatrixWorld(true);
    root.traverse((object) => {
      if (!(object instanceof Mesh) || object instanceof InstancedMesh || Array.isArray(object.material)) return;
      const key = `${object.geometry.id}/${object.material.id}/${Number(object.castShadow)}/${Number(object.receiveShadow)}`;
      const run = runs.get(key);
      if (run) run.push(object);
      else runs.set(key, [object]);
    });
    const transform = new Matrix4();
    const inverse = new Matrix4().copy(root.matrixWorld).invert();
    for (const run of runs.values()) {
      if (run.length < 4) continue;
      const first = run[0];
      const batch = new InstancedMesh(first.geometry, first.material, run.length);
      batch.castShadow = first.castShadow;
      batch.receiveShadow = first.receiveShadow;
      for (const [i, part] of run.entries()) {
        batch.setMatrixAt(i, transform.multiplyMatrices(inverse, part.matrixWorld));
        part.removeFromParent();
      }
      root.add(batch);
    }
  }

  oakFloor();
  wall('Rear brick wall', 0, 0, 0, WIDTH, 72.5);
  wall('Left brick wall', 0, 288, Math.PI / 2, 288, 61);
  cutEdges();

  const seating = group(root, 'Poker seating', 0, 0);
  for (const { id, rect } of data.zones) {
    const x = rect.x + rect.w / 2;
    const z = rect.y + rect.h / 2;
    switch (id) {
      case 'poker-table':
        pokerTable(x, z);
        for (const anchor of data.anchors) {
          if (anchor.zone !== id || anchor.activity !== 'sit-at-table') continue;
          const { x: ax, y: az } = anchor.pos;
          pokerChair(seating, anchor.id, ax, az, Math.atan2(x - ax, z - az));
        }
        break;
      case 'bar':
        bar(x, rect.y, rect.w);
        for (const anchor of data.anchors) {
          if (anchor.zone === id && anchor.id.startsWith('stool')) stool(anchor.pos.x, anchor.pos.y, FACING[anchor.facing]);
        }
        break;
      case 'board':
        noticeBoard(x, rect.y, rect.w);
        break;
      case 'cashier':
        cashier(x, rect.y + 30, rect.w - 6);
        break;
      case 'lounge':
        lounge(x, z, rect.w, rect.h);
        for (const anchor of data.anchors) {
          if (anchor.zone === id && anchor.id.startsWith('sofa')) sofa(anchor.pos.x, anchor.pos.y, FACING[anchor.facing]);
        }
        break;
      case 'entry':
        entry(rect.x, rect.y);
        break;
    }
  }

  batchRepeatedParts();
  const rotor = fan(194, 13);
  return { root, update(time) { rotor.rotation.z = time * -1.8; } };
}
