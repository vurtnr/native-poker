import { describe, expect, it } from 'vitest';
import { spawnActors } from '../../src/characters/factory';
import { dist, segIntersectsRect } from '../../src/core/math';
import { clubSimulation } from '../../src/core/simulation';
import { createRound } from '../../src/poker/round';
import { createContext } from '../../src/world/context';
import { loadWorld } from '../../src/world/ldtk';
import { samplePath } from '../../src/world/waypoints';

const data = loadWorld();

describe('club navigation', () => {
  it('routes between all anchors without crossing furniture', () => {
    const { waypoints } = createContext(data, 7);
    for (const start of data.anchors) for (const end of data.anchors) {
      const path = waypoints.findPath(start.pos, end.id, 6);
      expect(path, `${start.id} → ${end.id}`).toBeDefined();
      if (!path) continue;
      expect(samplePath(path, 0).pos).toEqual(start.pos);
      expect(samplePath(path, path.length).pos).toEqual(end.pos);
      for (let i = 1; i < path.samples.length; i++) {
        const a = path.samples[i - 1].pos;
        const b = path.samples[i].pos;
        if (data.obstacles.some((o) => segIntersectsRect(a, b, o.rect))) {
          throw new Error(`${start.id} → ${end.id} crosses furniture at ${b.x},${b.y}`);
        }
      }
    }
  });

  it('moves five players, keeps the dealer at her station, and repeats with the same seed', () => {
    function trace() {
      const ctx = createContext(data, 342);
      spawnActors(ctx);
      const station = ctx.anchors.get('dealer')!;
      const dealer = ctx.actors.entities.find(({ id }) => id === 'dealer')!;
      const dealerPoses = new Set<string>();
      let chenReceivedCards = false;
      const round = createRound(9, ctx.rng.fork());
      const step = clubSimulation(ctx, round);
      const seenStreets = new Set<string>();
      const visits = new Map(ctx.actors.entities.map((actor) => [actor.id, new Set<string>()]));
      const snapshots: unknown[] = [];
      const dt = 1 / 60;
      for (let i = 0; i < 60 * 300; i++) {
        step(dt, i * dt);
        seenStreets.add(round.street);
        dealerPoses.add(dealer.rig.pose);
        if (dealer.brain.anchorId !== station.id || dist(dealer.transform.pos, station.pos) !== 0) {
          throw new Error(`Dealer left her station on tick ${i}`);
        }
        if (round.street === 'deal' && round.hole[0]?.length === 2) {
          chenReceivedCards ||= ctx.actors.entities.some(({ id, brain }) => id === 'chen' && brain.anchorId === 'seat0');
        }
        for (const actor of ctx.actors) {
          const brain = actor.brain;
          if (brain.state === 'activity') visits.get(actor.id)!.add(brain.anchorId!);
          if (dist(actor.transform.pos, actor.transform.prevPos) > 1.02) throw new Error(`${actor.id} jumped on tick ${i}`);
        }
        if (i % 120 === 0) {
          expect(ctx.anchors.count(station.id)).toBe(1);
          expect(data.anchors.every((anchor) => ctx.anchors.count(anchor.id) <= anchor.capacity)).toBe(true);
          snapshots.push(ctx.actors.entities.map(({ id, transform, brain, rig }) => [id, transform.pos.x, transform.pos.y, brain.state, rig.angles.legL]));
        }
      }
      expect(seenStreets.has('collect')).toBe(true);
      expect(dealerPoses).toEqual(new Set(['stand', 'deal', 'reveal']));
      expect(chenReceivedCards).toBe(true);
      expect([...visits.get(dealer.id)!]).toEqual([station.id]);
      expect([...visits].filter(([id, set]) => id !== dealer.id && set.size >= 2)).toHaveLength(5);
      return snapshots;
    }
    expect(trace()).toEqual(trace());
  });
});
