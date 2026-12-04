-- Contract §8 self-check: parts palette, props/bg key-color exclusion, bg size.
local L = dofile((app.params.root or "./") .. "tools/art/lib.lua")

local function load(path)
  local spr = app.open(L.ROOT .. path)
  assert(spr, "cannot open " .. path)
  return spr.cels[1].image
end

local KEYS = { [0xC0FF00] = true, [0x00C0FF] = true, [0xFF00C0] = true, [0xC000FF] = true }
local ALLOWED = {
  [L.rgba(0xC0, 0xFF, 0x00, 255)] = true,
  [L.rgba(0x00, 0xC0, 0xFF, 255)] = true,
  [L.rgba(0xFF, 0x00, 0xC0, 255)] = true,
  [L.rgba(0xC0, 0x00, 0xFF, 255)] = true,
  [L.rgba(0xF5, 0xC5, 0x18, 255)] = true,
  [L.rgba(0x1A, 0x1A, 0x1A, 255)] = true,
  [L.rgba(0xFF, 0xFF, 0xFF, 255)] = true,
}

local fails = 0
local function fail(msg)
  fails = fails + 1
  print("FAIL: " .. msg)
end

-- parts.png: only 4 keys + fixed colors; opaque or fully transparent
-- (extrude padding may carry RGB under alpha 0 — ignored).
local parts = load("public/assets/parts.png")
local seen = {}
for p in parts:pixels() do
  local v = p()
  local a = app.pixelColor.rgbaA(v)
  if a ~= 0 then
    seen[v] = true
    if a ~= 255 or not ALLOWED[v] then
      fail(string.format("parts.png illegal pixel 0x%08X at (%d,%d)", v, p.x, p.y))
    end
  end
end
local n = 0
for _ in pairs(seen) do n = n + 1 end
print("parts.png: " .. n .. " distinct opaque colors, palette OK")

if n ~= 7 then fail("parts.png has " .. n .. " opaque colors, expected exactly 7") end
-- props.png / bg.png: key colors must not appear (any non-transparent pixel).
for _, path in ipairs({ "public/assets/props.png", "public/assets/bg.png" }) do
  local img = load(path)
  for p in img:pixels() do
    local v = p()
    if app.pixelColor.rgbaA(v) ~= 0 then
      local rgb = app.pixelColor.rgbaR(v) * 65536
        + app.pixelColor.rgbaG(v) * 256 + app.pixelColor.rgbaB(v)
      if KEYS[rgb] then
        fail(string.format("%s contains key color #%06X at (%d,%d)", path, rgb, p.x, p.y))
      end
    end
  end
  print(path .. ": key-color exclusion OK")
end

local bg = load("public/assets/bg.png")
if bg.width ~= 640 or bg.height ~= 360 then
  fail("bg.png is " .. bg.width .. "x" .. bg.height .. ", expected 640x360")
else
  print("bg.png: 640x360 OK")
end

if fails > 0 then error(fails .. " contract check(s) failed") end
print("check: ALL PASS")
