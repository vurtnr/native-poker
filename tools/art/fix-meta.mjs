// Normalize Aseprite json-hash output to the contract §0 schema:
// exact frame names + per-frame pivots from the Lua manifest.
import { readFileSync, writeFileSync } from "node:fs";

const [jsonPath, manifestPath, image] = process.argv.slice(2);
const raw = JSON.parse(readFileSync(jsonPath, "utf8"));
const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));

const norm = (k) => k.replace(/_f\.png$/i, "").replace(/\.png$/i, "").replace(/ \d+$/, "").trim();
const byName = {};
for (const [k, v] of Object.entries(raw.frames)) {
  const n = norm(k);
  if (byName[n]) throw new Error(`duplicate frame name ${n}`);
  byName[n] = v;
}

const frames = {};
for (const [name, m] of Object.entries(manifest)) {
  const f = byName[name];
  if (!f) throw new Error(`missing frame ${name}; got: ${Object.keys(byName).slice(0, 6).join(", ")}`);
  if (f.frame.w !== m.w || f.frame.h !== m.h)
    throw new Error(`${name}: frame ${f.frame.w}x${f.frame.h} != manifest ${m.w}x${m.h}`);
  frames[name] = {
    frame: f.frame,
    rotated: false,
    trimmed: false,
    spriteSourceSize: { x: 0, y: 0, w: m.w, h: m.h },
    sourceSize: { w: m.w, h: m.h },
    pivot: m.pivot,
  };
}
const extra = Object.keys(byName).filter((n) => !manifest[n]);
if (extra.length) throw new Error(`unexpected frames: ${extra.join(", ")}`);

writeFileSync(jsonPath, JSON.stringify({
  frames,
  meta: { image, size: raw.meta.size, scale: "1" },
}, null, 1) + "\n");
console.log(`${image}: ${Object.keys(frames).length} frames normalized`);
