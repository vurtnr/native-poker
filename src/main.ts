import { spawnActors } from './characters/factory';
import { characters, tuning } from './core/config';
import { mkTransform } from './core/ecs';
import { Loop } from './core/loop';
import { clubSimulation } from './core/simulation';
import type { Street } from './core/types';
import { createRound } from './poker/round';
import { Debug } from './render/debug';
import { createFigure, createMascot } from './render/figures';
import { createRoom } from './render/room';
import { createStage } from './render/stage';
import { TableView } from './render/table-view';
import { Hud } from './ui/hud';
import { createContext } from './world/context';
import { loadWorld } from './world/ldtk';

const streetLabel: Record<Street, string> = {
  idle: '等待入座', deal: '发底牌', preflop: '翻牌前', flop: '翻牌', turn: '转牌', river: '河牌', showdown: '摊牌', collect: '收筹码',
};
const seatNumber = (id: string) => Number(id.slice(4));

function boot(): void {
  const host = document.getElementById('app')!;
  const data = loadWorld();
  const ctx = createContext(data, tuning.seed);
  data.lights.forEach((light, index) => {
    ctx.world.add({
      id: light.id, transform: mkTransform(light.pos),
      light: { ...light, baseIntensity: light.intensity, phase: index * 1.7 },
    });
  });
  spawnActors(ctx);
  const seats = data.anchors.filter(({ id }) => /^seat\d+$/.test(id))
    .sort((a, b) => seatNumber(a.id) - seatNumber(b.id)).map(({ pos }) => pos);
  const round = createRound(seats.length, ctx.rng.fork());
  const stage = createStage(host, ctx.lights);
  const room = createRoom(data);
  const table = new TableView(seats, ctx.anchors.get('dealer')!.pos);
  const mascot = createMascot();
  const hud = new Hud(host, stage.placeLabel, data.zones);
  const debug = new Debug(host, ctx);
  stage.scene.add(room.root, table.root, mascot.root, debug.root);

  const views = characters.map((def) => {
    const actor = ctx.actors.entities.find(({ id }) => id === def.id)!;
    const view = createFigure(def);
    stage.scene.add(view.root);
    return { actor, def, view, tag: hud.tag(def.name) };
  });
  const mascotName = '淫淫';
  const mascotTag = hud.tag(mascotName);
  mascot.root.name = mascotName;
  const status = document.getElementById('table-status')!;
  const cast = document.getElementById('cast')!;
  const palette = document.createElement('div');
  palette.className = 'palette-controls';
  palette.hidden = true;
  const addCast = (name: string, color: string) => {
    const li = document.createElement('li');
    li.textContent = name;
    li.style.setProperty('--cast-color', color);
    cast.append(li);
    return li;
  };
  for (const { def, view } of views) {
    const li = addCast(def.name, def.palette.torso);
    const label = document.createElement('label');
    label.textContent = def.name;
    const swatch = document.createElement('input');
    swatch.type = 'color';
    swatch.value = def.palette.torso;
    swatch.addEventListener('input', () => {
      view.torso.color.set(swatch.value);
      li.style.setProperty('--cast-color', swatch.value);
      if (paused) stage.render();
    });
    label.append(swatch);
    palette.append(label);
  }
  addCast(mascotName, '#877084');
  cast.after(palette);

  let fps = 60;
  let lastStreet: Street | undefined;
  const motion = document.getElementById('motion') as HTMLButtonElement;
  const labels = document.getElementById('labels') as HTMLButtonElement;
  const debugButton = document.getElementById('debug') as HTMLButtonElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reducedMotion.matches;
  const loop = new Loop(clubSimulation(ctx, round), (alpha, time, frameDt) => {
    if (frameDt > 0) fps += (1 / frameDt - fps) * 0.1;
    const viewTime = time + alpha / tuning.simHz;
    for (const { actor, view, tag } of views) {
      view.update(actor, alpha, frameDt);
      const { x, y, z } = view.root.position;
      hud.update(tag, x, y + view.labelHeight, z);
    }
    room.update(viewTime);
    mascot.update(viewTime);
    const cat = mascot.root.position;
    hud.update(mascotTag, cat.x, cat.y + 21, cat.z);
    table.update(round, alpha / tuning.simHz);
    debug.update(fps);
    if (round.street !== lastStreet) {
      status.textContent = `牌桌 · ${streetLabel[round.street]}`;
      if (round.street === 'showdown') {
        const names = views.filter(({ actor }) => {
          const id = actor.brain.anchorId;
          return id?.startsWith('seat') && round.winners.includes(seatNumber(id));
        }).map(({ def }) => def.name);
        if (names.length) status.textContent += ` · ${names.join('、')}获胜`;
      }
      lastStreet = round.street;
    }
    stage.render();
  });
  const setPaused = (value: boolean) => {
    paused = value;
    motion.textContent = paused ? '继续' : '暂停';
    if (paused) loop.stop();
    else loop.start();
  };
  motion.addEventListener('click', () => setPaused(!paused));
  reducedMotion.addEventListener('change', (event) => setPaused(event.matches));
  labels.addEventListener('click', () => {
    hud.names.hidden = !hud.names.hidden;
    labels.setAttribute('aria-pressed', String(!hud.names.hidden));
    if (paused && !hud.names.hidden) loop.draw();
  });
  debugButton.addEventListener('click', () => {
    debug.toggle();
    palette.hidden = !palette.hidden;
    debugButton.setAttribute('aria-pressed', String(!palette.hidden));
    if (paused) loop.draw();
  });
  window.addEventListener('keydown', (event) => {
    if (event.key !== 'F1') return;
    event.preventDefault();
    debugButton.click();
  });

  stage.resize();
  hud.resize();
  loop.draw();
  new ResizeObserver(() => {
    stage.resize();
    hud.resize();
    if (paused) loop.draw();
  }).observe(host);
  for (const control of [motion, labels, debugButton]) control.disabled = false;
  document.getElementById('loading')!.hidden = true;
  host.setAttribute('aria-busy', 'false');
  setPaused(paused);
}

try {
  boot();
} catch (error: unknown) {
  console.error(error);
  const loading = document.getElementById('loading')!;
  loading.textContent = '俱乐部加载失败。请刷新页面，或检查浏览器是否支持 WebGL 2。';
  loading.setAttribute('role', 'alert');
  loading.parentElement?.setAttribute('aria-busy', 'false');
}
