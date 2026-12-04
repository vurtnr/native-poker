import type { Card } from '../core/types';

/** Comparable five-card hand rank, with kickers packed after the category. */
export function rankFive(cards: Card[]): number {
  const ranks = cards.map((card) => card.rank).sort((a, b) => b - a);
  const groups = [...new Set(ranks)].map((rank) => ({ rank, count: ranks.filter((r) => r === rank).length }))
    .sort((a, b) => b.count - a.count || b.rank - a.rank);
  const flush = cards.every((card) => card.suit === cards[0].suit);
  const straight = groups.length !== 5 ? 0 : ranks[0] - ranks[4] === 4 ? ranks[0]
    : ranks.join() === '14,5,4,3,2' ? 5 : 0;
  const first = groups[0].count;
  const second = groups[1]?.count;
  const category = straight && flush ? 8 : first === 4 ? 7 : first === 3 && second === 2 ? 6
    : flush ? 5 : straight ? 4 : first === 3 ? 3 : first === 2 && second === 2 ? 2 : first === 2 ? 1 : 0;
  const kickers = straight && (category === 4 || category === 8) ? [straight] : groups.map(({ rank }) => rank);
  let score = category;
  for (let i = 0; i < 5; i++) score = score * 15 + (kickers[i] ?? 0);
  return score;
}

export function bestHand(cards: Card[]): number {
  let best = 0;
  for (let a = 0; a < cards.length; a++) for (let b = a + 1; b < cards.length; b++) {
    best = Math.max(best, rankFive(cards.filter((_, i) => i !== a && i !== b)));
  }
  return best;
}
