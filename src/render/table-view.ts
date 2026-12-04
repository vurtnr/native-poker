import {
  BoxGeometry, CanvasTexture, CylinderGeometry, Group, Mesh, MeshStandardMaterial, SRGBColorSpace,
} from 'three';
import { tuning } from '../core/config';
import { clamp, lerp } from '../core/math';
import type { Card, Suit, Vec2 } from '../core/types';
import { cardName } from '../poker/deck';
import type { RoundState } from '../poker/round';

const center = { x: 430, y: 235 };
const feltY = 25;
const suitMark: Record<Suit, string> = { s: '♠', h: '♥', d: '♦', c: '♣' };
const rankMark: Record<number, string> = { 11: 'J', 12: 'Q', 13: 'K', 14: 'A' };

function cardInk(card?: Card): MeshStandardMaterial {
  const canvas = document.createElement('canvas');
  canvas.width = 72;
  canvas.height = 100;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#f6ebd6';
  ctx.fillRect(0, 0, 72, 100);
  if (card) {
    ctx.fillStyle = card.suit === 'h' || card.suit === 'd' ? '#a22c3f' : '#27202a';
    ctx.font = 'bold 24px Georgia, serif';
    ctx.fillText(rankMark[card.rank] ?? String(card.rank), 5, 26);
    ctx.font = '44px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(suitMark[card.suit], 36, 66);
    ctx.translate(72, 100);
    ctx.rotate(Math.PI);
    ctx.textAlign = 'left';
    ctx.font = 'bold 18px Georgia, serif';
    ctx.fillText(rankMark[card.rank] ?? String(card.rank), 5, 20);
  } else {
    ctx.fillStyle = '#6e2945';
    ctx.fillRect(5, 5, 62, 90);
    ctx.strokeStyle = '#d59b65';
    ctx.strokeRect(9, 9, 54, 82);
    for (let y = 17; y < 90; y += 11) {
      for (let x = 16; x < 64; x += 10) {
        ctx.beginPath();
        ctx.moveTo(x, y - 3);
        ctx.lineTo(x + 3, y);
        ctx.lineTo(x, y + 3);
        ctx.lineTo(x - 3, y);
        ctx.closePath();
        ctx.stroke();
      }
    }
    ctx.fillStyle = '#6e2945';
    ctx.fillRect(24, 34, 24, 31);
    ctx.fillStyle = '#e7c697';
    ctx.font = '27px Georgia, serif';
    ctx.fillText('♠', 28, 59);
  }
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  return new MeshStandardMaterial({ map, roughness: 0.82 });
}

export class TableView {
  readonly root = new Group();
  private readonly targets: Vec2[];
  private readonly deckOrigin: Vec2;
  private readonly hole: ReturnType<TableView['makeCard']>[][];
  private readonly board: ReturnType<TableView['makeCard']>[];
  private readonly button: Mesh;
  private readonly pot: Group[];
  private readonly paper = new MeshStandardMaterial({ color: 0xf2e3cc, roughness: 0.9 });
  private readonly back = cardInk();
  private readonly cards = new Map<string, MeshStandardMaterial>();
  private readonly geometry = new BoxGeometry(8, 0.4, 11.2);

  constructor(seats: readonly Vec2[], dealer: Vec2) {
    this.root.name = '牌桌牌局';
    this.targets = seats.map((seat) => ({
      x: lerp(center.x, seat.x, 0.64), y: Math.min(center.y + 45, lerp(center.y, seat.y, 0.64)),
    }));
    this.deckOrigin = { x: dealer.x + 8, y: lerp(dealer.y, center.y, 0.58) };
    this.hole = seats.map(() => [this.makeCard(), this.makeCard()]);
    this.board = Array.from({ length: 5 }, () => this.makeCard());
    for (let i = 0; i < 6; i++) {
      const deck = this.makeCard();
      deck.position.set(this.deckOrigin.x + i * 0.08, feltY + 0.25 + i * 0.36, this.deckOrigin.y);
      deck.rotation.set(0, -0.18, Math.PI, 'YXZ');
    }

    this.button = new Mesh(new CylinderGeometry(2.6, 2.6, 1, 24), this.paper);
    this.root.add(this.button);
    const chip = new CylinderGeometry(2.05, 2.05, 0.9, 16);
    const stripe = new CylinderGeometry(2.07, 2.07, 0.24, 16);
    this.pot = [0xae384e, 0x365d97, 0x659d71, 0x43324a, 0xd9b38a, 0x297f82, 0x9f5346].map((color, i) => {
      const stack = new Group();
      const material = new MeshStandardMaterial({ color, roughness: 0.84 });
      for (let j = 0; j < 2 + i % 4; j++) {
        const piece = new Mesh(chip, material);
        const edge = new Mesh(stripe, this.paper);
        piece.position.y = j * 0.94 + 0.45;
        edge.position.y = piece.position.y;
        piece.castShadow = true;
        stack.add(piece, edge);
      }
      this.root.add(stack);
      return stack;
    });
  }

  private makeCard() {
    const card = new Mesh(this.geometry, [this.paper, this.paper, this.paper, this.back, this.paper, this.paper]);
    card.castShadow = true;
    this.root.add(card);
    return card;
  }

  private face(mesh: ReturnType<TableView['makeCard']>, card: Card) {
    const name = cardName(card);
    let ink = this.cards.get(name);
    if (!ink) {
      ink = cardInk(card);
      this.cards.set(name, ink);
    }
    mesh.material[2] = ink;
  }

  update(round: RoundState, fraction: number): void {
    const { street, activeSeats, board, hole, button, winners } = round;
    const time = round.timer + fraction;
    const open = street !== 'idle';
    const revealing = street === 'showdown' || street === 'collect';
    this.targets.forEach(({ x, y }, seat) => {
      const offset = (seat - button - 1 + this.targets.length) % this.targets.length;
      const bearing = Math.atan2(x - center.x, y - center.y);
      for (let i = 0; i < 2; i++) {
        const mesh = this.hole[seat][i];
        const card = hole[seat]?.[i];
        const departure = (i * this.targets.length + offset) * 0.055;
        mesh.visible = open && !!card && (street !== 'deal' || time >= departure);
        if (!mesh.visible || !card) continue;
        const progress = street === 'deal' ? clamp((time - departure) / 0.34, 0, 1) : 1;
        const slide = 1 - (1 - progress) ** 3;
        const flip = street === 'showdown' ? clamp((time - offset * 0.035) / 0.26, 0, 1) : Number(revealing);
        const gap = (i - 0.5) * 8.7;
        mesh.position.set(lerp(this.deckOrigin.x, x + Math.cos(bearing) * gap, slide),
          feltY + 0.38 + Math.sin(Math.PI * flip) * 4 + Math.sin(Math.PI * progress) * 5,
          lerp(this.deckOrigin.y, y - Math.sin(bearing) * gap, slide));
        mesh.rotation.set(0, bearing, Math.PI * (1 - flip), 'YXZ');
        if (revealing) this.face(mesh, card);
      }
    });
    for (let i = 0; i < this.board.length; i++) {
      const mesh = this.board[i];
      const card = board[i];
      mesh.visible = open && !!card;
      if (!mesh.visible || !card) continue;
      const newCard = (street === 'flop' && i < 3) || (street === 'turn' && i === 3) || (street === 'river' && i === 4);
      const flip = newCard ? clamp((time - (street === 'flop' ? i * 0.15 : 0)) / (tuning.poker.flipMs / 500), 0, 1) : 1;
      mesh.position.set(center.x + (i - 2) * 12, feltY + 0.4 + Math.sin(flip * Math.PI) * 4, center.y - 7);
      mesh.rotation.z = Math.PI * (1 - flip);
      this.face(mesh, card);
    }
    const marked = this.targets[button];
    this.button.visible = open;
    if (marked) this.button.position.set(marked.x + 9, feltY + 0.56, marked.y + 7);

    this.pot.forEach((stack, i) => {
      const from = this.targets[activeSeats[i % activeSeats.length]] ?? center;
      const winner = this.targets[winners[i % winners.length]] ?? center;
      const delay = i * tuning.poker.chipCascadeMs / 1000;
      const t = clamp((time - delay) / 0.53, 0, 1);
      const travel = 1 - (1 - t) ** 2;
      const x = center.x + (i - 3) * 5.1;
      const y = center.y + 12 + (i % 2) * 4;
      stack.visible = open && street !== 'deal' && !(street === 'preflop' && time < delay);
      stack.position.set(street === 'preflop' ? lerp(from.x, x, travel) : street === 'collect' ? lerp(x, winner.x, travel) : x,
        feltY + (street === 'preflop' || street === 'collect' ? 26 * t * (1 - t) : 0),
        street === 'preflop' ? lerp(from.y, y, travel) : street === 'collect' ? lerp(y, winner.y, travel) : y);
    });
  }
}
