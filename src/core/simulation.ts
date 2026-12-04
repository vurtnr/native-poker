import { brainSystem } from '../characters/brain';
import { tuning } from './config';
import { locoSystem } from '../characters/loco';
import { updateRig } from '../characters/rig';
import { stepRound, type RoundState } from '../poker/round';
import { ambientSystem } from '../world/ambient';
import type { SimContext } from '../world/context';

export function clubSimulation(ctx: SimContext, round: RoundState) {
  const seats: number[] = [];
  return (dt: number, time: number): void => {
    if (round.street === 'idle') {
      seats.length = 0;
      let dealerReady = false;
      for (const { brain } of ctx.actors) {
        if (brain.state !== 'activity' || !brain.anchorId) continue;
        if (brain.activity === 'deal-at-table') dealerReady = true;
        else if (brain.anchorId.startsWith('seat')) seats.push(Number(brain.anchorId.slice(4)));
      }
      if (!dealerReady) seats.length = 0;
    }
    stepRound(round, dt, seats);
    brainSystem(time, ctx, round.street === 'idle' ? [] : round.activeSeats);
    locoSystem(dt, time, ctx);
    for (const { id, brain, rig, loco } of ctx.actors) {
      if (brain.activity === 'deal-at-table') {
        const showingBoard = round.street === 'flop' || round.street === 'turn' || round.street === 'river';
        const flipWindow = tuning.poker.flipMs / 500 + (round.street === 'flop' ? 0.3 : 0) + 0.25;
        if (round.street === 'deal' && round.timer < 1.4) {
          rig.pose = Math.floor(round.timer * 5) % 2 === 0 ? 'deal' : 'reveal';
        } else {
          rig.pose = showingBoard && round.timer < flipWindow ? 'reveal' : 'stand';
        }
      } else if (id === 'host' && brain.state === 'activity' && brain.zone === 'lounge') {
        rig.pose = time % 6 < 0.7 ? 'wave' : 'sit';
      }
      updateRig(rig, loco.speed > 0.5, loco.gaitPhase, dt, time);
    }
    ambientSystem(time, ctx.lights);
  };
}
