-- Shared helpers for programmatic pixel art (asset-contract.md).
-- Loaded via dofile(app.params.root .. "tools/art/lib.lua").
local L = {}

L.ROOT = app.params.root or (app.fs and app.fs.currentPath) or "./"

-- Palette keys (contract §1). Recolorable regions use ONLY these.
L.TORSO = 0xC0FF00
L.LEGS  = 0x00C0FF
L.HAIR  = 0xFF00C0
L.ACC   = 0xC000FF
-- Fixed colors.
L.SKIN  = 0xF5C518
L.INK   = 0x1A1A1A
L.WHITE = 0xFFFFFF

function L.rgba(r, g, b, a) return app.pixelColor.rgba(r, g, b, a) end
function L.black(a)
  if a <= 0 then return nil end
  return app.pixelColor.rgba(0, 0, 0, a)
end

function L.px(img, x, y, c)
  if c == nil or x < 0 or y < 0 or x >= img.width or y >= img.height then return end
  if c <= 0xffffff then
    c = app.pixelColor.rgba((c >> 16) & 255, (c >> 8) & 255, c & 255, 255)
  else
    local alpha = app.pixelColor.rgbaA(c)
    local bg = img:getPixel(x, y)
    if alpha < 255 and app.pixelColor.rgbaA(bg) == 255 then
      local function blend(channel)
        return math.floor((channel(c) * alpha + channel(bg) * (255 - alpha) + 127) / 255)
      end
      c = app.pixelColor.rgba(blend(app.pixelColor.rgbaR), blend(app.pixelColor.rgbaG), blend(app.pixelColor.rgbaB), 255)
    end
  end
  img:putPixel(x, y, c)
end

function L.rect(img, x, y, w, h, c)
  for j = y, y + h - 1 do
    for i = x, x + w - 1 do L.px(img, i, j, c) end
  end
end

-- Filled rect with 1px ink outline.
function L.box(img, x, y, w, h, fill)
  L.rect(img, x, y, w, h, L.INK)
  if w > 2 and h > 2 then L.rect(img, x + 1, y + 1, w - 2, h - 2, fill) end
end

function L.hline(img, x0, x1, y, c)
  for x = x0, x1 do L.px(img, x, y, c) end
end

function L.vline(img, x, y0, y1, c)
  for y = y0, y1 do L.px(img, x, y, c) end
end

-- Crisp filled ellipse (integer spans, no AA).
function L.ellipse(img, cx, cy, rx, ry, c)
  for dy = -ry, ry do
    local t = 1 - (dy * dy) / (ry * ry)
    if t >= 0 then
      local hw = math.floor(rx * math.sqrt(t) + 0.5)
      L.hline(img, cx - hw, cx + hw, cy + dy, c)
    end
  end
end

-- Ellipse ring: outer ink, inner fill.
function L.ellipseBox(img, cx, cy, rx, ry, fill)
  L.ellipse(img, cx, cy, rx, ry, L.INK)
  L.ellipse(img, cx, cy, rx - 1, ry - 1, fill)
end

-- Draw a glyph from string rows ('#' = ink pixel, '.' = skip).
function L.glyph(img, x, y, rows, c)
  for j, row in ipairs(rows) do
    for i = 1, #row do
      if row:sub(i, i) == "#" then L.px(img, x + i - 1, y + j - 1, c) end
    end
  end
end

-- 3x5 pixel font (card ranks, dealer button).
L.FONT = {
  ["2"] = {"###", "..#", "###", "#..", "###"},
  ["3"] = {"###", "..#", ".##", "..#", "###"},
  ["4"] = {"#.#", "#.#", "###", "..#", "..#"},
  ["5"] = {"###", "#..", "###", "..#", "###"},
  ["6"] = {"###", "#..", "###", "#.#", "###"},
  ["7"] = {"###", "..#", "..#", "..#", "..#"},
  ["8"] = {"###", "#.#", "###", "#.#", "###"},
  ["9"] = {"###", "#.#", "###", "..#", "###"},
  ["t"] = {"###", ".#.", ".#.", ".#.", ".#."},
  ["j"] = {"..#", "..#", "..#", "#.#", ".#."},
  ["q"] = {"###", "#.#", "#.#", "###", "..#"},
  ["k"] = {"#.#", "#.#", "##.", "#.#", "#.#"},
  ["a"] = {".#.", "#.#", "###", "#.#", "#.#"},
  ["d"] = {"##.", "#.#", "#.#", "#.#", "##."},
}

-- 5x5 suit glyphs.
L.SUIT5 = {
  s = {"..#..", ".###.", "#####", "..#..", ".###."},
  h = {".#.#.", "#####", "#####", ".###.", "..#.."},
  d = {"..#..", ".###.", "#####", ".###.", "..#.."},
  c = {".###.", "#####", ".###.", "..#..", ".###."},
}

-- New sprite + standalone image (cel.image returns a copy; commit before saving).
function L.canvas(w, h)
  local spr = Sprite(w, h, ColorMode.RGB)
  return spr, Image(w, h, ColorMode.RGB)
end

function L.commit(spr, img) spr.cels[1].image = img end

-- Save .ase source + art-res PNG; record manifest entry (contract pivots).
function L.savePart(entries, subdir, name, spr, img, pivotX, pivotY)
  L.commit(spr, img)
  local dir = L.ROOT .. "tools/art/" .. subdir .. "/"
  app.fs.makeDirectory(dir)
  spr:saveAs(dir .. name .. ".ase")
  spr:saveAs(dir .. name .. "_f.png") -- _f suffix stops Aseprite merging trailing-digit files into sequences
  entries[#entries + 1] = {
    name = name, w = spr.width, h = spr.height, px = pivotX, py = pivotY,
  }
end

-- Write manifest JSON consumed by fix-meta.mjs (pivots are not in Aseprite json-hash).
function L.writeManifest(path, entries)
  local f = io.open(path, "w")
  f:write('{\n')
  for i, e in ipairs(entries) do
    f:write(string.format(
      '  "%s": {"w":%d,"h":%d,"pivot":{"x":%s,"y":%s}}%s\n',
      e.name, e.w, e.h, tostring(e.px), tostring(e.py),
      i < #entries and "," or ""))
  end
  f:write('}\n')
  f:close()
end

return L
