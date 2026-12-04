-- Static scene background (contract §5), 640x360, 3/4 top-down. No actors/dynamic props.
local L = dofile((app.params.root or "./") .. "tools/art/lib.lua")

local spr, img = L.canvas(640, 360)

local WALL = 0x2A1E3F
local WALL_DARK = 0x1F1630
local FLOOR = 0x3A2A1E
local PLANK = 0x2E2117
local PLANK_HI = 0x46331F
local WOOD = 0x6B4A2F
local WOOD_LT = 0x7A5230
local WOOD_DK = 0x5A3A22
local WOOD_SHADOW = 0x4A3320
local FELT = 0x1E6B40
local FELT_LT = 0x2E8B57
local NIGHT = 0x14101F
local SOFA = 0x7A3B5E
local SOFA_DK = 0x5E3050
local CYAN = 0x4DE8FF
local MAGENTA = 0xFF4D9D
local GOLD = 0xFFB84D
local GREEN = 0x7DFF6E

local function shadow(cx, cy, rx, ry, a)
  for dy = -ry, ry do
    local t = 1 - (dy * dy) / (ry * ry)
    if t >= 0 then
      local hw = math.floor(rx * math.sqrt(t) + 0.5)
      for x = cx - hw, cx + hw do
        L.px(img, x, cy + dy, L.black(a))
      end
    end
  end
end

-- ---- wall + floor ----
L.rect(img, 0, 0, 640, 90, WALL)
L.rect(img, 0, 0, 640, 4, WALL_DARK)
L.rect(img, 0, 86, 640, 4, WALL_DARK)      -- baseboard
L.rect(img, 0, 90, 640, 270, FLOOR)
for y = 90, 359, 12 do
  L.hline(img, 0, 639, y, PLANK)
  L.hline(img, 0, 639, y + 1, PLANK_HI)
  local off = ((y - 90) / 12 % 2) * 40
  for x = off, 639, 80 do
    L.vline(img, x, y + 2, math.min(y + 11, 359), PLANK)
  end
end

-- Grain and inlay, with separate floor colors around the lit table.
for k = 0, 210 do
  local x = 10 + (k * 109 + 51) % 617
  local y = 96 + (k * 37 + 13) % 255
  L.hline(img, x, math.min(x + 2 + k % 13, 637), y, k % 3 == 0 and 0x403022 or 0x34251D)
end
L.ellipse(img, 430, 244, 145, 97, 0x241B28)
L.ellipse(img, 430, 244, 143, 95, 0x655046)
L.ellipse(img, 430, 244, 141, 93, 0x39272B)
L.ellipse(img, 430, 244, 137, 89, 0x432C31)
for k = 0, 8 do
  local a = math.rad(-90 + k * 40)
  local x = math.floor(430 + math.cos(a) * 117)
  local y = math.floor(235 + math.sin(a) * 65)
  shadow(x, y + 4, 11, 5, 85)
  L.ellipse(img, x, y, 10, 6, 0x252028)
  L.ellipse(img, x, y - 2, 8, 5, 0x754448)
  L.hline(img, x - 3, x + 3, y - 5, 0x9D5862)
end

-- ---- poker table: racetrack ellipse, center (430,235) ----
shadow(430, 243, 116, 62, 70)
L.ellipse(img, 430, 235, 110, 60, L.INK)
L.ellipse(img, 430, 235, 108, 58, WOOD)
L.ellipse(img, 430, 235, 104, 55, WOOD_LT)
L.ellipse(img, 430, 235, 92, 46, L.INK)
L.ellipse(img, 430, 235, 90, 44, FELT)
L.ellipse(img, 430, 235, 80, 37, FELT_LT)
for k = 0, 56 do
  local x = 350 + (k * 59) % 160
  local y = 202 + (k * 13) % 67
  if ((x - 430) / 77)^2 + ((y - 235) / 35)^2 < 1 then L.px(img, x, y, 0x318251) end
end
-- white betting line
L.ellipse(img, 430, 235, 62, 26, L.WHITE)
L.ellipse(img, 430, 235, 61, 25, FELT_LT)
-- dealer spot: middle of long (bottom) side
L.ellipse(img, 430, 291, 13, 6, WOOD_SHADOW)
L.hline(img, 424, 436, 291, L.WHITE)
-- cup holders on armrest (9 seats)
for k = 0, 8 do
  local a = 2 * math.pi * k / 9 + math.pi / 9
  local cx = math.floor(430 + math.cos(a) * 99 + 0.5)
  local cy = math.floor(235 + math.sin(a) * 51 + 0.5)
  L.ellipse(img, cx, cy, 3, 3, L.INK)
  L.ellipse(img, cx, cy, 2, 2, WOOD_SHADOW)
end

-- ---- bar: shelf + counter 240..520 y30..70, taps, 3 stools ----
L.rect(img, 248, 6, 264, 24, WALL_DARK)    -- bottle display back
L.hline(img, 248, 511, 16, WOOD)
L.hline(img, 248, 511, 29, WOOD)
local BOTTLE_COLS = { 0x3E7A3A, 0xA03050, 0xE8A83C, 0x4070D0, 0x8A6B3F }
for k = 0, 20 do
  local x = 252 + k * 12
  local c = BOTTLE_COLS[(k % 5) + 1]
  L.rect(img, x, 9, 3, 7, c)
  L.px(img, x + 1, 8, c)
  L.px(img, x, 10, L.WHITE)
  if k % 2 == 0 then
    L.rect(img, x + 6, 20, 3, 9, BOTTLE_COLS[((k + 2) % 5) + 1])
    L.px(img, x + 7, 19, BOTTLE_COLS[((k + 2) % 5) + 1])
  end
end
-- counter
L.rect(img, 240, 30, 280, 40, L.INK)
L.rect(img, 241, 31, 278, 13, WOOD_LT)
L.hline(img, 241, 518, 31, 0x8A6240)
L.rect(img, 241, 44, 278, 25, WOOD_DK)
for x = 260, 510, 40 do L.vline(img, x, 45, 68, WOOD_SHADOW) end
L.hline(img, 241, 518, 68, 0xB08A40)       -- foot rail
for _, x in ipairs({ 266, 326, 386, 446, 506 }) do
  L.vline(img, x, 47, 62, 0x694B32)
  L.px(img, x + 1, 52, 0x99724B)
end
-- beer taps
for _, tx in ipairs({ 300, 460 }) do
  L.rect(img, tx, 22, 3, 9, L.INK)
  L.rect(img, tx + 1, 23, 1, 7, 0xB08A40)
  L.px(img, tx + 1, 21, 0xD04040)
end
-- stools
for _, sx in ipairs({ 290, 380, 470 }) do
  shadow(sx, 90, 9, 3, 60)
  L.vline(img, sx, 80, 90, L.INK)
  L.hline(img, sx - 4, sx + 4, 88, L.INK)
  L.ellipseBox(img, sx, 78, 8, 4, SOFA)
end

-- ---- bulletin board 60..150 y18..60 ----
L.box(img, 58, 16, 94, 46, WOOD)
L.rect(img, 61, 19, 88, 40, 0x8A6B3F)
local PAPERS = { {66, 24}, {84, 32}, {102, 22}, {120, 36}, {134, 26} }
for i, p in ipairs(PAPERS) do
  L.rect(img, p[1], p[2], 10, 12, 0xF2EAD0)
  L.hline(img, p[1] + 2, p[1] + 7, p[2] + 3, 0x8A8A8A)
  L.hline(img, p[1] + 2, p[1] + 6, p[2] + 5, 0x8A8A8A)
  L.hline(img, p[1] + 2, p[1] + 7, p[2] + 7, 0x8A8A8A)
  L.px(img, p[1] + 4, p[2], (i % 2 == 0) and CYAN or 0xD04040)
end

-- ---- cashier window 555..625 y30..85 ----
L.box(img, 553, 28, 74, 60, WOOD)
L.rect(img, 557, 32, 66, 36, NIGHT)
for _, bx in ipairs({ 572, 589, 606 }) do L.vline(img, bx, 32, 67, L.INK) end
L.rect(img, 555, 68, 70, 6, WOOD_LT)
L.hline(img, 555, 624, 68, 0x8A6240)
L.ellipse(img, 590, 71, 3, 2, GOLD)       -- chip motif on ledge
L.px(img, 590, 71, L.INK)
L.hline(img, 560, 620, 26, GOLD)          -- sign accent

-- ---- entrance door, bottom-left (30,300) ----
L.box(img, 24, 272, 52, 72, WOOD)
L.rect(img, 28, 276, 44, 64, NIGHT)
L.vline(img, 49, 276, 339, L.INK)
L.px(img, 45, 306, GOLD); L.px(img, 53, 306, GOLD)
L.rect(img, 36, 262, 28, 8, 0x40A060)     -- exit sign
L.hline(img, 40, 59, 266, L.WHITE)
L.box(img, 30, 344, 40, 8, SOFA_DK)       -- doormat

-- ---- lounge sofas 90..230 y240..300 ----
local function sofa(x, y, w)
  shadow(x + w / 2, y + 28, w / 2 + 3, 5, 60)
  L.rect(img, x, y, w, 10, SOFA_DK)        -- backrest
  L.box(img, x, y + 8, w, 18, SOFA)
  L.box(img, x, y + 6, 7, 20, SOFA_DK)     -- armrests
  L.box(img, x + w - 7, y + 6, 7, 20, SOFA_DK)
  L.vline(img, x + w / 2, y + 9, y + 24, SOFA_DK)
end
sofa(90, 242, 64)
sofa(166, 242, 64)
shadow(140, 296, 36, 6, 60)
L.box(img, 108, 278, 64, 16, WOOD)         -- coffee table
L.ellipse(img, 140, 286, 6, 3, FELT)       -- chip motif inlay
L.px(img, 120, 282, L.WHITE); L.px(img, 158, 290, L.WHITE)
L.box(img, 196, 288, 24, 9, 0x3D3027)
L.rect(img, 202, 277, 12, 11, 0xA96340)
L.ellipse(img, 208, 274, 9, 5, 0x547954)
L.ellipse(img, 211, 270, 6, 3, 0x70955E)
L.px(img, 207, 271, 0x9EAD67)

-- ---- neon suit signs on wall (static bake; glow props are separate) ----
local function neonGlyph(x, y, rows, col)
  local r, g, b = (col >> 16) & 255, (col >> 8) & 255, col & 255
  for j, row in ipairs(rows) do
    for i = 1, #row do
      if row:sub(i, i) == "#" then
        L.px(img, x + i - 1, y + j - 1, col)
        L.px(img, x + i - 2, y + j - 1, app.pixelColor.rgba(r, g, b, 60))
        L.px(img, x + i, y + j - 1, app.pixelColor.rgba(r, g, b, 60))
      end
    end
  end
end
neonGlyph(166, 24, L.SUIT5.s, CYAN)
neonGlyph(184, 24, L.SUIT5.h, MAGENTA)
neonGlyph(202, 24, L.SUIT5.d, GOLD)
neonGlyph(220, 24, L.SUIT5.c, GREEN)
-- big neon spade, right wall
neonGlyph(524, 14, {"...#...", "..###..", ".#####.", "#######", ".##.##.", "...#...", "..###.."}, MAGENTA)
-- chip motif decor on wall corners
for _, p in ipairs({ {18, 40}, {18, 66}, {622, 100} }) do
  L.ellipse(img, p[1], p[2], 4, 4, L.INK)
  L.ellipse(img, p[1], p[2], 3, 3, 0xD04040)
  L.px(img, p[1] - 3, p[2], L.WHITE); L.px(img, p[1] + 3, p[2], L.WHITE)
  L.px(img, p[1], p[2] - 3, L.WHITE); L.px(img, p[1], p[2] + 3, L.WHITE)
end

app.fs.makeDirectory(L.ROOT .. "public/assets")
L.commit(spr, img)
spr:saveAs(L.ROOT .. "tools/art/bg.ase")
spr:saveAs(L.ROOT .. "public/assets/bg.png")
print("bg: 640x360")

local mark, icon = L.canvas(15, 15)
L.glyph(icon, 0, 0, {
  ".......#.......", "......###......", ".....#####.....", "....#######....",
  "...#########...", "..###########..", ".#############.", "###############",
  "###############", ".#############.", "..####.#.####..", "......###......",
  "......###......", ".....#####.....", "....#######....",
}, 0xD7A76B)
L.commit(mark, icon)
mark:saveAs(L.ROOT .. "public/assets/mark.png")
