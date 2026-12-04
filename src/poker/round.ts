import { tuning } from '../core/config';
import type { Rng } from '../core/rng';
import type { Card, Street } from '../core/types';
import { freshDeck } from './deck';
import { bestHand } from './hand';

export interface RoundState {
  street: Street;
  deck: Card[];
  pos: number;
  hole: Card[][];
  board: Card[];
  burned: Card[];
  activeSeats: number[];
  winners: number[];
  button: number;
  seats: number;
  timer: number;
  streetDur: number;
  roundSeconds: number;
  rng: Rng;
}

const DUR: Record<Street, number> = { idle: 3, deal: 3, preflop: 8, flop: 8, turn: 8, river: 8, showdown: 6, collect: 3 };
const handSeconds = Object.values(DUR).reduce((sum, time) => sum + time, 0) - DUR.idle;

export function createRound(seats: number, rng: Rng): RoundState {
  return {
    street: 'idle', deck: [], pos: 0, hole: [], board: [], burned: [], activeSeats: [], winners: [],
    button: seats - 1, seats, timer: 0, streetDur: DUR.idle, roundSeconds: handSeconds, rng,
  };
}

function startHand(r: RoundState, seated: readonly number[]): void {
  r.activeSeats = [...seated].sort((a, b) => a - b);
  r.button = r.activeSeats.find((seat) => seat > r.button) ?? r.activeSeats[0];
  r.deck = r.rng.shuffle(freshDeck());
  r.pos = 0;
  r.board = [];
  r.burned = [];
  r.winners = [];
  r.hole = Array.from({ length: r.seats }, () => []);
  for (let pass = 0; pass < 2; pass++) {
    for (let offset = 1; offset <= r.seats; offset++) {
      const seat = (r.button + offset) % r.seats;
      if (r.activeSeats.includes(seat)) r.hole[seat].push(r.deck[r.pos++]);
    }
  }
  r.roundSeconds = r.rng.range(...tuning.poker.roundSeconds);
}

export function stepRound(r: RoundState, dt: number, seated: readonly number[]): void {
  r.timer = Math.min(r.timer + dt, r.streetDur + dt);
  if (r.timer < r.streetDur) return;
  if (r.street === 'idle') {
    if (seated.length < 2) return;
    startHand(r, seated);
    r.street = 'deal';
  } else if (r.street === 'deal') {
    r.street = 'preflop';
  } else if (r.street === 'preflop' || r.street === 'flop' || r.street === 'turn') {
    r.burned.push(r.deck[r.pos++]);
    const count = r.street === 'preflop' ? 3 : 1;
    for (let i = 0; i < count; i++) r.board.push(r.deck[r.pos++]);
    r.street = r.street === 'preflop' ? 'flop' : r.street === 'flop' ? 'turn' : 'river';
  } else if (r.street === 'river') {
    const scores = r.activeSeats.map((seat) => bestHand([...r.hole[seat], ...r.board]));
    const best = Math.max(...scores);
    r.winners = r.activeSeats.filter((_, i) => scores[i] === best);
    r.street = 'showdown';
  } else {
    r.street = r.street === 'showdown' ? 'collect' : 'idle';
  }
  r.timer -= r.streetDur;
  r.streetDur = r.street === 'idle' ? DUR.idle : DUR[r.street] * r.roundSeconds / handSeconds;
}
