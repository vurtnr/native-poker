# 俱乐部 2D 资产管线

当前预览使用 [三维场景方案](adr/0003-fixed-camera-3d-club.md)。本页记录原 2D 素材的生成方式。

Aseprite Lua 脚本生成像素画源文件和纹理。Playwright 在构建工具中将刚性四肢烘焙为角度图集。

## 0. 总则

- 世界坐标为 640×360 美术像素。Pixi 以 1280×720 像素合成，页面按视口缩放。角色图集先做 2 倍最近邻扩展，再线性采样，使过渡集中在显示像素边界。
- 身体以 32×48 的局部坐标拼装，角色的位置表示双脚落点。头部约 12×10，躯干 16×12，单腿 7×12 美术像素。
- 输出到 `public/assets/`，Aseprite 源文件和 Lua 脚本位于 `tools/art/`。应用的最终图集也纳入版本控制，标准 CI 可直接构建和测试。批处理过程中的单帧 PNG 和临时清单由导出命令重建。
- 每个图集配 **json-hash** 元数据（TexturePacker 风格，与 Aseprite `--format json-hash` 一致）：
  ```json
  { "frames": { "<name>": { "frame": {"x":0,"y":0,"w":0,"h":0}, "rotated": false, "trimmed": false,
      "spriteSourceSize": {"x":0,"y":0,"w":0,"h":0}, "sourceSize": {"w":0,"h":0},
      "pivot": {"x":0.5,"y":1.0} } },
    "meta": { "image": "parts.png", "size": {"w":0,"h":0}, "scale": "1" } }
  ```
  `pivot` 为归一化锚点（0..1，相对 frame）。**枢轴约定见 §2**。

## 1. 调色板键（精确 hex，换色用）

可换色区域**只用这 4 个键色**绘制（引擎用 `MultiColorReplaceFilter` 把键色替换为角色配色，保 shading）：

| 色槽 | 键色（部件里画这个） | 含义 |
|---|---|---|
| torso | `#C0FF00` | 躯干/衣袖 |
| legs | `#00C0FF` | 腿/髋 |
| hair | `#FF00C0` | 头发/帽 |
| accessory | `#C000FF` | 配件（领结/围裙/帽檐等） |

**固定色（不参与换色）**：头/手 LEGO 黄 `#F5C518`；描边/眼 `#1A1A1A`；眼白/高光 `#FFFFFF`；阴影用半透明黑。键色不得用于背景/道具。部件明暗用键色的**深浅变体**会破坏换色——改为在键色上叠半透明黑/白做明暗（filter 的 colorDiff 会保留），或直接用单一键色 + 固定色描边。**推荐：可换色区纯键色平涂 + 固定色描边/高光**，最稳。

## 2. 角色部件（`parts.png` + `parts.json`）

每方向一套：**down / up / side**（left = side 运行时水平镜像，不单独画）。帧名 `<part>_<dir>`。

| part | 帧名例 | cell(w×h) | pivot(归一化) | 说明 |
|---|---|---|---|---|
| head | `head_down` | 12×10 | (0.5,1.0) | 黄圆柱头，2 黑点眼 + 微笑；顶部留 stud位 |
| hair | `hair_down_short` 等 | 12×6 | (0.5,1.0) | 发型变体：short/brown/grey/cap/long（§4） |
| torso | `torso_down` | 16×12 | (0.5,0.0) | 梯形：肩宽12→腰宽10；键色 torso；pivot 在顶中（颈） |
| hip | `hip_down` | 12×4 | (0.5,0.0) | 连接盘；键色 legs |
| arm | `arm_down` | 4×8 | (0.5,0.0) | 单臂（L/R 镜像复用）；键色 torso；pivot 在肩(顶中) |
| hand | `hand_down` | 4×4 | (0.5,0.0) | C 形夹持手，黄色；pivot 顶中 |
| leg | `leg_down` | 7×12 | (0.5,0.0) | 单腿（L/R 镜像复用）；键色 legs；pivot 在髋(顶中)；**无膝刚性** |

- `arm_<dir>` 和 `leg_<dir>` 是烘焙器输入。臂部纹理包含 C 形手，旋转时手跟随肩关节。
- 深度顺序沿腿、髋、躯干、双臂、头与发型绘制。

## 3. 角度图集（`angles.png` + `angles.json`）——烘焙器产物

`tools/bake-atlas.mjs`（Playwright chromium）读 parts.png 的 arm/leg 基准帧，**8× 超采样最近邻旋转 → alpha 多数表决降采样**，生成离散角帧：

- 腿从 −18° 到 90°，每方向 37 帧。臂从 −120° 到 30°，每方向 51 帧。步长统一为 3°。
- 帧名为 `leg_<dir>_<ii>` 或 `arm_<dir>_<ii>`，索引从 0 开始，两位补零。所有角度帧采用 28×28 像素，枢轴在 `(14,14)`，留出坐姿和抬臂的旋转空间。
- 每个采样像素从覆盖它的 8×8 子像素中选择多数颜色，保留精确色槽及硬边轮廓。

## 4. 发型变体

`hair_<dir>_<style>`，style ∈ {short, brown, grey, cap, long}。键色 hair（cap 的帽檐用 accessory 键色）。每向每 style 1 帧，12×6，pivot(0.5,1.0)。共 5×3=15 帧。

## 5. 背景（`bg.png`，640×360 单张）

烘焙全部静态场景（俯视 3/4 视角）：地板（深木棕）、墙（暗紫）、**椭圆 racetrack 牌桌**（中心≈430,235，外圈木色 armrest + 杯托点、内圈 felt 绿、白 betting line、长边中央荷官位）、**吧台**（柜台 240–520,y30–70，背后酒瓶陈列格 + 啤酒龙头，3 高脚凳）、**公告板**（左上墙 60–150,y18–60，软木 + 图钉纸片）、**入口门**（左下 30,300）、**休息区沙发组**（90–230,y240–300）、**筹码兑换窗口**（右上 555–625,y30–85）。扑克符号 ♠♥♦♣ 霓虹灯牌、筹码母题装饰。**不画角色/动态牌/筹码堆**（那些是精灵）。色调：felt 绿 × 深木棕 × 暗紫底 × 品红/青霓虹。

## 6. 道具图集（`props.png` + `props.json`）

| 帧名 | 尺寸 | 说明 |
|---|---|---|
| `card_back` | 10×14 | 牌背（红/蓝花纹） |
| `card_<suit><rank>` | 10×14 | 52 张正面，suit∈s/h/d/c，rank∈2..9,t,j,q,k,a（如 `card_sa`、`card_ht`）。白底 + 花色符号 + 角标 |
| `chip_<color>` | 8×8 | 筹码圆片，color∈red/blue/green/black/white（经典配色 + 边纹） |
| `button` | 6×6 | 白色 dealer button 圆片（写 D） |
| `shadow` | 24×10 | 软椭圆阴影（径向渐变半透明黑），单独 `shadow.png` 也行 |
| `fan` | 24×24 | 吊扇（烘焙器旋转或 4 帧） |
| `neon_spade`/`neon_heart` 等 |  varied | 霓虹灯牌（发光层用，亮色） |
| `tv` | 32×20 | 吧台电视框 |
| `bottle` | 6×14 | 酒瓶（高光blink用） |
| `paper` | 12×12 | 公告板纸片（2 帧翘角 `paper_0`/`paper_1`） |
| `cup` | 6×8 | 啤酒杯（持杯道具） |
| `glass` | 5×7 | 酒杯 |

## 7. 工具与脚本

- `tools/art/*.lua`：Aseprite Lua 脚本，程序化绘制上述部件/背景/道具（`Sprite(w,h)`、`Image:putPixel`、`app.activeImage`、调色板、`saveAs`）。几何像素风，描边清晰。
- `tools/export-aseprite.sh`：`aseprite -b --script tools/art/<x>.lua`（逐个），导出 `.ase` 源 + PNG 到 `public/assets/`，并用 `--sheet --data --format json-hash --sheet-pack --extrude` 打包图集。
- `tools/bake-atlas.mjs`：Playwright 烘焙角度图集（§3）。`node tools/bake-atlas.mjs`。
- 运行入口：`pnpm assets`（= export-aseprite.sh && bake-atlas.mjs）。

## 8. 验证

`pnpm assets` 校验 33 帧角色部件的调色板、640×360 背景和道具图集，随后生成 264 帧角度图集。`pnpm test:visual` 启动实际页面并生成桌面和窄屏截图。
