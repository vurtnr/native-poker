import { expect, it } from 'vitest';
import { Rng } from '../../src/core/rng';
import { cardName } from '../../src/poker/deck';
import { rankFive } from '../../src/poker/hand';
import { createRound, stepRound } from '../../src/poker/round';

it('requires two occupied seats and deals, burns, ranks, and rotates reproducibly', () => {
  const r = createRound(9, new Rng(701));
  stepRound(r, r.streetDur, [4]);
  expect(r.street).toBe('idle');
  const seats = [1, 4, 7];
  stepRound(r, r.streetDur, seats);
  expect(r.street).toBe('deal');
  expect(r.button).toBe(1);
  expect(r.hole.map((cards) => cards.length)).toEqual([0, 2, 0, 0, 2, 0, 0, 2, 0]);
  stepRound(r, r.streetDur, seats);
  for (const count of [3, 4, 5]) {
    stepRound(r, r.streetDur, seats);
    expect(r.board).toHaveLength(count);
  }
  expect(r.burned).toHaveLength(3);
  const all = [...r.hole.flat(), ...r.burned, ...r.board];
  expect(new Set(all.map(cardName)).size).toBe(14);
  stepRound(r, r.streetDur, seats);
  expect(r.street).toBe('showdown');
  expect(r.winners.length).toBeGreaterThan(0);
  expect(r.winners.every((seat) => seats.includes(seat))).toBe(true);
  for (let i = 0; i < 3; i++) stepRound(r, r.streetDur, seats);
  expect(r.button).toBe(4);
});

it('ranks low-ace straights behind higher straights and above pairs', () => {
  const cards = (ranks: number[]) => ranks.map((rank, i) => ({ rank, suit: (i % 2 ? 'h' : 's') as 'h' | 's' }));
  const wheel = rankFive(cards([14, 5, 4, 3, 2]));
  expect(wheel).toBeGreaterThan(rankFive(cards([14, 14, 9, 8, 7])));
  expect(wheel).toBeLessThan(rankFive(cards([6, 5, 4, 3, 2])));
});
