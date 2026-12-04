-- Props atlas (contract §6). Key colors (§1) must NOT appear here.
local L = dofile((app.params.root or "./") .. "tools/art/lib.lua")
local entries = {}

local function prop(name, w, h, px, py, draw)
  local spr, img = L.canvas(w, h)
  draw(img)
  L.savePart(entries, "props", name, spr, img, px, py)
  return spr
end

local RED = 0xD03434
local CREAM = 0xF2EAD0
local GRAY = 0x8A8A8A

-- ---- cards: back + 52 faces, 10x14 ----
prop("card_back", 10, 14, 0.5, 0.5, function(img)
  L.box(img, 0, 0, 10, 14, L.WHITE)
  L.rect(img, 2, 2, 6, 10, 0xB03030)
  for y = 2, 11 do
    for x = 2, 7 do
      if (x + y) % 3 == 0 then L.px(img, x, y, 0x3060B0) end
    end
  end
  L.rect(img, 2, 2, 6, 1, L.INK)
  L.rect(img, 2, 11, 6, 1, L.INK)
end)

local RANKS = { "2", "3", "4", "5", "6", "7", "8", "9", "t", "j", "q", "k", "a" }
for _, suit in ipairs({ "s", "h", "d", "c" }) do
  local col = (suit == "h" or suit == "d") and RED or L.INK
  for _, rank in ipairs(RANKS) do
    prop("card_" .. suit .. rank, 10, 14, 0.5, 0.5, function(img)
      L.box(img, 0, 0, 10, 14, L.WHITE)
      L.glyph(img, 1, 1, L.FONT[rank], col)          -- corner index
      L.glyph(img, 2, 7, L.SUIT5[suit], col)         -- center suit
      L.px(img, 8, 12, col)
    end)
  end
end

-- ---- chips 8x8 ----
local CHIP_ROWS = { [0] = {2, 5}, [1] = {1, 6}, [2] = {0, 7}, [3] = {0, 7},
                    [4] = {0, 7}, [5] = {0, 7}, [6] = {1, 6}, [7] = {2, 5} }
local CHIPS = { red = 0xD04040, blue = 0x4070D0, green = 0x40A060,
                black = 0x303030, white = 0xE8E8E8 }
for name, fill in pairs(CHIPS) do
  prop("chip_" .. name, 8, 8, 0.5, 0.5, function(img)
    for y, span in pairs(CHIP_ROWS) do
      L.hline(img, span[1], span[2], y, L.INK)
      if span[2] - span[1] >= 2 then
        L.hline(img, span[1] + 1, span[2] - 1, y, fill)
      end
    end
    local dash = (name == "white") and L.INK or L.WHITE
    for _, p in ipairs({ {2,0},{5,0},{0,2},{0,5},{7,2},{7,5},{2,7},{5,7} }) do
      L.px(img, p[1], p[2], dash)
    end
    L.ellipse(img, 3, 3, 2, 2, L.INK)
    L.ellipse(img, 3, 3, 1, 1, fill)
  end)
end

-- ---- dealer button 6x6 ----
prop("button", 6, 6, 0.5, 0.5, function(img)
  local rows = { [0] = {1, 4}, [1] = {0, 5}, [2] = {0, 5}, [3] = {0, 5},
                 [4] = {0, 5}, [5] = {1, 4} }
  for y, span in pairs(rows) do
    L.hline(img, span[1], span[2], y, L.INK)
    if span[2] - span[1] >= 2 then
      L.hline(img, span[1] + 1, span[2] - 1, y, L.WHITE)
    end
  end
  L.glyph(img, 1, 0, L.FONT["d"], L.INK)
end)

-- ---- shadow 24x10 (also exported standalone) ----
local shadowSpr = prop("shadow", 24, 10, 0.5, 0.5, function(img)
  for y = 0, 9 do
    for x = 0, 23 do
      local dx = (x - 11.5) / 11.5
      local dy = (y - 4.5) / 4.5
      local d2 = dx * dx + dy * dy
      if d2 <= 1 then
        local a = math.floor(130 * (1 - d2) + 0.5)
        L.px(img, x, y, L.black(a))
      end
    end
  end
end)
app.fs.makeDirectory(L.ROOT .. "public/assets")
shadowSpr:saveAs(L.ROOT .. "public/assets/shadow.png")

-- ---- ceiling fan 24x24 (single frame; engine rotates) ----
prop("fan", 24, 24, 0.5, 0.5, function(img)
  local wood = 0x6B4A2F
  L.box(img, 2, 10, 8, 4, wood)
  L.box(img, 14, 10, 8, 4, wood)
  L.box(img, 10, 2, 4, 8, wood)
  L.box(img, 10, 14, 4, 8, wood)
  L.ellipseBox(img, 12, 12, 3, 3, 0x8A6B3F)
  L.px(img, 12, 12, L.INK)
end)

-- ---- neon signs (glow layer, bright; 16x16) ----
local SUIT7 = {
  s = {"...#...", "..###..", ".#####.", "#######", ".##.##.", "...#...", "..###.."},
  h = {".##.##.", "#######", "#######", "#######", ".#####.", "..###..", "...#..."},
  d = {"...#...", "..###..", ".#####.", "#######", ".#####.", "..###..", "...#..."},
  c = {"..###..", ".#####.", "#######", ".##.##.", "...#...", "...#...", "..###.."},
}
local NEON = { spade = {"s", 0x4DE8FF}, heart = {"h", 0xFF4D9D},
               diamond = {"d", 0xFFB84D}, club = {"c", 0x7DFF6E} }
for name, spec in pairs(NEON) do
  prop("neon_" .. name, 16, 16, 0.5, 0.5, function(img)
    local rows, col = SUIT7[spec[1]], spec[2]
    local r, g, b = (col >> 16) & 255, (col >> 8) & 255, col & 255
    local glow = app.pixelColor.rgba(r, g, b, 70)
    for j, row in ipairs(rows) do
      for i = 1, #row do
        if row:sub(i, i) == "#" then
          local x, y = 4 + i - 1, 4 + j - 1
          for oy = -1, 1 do
            for ox = -1, 1 do
              if ox ~= 0 or oy ~= 0 then L.px(img, x + ox, y + oy, glow) end
            end
          end
        end
      end
    end
    L.glyph(img, 4, 4, rows, col)
    L.px(img, 7, 5, L.WHITE)
  end)
end

-- ---- bar TV 32x20 ----
prop("tv", 32, 20, 0.5, 0.5, function(img)
  L.box(img, 0, 0, 32, 18, 0x2A2A35)
  L.rect(img, 2, 2, 28, 14, 0x1F7A4D)
  L.ellipse(img, 16, 9, 10, 5, 0x2E8B57)
  L.ellipse(img, 16, 9, 6, 3, 0x1F7A4D)
  L.px(img, 12, 8, L.WHITE); L.px(img, 13, 8, L.WHITE)
  L.px(img, 19, 9, RED); L.px(img, 20, 9, RED)
  L.px(img, 3, 3, L.WHITE)
  L.rect(img, 13, 18, 6, 2, L.INK)
end)

-- ---- bottle 6x14 ----
prop("bottle", 6, 14, 0.5, 1.0, function(img)
  local glass = 0x3E7A3A
  L.box(img, 1, 0, 4, 5, glass)
  L.box(img, 0, 3, 6, 11, glass)
  L.rect(img, 1, 7, 4, 3, CREAM)
  L.px(img, 2, 0, L.INK); L.px(img, 3, 0, L.INK)
  L.px(img, 1, 4, L.WHITE); L.px(img, 1, 5, L.WHITE)
end)

-- ---- bulletin papers 12x12, 2 frames (curled corner) ----
for f = 0, 1 do
  prop("paper_" .. f, 12, 12, 0.5, 0.5, function(img)
    L.box(img, 0, 0, 12, 12, CREAM)
    L.hline(img, 2, 9, 3, GRAY)
    L.hline(img, 2, 8, 5, GRAY)
    L.hline(img, 2, 9, 7, GRAY)
    L.hline(img, 2, 6, 9, GRAY)
    L.px(img, 5, 0, RED); L.px(img, 6, 0, RED)
    if f == 1 then
      L.px(img, 10, 9, L.WHITE); L.px(img, 9, 10, L.WHITE); L.px(img, 10, 10, L.WHITE)
      L.px(img, 8, 10, GRAY); L.px(img, 9, 9, GRAY); L.px(img, 10, 8, GRAY)
    end
  end)
end

-- ---- beer cup 6x8 ----
prop("cup", 6, 8, 0.5, 1.0, function(img)
  L.box(img, 0, 1, 5, 7, 0xE8A83C)
  L.rect(img, 1, 1, 3, 2, L.WHITE)
  L.vline(img, 5, 2, 5, L.INK)
  L.px(img, 1, 4, L.WHITE)
end)

-- ---- wine glass 5x7 ----
prop("glass", 5, 7, 0.5, 1.0, function(img)
  L.hline(img, 0, 4, 0, L.INK)
  L.px(img, 0, 1, L.INK); L.px(img, 4, 1, L.INK)
  L.px(img, 0, 2, L.INK); L.px(img, 4, 2, L.INK)
  L.rect(img, 1, 1, 3, 2, 0xA03050)
  L.px(img, 1, 3, L.INK); L.px(img, 3, 3, L.INK); L.px(img, 2, 3, 0xA03050)
  L.vline(img, 2, 4, 5, L.INK)
  L.hline(img, 0, 4, 6, L.INK)
  L.px(img, 1, 1, L.WHITE)
end)

L.writeManifest(L.ROOT .. "tools/art/props-manifest.json", entries)
print("props: " .. #entries .. " frames")
