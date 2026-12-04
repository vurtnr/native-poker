# 德州扑克俱乐部 · 工程化设计 v2

> 日期：2026-12-04 ｜ 性质：纯游戏美术 / 动画 / 模拟，**无真实货币赌博功能**。
> 本文取代 `docs/research/poker-club-2d-design.md` 的"零依赖单文件"方案（用户判定其不满足工程化要求）。
> 事实引用沿用该调研笔记的来源编号 **[R1]–[R31]**；本文新增一手来源 **[E1]–[E5]** 与 GitHub 调研引用 **[S1]–[S8]**，见文末。
> GitHub 参考项目对标：`docs/research/poker-club-2d-github-survey.md`（8 项目、逐源码文件引用），结论已并入本文 §8。
>
> **运行版「黑桃俱乐部」**：使用 `pnpm install --frozen-lockfile` 和 `pnpm dev` 启动本机预览（端口 4179）。当前场景采用 [固定正交机位三维方案](../adr/0003-fixed-camera-3d-club.md)，沿用 `data/club.ldtk` 的导航与本地牌局模拟。浏览器验证产物在 `test-results/`。
>
> 以下章节记录原 2D 设计。原像素素材及其生成方式见 [2D 资产管线](../asset-contract.md)。

---

## 0. 目标与非目标

**目标（用户原话的三条验收轴）**

1. **更优雅**：深模块、单一职责、数据驱动、确定性内核可headless测试；新增角色/动作/灯光是改数据或加一个纯函数，不是复制粘贴帧表。
2. **更丝滑**：固定步长模拟 + 渲染插值（任意刷新率无 stutter）[E1]；路径圆角 + 速度梯形曲线；姿态弹簧过渡；步态与位移锁相（脚不打滑）。
3. **现实还原度更高**：动态光照 + 霓虹 bloom + 软阴影；牌桌**真的在打一圈环境式德州扑克**（发牌/翻牌/转牌/河牌/摊牌，符合 TDA 事实 [R27]）；环境生命（霓虹闪烁、光锥尘埃、吊扇、公告板纸片翘角）。

**非目标**：真钱赌博、联网多人、LLM 行为层、玩家操控角色（保持环境式自主走动）、8 向/骨骼软体动画（LEGO 无膝刚性约束 [R16]）。

---

## 1. 技术栈（每项：选择 + 理由 + 一手依据）

| 层 | 选择 | 理由 | 依据 |
|---|---|---|---|
| 构建 | **Vite + TypeScript(strict) + pnpm** | HMR、ESM、零配置 TS；工程基线 | 设计选择（标准工具） |
| 渲染 | **PixiJS v8**（WebGL 优先，WebGPU 可选） | 场景图 + 批处理 + RenderTexture + filter 管线；v8 `Application.init()` 异步、`resolution/autoDensity` 高清 | [R6]–[R11] |
| 后处理 | **pixi-filters v6**（对应 v8 [E2]） | `AdvancedBloomFilter`（霓虹）、`SimpleLightmapFilter`（光照贴图）、`MultiColorReplaceFilter`（角色换色）、`GlowFilter`/`DropShadowFilter` 备选 | [E2] |
| 实体架构 | **miniplex**（`@miniplex/core`） | 实体=普通对象、组件=属性、archetypal query、**无内置调度器**——系统就是纯函数，由我们的固定步长循环统一调度；TS 原生、极小 | [E3] |
| 关卡/区域编辑 | **LDtk** → JSON 导入 | 区域、锚点、航点、障碍、**灯光**全部做成 LDtk Entity（带字段），可视化编辑 + JSON schema 校验 + 热重载 | [E4] |
| 像素资产 | **Aseprite + CLI 批处理** | `--batch --sheet --data json-hash --split-layers --palette --sheet-pack --extrude`：部件分层导出、调色板变体、图集打包全自动 | [E5] |
| 测试 | **Vitest**（单元）+ **Playwright**（视觉冒烟 + 图集烘焙器复用） | 确定性内核 headless 跑 1000 tick；视觉回归截图 | 设计选择 |
| 规范/CI | ESLint + Prettier + GitHub Actions | typecheck → lint → unit → build → visual 五段 | 设计选择 |

**依赖原则**：运行时依赖只有 `pixi.js`、`pixi-filters`、`miniplex` 三个；其余全部 devDependencies。音频为可选模块（§6.6），默认不引入。

---

## 2. 架构总览：确定性模拟 / 渲染 两界分离

```mermaid
flowchart LR
  subgraph SIM["模拟界（纯 TS，60Hz 固定步长，可 headless）"]
    brain[brainSystem<br/>状态机/选区/锚点预约]
    path[pathSystem<br/>航点最短路+圆角曲线]
    loco[locomotionSystem<br/>梯形速度曲线推进]
    rig[rigSystem<br/>步态相位→部件角]
    poker[pokerSystem<br/>环境牌局状态机]
    ambient[ambientSystem<br/>霓虹/吊扇/纸片相位]
    brain --> path --> loco --> rig
    poker --> ambient
  end
  subgraph RENDER["渲染界（PixiJS，每显示帧，只读插值态）"]
    interp[alpha 插值<br/>pos/angle]
    parts[部件精灵<br/>角度图集选帧+换色filter]
    light[光照贴图+bloom]
    sort[y-sort 深度]
    debug[F1 调试层]
    interp --> parts --> sort --> light --> debug
  end
  SIM -- "prev/current 双状态" --> interp
```

**铁律**

- 模拟界不 import 任何 Pixi/DOM；渲染界只读模拟态、绝不回写。→ 单元测试无需浏览器，确定性可复现（同 seed → 同状态哈希）[E1]。
- 循环采用 Gaffer 累加器模式：`accumulator += min(frameTime, 0.25)`；`while (acc >= dt) { prev = current; step(current); acc -= dt }`；渲染态 = `lerp(prev, current, acc/dt)` [E1]。dt = 1/60。
- miniplex 只做实体/查询管理，调度权在 `core/loop.ts` 一处 [E3]。系统顺序即上图，单文件可审计。
- 热循环零分配：向量/路径缓冲复用，粒子对象池，插值不产生新对象。

**组件划分（miniplex Entity 类型）**

```ts
type Actor = {
  id: string
  // —— 模拟组件（参与确定性哈希）——
  transform: { pos: Vec2; prevPos: Vec2; facing: Dir }
  brain:    { state: BrainState; zone?: ZoneId; anchor?: AnchorId; dwellUntil: number }
  loco:     { path?: SmoothPath; dist: number; speed: number; prevSpeed: number; gaitPhase: number }
  rig:      { angles: RigAngles; prevAngles: RigAngles; pose: PoseTarget }
  palette:  { slots: [string, string, string, string] }   // 躯干/腿/发/配件
  seat?:    { tableSeat: number }                          // 牌桌就座时
  // —— 渲染组件（不参与哈希）——
  view?:    { root: Container; parts: Record<PartId, Sprite>; shadow: Sprite }
}
```

灯光、家具、粒子、牌桌牌面/筹码同为实体（`light` / `prop` / `card` / `chip` 组件），统一查询、统一调度。

---

## 3. 仓库结构

```
poker-club/
├─ index.html
├─ package.json / tsconfig.json(strict) / vite.config.ts / eslint.config.js / vitest.config.ts
├─ .github/workflows/ci.yml          # typecheck→lint→unit→build→visual
├─ data/
│  ├─ club.ldtk                      # 区域/锚点/航点/障碍/灯光（LDtk Entity 字段）
│  ├─ characters.json                # 5 角色：色槽/区域权重/速度/驻留区间/专属姿态
│  └─ tuning.json                    # dt、速度、加速度、圆角半径、弹簧常数、灯光参数
├─ tools/
│  ├─ bake-atlas.ts                  # Playwright 无头页：部件旋转超采样→角度图集 PNG+JSON
│  ├─ export-aseprite.sh             # aseprite -b --split-layers --sheet --data json-hash …
│  └─ ldtk-watch.ts                  # Vite 插件：club.ldtk 变更→热重载区域/灯光
├─ src/
│  ├─ main.ts                        # 引导：Assets.load→导入 LDtk→建世界→启动循环
│  ├─ core/    loop.ts ecs.ts rng.ts(seed) events.ts config.ts math.ts(vec/lerp/spring/bezier)
│  ├─ world/   ldtk.ts zones.ts waypoints.ts anchors.ts
│  ├─ characters/ factory.ts brain.ts rig.ts palette.ts poses.ts
│  ├─ poker/   deck.ts round.ts table-view.ts
│  ├─ render/  layers.ts lighting.ts shadows.ts camera.ts particles.ts atlas.ts debug.ts
│  ├─ audio/   (可选模块，默认关闭)
│  └─ ui/      hud.ts                # 角色名签/区域标签/静音/F1 提示
└─ tests/
   ├─ unit/    waypoints.test.ts brain.test.ts round.test.ts determinism.test.ts rig.test.ts
   └─ visual/  smoke.spec.ts         # 加载→跑 N 秒→截图基线→零 console error
```

**深模块检验**：`waypoints.ts` 对外只暴露 `findPath(from,to): SmoothPath`（内部 Dijkstra + 圆角 + 弧长表）；`round.ts` 对外只暴露 `step(round, dt)` 与只读视图态（内部整副牌合法性）；`rig.ts` 对外只暴露 `anglesFor(gaitPhase, pose, dt)`（内部弹簧/锁相）。每个模块一个窄接口、一个深实现。

---

## 4. 丝滑移动系统

### 4.1 航点图（替代逐格 A*）

- LDtk 中手工放置 **≤16 个航点 Entity**（走廊节点 + 各区域锚点），`edges` 字段声明邻接；导入时校验每条边不穿障碍矩形（LDtk IntGrid 或 Entity 矩形）。
- 启动时预计算**全对最短路表**（Dijkstra，≤16 节点，O(n² log n) 一次性）[设计选择；开阔地板 + 静态凸障碍的依据见 R 笔记 §3.4，ai-town 逐格 A* 的适用条件对比 R21]。
- 运行时查表 O(1)，无每帧寻路开销。

### 4.2 路径圆角 + 速度曲线（丝滑核心）

- 折线路径 → 每个拐角用**二次 Bézier** 圆角（控制点=拐角，半径 `r = min(6 art px, 相邻段长/2)`），生成弧长参数化 `SmoothPath`。转弯不再是瞬时朝向跳变。
- 速度剖面：**梯形曲线**（加速度 a=120 art px/s²，巡航 vmax 按角色 40–55 art px/s），起步/停步各 ~0.3s 缓动；到锚点最后 8px 进入 decel 段，停稳无顿挫。
- **朝向**取路径切线，量化到 4 向时带 ±15° 迟滞（hysteresis），避免斜向抖动翻帧。
- 位置/朝向/部件角全部存 prev/current 双份，渲染按 alpha 插值 [E1] → 120Hz 屏幕上同样丝滑（rAF 跟随刷新率 [R3]）。

### 4.3 锚点独占 + 走廊让行

- 锚点带容量（牌桌座位 9、吧台凳 3、公告板阅读位 2…），brain 选区后**预约空闲锚点**，占用互斥；离开即释放。
- 走廊让行：前方 10px 锥内有他人 → 停 0.5–1s（随机抖动防同步，先例 [R25]）。不做连续物理避让（R 笔记 §3.4 结论保留）。

### 4.4 状态机（brain）

`idle → choose-zone(角色权重抽样 [R25]) → walk(§4.2) → activity(sit-at-table / stand-at-bar / read-board / lounge / cashier) → dwell 到期 → idle`。驻留区间、权重全部在 `characters.json`，系统零魔法数。

### 4.5 亚像素平滑采样（渲染侧补全）

位置插值允许子像素位移，但纯最近邻采样在子像素位置上会产生边缘闪烁。两个独立一手来源印证同一解法：Phaser 4 `smoothPixelArt`（着色器把采样点吸附到 texel 中心、只在像素边缘保留抗锯齿）[S5]，与 Nikaoto/subpixel 的 `subpixel.frag`（`fwidth(uv)` 求屏幕像素 UV 覆盖范围；完全落在 texel 内→吸附 texel 中心最近邻，跨越边缘→按覆盖率偏移 UV + 手动双线性）[S7]。

- 实现：自定义 Pixi Filter（GLSL/WGSL 双后端，沿 pixi-filters 工程惯例 [S6]）挂世界容器。**借算法思想、逐行移植公式，不复制代码**（subpixel 未声明许可证 [S7]；Phaser MIT [S5]）。
- 效果：放大后的"大像素"内部锐利、边缘按真实覆盖率抗锯齿，子像素移动不再闪烁——像素纯粹与丝滑兼得。缩小到 texel 以下自动退化双线性 [S7]。
- 成本：一次全屏 pass、打断合批 [S6]；本场景 draw call 预算充裕（§7.4）。sRGB / 预乘 alpha 边界移植时显式处理 [S7]。

---

## 5. 乐高刚性部件程序化动画（本设计的皇冠）

### 5.1 为什么不是手绘帧表

ai-town 式帧表（4 向 × 3 帧 [R24]）每个新动作都要重画整套帧；帧间跳变是"卡顿感"的来源。LEGO minifigure 的物理本质是**刚性部件 + 枢轴**（肩枢轴摆臂、髋枢轴摆腿、头顶 stud、无膝 [R16][R17]）——这恰好是一套**可由代码驱动的运动学 rigs**。部件画一次，动作=纯函数，资产与动作解耦。

### 5.2 部件与枢轴

- 部件（每向一套：down / up / side，left = side 水平镜像 [R12 模具镜像]）：头、发/帽、躯干、左/右臂、左/右手（C 形夹持手，独立部件以便持牌/持杯道具）、左/右腿、髋连接盘。≈10 部件 × 3 向 = 30 张小像素图。
- 枢轴坐标随部件 JSON 导出（Aseprite slice/pivot 约定 [E5]）：肩=躯干上角、髋=躯干下角、颈=头顶 stud 下。
- 尺寸沿用 R 笔记 §2.2 的 4 砖比例 [R12][R13]，本体放大到 **24×36 art px**（头 12×10、躯干 16×12、腿 7×12），cell 32×48；世界坐标仍为 640×360 art px（复用 R 笔记 §5.2 布局），渲染整数倍放大 S=floor(min(w/640,h/360))，默认 S=2。

### 5.3 角度图集：像素锐利 × 连续运动

- 运行时直接旋转像素纹理会产生采样抖动。方案：**构建期烘焙角度图集**——`tools/bake-atlas.ts` 用 Playwright（已在 devDeps）开无头页，对每个部件以 **8× 超采样最近邻旋转 → alpha 多数表决降采样** 生成 N 个离散角（腿 ±18° 步长 3° = 13 角；臂 ±12° 步长 3° = 9 角），打包为单张图集 + json-hash [E5 格式]。
- 运行时 rig 输出连续角度 → **量化到最近图集角**选帧。3° 步长在 24×36 本体上腿端位移 <1 art px，视觉连续；纹理始终轴对齐最近邻采样，**零运行时旋转、单纹理绑定**；子像素平移的闪烁由 §4.5 texel 吸附着色器消除。
- 烘焙器是确定性脚本，进 CI：资产变更 → 重烘焙 → 视觉回归。

### 5.4 步态与姿态（rigSystem，纯函数）

- **锁相步态**：`gaitPhase += 位移 / strideLen × 2π`——腿摆与真实位移绑定，脚不打滑（现实还原度细节）。腿角 `A·sin(φ)`，臂反相 `−0.6A·sin(φ)`，躯干 bob `1px·|sin φ|`，头保持稳定（无膝、整腿刚性摆 [R16][R17]）。
- **姿态 = 目标角向量**：sit（腿前转 90°，专利 seated position [R17]）、read-board（up + 抬臂）、bar-stand（持杯）、deal（荷官发牌手势）、wave。姿态切换用**临界阻尼弹簧**（~180ms）逼近目标角，无 pose popping。
- idle 微动：头 swivel ±3°（官方 swivel head [R14]）、臂 ±2° 缓摆、眨眼 2 帧贴片。全部由 sim 相位驱动 → 确定性。
- 左右向 = side 部件镜像（`scale.x = -1`），枢轴镜像对称，无需额外资产。

### 5.5 换色：一张图集养 5 个角色

- 部件按 **4 个精确色槽**（躯干/腿/发/配件）绘制，头部默认 LEGO 黄 [R12]。
- 每角色容器挂 `MultiColorReplaceFilter` [E2]，把色槽映射到 `characters.json` 的配色 → **单张共享图集 + 5 个 filter pass**，运行时可活体换色（调试面板直接改色）。该滤镜保留 colorDiff（原像素与表色的差值），**换色不丢明暗 shading**（`finalColor = targetColor + colorDiff`，frag 源码核实）[S6]。
- 依据官方"8 套模具、零件跨年代互换"的模块化事实 [R12]；相比烘焙 5 份图集，运行时换色让"加第 6 个角色"= 加一条 JSON。

---

## 6. 现实还原度系统

### 6.1 动态光照（LDtk 灯光 Entity 驱动）

- 灯光 = LDtk Entity：`{pos, color, radius, intensity, flicker: none|neon|candle}`。导入为 `light` 组件实体。
- 每帧把灯光画进一张 **RenderTexture 光照贴图**（径向渐变加色混合），经 `SimpleLightmapFilter` [E2] 乘到世界容器：暗紫环境底 + 吧台暖光（2700K 感）+ 牌桌冷聚光（felt 绿提亮）+ 霓虹品红/青。角色与家具同受光照 → 光影一致。
- **霓虹 bloom**：发光层（霓虹灯牌、灯泡、TV 屏）单独容器挂 `AdvancedBloomFilter` [E2]，叠加在光照之后。
- 闪烁 = sim 侧平滑噪声调制 intensity（seeded → 确定性）；霓虹偶发 dropout（0.1s 暗帧）制造"旧灯管"质感。
- **氛围 LUT 调色**：`ColorMapFilter`（3D LUT 展平切片图、蓝轴相邻切片 mix 插值、`uMix` 控制混合比）[S6]——"暖钨丝酒吧 / 冷霓虹牌桌"两张 LUT 平滑过渡，一个 pass 拿到电影感色调。

### 6.2 阴影与深度

- 角色/动态道具脚下**软椭圆阴影**（预烘焙径向渐变贴片），偏移方向取主光源反方向，随 bob 微缩放；家具阴影烘焙进背景。比逐精灵 DropShadowFilter 便宜一个量级 [设计选择，filter 存在性 E2]。
- 深度：`sortableChildren` + zIndex = 脚底 y；吧台柜台分前后两层，酒保下半身被柜台遮挡（正确 occlusion）；墙顶层最后画。

### 6.3 环境牌局（pokerSystem）——牌桌真的在打牌

- 纯 TS 确定性状态机：`idle → deal(每座 2 张底牌 [R27 Rule13]) → preflop → flop(burn+3 [R27 Rule36]) → turn(burn+1) → river(burn+1) → showdown → collect → button 轮转 [R27 Rule31]`，循环 45–90s。
- 视觉：牌面小图集（52 张 + 背面），发牌 = 滑移 + 翻转 tween；下注 = 筹码堆推移动画（**20 枚一摞** [R27 Rule24]）；dealer button 白圆片随轮转移动；荷官角色执行 deal 姿态，就座角色持牌。
- 编排时序预算（借鉴 ginuerzh/poker 实测编排 [S8]，缓动全面升级）：翻牌 100ms（宽度压扁→换贴图→恢复，ease-out 取代其 Linear）；收筹码 50ms 级联；筹码飞行走**抛物线 + 阴影缩放**（超越 [S8] 的直线 Linear）；光斑引导视线（atan2 扫射升级为缓动聚光）。
- 牌局逻辑与渲染解耦：`round.ts` 可 headless 单测（相位合法性、整副牌不重不漏、同 seed 同结果）。
- 桌面静态事实：椭圆 racetrack 桌、betting line、荷官位长边中央、9 座位 [R29][R30]。

### 6.4 环境生命（ambientSystem，全部 sim 相位驱动）

| 元素 | 实现 | 成本 |
|---|---|---|
| 光锥尘埃 | 对象池 ~24 粒子，牌桌聚光锥内缓慢漂移 | 24 sprite |
| 吊扇 | 连续旋转（角度图集复用烘焙器） | 1 sprite |
| 公告板纸片翘角 | 2 帧贴片循环 | 2 帧 |
| 霓虹闪烁 | §6.1 噪声调制 | 0 额外 |
| 酒瓶高光 | 偶发 1px  specular  blink | 3 sprite |
| 吧台 TV | 循环播放简化牌局画面（小 RenderTexture） | 1 容器 |

### 6.5 相机

- 固定全景构图，整数倍 fit-to-window + letterbox（暗色木纹边）。渲染界可选鼠标视差 ±3 art px（缓动跟随，纯渲染态、不进模拟哈希）。无缩放/滚动需求。

### 6.6 音频（可选模块，默认关闭）

- 环境底噪（酒吧人声 + 爵士乐 loop）+ 事件音（筹码碰撞、发牌、霓虹电流声），按声源位置衰减。引入 Howler 或 `@pixi/sound` 时再定 [设计选择，未核实]；UI 提供静音开关。默认构建不含音频依赖。

---

## 7. 工程化保障

### 7.1 测试矩阵

| 层 | 工具 | 覆盖 |
|---|---|---|
| 单元 | Vitest | 航点最短路/圆角弧长、锚点互斥、brain 转移、rig 锁相与弹簧收敛、牌局合法性（TDA 事实）、**确定性：同 seed 跑 1000 tick 状态哈希一致** |
| 视觉 | Playwright | 加载→运行 10s→截图基线（pixel-diff 阈值）→零 console error；烘焙器产物回归 |
| 类型 | tsc --noEmit | strict，模拟界禁 import Pixi（ESLint no-restricted-imports 规则固化两界分离） |

### 7.2 CI（GitHub Actions）

`typecheck → lint → unit → build → visual`，PR 必绿；图集烘焙脚本纳入 build 前置，资产与代码同仓同版本。

### 7.3 可观测性（F1 调试层）

航点图 + 边、锚点占用、每角色状态/目标/速度向量、灯光半径与强度、FPS / tick 耗时 / draw call 计数、**活体调色板编辑器**（§5.5）。调试层只读模拟态，生产构建 tree-shake 移除。

### 7.4 性能预算

- 60fps @ 集成显卡；draw call < 100（单图集绑定 + Pixi 批处理 [R11]）；光照贴图 1 张 RenderTexture；粒子/牌/筹码全对象池；热循环零 GC 分配。
- 每帧模拟成本上限：5 角色 × (查表 O(1) + 曲线推进 + rig 三角函数) + 牌局 O(1) + 灯光 ~8 渐变 ≪ 1ms。

### 7.5 数据驱动与热重载

- 加角色 = `characters.json` 加一条；加区域/灯光/航点 = LDtk 拖一个 Entity；调手感 = `tuning.json`。系统代码零魔法数。
- Vite 插件监听 `club.ldtk` / `*.json` → 热重建世界（保留相机与调试态），美术迭代不重启。

---

## 8. 与 GitHub 参考项目对标

调研全文：`docs/research/poker-club-2d-github-survey.md`（8 项目，实现性论断逐源码文件引用，star/推送日期取自 GitHub API 2026-12-04）。文件级证据见调研 §§1–8，此处给结论。

### 8.1 对比矩阵

| 项目 | 栈 | 移动 | 动画 | 顺滑 | 真实感 | 工程 |
|---|---|---|---|---|---|---|
| ai-town（10,894★，MIT）[S1] | TS/Convex/React+Pixi 7 | 服务器网格 A* | 4 向×3 帧 | 16ms 定步长+历史缓冲变速回放；**样本保持、无插值/缓动** | 无光照阴影 | jest；无 CI |
| generative_agents（22,454★）[S2] | Django+内联 Phaser 3 | 波前 BFS；前端**整格瞬移** | 4 帧 @4fps | 无（XHR 锁步轮询） | 无 | 无 TS/测试/CI |
| Nitro renderer（GPL-3.0）[S3] | TS 4.4/Pixi 6.5 | **500ms 线性插值** | 部件×8 向纸娃娃；帧推进绑更新计数 | 线性 lerp、无缓动 | 静态阴影+等距 z 排序 | 0 测试、无 CI |
| WorkAdventure（5,966★）[S4] | TS 5.9/Phaser 4.2/Svelte 5 | EasyStar A*（10ms 分片） | 4 向 [0,1,2,1]@10fps；多层换装 | 200ms 缓冲+线性插值+100ms 外推 | y 深度+描边；无光照 | **435 测试文件+vitest+CI** |
| Phaser 4 [S5] | JS 框架 | — | 精灵表/骨骼 | 可变步长+delta 平滑 | **法线贴图 Light2D/IBL**；smoothPixelArt | MIT |
| pixijs/filters [S6] | TS+GLSL/WGSL | — | — | — | **保 shading 换色+3D LUT** | 单测+CI |
| Nikaoto/subpixel [S7] | Lua+GLSL | — | — | **texel 吸附+覆盖率边缘 AA** | — | 无许可证（仅借思想） |
| ginuerzh/poker [S8] | Phaser 2 Canvas | — | 牌/筹码 tween 编排 | 全 Linear | 光斑扫射 | 无 TS/测试/CI |

### 8.2 三轴超越点

**丝滑（全体样本的共同空白：没有一个同时做到固定步长+插值+缓动）**

- ai-town 回放是 sample-and-hold，高刷屏退化为 60Hz 阶梯、起停瞬间完成 [S1] → 本设计真·双状态插值 [E1] + 梯形加减速 + Bézier 转向（§4）。
- Nitro 500ms 线性橡皮筋 + 动画时钟绑渲染更新计数（掉帧即慢动作）[S3] → 时间驱动 rig + 临界阻尼弹簧（§5.4）。
- generative_agents 整格瞬移 @4fps [S2] → 连续弧长推进 + 锁相步态（§4.2/§5.4）。
- 子像素闪烁：四个场景项目无一使用 smoothPixelArt/texel 吸附 [S5][S7] → §4.5 着色器补全。

**真实感（第二空白：四个场景项目全部无动态光照）**

- Nitro 仅一片静态阴影 [S3]；WA 停留在描边+名字牌 [S4] → LDtk 灯光 Entity + 光照贴图 + bloom + 软阴影 + LUT 氛围（§6.1/§6.2）。
- **牌桌类别缺口：不存在可信的现代（Phaser 3/4 或 Pixi 7/8）开源德扑牌桌实现**（调研 §10）；ginuerzh/poker 是 Phaser 2 且全 Linear [S8] → 本设计的环境牌局（§6.3）本身即差异化机会；时序预算借鉴 [S8]、缓动升级 ease-out+抛物线。

**优雅 / 工程**

- ai-town 为 5 个 NPC 背 Convex 服务器+二进制历史压缩 [S1] → 本地确定性模拟得到同等可重放性，零分布式机械（§2）。
- WA 是工程标杆（435 测试文件+CI+插值专测）[S4] → 本设计对齐并更进一步：模拟/渲染两界分离用 ESLint 固化、确定性哈希测试（§7）。
- Nitro 证明部件化化身可行（与 minifigure 枢轴同构）但资产是 Habbo 遗留格式 [S3] → Aseprite 标准图集 + 角度烘焙器 + 运行时保 shading 换色（§5）。**GPL-3.0：只借思路，不复制代码**。
- genagents 的语义区域地图（access tile）[S2] → LDtk Entity 区域/锚点/灯光（§4.1/§6.1）。

### 8.3 最高优先参考（偷什么 / 超什么）

1. **ai-town** [S1]：偷固定 tick 引擎骨架（`abstractGame.ts`）；超其 sample-and-hold 与零缓动。
2. **Nitro** [S3]：偷部件化化身 + 阴影贴片 + 家具状态机范式；超其线性橡皮筋与更新计数时钟。
3. **Phaser 4 + pixi-filters + subpixel** [S5][S6][S7]：偷 texel 吸附着色器、法线贴图光/IBL（升级路径）、保 shading 换色、LUT 四件套——四个场景项目没有一个用过其中任何一件。

---

## 9. 风险与取舍

| 风险 | 取舍 | 升级/回退路径 |
|---|---|---|
| 角度图集烘焙质量（旋转像素伪影） | 8× 超采样 + 多数表决降采样；3° 量化 | 回退：Aseprite 手绘角度帧（资产管线不变，仅换图源） |
| 子像素移动 vs 像素纯粹主义 | 用户优先级=丝滑：位置插值允许子像素；§4.5 texel 吸附+覆盖率 AA 着色器消除闪烁 [S5][S7] | 回退：位置取整到 art px + 关着色器（一行开关） |
| MultiColorReplaceFilter 色槽串色 | 部件用精确色槽 hex、禁抗锯齿；CI 视觉回归兜底 | 回退：Aseprite `--palette` 构建期烘焙 5 份图集 [E5] |
| LDtk 学习成本 | 灯光/锚点/航点可视化编辑 + schema 校验值回票价 | 回退：手写 zones.json（导入器接口不变） |
| PixiJS 依赖体积 | 3 个运行时依赖换场景图/filter/批处理，工程化要求下合理 | 无（用户已否决零依赖方案） |
| 环境牌局抢戏 | 牌局节奏 45–90s/圈、动画幅度克制，角色走动仍是主角 | tuning.json 调节奏/幅度 |
| 光照贴图 vs 法线贴图点光 | 光照贴图（径向渐变）零法线资产成本，酒吧氛围足够 | 升级：Phaser Light2D 式法线贴图点光 / IBL [S5]（需逐贴图法线图，资产成本↑） |

---

## 参考来源

**沿用 R 笔记**（`docs/research/poker-club-2d-design.md` 文末 [R1]–[R31]）：MDN Canvas/rAF/image-rendering/DPR [R1–R5]、PixiJS v8 官方文档 [R6–R11]、LEGO 官方页/播客/专利 [R12–R18]、LDraw [R19]、Generative Agents [R20]、ai-town 源码 [R21–R25]、Hart et al. 1968 [R26]、TDA 2015 官方 PDF [R27–R28]、BBO 制造商 [R29–R31]。

**本文新增（均已一手核实）**

- [E1] Glenn Fiedler, *Fix Your Timestep!*（2004-06-10）：https://gafferongames.com/post/fix_your_timestep/ —— 固定 dt 累加器 + `alpha = accumulator/dt` 双状态插值原文。
- [E2] pixijs/filters（GitHub，MIT，TypeScript，1165★）：https://github.com/pixijs/filters —— v8 对应 filters v6；`AdvancedBloomFilter`、`SimpleLightmapFilter`、`MultiColorReplaceFilter`、`GlowFilter`、`DropShadowFilter` 均在 README 滤镜表与 `src/` 目录中。
- [E3] hmans/miniplex（`@miniplex/core`）：https://github.com/hmans/miniplex —— README（packages/core）：实体=普通对象、archetypal query `world.with(...)`、**无内置系统调度**、`onEntityAdded/Removed` 事件、TS 原生。
- [E4] LDtk JSON 官方文档：https://ldtk.io/docs/game-dev/json-overview/ 与 https://ldtk.io/json（JSON 1.5.3，由源码自动生成）；schema：https://ldtk.io/files/JSON_SCHEMA.json —— `defs`（layers/entities/enums）+ `levels`（layerInstances、entity 实例带字段）。
- [E5] Aseprite CLI 官方文档：https://www.aseprite.org/docs/cli/ —— `--batch --sheet --data --format json-hash --split-layers --palette --sheet-pack --extrude --trim` 全部在列。

**GitHub 调研引用 [S1]–[S8]**（文件级证据与行号见 `docs/research/poker-club-2d-github-survey.md`；star/推送日期取自 GitHub API，2026-12-04）

- [S1] a16z-infra/ai-town（MIT）：https://github.com/a16z-infra/ai-town —— `convex/engine/abstractGame.ts`（16ms tick）、`src/hooks/useHistoricalValue.ts`（sample-and-hold）。
- [S2] joonspk-research/generative_agents（Apache-2.0）：https://github.com/joonspk-research/generative_agents —— 前端 `main_script.html`（整格瞬移、4fps）、`reverie/backend_server/maze.py`（语义区域）。
- [S3] billsonnn/nitro-renderer（GPL-3.0，仅借思路）：https://github.com/billsonnn/nitro-renderer —— `AvatarVisualization.ts`（部件纸娃娃、更新计数时钟）、`MovingObjectLogic.ts`（500ms 线性插值）。
- [S4] workadventure/workadventure：https://github.com/workadventure/workadventure —— `PlayerMovement.ts`（缓冲插值+外推）、`PathfindingManager.ts`（分片 A*）、435 测试文件+CI。
- [S5] phaserjs/phaser（MIT）：https://github.com/phaserjs/phaser —— Phaser 4 Pixel Art Guide（smoothPixelArt）、v3.90 `LightPipeline.js`（法线贴图点光）、`src/filters/ImageLight.js`（IBL）。
- [S6] pixijs/filters（MIT）：https://github.com/pixijs/filters —— `multi-color-replace.frag`（保 shading 换色）、`color-map.frag`（3D LUT）。
- [S7] Nikaoto/subpixel（未声明许可证，仅借思想）：https://github.com/Nikaoto/subpixel —— `subpixel.frag`（fwidth 覆盖率+texel 吸附）。
- [S8] ginuerzh/poker（MIT）：https://github.com/ginuerzh/poker —— `Poker/animations.js`（100ms 翻牌/50ms 级联/全 Linear）。
