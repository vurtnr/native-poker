import { chromium } from '@playwright/test';
import { readFile, writeFile } from 'node:fs/promises';

const assets = new URL('../public/assets/', import.meta.url);
const parts = JSON.parse(await readFile(new URL('parts.json', assets), 'utf8'));
const png = (await readFile(new URL('parts.png', assets))).toString('base64');
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  const page = await browser.newPage();
  const atlas = await page.evaluate(async ({ frames, png }) => {
    const image = new Image();
    image.src = `data:image/png;base64,${png}`;
    await image.decode();
    const cell = 28;
    const columns = 16;
    const jobs = [];
    for (const dir of ['down', 'up', 'side']) {
      for (const [part, min, max] of [['leg', -18, 90], ['arm', -120, 30]]) {
        for (let angle = min; angle <= max; angle += 3) {
          jobs.push({ dir, part, angle, index: (angle - min) / 3 });
        }
      }
    }
    const sheet = document.createElement('canvas');
    sheet.width = columns * cell;
    sheet.height = Math.ceil(jobs.length / columns) * cell;
    const output = sheet.getContext('2d');
    const scratch = document.createElement('canvas');
    const zoom = 8;
    scratch.width = scratch.height = cell * zoom;
    const source = scratch.getContext('2d', { willReadFrequently: true });
    const outFrames = {};
    jobs.forEach(({ dir, part, angle, index }, i) => {
      const { frame, pivot } = frames[`${part}_${dir}`];
      source.resetTransform();
      source.clearRect(0, 0, scratch.width, scratch.height);
      source.scale(zoom, zoom);
      source.translate(cell / 2, cell / 2);
      source.rotate(angle * Math.PI / 180);
      source.imageSmoothingEnabled = false;
      source.drawImage(image, frame.x, frame.y, frame.w, frame.h,
        -frame.w * pivot.x, -frame.h * pivot.y, frame.w, frame.h);
      const pixels = source.getImageData(0, 0, scratch.width, scratch.height).data;
      const tile = output.createImageData(cell, cell);
      for (let y = 0; y < cell; y++) for (let x = 0; x < cell; x++) {
        const colors = new Map();
        let opaque = 0;
        let majorityColor = 0;
        let majorityCount = 0;
        for (let j = 0; j < zoom; j++) for (let k = 0; k < zoom; k++) {
          const p = ((y * zoom + j) * scratch.width + x * zoom + k) * 4;
          if (pixels[p + 3] < 128) continue;
          opaque++;
          const color = (pixels[p] << 16) | (pixels[p + 1] << 8) | pixels[p + 2];
          const count = (colors.get(color) ?? 0) + 1;
          colors.set(color, count);
          if (count > majorityCount) { majorityColor = color; majorityCount = count; }
        }
        if (opaque < zoom * zoom / 2) continue;
        const p = (y * cell + x) * 4;
        tile.data.set([majorityColor >> 16, (majorityColor >> 8) & 255, majorityColor & 255, 255], p);
      }
      const x = i % columns * cell;
      const y = Math.floor(i / columns) * cell;
      output.putImageData(tile, x, y);
      outFrames[`${part}_${dir}_${String(index).padStart(2, '0')}`] = {
        frame: { x, y, w: cell, h: cell }, rotated: false, trimmed: false,
        spriteSourceSize: { x: 0, y: 0, w: cell, h: cell },
        sourceSize: { w: cell, h: cell }, pivot: { x: 0.5, y: 0.5 },
      };
    });
    return {
      data: sheet.toDataURL('image/png').split(',')[1],
      metadata: { frames: outFrames, meta: { image: 'angles.png', size: { w: sheet.width, h: sheet.height }, scale: '1' } },
    };
  }, { frames: parts.frames, png });
  await Promise.all([
    writeFile(new URL('angles.png', assets), Buffer.from(atlas.data, 'base64')),
    writeFile(new URL('angles.json', assets), JSON.stringify(atlas.metadata, null, 1) + '\n'),
  ]);
  console.log(`angles.png: ${Object.keys(atlas.metadata.frames).length} frames`);
} finally {
  await browser.close();
}
