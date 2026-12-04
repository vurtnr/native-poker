import type { With } from 'miniplex';
import {
  CanvasTexture, CatmullRomCurve3, CylinderGeometry, ExtrudeGeometry, Group,
  LatheGeometry, Mesh, MeshStandardMaterial, PlaneGeometry, Shape, SphereGeometry,
  SRGBColorSpace, TorusGeometry, TubeGeometry, Vector2, Vector3,
  type BufferGeometry,
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { Entity } from '../core/ecs';
import { clamp, deg2rad, lerp } from '../core/math';
import type { CharacterDef, Dir } from '../core/types';
import { samplePath } from '../world/waypoints';

const FACING: Record<Dir, number> = { down: 0, right: Math.PI / 2, up: Math.PI, left: -Math.PI / 2 };
const SKIN: Record<string, number> = {
  dealer: 0xffcc93, 'table-regular': 0xffc56b, bartender: 0xd98e58, regular: 0xe7a14d, newbie: 0xffd483, owner: 0xf3ac6b,
};
const STANDING_HIP = 11.8;
const SEATED_HIP = 2.75;
const CHAIR_TOP = 9;

function plastic(color: number | string, roughness = 0.34, metalness = 0): MeshStandardMaterial {
  return new MeshStandardMaterial({ color, roughness, metalness });
}

function part(parent: Group, geometry: BufferGeometry, material: MeshStandardMaterial, x: number, y: number, z: number) {
  const mesh = new Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function block(parent: Group, material: MeshStandardMaterial, w: number, h: number, d: number, radius: number, x: number, y: number, z: number) {
  return part(parent, new RoundedBoxGeometry(w, h, d, 2, radius), material, x, y, z);
}

function joint(parent: Group, x: number, y: number, z: number): Group {
  const group = new Group();
  group.position.set(x, y, z);
  parent.add(group);
  return group;
}

function mould(shape: Shape, depth: number, bevel: number): ExtrudeGeometry {
  return new ExtrudeGeometry(shape, {
    depth, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, steps: 1, curveSegments: 8,
  }).translate(0, 0, -depth / 2);
}

function polygon(points: ReadonlyArray<readonly [number, number]>): Shape {
  const shape = new Shape(points.map(([x, y]) => new Vector2(x, y)));
  shape.closePath();
  return shape;
}

function printed(parent: Group, surface: BufferGeometry, x: number, y: number, z: number, paint: (g: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const g = canvas.getContext('2d')!;
  g.lineCap = 'round';
  g.lineJoin = 'round';
  paint(g);
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  const mesh = part(parent, surface, new MeshStandardMaterial({ map, alphaTest: 0.28, roughness: 0.48, polygonOffset: true, polygonOffsetFactor: -1 }), x, y, z);
  mesh.castShadow = false;
  return mesh;
}

function ink(g: CanvasRenderingContext2D, color: string, points: ReadonlyArray<readonly [number, number]>, width = 0) {
  g.beginPath();
  g.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) {
    const [x, y] = points[i];
    g.lineTo(x, y);
  }
  if (width) {
    g.strokeStyle = color;
    g.lineWidth = width;
    g.stroke();
  } else {
    g.closePath();
    g.fillStyle = color;
    g.fill();
  }
}

function dot(g: CanvasRenderingContext2D, color: string, x: number, y: number, rx: number, ry = rx) {
  g.fillStyle = color;
  g.beginPath();
  g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  g.fill();
}

function spade(): Shape {
  const shape = new Shape();
  shape.moveTo(0, 1.4);
  shape.bezierCurveTo(-.42, .78, -1.3, .37, -1.3, -.26);
  shape.bezierCurveTo(-1.3, -.95, -.47, -1.03, -.13, -.57);
  shape.lineTo(-.43, -1.25);
  shape.lineTo(.43, -1.25);
  shape.lineTo(.13, -.57);
  shape.bezierCurveTo(.47, -1.03, 1.3, -.95, 1.3, -.26);
  shape.bezierCurveTo(1.3, .37, .42, .78, 0, 1.4);
  return shape;
}

function face(g: CanvasRenderingContext2D, role: string) {
  const dark = '#2b1922';
  const dealer = role === 'dealer';
  const owner = role === 'owner';
  const regular = role === 'regular';
  const newbie = role === 'newbie';
  for (const x of [37, 91]) {
    const sign = x < 64 ? -1 : 1;
    ink(g, regular ? '#686269' : '#5b3227', [[x - 11, 33], [x, dealer ? 25 : 28], [x + 11, 32 + sign * 3]], owner ? 7 : regular ? 3 : 5);
    dot(g, dark, x, 50, dealer ? 10 : 8, newbie ? 13 : 10);
    dot(g, '#fff4d1', x - 2.6, 46, 2.6, 3);
    if (dealer) ink(g, dark, [[x, 48], [x + 12 * sign, 45], [x + 16 * sign, 39]], 4);
    if (newbie) {
      dot(g, '#bc6747', x - 7, 73, 2.1);
      dot(g, '#bc6747', x + 1, 68, 2.1);
      dot(g, '#bc6747', x + 8, 73, 1.8);
    }
  }
  if (regular) {
    g.lineWidth = 5;
    g.strokeStyle = '#2b222a';
    for (const x of [20, 74]) {
      g.beginPath();
      g.roundRect(x, 37, 34, 27, 7);
      g.stroke();
    }
    ink(g, dark, [[53, 46], [64, 43], [75, 46]], 4);
    ink(g, '#ab6943', [[24, 77], [31, 83]], 3);
    ink(g, '#ab6943', [[104, 77], [97, 83]], 3);
  }
  ink(g, '#b36c43', [[63, 58], [59, 68], [67, 70]], 3);
  if (role === 'bartender') {
    ink(g, '#553029', [[41, 77], [48, 80], [56, 74], [64, 76], [72, 74], [81, 80], [88, 77], [84, 86], [73, 87], [64, 82], [55, 87], [45, 86]]);
    ink(g, dark, [[55, 94], [65, 97], [75, 92]], 4);
  } else if (owner) {
    ink(g, '#563338', [[40, 78], [52, 73], [64, 77], [76, 73], [88, 78], [79, 83], [64, 81], [50, 83]]);
    ink(g, dark, [[49, 88], [60, 92], [73, 92], [82, 87]], 4);
    ink(g, '#563338', [[57, 98], [71, 98], [69, 105], [60, 105]]);
  } else if (newbie || regular) {
    ink(g, dark, [[46, 80], [59, 85], [72, 84], [82, 78], [79, 92], [71, 102], [58, 102], [49, 95]]);
    ink(g, '#fff4df', [[49, 83], [62, 87], [77, 83], [73, 91], [56, 91]]);
  } else {
    ink(g, dealer ? '#a62249' : dark, [[46, 86], [59, 92], [72, 91], [83, 79]], dealer ? 7 : 5);
    if (dealer) dot(g, '#ffe7df', 63, 89, 8, 2.2);
  }
}

function outfit(g: CanvasRenderingContext2D, def: CharacterDef) {
  const accent = def.palette.accessory;
  switch (def.role) {
    case 'dealer':
      ink(g, '#fff2e0', [[38, 3], [91, 3], [84, 39], [64, 52], [44, 36]]);
      ink(g, '#151424', [[42, 18], [64, 28], [85, 18], [85, 42], [64, 34], [42, 42]]);
      dot(g, '#d0a568', 64, 30, 4);
      ink(g, '#76668f', [[14, 39], [37, 61], [44, 105], [36, 124]], 4);
      ink(g, '#76668f', [[114, 39], [91, 61], [84, 105], [92, 124]], 4);
      ink(g, accent, [[88, 63], [106, 63], [106, 70], [88, 70]]);
      break;
    case 'table-regular':
      ink(g, '#24232b', [[0, 27], [20, 9], [54, 47], [73, 47], [106, 9], [128, 27], [118, 124], [10, 124]]);
      ink(g, '#51505b', [[20, 9], [52, 50], [48, 71], [12, 33]]);
      ink(g, '#51505b', [[106, 9], [76, 50], [81, 71], [116, 33]]);
      ink(g, accent, [[43, 12], [64, 21], [84, 11], [86, 38], [64, 31], [43, 38]]);
      dot(g, '#792d31', 64, 25, 6);
      for (const y of [64, 85, 105]) dot(g, '#ddcba1', 64, y, 3.6);
      ink(g, '#f5dfb0', [[88, 65], [104, 62], [105, 67], [89, 71]]);
      break;
    case 'bartender':
      ink(g, '#1e292a', [[33, 27], [96, 27], [113, 128], [16, 128]]);
      ink(g, '#c09565', [[20, 2], [37, 39]], 9);
      ink(g, '#c09565', [[106, 2], [91, 39]], 9);
      for (const x of [37, 91]) dot(g, '#f9d299', x, 38, 4);
      ink(g, '#61706a', [[46, 68], [83, 67], [84, 108], [47, 108], [46, 68]], 3);
      ink(g, accent, [[57, 75], [58, 53], [65, 48], [70, 54], [68, 75]], 3);
      ink(g, '#b68459', [[72, 75], [81, 54]], 4);
      break;
    case 'regular':
      ink(g, '#742d33', [[7, 12], [48, 10], [62, 38], [80, 8], [118, 12], [104, 41], [64, 51], [25, 40]]);
      for (const y of [50, 95]) ink(g, '#f5c98d', [[1, y], [127, y]], 4);
      ink(g, '#492633', [[62, 40], [62, 126]], 7);
      ink(g, '#df9b72', [[63, 50], [63, 126]], 2);
      dot(g, accent, 93, 63, 11);
      ink(g, '#683535', [[86, 63], [93, 57], [100, 63], [97, 67], [89, 67]]);
      break;
    case 'newbie':
      ink(g, '#246345', [[9, 4], [36, 10], [63, 29], [93, 9], [117, 4], [106, 27], [63, 45], [19, 25]]);
      ink(g, '#e7d59c', [[48, 35], [48, 63], [45, 73]], 4);
      ink(g, '#e7d59c', [[78, 34], [81, 68]], 4);
      ink(g, '#205c42', [[35, 86], [92, 86], [104, 109], [96, 123], [30, 123], [22, 109]]);
      ink(g, '#7abd86', [[25, 107], [38, 90], [88, 90], [101, 107]], 3);
      ink(g, accent, [[93, 48], [108, 45], [110, 53], [95, 56]]);
      break;
    case 'owner':
      ink(g, '#39324e', [[15, 11], [41, 5], [64, 64], [87, 5], [113, 11], [95, 48], [68, 86], [64, 124], [57, 86], [32, 48]]);
      ink(g, '#e4cca8', [[47, 5], [81, 5], [64, 46]]);
      ink(g, '#7e4769', [[58, 12], [70, 12], [68, 43], [64, 52], [60, 43]]);
      ink(g, accent, [[88, 53], [104, 53], [102, 59], [88, 59]]);
      for (const y of [78, 97, 116]) dot(g, '#c39565', 64, y, 3);
      break;
  }
}

function outfitBack(g: CanvasRenderingContext2D, def: CharacterDef) {
  switch (def.role) {
    case 'dealer':
      ink(g, '#76668f', [[13, 83], [44, 91], [84, 91], [115, 83]], 3);
      dot(g, def.palette.accessory, 64, 91, 4);
      break;
    case 'table-regular':
      ink(g, '#262530', [[23, 8], [45, 4], [63, 22], [83, 4], [105, 8], [122, 123], [6, 123]]);
      ink(g, '#51505b', [[63, 25], [63, 124]], 3);
      ink(g, '#34323c', [[19, 91], [43, 102], [85, 102], [111, 91]], 7);
      dot(g, '#be9e70', 64, 103, 4);
      break;
    case 'bartender':
      ink(g, '#c09565', [[21, 5], [98, 99], [121, 101]], 7);
      ink(g, '#c09565', [[107, 5], [30, 99], [7, 101]], 7);
      ink(g, '#a47859', [[41, 100], [65, 94], [83, 101]], 5);
      break;
    case 'regular':
      ink(g, '#742d33', [[4, 22], [45, 9], [84, 9], [124, 22], [111, 38], [17, 38]]);
      for (const y of [50, 95]) ink(g, '#f5c98d', [[1, y], [127, y]], 4);
      ink(g, '#e4a479', [[45, 21], [83, 21]], 3);
      break;
    case 'newbie':
      ink(g, '#246345', [[6, 8], [32, 4], [63, 17], [94, 4], [122, 8], [110, 37], [83, 52], [64, 57], [43, 52], [17, 37]]);
      ink(g, '#7abd86', [[21, 21], [43, 39], [64, 46], [86, 39], [108, 21]], 4);
      ink(g, '#246345', [[9, 110], [40, 116], [88, 116], [119, 110]], 4);
      break;
    case 'owner':
      ink(g, '#39324e', [[13, 12], [32, 31], [64, 41], [96, 31], [115, 12]], 6);
      ink(g, '#504263', [[8, 99], [39, 106], [89, 106], [121, 99]], 4);
      dot(g, def.palette.accessory, 63, 105, 5);
      break;
  }
}

function hair(head: Group, def: CharacterDef) {
  const color = plastic(def.palette.hair, 0.3);
  const ridge = plastic(def.palette.hair, 0.48);
  ridge.color.multiplyScalar(1.24);
  switch (def.hairStyle) {
    case 'short':
      block(head, color, 9.65, 3.2, 8.75, 1.48, 0, 7.7, -.35);
      block(head, color, 8.9, 3.6, 2.1, .9, 0, 6.1, -3.24);
      block(head, color, 7.8, 2.1, 4.25, .98, -.57, 8.4, 2.42).rotation.z = -.19;
      block(head, ridge, 5.3, .3, .34, .13, -.6, 9.25, 3.1).rotation.z = -.19;
      break;
    case 'brown':
      block(head, color, 9.8, 2.9, 8.85, 1.35, 0, 7.65, -.15);
      block(head, color, 9.15, 3.4, 2.0, .9, 0, 6.03, -3.62);
      for (let i = 0; i < 3; i++) {
        block(head, i === 1 ? ridge : color, 2.55, 2.35, 4.7, 1.1, -2.5 + i * 2.2, 8.4 + i * .43, 1.62).rotation.z = -.35;
      }
      break;
    case 'grey':
      block(head, color, 9.85, 3.55, 3.5, 1.12, 0, 6.0, -2.78);
      for (const side of [-1, 1]) {
        block(head, color, 2.4, 3.5, 6.53, 1.05, side * 4.1, 5.68, -.37).rotation.z = -.19 * side;
        block(head, ridge, .45, 1.45, 4.15, .21, side * 5.02, 6.55, -.23).rotation.x = -.18;
      }
      block(head, color, 6.4, 1.3, 2.4, .58, -.65, 8.1, -2.05).rotation.z = -.22;
      break;
    case 'cap': {
      block(head, color, 9.65, 2.4, 8.9, .9, 0, 6.6, -.64);
      const cap = plastic(def.palette.accessory);
      const stitching = plastic('#f8cf77');
      part(head, new CylinderGeometry(4.02, 5.17, 2.8, 20), cap, 0, 8.15, 0);
      block(head, cap, 8.2, .85, 4.35, .41, 0, 7.04, 4.58).rotation.x = .13;
      block(head, stitching, 2.05, 1.05, .36, .17, 0, 8.2, 4.7).rotation.x = -.36;
      part(head, new CylinderGeometry(.6, .7, .35, 12), cap, 0, 9.68, 0);
      break;
    }
    case 'swept': {
      block(head, color, 10.3, 3.25, 9.2, 1.3, 0, 7.54, -.3);
      block(head, color, 9.0, 3.8, 2.3, 1, 0, 6.1, -3.7);
      const temple = plastic('#8e7880', .46);
      for (const side of [-1, 1]) {
        block(head, temple, 1.25, 2.5, 5.55, .61, side * 4.48, 6.41, -.24);
      }
      for (let i = 0; i < 3; i++) {
        block(head, i === 1 ? ridge : color, 2.8, 2.8, 5.4, 1.2, -2.5 + i * 2.2, 8.68 - i * .32, 1.3).rotation.z = .34;
      }
      break;
    }
    case 'bunny': {
      block(head, color, 10.25, 11.75, 4.65, 1.75, 0, 3.78, -3.48);
      block(head, color, 10.45, 3.25, 9.0, 1.45, 0, 7.96, -.2);
      block(head, color, 6.94, 2.12, 3.2, .98, -1.77, 7.84, 3.74).rotation.z = .32;
      block(head, ridge, 5.2, .34, .5, .15, -1.78, 8.66, 4.17).rotation.z = .32;
      const gold = plastic(def.palette.accessory, .28, .25);
      for (const side of [-1, 1]) {
        block(head, color, 2.6, 9.0, 4.1, 1.18, side * 4.32, 2.93, -1.32).rotation.z = side * .11;
        part(head, new TorusGeometry(.63, .19, 8, 12), gold, side * 4.62, 2.77, 2.04);
      }
      const band = plastic('#272335', .31);
      const earInset = plastic('#df8fa7', .61);
      block(head, band, 9.35, .95, 2.1, .44, 0, 9.14, .5);
      for (const side of [-1, 1]) {
        const ear = joint(head, side * 2.55, 9.25, .71);
        ear.rotation.z = -side * .23 + .04;
        const shell = new Shape();
        shell.moveTo(-1.03, 0);
        shell.bezierCurveTo(-2.25, 3.2, -2.0, 10.75, -.13, 11.45);
        shell.bezierCurveTo(1.78, 11.98, 2.38, 6.02, 1.15, .85);
        shell.quadraticCurveTo(.45, -.03, -1.03, 0);
        part(ear, mould(shell, 1.15, .34), band, 0, 0, 0);
        const inset = part(ear, mould(shell, .12, .11), earInset, 0, 1.27, .81);
        inset.scale.set(.52, .78, 1);
      }
      break;
    }
    default:
      block(head, color, 9.7, 3, 8.75, 1.38, 0, 7.74, -.4);
  }
}

function arm(body: Group, side: number, sleeve: MeshStandardMaterial, skin: MeshStandardMaterial, cuff: MeshStandardMaterial) {
  const shoulder = joint(body, side * 6.25, 10.42, 0);
  const sleeveForm = joint(shoulder, 0, 0, 0);
  sleeveForm.rotation.z = side * .24;
  const pin = part(sleeveForm, new CylinderGeometry(1.96, 1.96, 1.45, 16), sleeve, 0, -.12, 0);
  pin.rotation.z = Math.PI / 2;
  block(sleeveForm, sleeve, 3.55, 6.55, 4.35, 1.35, 0, -3.18, -.03);
  block(sleeveForm, cuff, 3.2, 1.35, 3.45, .46, 0, -6.18, .28);
  part(sleeveForm, new CylinderGeometry(.85, .88, 1.2, 12), skin, 0, -6.87, .38);
  const claw = joint(sleeveForm, 0, -8.05, .87);
  const fingers = part(claw, new TorusGeometry(1.12, .43, 8, 18, Math.PI * 1.47), skin, 0, 0, 0);
  fingers.rotation.set(-.35, side * .24, -Math.PI * .26);
  return { shoulder, claw };
}

function handProps(claw: Group) {
  const ivory = plastic('#fff0cb', .49);
  const gold = plastic('#d6a36a', .29, .45);
  const red = plastic('#852d52', .53);
  const cards = joint(claw, 0, 1.36, 1.02);
  for (let i = 0; i < 3; i++) {
    const card = joint(cards, (i - 1) * .88, 0, i * .13);
    card.rotation.z = (1 - i) * .26;
    block(card, ivory, 2.45, 3.98, .28, .11, 0, 0, 0);
    block(card, red, 1.98, 3.40, .07, .03, 0, 0, .16);
    const mark = part(card, mould(spade(), .02, .015), ivory, 0, 0, .21);
    mark.scale.setScalar(.38);
  }
  const cup = joint(claw, 0, .67, 1.24);
  part(cup, new CylinderGeometry(1.38, .94, 2.75, 14), gold, 0, .76, 0);
  part(cup, new CylinderGeometry(1.23, 1.23, .1, 14), plastic('#8e4c29'), 0, 2.18, 0);
  part(cup, new TorusGeometry(1.29, .12, 8, 16), ivory, 0, 2.2, 0).rotation.x = Math.PI / 2;
  const shaker = joint(claw, 0, .7, 1.13);
  const steel = plastic('#bcc8c3', .27, .56);
  part(shaker, new CylinderGeometry(1.6, 1.1, 3.65, 16), steel, 0, .85, 0);
  part(shaker, new CylinderGeometry(1.66, 1.63, .47, 16), gold, 0, 2.57, 0);
  part(shaker, new CylinderGeometry(.99, 1.45, .9, 16), steel, 0, 3.12, 0);
  const leaflet = joint(claw, 0, 1.25, 1.15);
  block(leaflet, ivory, 3.95, 4.92, .31, .13, 0, 0, 0);
  block(leaflet, plastic('#2b745b', .55), 1.81, 4.65, .1, .04, -.91, 0, .18);
  block(leaflet, red, 1.28, .72, .1, .04, .94, 1.4, .18);
  for (const y of [.42, -.18, -.78]) block(leaflet, gold, 1.31, .18, .08, .035, .94, y, .18);
  for (const prop of [cards, cup, shaker, leaflet]) prop.visible = false;
  return { cards, cup, shaker, leaflet };
}

export function createFigure(def: CharacterDef) {
  const root = new Group();
  root.name = def.name;
  const body = joint(root, 0, STANDING_HIP, 0);
  const torso = plastic(def.palette.torso);
  const dealer = def.role === 'dealer';
  const cuff = dealer ? plastic('#faf0e4', .45) : torso;
  const pants = plastic(def.palette.legs);
  const skin = plastic(SKIN[def.role] ?? 0xf3b362, .39);
  const heel = plastic(def.palette.legs, .48);
  heel.color.multiplyScalar(.52);
  block(body, pants, 11.45, 4.45, 5.65, .58, 0, .12, 0);
  block(body, heel, 11.2, .75, 5.54, .31, 0, 1.93, 0);
  part(body, mould(polygon([[-5.78, 2.04], [5.78, 2.04], [4.56, 13], [-4.56, 13]]), 5.28, .39), torso, 0, 0, 0);
  printed(body, new PlaneGeometry(10.4, 10.9), 0, 7.46, 3.05, (g) => outfit(g, def));
  printed(body, new PlaneGeometry(10.4, 10.9), 0, 7.46, -3.05, (g) => outfitBack(g, def)).rotation.y = Math.PI;
  part(body, new CylinderGeometry(2.03, 2.3, 1.76, 18), skin, 0, 13.65, 0);

  const head = joint(body, 0, 14.2, 0);
  part(head, new LatheGeometry([
    new Vector2(0, 0), new Vector2(3.8, 0), new Vector2(4.6, .5), new Vector2(4.93, 1.38),
    new Vector2(4.93, 7.04), new Vector2(4.58, 7.89), new Vector2(3.8, 8.2), new Vector2(0, 8.2),
  ], 32), skin, 0, 0, 0);
  part(head, new CylinderGeometry(1.94, 2.02, .85, 18), skin, 0, 8.42, 0);
  printed(head, new CylinderGeometry(4.955, 4.955, 5.58, 20, 1, true, -.87, 1.74), 0, 4.22, 0, (g) => face(g, def.role));
  hair(head, def);

  const left = arm(body, 1, torso, skin, cuff);
  const right = arm(body, -1, torso, skin, cuff);
  const props = handProps(left.claw);
  const legs = [1, -1].map((side) => {
    const hip = joint(body, side * 2.85, 0, 0);
    const hinge = part(hip, new CylinderGeometry(1.95, 1.95, 4.65, 14), pants, 0, .04, 0);
    hinge.rotation.z = Math.PI / 2;
    block(hip, pants, 5.12, 9.7, 5.05, .57, 0, -5.35, 0);
    block(hip, heel, 2.72, 3.7, .18, .08, 0, -4.82, -2.55);
    block(hip, pants, 1.64, .38, .13, .055, 0, -6.17, -2.65);
    block(hip, pants, 5.31, 2.85, 5.9, .56, 0, -10.06, .42);
    block(hip, heel, 5.28, .62, 5.8, .25, 0, -11.49, .38);
    return hip;
  });

  let initialized = false;
  let chairBlend = 0;
  let gaitBlend = 0;
  let age = 0;

  function update(actor: With<Entity, 'brain' | 'loco' | 'rig'>, alpha: number, frameDt: number) {
    const { brain, loco, rig, transform } = actor;
    const { pos, prevPos, facing } = transform;
    const x = lerp(prevPos.x, pos.x, alpha);
    const z = lerp(prevPos.y, pos.y, alpha);
    root.position.set(x, 0, z);

    const walking = brain.state === 'walk';
    const anchor = brain.anchorId;
    const atTable = !walking && brain.activity === 'sit-at-table';
    const atChair = atTable || (!walking && anchor?.startsWith('sofa'));
    const gait = walking && loco.speed > .5 ? 1 : 0;
    const sit = atChair && brain.state === 'activity' ? 1 : 0;
    let yaw = FACING[facing];
    if (walking) {
      const dx = pos.x - prevPos.x;
      const dz = pos.y - prevPos.y;
      if (dx * dx + dz * dz > .0004) yaw = Math.atan2(dx, dz);
      else if (loco.path && loco.path.length > 0 && loco.path.samples.length > 1) {
        const { tangent } = samplePath(loco.path, loco.dist);
        if (tangent.x * tangent.x + tangent.y * tangent.y > .0004) yaw = Math.atan2(tangent.x, tangent.y);
      }
    } else if (atTable) {
      yaw = Math.atan2(430 - pos.x, 235 - pos.y);
    }

    if (!initialized) {
      root.rotation.y = yaw;
      chairBlend = sit;
      gaitBlend = gait;
      initialized = true;
    } else if (frameDt > 0) {
      const turn = yaw - root.rotation.y;
      root.rotation.y += Math.atan2(Math.sin(turn), Math.cos(turn)) * (1 - Math.exp(-13 * frameDt));
      chairBlend = lerp(chairBlend, sit, 1 - Math.exp(-16 * frameDt));
      gaitBlend = lerp(gaitBlend, gait, 1 - Math.exp(-18 * frameDt));
      age += frameDt;
    }

    const { prevAngles, angles, pose } = rig;
    const seatAngle = pose === 'hold-cards' ? 80 : 90;
    const legL = lerp(prevAngles.legL, angles.legL, alpha);
    const legR = lerp(prevAngles.legR, angles.legR, alpha);
    const hipL = lerp(legL, Math.max(seatAngle, legL), chairBlend);
    const hipR = lerp(legR, Math.max(seatAngle, legR), chairBlend);
    legs[0].rotation.x = -deg2rad(hipL);
    legs[1].rotation.x = -deg2rad(hipR);
    const armL = lerp(prevAngles.armL, angles.armL, alpha);
    const armR = lerp(prevAngles.armR, angles.armR, alpha);
    // The simulator uses opposite signs for forward arm and leg pitches. Swap the gait's arm channels to preserve the contralateral swing in 3D.
    left.shoulder.rotation.x = deg2rad(lerp(armL, armR, gaitBlend));
    right.shoulder.rotation.x = deg2rad(lerp(armR, armL, gaitBlend));
    head.rotation.y = deg2rad(lerp(prevAngles.head, angles.head, alpha));
    const seated = clamp((Math.min(hipL, hipR) - 22) / 58, 0, 1);
    const bob = lerp(rig.prevBob, rig.bob, alpha);
    const breathing = (.5 + .5 * Math.sin(age * 2.6 + def.name.length)) * .18;
    body.position.y = lerp(STANDING_HIP, SEATED_HIP + CHAIR_TOP * (atChair ? 1 : chairBlend), seated)
      + bob + breathing * (1 - seated) * (1 - gaitBlend);

    props.cards.visible = !walking && (pose === 'deal' || pose === 'hold-cards');
    props.cup.visible = !walking && pose === 'hold-cup';
    props.shaker.visible = !walking && pose === 'bar-stand';
    props.leaflet.visible = !walking && pose === 'read';
    // Drinks stay upright through the shoulder lift. Cards and the leaflet angle toward their reader.
    if (props.cup.visible) props.cup.rotation.x = -left.shoulder.rotation.x;
    if (props.cards.visible) props.cards.rotation.x = -left.shoulder.rotation.x + (pose === 'deal' ? -.75 : .22);
    if (props.leaflet.visible) props.leaflet.rotation.x = -left.shoulder.rotation.x - .18;
  }

  return { root, torso, labelHeight: dealer ? 51 : 41, update };
}

export function createMascot() {
  const root = new Group();
  root.position.set(30, 16, 310);
  root.rotation.y = .19;
  const black = plastic('#24232d', .38);
  const edge = plastic('#353440', .44);
  const charcoal = plastic('#121119');
  const blush = plastic('#ab655d', .51);
  const gold = plastic('#f2bd64', .34, .24);
  const iris = plastic('#cee17d', .37);
  const glint = plastic('#fff3ca', .32);

  block(root, black, 7.8, 9.15, 7.5, 1.68, 0, 4.7, -.8);
  block(root, edge, 4.3, 5.4, 1.0, .46, 0, 5.32, 2.8);
  for (const side of [-1, 1]) {
    block(root, black, 3.5, 4.15, 5.15, 1.1, side * 3.06, 2.11, -.2);
    block(root, edge, 2.84, 1.48, 3.28, .66, side * 2.97, .76, 2.47);
  }
  const collar = block(root, plastic('#913d49'), 7.55, 1.15, 7.3, .53, 0, 8.35, -.67);
  collar.rotation.z = .022;
  part(root, new TorusGeometry(.59, .14, 8, 16), gold, 0, 7.87, 3.25);
  part(root, mould(spade(), .47, .12), gold, 0, 6.23, 3.67).rotation.y = -.08;

  const head = joint(root, 0, 9.26, 0);
  block(head, black, 11.1, 7.87, 8.4, 1.42, 0, 4.1, 0);
  const eyes: Group[] = [];
  for (const side of [-1, 1]) {
    const ear = joint(head, side * 3.73, 7.33, -.33);
    ear.rotation.z = side * -.14;
    part(ear, mould(polygon([[-1.94, -.62], [1.94, -.62], [side * .54, 3.55]]), 2.45, .27), black, 0, 0, 0);
    part(ear, mould(polygon([[-.95, 0], [.95, 0], [side * .35, 2.37]]), .15, .1), blush, 0, 0, 1.44);
    const eye = joint(head, side * 2.55, 4.58, 4.11);
    block(eye, edge, 3.04, 2.77, .45, .21, 0, 0, .08).rotation.z = side * .12;
    block(eye, iris, 2.54, 2.18, .35, .17, 0, 0, .31).rotation.z = side * .12;
    block(eye, charcoal, .81, 1.57, .25, .12, .04, -.03, .54);
    block(eye, glint, .44, .53, .21, .1, -.3, .44, .62);
    eyes.push(eye);
    block(head, edge, 2.4, 1.41, .89, .4, side * .97, 2.09, 4.07);
    for (const offset of [-1, 1]) {
      block(head, edge, 1.38, .17, .17, .07, side * 3.46, 2.21 + offset * .36, 4.15).rotation.z = side * offset * .21;
    }
  }
  part(head, mould(polygon([[-.57, .27], [.57, .27], [0, -.38]]), .32, .1), blush, 0, 2.66, 4.64);

  const paw = joint(root, 3.12, 7.91, 2.16);
  block(paw, black, 2.6, 5.95, 2.8, .88, .36, -3.25, .08);
  block(paw, edge, 2.88, 1.86, 3.04, .67, .36, -6.16, .4);
  for (const x of [-.3, .48, 1.26]) block(paw, charcoal, .38, .8, .16, .075, x, -6.25, 1.9);

  const tail = joint(root, 2.61, 2.4, -3.53);
  const curve = new CatmullRomCurve3([
    new Vector3(0, 0, 0), new Vector3(2.8, .22, -1.01), new Vector3(5.16, 1.31, -.47),
    new Vector3(6.53, 3.32, .6), new Vector3(6.52, 5.4, .97), new Vector3(5.82, 6.25, 1.43),
  ]);
  part(tail, new TubeGeometry(curve, 24, .7, 10, false), black, 0, 0, 0);
  part(tail, new SphereGeometry(.7, 10, 8), edge, 5.82, 6.25, 1.43);

  function update(time: number) {
    const cycle = (time + .74) % 9.2;
    const wave = Math.min(clamp((cycle - 1.2) / .43, 0, 1), clamp((3.17 - cycle) / .62, 0, 1));
    const lift = wave * wave * (3 - 2 * wave);
    paw.rotation.x = -1.98 * lift + .16 * Math.sin(cycle * 17) * lift;
    paw.rotation.z = .32 * lift + .18 * Math.sin(cycle * 15) * lift;
    head.rotation.z = .047 * Math.sin(time * 1.62) - .083 * lift;
    head.rotation.y = .072 * Math.sin(time * 1.13 + .65);
    const blink = Math.max(0, 1 - Math.abs(cycle - 1.26) / .11, 1 - Math.abs(cycle - 5.82) / .14);
    for (const eye of eyes) eye.scale.y = 1 - blink * .92;
    tail.rotation.y = .24 * Math.sin(time * 1.95) + .08 * Math.sin(time * 3.7);
    tail.rotation.z = .13 * Math.sin(time * 2.42 + .64);
  }

  return { root, update };
}
