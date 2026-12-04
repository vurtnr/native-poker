// 整副扑克牌与稳定的牌面标识。
import type { Card, Suit } from '../core/types';

const SUITS: Suit[] = ['s', 'h', 'd', 'c'];
const RANK_STR: Record<number, string> = { 10: 't', 11: 'j', 12: 'q', 13: 'k', 14: 'a' };

export function freshDeck(): Card[] {
  const d: Card[] = [];
  for (const s of SUITS) for (let r = 2; r <= 14; r++) d.push({ rank: r, suit: s });
  return d;
}

export function cardName(c: Card): string {
  const rs = c.rank <= 9 ? String(c.rank) : RANK_STR[c.rank];
  return `card_${c.suit}${rs}`;
}
