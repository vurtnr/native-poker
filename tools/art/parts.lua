-- Character parts (contract §2/§4). Recolorable areas: pure key colors + fixed colors only.
local L = dofile((app.params.root or "./") .. "tools/art/lib.lua")
local entries = {}
local DIRS = { "down", "up", "side" }

local function part(name, w, h, px, py, draw)
  local spr, img = L.canvas(w, h)
  draw(img)
  L.savePart(entries, "parts", name, spr, img, px, py)
end

-- ---- head 12x10, pivot bottom-center (neck) ----
local function headBase(img)
  L.px(img, 4, 0, L.INK); L.px(img, 7, 0, L.INK) -- stud
  L.hline(img, 5, 6, 0, L.SKIN)
  L.hline(img, 4, 7, 1, L.SKIN)
  L.box(img, 1, 1, 10, 8, L.SKIN)
  L.hline(img, 4, 7, 9, L.SKIN)
end
for _, dir in ipairs(DIRS) do
  part("head_" .. dir, 12, 10, 0.5, 1.0, function(img)
    headBase(img)
    if dir == "down" then
      L.rect(img, 3, 4, 1, 2, L.INK)
      L.rect(img, 8, 4, 1, 2, L.INK)
      L.px(img, 3, 6, L.INK); L.px(img, 8, 6, L.INK)
      L.hline(img, 4, 7, 7, L.INK)
      L.px(img, 2, 2, L.WHITE)
    elseif dir == "side" then
      L.rect(img, 8, 4, 1, 2, L.INK)
      L.hline(img, 8, 9, 7, L.INK)
      L.px(img, 3, 5, L.INK)       -- ear
      L.px(img, 2, 2, L.WHITE)
    else
      L.px(img, 2, 2, L.WHITE)
      L.hline(img, 5, 6, 8, L.INK) -- back seam hint
    end
  end)
end

-- ---- hair 12x6, pivot bottom-center; styles short/brown/grey/cap/long (§4) ----
local function hairBox(img, x, y, w, h) L.box(img, x, y, w, h, L.HAIR) end
local HAIR_DRAW = {}
HAIR_DRAW.short = {
    down = function(img)
      hairBox(img, 1, 0, 10, 4)
      L.rect(img, 1, 4, 2, 1, L.HAIR); L.rect(img, 9, 4, 2, 1, L.HAIR)
      L.px(img, 1, 5, L.INK); L.px(img, 2, 5, L.INK)
      L.px(img, 9, 5, L.INK); L.px(img, 10, 5, L.INK)
    end,
    up = function(img) hairBox(img, 0, 0, 12, 6) end,
    side = function(img)
      hairBox(img, 1, 0, 10, 4)
      L.rect(img, 1, 4, 2, 2, L.HAIR)
      L.px(img, 0, 4, L.INK); L.px(img, 0, 5, L.INK)
      L.rect(img, 9, 4, 2, 1, L.HAIR)
      L.px(img, 9, 5, L.INK); L.px(img, 10, 5, L.INK)
    end,
}
HAIR_DRAW.brown = {
    down = function(img)
      hairBox(img, 0, 0, 12, 4)
      L.rect(img, 0, 4, 2, 2, L.HAIR); L.rect(img, 10, 4, 2, 2, L.HAIR)
      L.px(img, 5, 0, L.INK) -- parting
    end,
    up = function(img) hairBox(img, 0, 0, 12, 6) end,
    side = function(img)
      hairBox(img, 0, 0, 12, 4)
      L.rect(img, 0, 4, 3, 2, L.HAIR)
      L.px(img, 10, 4, L.HAIR); L.px(img, 10, 5, L.INK)
    end,
}
HAIR_DRAW.grey = {
    down = function(img)
      HAIR_DRAW.short.down(img)
      L.px(img, 2, 1, L.WHITE); L.px(img, 3, 1, L.WHITE); L.px(img, 8, 2, L.WHITE)
    end,
    up = function(img)
      hairBox(img, 0, 0, 12, 6)
      L.px(img, 3, 2, L.WHITE); L.px(img, 4, 2, L.WHITE); L.px(img, 8, 3, L.WHITE)
    end,
    side = function(img)
      HAIR_DRAW.short.side(img)
      L.px(img, 2, 1, L.WHITE); L.px(img, 3, 1, L.WHITE)
    end,
}
HAIR_DRAW.cap = {
    down = function(img)
      hairBox(img, 1, 0, 10, 4)
      L.rect(img, 1, 4, 10, 1, L.ACC) -- brim
      L.hline(img, 1, 10, 5, L.INK)
      L.px(img, 5, 0, L.WHITE)
    end,
    up = function(img)
      hairBox(img, 1, 0, 10, 5)
      L.rect(img, 4, 4, 4, 1, L.ACC) -- back strap
      L.hline(img, 1, 10, 5, L.INK)
    end,
    side = function(img)
      hairBox(img, 0, 0, 10, 4)
      L.rect(img, 9, 3, 3, 1, L.ACC) -- brim forward
      L.px(img, 9, 4, L.INK); L.px(img, 10, 4, L.INK); L.px(img, 11, 4, L.INK)
      L.rect(img, 0, 4, 2, 1, L.HAIR)
      L.px(img, 0, 5, L.INK); L.px(img, 1, 5, L.INK)
    end,
}
HAIR_DRAW.long = {
    down = function(img)
      hairBox(img, 1, 0, 10, 3)
      L.rect(img, 0, 1, 2, 5, L.HAIR); L.rect(img, 10, 1, 2, 5, L.HAIR)
      L.vline(img, 0, 1, 5, L.INK); L.vline(img, 11, 1, 5, L.INK)
      L.px(img, 1, 5, L.INK); L.px(img, 10, 5, L.INK)
    end,
    up = function(img) hairBox(img, 0, 0, 12, 6) end,
    side = function(img)
      hairBox(img, 0, 0, 11, 3)
      L.rect(img, 0, 3, 3, 3, L.HAIR)
      L.vline(img, 0, 3, 5, L.INK)
      L.px(img, 1, 5, L.INK); L.px(img, 2, 5, L.INK)
      L.px(img, 10, 3, L.HAIR); L.px(img, 10, 4, L.INK)
    end,
}
for _, style in ipairs({ "short", "brown", "grey", "cap", "long" }) do
  for _, dir in ipairs(DIRS) do
    part("hair_" .. dir .. "_" .. style, 12, 6, 0.5, 1.0, HAIR_DRAW[style][dir])
  end
end

-- ---- torso 16x12, pivot top-center (neck); trapezoid 12 -> 10 ----
for _, dir in ipairs(DIRS) do
  part("torso_" .. dir, 16, 12, 0.5, 0.0, function(img)
    local inset = (dir == "side") and 1 or 0
    for y = 0, 11 do
      local x0 = (y < 6 and 2 or 3) + inset
      local x1 = (y < 6 and 13 or 12) - inset
      if y == 0 or y == 11 then
        L.hline(img, x0, x1, y, L.INK)
      else
        L.px(img, x0, y, L.INK); L.px(img, x1, y, L.INK)
        L.hline(img, x0 + 1, x1 - 1, y, L.TORSO)
      end
      if y == 6 then L.px(img, x0 - 1, y, L.INK) end
    end
    if dir == "down" then
      L.px(img, 6, 1, L.ACC); L.px(img, 9, 1, L.ACC) -- bowtie
      L.rect(img, 6, 2, 4, 1, L.ACC)
      L.px(img, 7, 5, L.WHITE); L.px(img, 7, 8, L.WHITE)
    elseif dir == "up" then
      L.px(img, 4, 2, L.WHITE)
    else
      L.px(img, 5, 2, L.WHITE)
    end
  end)
end

-- ---- hip 12x4, pivot top-center ----
for _, dir in ipairs(DIRS) do
  part("hip_" .. dir, 12, 4, 0.5, 0.0, function(img)
    L.box(img, 1, 0, 10, 4, L.LEGS)
    L.px(img, 5, 3, L.INK); L.px(img, 6, 3, L.INK)
  end)
end

-- ---- arm 4x8, pivot top-center (shoulder); sleeve = torso key + C-hand at tip ----
-- (Main 2026-12-04: hand baked into arm so rotated angle frames carry the hand.)
for _, dir in ipairs(DIRS) do
  part("arm_" .. dir, 4, 8, 0.5, 0.0, function(img)
    -- sleeve rows 0..4
    L.hline(img, 0, 3, 0, L.INK)
    for y = 1, 4 do
      L.px(img, 0, y, L.INK); L.px(img, 3, y, L.INK)
      L.rect(img, 1, y, 2, 1, L.TORSO)
    end
    L.px(img, 1, 1, L.WHITE)
    -- yellow C-clamp hand rows 5..7
    if dir == "side" then
      L.px(img, 0, 5, L.INK); L.rect(img, 1, 5, 2, 1, L.SKIN)
      L.px(img, 0, 6, L.INK); L.rect(img, 1, 6, 2, 1, L.SKIN)
      L.hline(img, 0, 2, 7, L.INK) -- opening faces +x
    else
      L.px(img, 0, 5, L.INK); L.rect(img, 1, 5, 2, 1, L.SKIN); L.px(img, 3, 5, L.INK)
      L.px(img, 0, 6, L.INK); L.rect(img, 1, 6, 2, 1, L.SKIN); L.px(img, 3, 6, L.INK)
      L.px(img, 0, 7, L.INK); L.px(img, 3, 7, L.INK) -- opening faces down
    end
  end)
end

-- ---- hand 4x4, pivot top-center; C-clamp, LEGO yellow ----
for _, dir in ipairs(DIRS) do
  part("hand_" .. dir, 4, 4, 0.5, 0.0, function(img)
    if dir == "up" then
      L.box(img, 0, 0, 4, 4, L.SKIN)
      L.px(img, 1, 1, L.INK); L.px(img, 2, 1, L.INK)
    elseif dir == "side" then
      L.hline(img, 0, 3, 0, L.INK)
      L.px(img, 0, 1, L.INK); L.rect(img, 1, 1, 2, 1, L.SKIN)
      L.px(img, 0, 2, L.INK); L.rect(img, 1, 2, 2, 1, L.SKIN)
      L.hline(img, 0, 2, 3, L.INK) -- opening faces +x
    else
      L.hline(img, 0, 3, 0, L.INK)
      L.px(img, 0, 1, L.INK); L.rect(img, 1, 1, 2, 1, L.SKIN); L.px(img, 3, 1, L.INK)
      L.px(img, 0, 2, L.INK); L.rect(img, 1, 2, 2, 1, L.SKIN); L.px(img, 3, 2, L.INK)
      L.px(img, 0, 3, L.INK); L.px(img, 3, 3, L.INK) -- opening faces down
    end
  end)
end

-- ---- leg 7x12, pivot top-center (hip); rigid, no knee ----
for _, dir in ipairs(DIRS) do
  part("leg_" .. dir, 7, 12, 0.5, 0.0, function(img)
    if dir == "side" then
      L.rect(img, 1, 0, 4, 10, L.INK)
      L.rect(img, 2, 1, 2, 8, L.LEGS)
      L.rect(img, 1, 10, 6, 2, L.INK) -- foot toe forward (+x)
      L.hline(img, 2, 5, 10, L.LEGS)
    else
      L.rect(img, 1, 0, 5, 10, L.INK)
      L.rect(img, 2, 1, 3, 8, L.LEGS)
      L.rect(img, 0, 10, 7, 2, L.INK)
      L.hline(img, 1, 5, 10, L.LEGS)
    end
  end)
end

L.writeManifest(L.ROOT .. "tools/art/parts-manifest.json", entries)
print("parts: " .. #entries .. " frames")
