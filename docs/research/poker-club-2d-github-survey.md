# GitHub 先行项目调研 · 网页 2D 扑克俱乐部场景

> 日期：2026-12-04 ｜ 性质：纯游戏美术 / 动画架构调研，**不含任何真实货币赌博功能**。
> 服务对象：虚构网页 2D 俱乐部（德州扑克主题酒吧美术风格）；区域 = 牌桌、吧台、公告板 + 入口 / 休息区 / 收银台；5 个 LEGO minifigure 比例像素小人自主往返区域。
> 前序笔记：[`poker-club-2d-design.md`](./poker-club-2d-design.md)（原生 Canvas 2D 方案，已被否决为"工程化不足"）。本调研的目标是找出**比这些先行项目更优雅、更顺滑、更真实**的现代架构依据。
>
> 引用约定：所有实现性论断均指向**一手来源 = 仓库源码文件本身**（GitHub blob 链接，分支 / 标签 + 文件路径，关键处带行号）；star 数与最近推送时间取自 GitHub API（`api.github.com/repos/…`，抓取于 2026-12-04），链接指向仓库主页。无法从源码核实的论断显式标注 **[推断]**。

---

## 0. 调研方法与样本

- 检索途径：`site:github.com` 定向搜索（ai town / generative agents / nitro habbo pixi / gather clone phaser / pixel art subpixel shader / poker phaser 等），再逐仓库读源码验证。
- 每个入选项目都实际下载并阅读了移动 / 动画 / 渲染关键文件（raw.githubusercontent.com），下文所有文件链接均为已验证存在的路径。
- 样本 8 个，覆盖四类：A 虚拟小镇（ai-town、generative_agents）；B 等距俱乐部 / 房间客户端（Nitro、WorkAdventure）；C 像素渲染技术（Phaser、pixijs/filters、Nikaoto/subpixel）；D 牌桌实现（ginuerzh/poker）。
- 落选说明：`mateuseap/pixelhub`（Gather 克隆，Phaser + Colyseus + LiveKit，有 ADR 文档）仅 4★（[仓库页](https://github.com/mateuseap/pixelhub)，2026-12-04 抓取），体量与影响力不足以作为权威先行艺术，仅在此备查。

### 总览（数据抓取于 2026-12-04）

| # | 项目 | 类别 | ★ | 最近推送 | 许可证 |
|---|---|---|---|---|---|
| 1 | [a16z-infra/ai-town](https://github.com/a16z-infra/ai-town) | A 虚拟小镇 | 10,894 | 2026-11-25 | MIT |
| 2 | [joonspk-research/generative_agents](https://github.com/joonspk-research/generative_agents) | A 虚拟小镇 | 22,454 | 2024-08-05 | Apache-2.0 |
| 3 | [billsonnn/nitro-renderer](https://github.com/billsonnn/nitro-renderer) + [nitro-react](https://github.com/billsonnn/nitro-react) | B 等距俱乐部 | 25 / 61 | 2026-02-04 | GPL-3.0 |
| 4 | [workadventure/workadventure](https://github.com/workadventure/workadventure) | B Gather 式房间 | 5,966 | 2026-12-03 | 见仓库（API 未识别 SPDX） |
| 5 | [phaserjs/phaser](https://github.com/phaserjs/phaser) | C 渲染 / 光照 | 40,941 | 2026-12-04 | MIT |
| 6 | [pixijs/filters](https://github.com/pixijs/filters) | C 调色 / 换色 | 1,165 | 2026-02-13 | MIT |
| 7 | [Nikaoto/subpixel](https://github.com/Nikaoto/subpixel) | C 亚像素平滑 | 27 | 2024-05-12 | 未声明 |
| 8 | [ginuerzh/poker](https://github.com/ginuerzh/poker) | D 牌桌 | 66 | 2019-12-04 | MIT |

注：Nitro 的原始单体仓库 `billsonnn/nitro` 已 404（API 核实），现拆分为 renderer + react 两仓库；`HabForge/NitroRenderer` 的 GitHub fork 元数据指向 `billsonnn/nitro-renderer` 为上游（API `.parent.full_name` 核实）。Nitro 系为 GPL-3.0：**只借鉴思路与协议格式，不复制代码进 MIT/私有项目**。

---

## 1. a16z-infra/ai-town —— 服务器权威定步长模拟 + 历史缓冲回放

仓库：https://github.com/a16z-infra/ai-town （10,894★，推送 2026-11-25，MIT）

**栈**：TypeScript 全栈；Convex（后端即数据库 + 实时订阅）；React 18 + pixi.js 7.2.4 + @pixi/react 7 + pixi-viewport 5（[package.json](https://github.com/a16z-infra/ai-town/blob/main/package.json)）。

**架构**：游戏逻辑全部在服务器，客户端只渲染。核心是一个可确定性重放的引擎：`AbstractGame.runStep()` 以固定 tick 推进模拟，每 tick 先按时间戳消费输入再 `tick(currentTs)`，一步最多模拟 `maxTicksPerStep` 个 tick，最后带乐观锁（`generationNumber`）提交（[convex/engine/abstractGame.ts L22–L88](https://github.com/a16z-infra/ai-town/blob/main/convex/engine/abstractGame.ts#L22-L88)）。具体参数：**tickDuration = 16ms，stepDuration = 1000ms，maxTicksPerStep = 600**（[convex/aiTown/game.ts L47–L49](https://github.com/a16z-infra/ai-town/blob/main/convex/aiTown/game.ts#L47-L49)）。

**移动**：服务器端整数网格 A*。`findRoute()` 用 MinHeap + 曼哈顿启发式，4 邻域；不在格点上时先尝试水平 / 垂直吸附到最近格点（保留 facing 向量）；每段路径带到达时间 `t = 段长 / movementSpeed`，最后 `compressPath` 压缩共线段（[convex/aiTown/movement.ts L57–L162](https://github.com/a16z-infra/ai-town/blob/main/convex/aiTown/movement.ts#L57-L162)）。速度 **0.75 格 / 秒**（[data/characters.ts L121](https://github.com/a16z-infra/ai-town/blob/main/data/characters.ts#L121)）。碰撞 = 地图 objectTiles 层 + 其他玩家半径阈值 `COLLISION_THRESHOLD`（[movement.ts L164–L189](https://github.com/a16z-infra/ai-town/blob/main/convex/aiTown/movement.ts#L164-L189)）。目的地必须整数格点、对话中禁止移动（[movement.ts L25–L46](https://github.com/a16z-infra/ai-town/blob/main/convex/aiTown/movement.ts#L25-L46)）。

**顺滑技术（本项目最值得抄的部分）**：
- 服务器把每个玩家的 x/y/dx/dy/speed 逐 tick 记入 `HistoricalObject`，量化（x/y 精度 8 → 误差 < 1/256 格）+ delta + RLE 压成二进制下发（[convex/engine/historicalObject.ts](https://github.com/a16z-infra/ai-town/blob/main/convex/engine/historicalObject.ts)、[convex/aiTown/location.ts L16–L21](https://github.com/a16z-infra/ai-town/blob/main/convex/aiTown/location.ts#L16-L21)）。
- 客户端 `useHistoricalTime` 用 rAF 维护一条"略滞后于服务器"的播放时间轴，按缓冲水位调速：缓冲 < 250ms 放慢到 0.8×，> 1250ms 加速到 1.2×，最多落后 1500ms 就跳帧（[src/hooks/useHistoricalTime.ts](https://github.com/a16z-infra/ai-town/blob/main/src/hooks/useHistoricalTime.ts)）。
- **但** `useHistoricalValue.query()` 返回的是"≤ 播放时刻的最后一个采样值"——**sample-and-hold，样本之间没有线性插值**；顺滑感完全靠 16ms 采样密度 ≈ 60Hz 撑着（[src/hooks/useHistoricalValue.ts](https://github.com/a16z-infra/ai-town/blob/main/src/hooks/useHistoricalValue.ts)）。

**动画**：32×32 精灵表，每方向 3 帧、4 方向（left 由 right 镜像），`SCALE_MODES.NEAREST`，`AnimatedSprite.animationSpeed` 按角色配置（[src/components/Character.tsx](https://github.com/a16z-infra/ai-town/blob/main/src/components/Character.tsx)、[data/spritesheets/f1.ts](https://github.com/a16z-infra/ai-town/blob/main/data/spritesheets/f1.ts)）。思考 / 说话气泡是 💭/💬 emoji `Text`（Character.tsx 内 TODO 注释自认临时方案）。

**真实感**：无光照、无阴影、无粒子；静态地图一次绘制（[src/components/PixiStaticMap.tsx](https://github.com/a16z-infra/ai-town/blob/main/src/components/PixiStaticMap.tsx)），环境动画（篝火 / 瀑布）是预烘焙精灵表 JSON（[data/animations/](https://github.com/a16z-infra/ai-town/tree/main/data/animations)）。

**资产管线**：自带网页地图 / 精灵编辑器（[src/editor/](https://github.com/a16z-infra/ai-town/tree/main/src/editor)）+ `convertMap.js` 转换脚本（[data/convertMap.js](https://github.com/a16z-infra/ai-town/blob/main/data/convertMap.js)）；精灵表元数据是手写 TS 文件（data/spritesheets/*.ts）。

**工程**：TypeScript；jest 测试（`"test": jest`，package.json；仓库树含 7 个 *.test.ts，如 [convex/engine/historicalObject.test.ts](https://github.com/a16z-infra/ai-town/blob/main/convex/engine/historicalObject.test.ts)）；仓库树中**未见 .github/workflows（无 CI）**（2026-12-04 全树检索）。

**可超越的弱点**：
1. 回放是 sample-and-hold 而非插值，高刷屏（120/144Hz）上会退化为 60Hz 阶梯；且无加减速 / 转向缓动——起停瞬间完成。
2. 4 方向 3 帧，无斜向；角色动画与位移速度不耦合（animationSpeed 是配置常数）。
3. 零光照 / 阴影 / 景深，画面是"平贴"的。
4. 为 5 个自主 NPC 引入 Convex 服务器 + 二进制历史压缩属于过度工程——本地确定性模拟即可得到同样的可重放性 [推断：基于架构对比的判断]。
5. React 协调器驱动场景图（每个玩家一个组件树），渲染热路径上有框架开销。

---

## 2. joonspk-research/generative_agents —— 学术原型：语义地图值得抄，渲染是反面教材

仓库：https://github.com/joonspk-research/generative_agents （22,454★，推送 2024-08-05，Apache-2.0）

**栈**：Python（Django 前端服务器 + `reverie` 模拟后端）；前端是**内联在 Django 模板里的 Phaser 3 脚本**（[environment/frontend_server/templates/home/main_script.html](https://github.com/joonspk-research/generative_agents/blob/main/environment/frontend_server/templates/home/main_script.html)）。

**移动（后端）**：碰撞地图来自 CSV（[reverie/backend_server/maze.py L79–L106](https://github.com/joonspk-research/generative_agents/blob/main/reverie/backend_server/maze.py#L79-L106)）；寻路是**波前 BFS（Lee 算法）**：`path_finder_v2` 每一波全矩阵扫描一遍，迭代上限 150 次，无启发式；外层 `path_finder` 还有一段注释为 "EMERGENCY PATCH" 的坐标轴互换（[reverie/backend_server/path_finder.py L96–L176](https://github.com/joonspk-research/generative_agents/blob/main/reverie/backend_server/path_finder.py#L96-L176)）。每步由认知模块产出下一格 + pronunciatio（表情符号）+ 描述（[persona/cognitive_modules/execute.py](https://github.com/joonspk-research/generative_agents/blob/main/reverie/backend_server/persona/cognitive_modules/execute.py)、[reverie.py L368–L391](https://github.com/joonspk-research/generative_agents/blob/main/reverie/backend_server/reverie.py#L368-L391)）。

**移动（前端）——瞬移**：`update()` 里跑 process → update → execute 三态状态机，用 **XMLHttpRequest 轮询**后端要下一步；`tile_width = 32`、`movement_speed = 32`，故 `execute_count_max = tile_width / movement_speed = 1`——**每个后端步，精灵在一帧内直接 += 32px 跳完一格，没有任何插值 / 缓动**（[main_script.html L106–L121 与 execute 分支](https://github.com/joonspk-research/generative_agents/blob/main/environment/frontend_server/templates/home/main_script.html#L106-L121)）。整个世界锁步等待后端算完才走下一格。

**动画**：4 帧步行循环 @ **4fps**（`frameRate: 4`），idle 为单帧；demo 脚本里所有 persona 共用外部教程 atlas（mikewesthad 的 "misa"，硬编码 URL）（[main_script.html L304–L330](https://github.com/joonspk-research/generative_agents/blob/main/environment/frontend_server/templates/home/main_script.html#L304-L330)）。角色专属贴图 PNG 存于 [static_dirs/assets/characters/](https://github.com/joonspk-research/generative_agents/tree/main/environment/frontend_server/static_dirs/assets/characters)。

**真实感**：无光照 / 阴影 / 粒子（main_script.html 全文未见相关实现）。

**资产管线**：Tiled JSON 地图（`the_ville_jan7.json`，main_script.html preload 中加载）；语义层（世界 / 房间 / 区域 / 游戏对象 / 事件格）在 maze.py 中以 access tile 矩阵维护（[maze.py L113–L170](https://github.com/joonspk-research/generative_agents/blob/main/reverie/backend_server/maze.py#L113-L170)）。

**工程**：无 TypeScript、无前端测试、无 CI（仓库树检索未见 workflows；后端仅 [reverie/backend_server/test.py](https://github.com/joonspk-research/generative_agents/blob/main/reverie/backend_server/test.py)）。研究代码，非生产工程。

**值得抄的**：语义化区域地图（"吧台 / 牌桌 / 公告板"作为带事件的 access tile，而不是裸碰撞格）；pronunciatio 表情气泡作为低成本行为可读性。
**可超越的弱点**：整格瞬移（顺滑度为零）；4fps 动画；XHR 锁步轮询（世界随最慢一次 LLM 调用卡顿）；demo 前端共用教程素材、JS 内联在模板里不可维护。

---

## 3. Nitro（billsonnn/nitro-renderer + nitro-react）—— 最贴近"俱乐部 + 家具区域 + 化身"的先行艺术

仓库：https://github.com/billsonnn/nitro-renderer （25★）/ https://github.com/billsonnn/nitro-react （61★），推送均 2026-02-04，GPL-3.0。Habbo 风格的 HTML5 房间客户端：渲染器库 + React 壳。

**栈**：TypeScript ~4.4、**PixiJS 6.5**（[@nitrots/nitro-renderer package.json](https://github.com/billsonnn/nitro-renderer/blob/main/package.json)）、Vite 构建；React 18 客户端依赖 `@nitrots/nitro-renderer ^1.6.6`（[nitro-react package.json](https://github.com/billsonnn/nitro-react/blob/main/package.json)）。

**架构**：房间对象 = logic（行为）+ visualization（贴图）+ model（变量）三层；资产 / 可视化 / 动画全部接口化（[src/api/asset/animation/](https://github.com/billsonnn/nitro-renderer/tree/main/src/api/asset/animation)、[src/room/object/](https://github.com/billsonnn/nitro-renderer/tree/main/src/room/object)）。寻路在服务器（emulator）侧，客户端只收移动消息 [推断：渲染器树内无寻路实现，移动经 `ObjectMoveUpdateMessage` 注入]。

**移动（客户端插值）**：`MovingObjectLogic` 收到目标格后，在 **`DEFAULT_UPDATE_INTERVAL = 500ms`** 内对位置增量做**线性插值**（`vector.multiply(difference / updateInterval)`），到点清零增量；还有一处 `if(difference === (updateInterval >> 1)) difference++` 的历史 hack（[src/nitro/room/object/logic/MovingObjectLogic.ts](https://github.com/billsonnn/nitro-renderer/blob/main/src/nitro/room/object/logic/MovingObjectLogic.ts)）。即：每 500ms 一段直线匀速滑动，无缓动、无转向过渡。

**化身动画（分层纸娃娃，与 LEGO minifigure 思路同构）**：
- 身体按部件（member）× 方向 × 帧组织资产，命名 `{scale}_{member}_{direction}_{frame}`，逐部件取贴图拼装（[src/nitro/room/object/visualization/avatar/AvatarVisualization.ts L384–L425](https://github.com/billsonnn/nitro-renderer/blob/main/src/nitro/room/object/visualization/avatar/AvatarVisualization.ts#L384-L425)）。
- 8 方向，量化到 45°：`direction -= ((direction % 90) - 45)`；头部方向独立于身体（[AvatarVisualization.ts L499–L509](https://github.com/billsonnn/nitro-renderer/blob/main/src/nitro/room/object/visualization/avatar/AvatarVisualization.ts#L499-L509)）。
- **动画帧推进绑定渲染更新计数而非时间**：每 2 次 update 才 `updateAnimationByFrames(1)`（`ANIMATION_FRAME_UPDATE_INTERVAL = 2`，[AvatarVisualization.ts L24, L250–L266](https://github.com/billsonnn/nitro-renderer/blob/main/src/nitro/room/object/visualization/avatar/AvatarVisualization.ts#L24)）——帧率随渲染负载漂移。
- 每个化身带**阴影资产**（`_shadow` / `updateShadow(scale)`，[AvatarVisualization.ts L38, L214](https://github.com/billsonnn/nitro-renderer/blob/main/src/nitro/room/object/visualization/avatar/AvatarVisualization.ts#L38)）；几何数据定义站 / 坐 / 躺画布尺寸（[src/nitro/avatar/data/HabboAvatarGeometry.ts](https://github.com/billsonnn/nitro-renderer/blob/main/src/nitro/avatar/data/HabboAvatarGeometry.ts)）。

**等距投影与深度**：房间几何 z 轴缩放 `sqrt(1/2)/sqrt(3/4) ≈ 0.816`（经典 Habbo 斜 45° 二测投影，[src/room/utils/RoomGeometry.ts L44](https://github.com/billsonnn/nitro-renderer/blob/main/src/room/utils/RoomGeometry.ts#L44)）；渲染按 `SortableSprite`（x, y, z）排序解决遮挡（[src/room/renderer/utils/SortableSprite.ts](https://github.com/billsonnn/nitro-renderer/blob/main/src/room/renderer/utils/SortableSprite.ts)）。家具有状态机逻辑（骰子、布谷鸟钟、踩踏变状态等，[src/nitro/room/object/logic/furniture/](https://github.com/billsonnn/nitro-renderer/tree/main/src/nitro/room/object/logic/furniture)）——"家具即交互区域"的现成范式。

**真实感**：静态阴影贴图 + 等距深度排序；无动态光照（渲染器树内未见光照管线）。

**资产管线**：Habbo 遗留格式——visualization / animation JSON 接口 + 按部件下载的资产库（[src/api/asset/](https://github.com/billsonnn/nitro-renderer/tree/main/src/api/asset)、[src/api/nitro/avatar/IAvatarAssetDownloadLibrary.ts](https://github.com/billsonnn/nitro-renderer/blob/main/src/api/nitro/avatar/IAvatarAssetDownloadLibrary.ts)）；换装经 figure 字符串 + 部件库缓存（[src/nitro/avatar/cache/](https://github.com/billsonnn/nitro-renderer/tree/main/src/nitro/avatar/cache)）。

**工程**：TypeScript 但版本陈旧（4.4）、Pixi 6；**渲染器仓库 0 个测试文件、无 CI workflows**（全树检索，2026-12-04）。

**值得抄的**：部件化化身（头 / 躯干 / 臂 / 腿各自独立方向帧——正好映射 minifigure 的枢轴四肢）；8 方向 + 独立头部朝向；z 排序等距渲染；家具状态机；每化身一片软阴影。
**可超越的弱点**：500ms 线性插值造成可见的"橡皮筋"匀速滑动；动画时钟绑更新计数（掉帧即慢动作）；资产格式沉重、GPL 传染；技术栈停在 Pixi 6 / TS 4.4。

---

## 4. workadventure/workadventure —— 工程化最好的 Gather 式房间客户端

仓库：https://github.com/workadventure/workadventure （5,966★，推送 2026-12-03）

**栈**：TypeScript 5.9、**Phaser 4.2.0** + phaser4-rex-plugins、Svelte 5 UI、vitest 4、easystarjs 0.4.4（[play/package.json](https://github.com/workadventure/workadventure/blob/master/play/package.json)）；monorepo：play（前端）/ back（后端）/ map-storage 等。

**移动**：
- 本地玩家：Arcade 物理速度驱动，`WOKA_SPEED`，按住加速键 2.5×（[play/src/front/Phaser/Player/Player.ts L119–L140](https://github.com/workadventure/workadventure/blob/master/play/src/front/Phaser/Player/Player.ts#L119-L140)）。
- 点击寻路：EasyStar.js A*，**把计算切成 10ms 的 setTimeout 片**避免阻塞主线程（[play/src/front/Utils/PathfindingManager.ts L259–L264](https://github.com/workadventure/workadventure/blob/master/play/src/front/Utils/PathfindingManager.ts#L259-L264)）。
- 远程玩家：**200ms 延迟缓冲 + 线性插值 + 有限外推**。`POSITION_DELAY = 200`、`MAX_EXTRAPOLATION_TIME = 100`（[play/src/front/Enum/EnvironmentVariable.ts L43–L44](https://github.com/workadventure/workadventure/blob/master/play/src/front/Enum/EnvironmentVariable.ts#L43-L44)，注意 L44 注释写 250ms 与代码 100 不符——注释陈旧）；`PlayerMovement.getPosition(tick)` 在 start/end 两快照间按时间比例线性求值，超时则外推并停步（[play/src/front/Phaser/Game/PlayerMovement.ts](https://github.com/workadventure/workadventure/blob/master/play/src/front/Phaser/Game/PlayerMovement.ts)）；`PlayersPositionInterpolator` 每帧统一求值（[play/src/front/Phaser/Game/PlayersPositionInterpolator.ts](https://github.com/workadventure/workadventure/blob/master/play/src/front/Phaser/Game/PlayersPositionInterpolator.ts)）。

**动画**：woka 32×32 精灵表，4 方向步行循环帧序 **[0,1,2,1] @ 10fps**（3 张原画复用中间帧），idle 单帧（[play/src/front/Phaser/Player/Animation.ts](https://github.com/workadventure/workadventure/blob/master/play/src/front/Phaser/Player/Animation.ts)）。角色是 **Container 叠多层 Sprite**（身体 / 衣服 / 头发 / 帽子 / 眼睛各一张 spritesheet 运行时叠合，[play/src/front/Phaser/Entity/Character.ts L358–L385](https://github.com/workadventure/workadventure/blob/master/play/src/front/Phaser/Entity/Character.ts#L358-L385)、[PlayerTexturesLoadingManager.ts L28](https://github.com/workadventure/workadventure/blob/master/play/src/front/Phaser/Entity/PlayerTexturesLoadingManager.ts#L28)）；换装素材目录见 [play/public/resources/customisation/](https://github.com/workadventure/workadventure/tree/master/play/public/resources/customisation)。

**深度 / 真实感**：按 y 排序深度 `setDepthIfNeeded(this.y + 16)`（[Character.ts L87, L229, L262–L267](https://github.com/workadventure/workadventure/blob/master/play/src/front/Phaser/Entity/Character.ts#L87)）；角色描边（OutlineableInterface + OutlineColorStore，[Character.ts L10–L11, L78](https://github.com/workadventure/workadventure/blob/master/play/src/front/Phaser/Entity/Character.ts#L10)）；未见动态光照 / 阴影实现（Character / GameScene 检索）。

**资产管线**：Tiled 地图（含动画 tile 文档 [docs/map-building/tiled-editor/animations.md](https://github.com/workadventure/workadventure/blob/master/docs/map-building/tiled-editor/animations.md)）；地图脚本 API（iframe 事件协议，[play/src/front/Api/Events/](https://github.com/workadventure/workadventure/tree/master/play/src/front/Api/Events)）。

**工程（样本中最强）**：仓库树含 **435 个 test/spec 文件**，插值逻辑有专测（[play/tests/front/Phaser/Game/PlayerMovement.test.ts](https://github.com/workadventure/workadventure/blob/master/play/tests/front/Phaser/Game/PlayerMovement.test.ts)）；CI 齐全（[.github/workflows/build-test-and-deploy.yml](https://github.com/workadventure/workadventure/blob/master/.github/workflows/build-test-and-deploy.yml) 等多条）；vitest + svelte-check + TS 5.9。

**值得抄的**：延迟缓冲 + 插值 + 外推的完整网络平滑范式（即便本项目无网络，其"快照间按时间求值"结构同样适用本地模拟）；分片 A*；分层换装；y 深度排序；测试 / CI 工程样板。
**可超越的弱点**：插值纯线性、无缓动；4 方向 3 帧 @10fps；远程 200ms 固有延迟；无光照 / 阴影，真实感停留在描边 + 名字牌。

---

## 5. phaserjs/phaser —— 像素平滑与 2D 动态光照的技术弹药库

仓库：https://github.com/phaserjs/phaser （40,941★，推送 2026-12-04，MIT）

**（a）亚像素平滑像素风（Phaser 4，master）**：官方《Pixel Art Guide》给出两条路线——`render.smoothPixelArt: true`：纹理设 LINEAR 过滤，但**着色器把采样点吸附到 texel 中心、只在像素边缘保留抗锯齿**，放大后的"大像素"边缘平滑而内部不糊，专治亚像素移动抖动 / 闪烁；`render.pixelArt: true`（roundPixels）：1:1 显示、禁缩放旋转。另有 Blocky / Pixelate 相机滤镜模拟大像素显示（[docs/Phaser 4 Pixel Art Guide/Phaser 4 Pixel Art Guide.md](https://github.com/phaserjs/phaser/blob/master/docs/Phaser%204%20Pixel%20Art%20Guide/Phaser%204%20Pixel%20Art%20Guide.md)）。注意：smoothPixelArt 是 batch 级设置，混用会打断合批（同文档）。

**（b）2D 动态光照**：
- v3 稳定版 Light2D：前向漫反射管线，**法线贴图 + 环境光色 + 逐光衰减**（`uAmbientLightColor`、normalMap 批处理，[src/renderer/webgl/pipelines/LightPipeline.js @ v3.90.0 L19–L22, L190, L269–L299](https://github.com/phaserjs/phaser/blob/v3.90.0/src/renderer/webgl/pipelines/LightPipeline.js#L19-L22)）；光源数上限可配（[src/gameobjects/lights/LightsManager.js](https://github.com/phaserjs/phaser/blob/master/src/gameobjects/lights/LightsManager.js)）。
- v4（master）新增 **ImageLight：基于图像的光照（IBL）**——全景环境图 + 法线贴图模拟环境反射 / 漫反射，配 PanoramaBlur / NormalTools 滤镜（[src/filters/ImageLight.js](https://github.com/phaserjs/phaser/blob/master/src/filters/ImageLight.js)）；PointLight 游戏对象走专用批处理节点（[src/gameobjects/pointlight/PointLightWebGLRenderer.js](https://github.com/phaserjs/phaser/blob/master/src/gameobjects/pointlight/PointLightWebGLRenderer.js)、[src/renderer/webgl/renderNodes/BatchHandlerPointLight.js](https://github.com/phaserjs/phaser/blob/master/src/renderer/webgl/renderNodes/BatchHandlerPointLight.js)）；锥形光文档（[docs/Phaser 4 Cone Lights/](https://github.com/phaserjs/phaser/tree/master/docs/Phaser%204%20Cone%20Lights)）。

**（c）帧循环**：`TimeStep` 是**可变步长 + delta 平滑**（`fps.smoothStep` 默认开，抑制切页 / 卡顿造成的 delta 尖峰；panic 机制丢弃异常帧；focus/visibility 时 resetDelta）（[src/core/TimeStep.js](https://github.com/phaserjs/phaser/blob/master/src/core/TimeStep.js)）。**不是固定步长模拟**——逻辑随渲染帧率走，这正是本项目要自己补固定 tick 的原因。

**工程**：源码为 JavaScript（非 TS）；MIT。测试 / CI 细节未逐一核实，不在此断言。

**值得抄的**：smoothPixelArt 的"texel 中心吸附 + 边缘 AA"着色器思路（可在 Pixi/自绘 WebGL 中复刻）；法线贴图点光 / IBL 做酒吧氛围（暖钨丝灯 + 霓虹）；delta 平滑与 panic 处理。
**可超越 / 注意的弱点**：Light2D 需要为每张贴图作法线贴图（资产成本）；整框架引入对 5 角色场景偏重 [推断：体量判断]；可变步长不适合确定性模拟。

---

## 6. pixijs/filters —— 调色板换色与 LUT 调色的现成实现

仓库：https://github.com/pixijs/filters （1,165★，推送 2026-02-13，MIT）

**换色（palette swap）**：`MultiColorReplaceFilter`——逐像素比对原色表，命中容差内则替换为目标色，**并保留 colorDiff（原像素与表色的差值）**，因此换色不丢明暗 /  shading：`finalColor = vec4((targetColor + colorDiff) * alpha, alpha)`；颜色表长度是编译期常量 `MAX_COLORS`（模板注入），GLSL 内循环匹配（[src/multi-color-replace/multi-color-replace.frag](https://github.com/pixijs/filters/blob/main/src/multi-color-replace/multi-color-replace.frag)、[MultiColorReplaceFilter.ts](https://github.com/pixijs/filters/blob/main/src/multi-color-replace/MultiColorReplaceFilter.ts)）。**5 个 minifigure 共用一套基础精灵、只换衣服 / 发色表**的现成依据。

**LUT 调色**：`ColorMapFilter`——把 3D LUT 展平成切片图，按像素 RGB 索引、蓝轴相邻切片间 `mix` 插值，`uMix` 控制原图 / 调色混合比（[src/color-map/color-map.frag](https://github.com/pixijs/filters/blob/main/src/color-map/color-map.frag)、[ColorMapFilter.ts](https://github.com/pixijs/filters/blob/main/src/color-map/ColorMapFilter.ts)）。酒吧"暖 tungsten vs 冷 neon"两套氛围可做成两张 LUT 平滑过渡。

**工程**：TypeScript；**每个滤镜同时提供 GLSL(.frag) 与 WGSL(.wgsl)**（WebGL/WebGPU 双后端，目录结构核实）；单测（[src/color-gradient/test/CssGradientParser.test.ts](https://github.com/pixijs/filters/blob/main/src/color-gradient/test/CssGradientParser.test.ts)）；CI（[.github/workflows/main.yml](https://github.com/pixijs/filters/blob/main/.github/workflows/main.yml)）。

**弱点**：换色是逐片元循环（颜色表大时开销线性涨，5–10 色无碍）；滤镜是全屏 pass，滥用会打断合批 [推断：基于滤镜渲染模型的常识判断]。

---

## 7. Nikaoto/subpixel —— 亚像素平滑采样着色器的教学级参考

仓库：https://github.com/Nikaoto/subpixel （27★，推送 2024-05-12，**未声明许可证**——借鉴公开算法思想，勿直接复制代码）

love2d（Lua）演示工程，核心是可直接移植到任何 WebGL 宿主的 `subpixel.frag`：用 `fwidth(uv)` 求屏幕像素在 UV 空间的覆盖范围；**像素完全落在 texel 内部时把 UV 吸附到 texel 中心（最近邻），跨越 texel 边缘时按覆盖率偏移 UV 再做手动双线性**——放大状态下像素内部锐利、边缘按真实覆盖率抗锯齿，亚像素位移不再抖动（[subpixel.frag](https://github.com/Nikaoto/subpixel/blob/master/subpixel.frag)，注释自述遵循 Handmade Hero Chat 018 方法）。另含三个优化变体（grad / lod / d7samurai）与 bilinear / nearest 对照组、缩放 / 移动 / 旋转方式切换（[main.lua](https://github.com/Nikaoto/subpixel/blob/master/main.lua)）。缩小到 texel 以下时自动退化为普通双线性（subpixel.frag 的 fwidth 分支）。

**工程**：无测试 / CI / 许可证；教学用途，注释明言"verbose and unoptimized"。
**价值**：与 Phaser 4 smoothPixelArt 相互印证的**独立最小实现**，公式完整、可逐行移植；证明该技术不依赖特定引擎。
**弱点**：仅 love2d 宿主；无工程化；需要自行处理 sRGB / 预乘 alpha 边界 [推断：shader 未处理这些，移植时需补]。

---

## 8. ginuerzh/poker —— 牌桌 / 牌 / 筹码编排的（过时但具体的）参考

仓库：https://github.com/ginuerzh/poker （66★，推送 2019-12-04，MIT）

**栈**：**Phaser 2**（`game.state.add` / `Phaser.CANVAS`——纯 Canvas 渲染，[Poker/main.js L154–L170](https://github.com/ginuerzh/poker/blob/master/Poker/main.js#L154-L170)）+ Go WebSocket 后端（[server/](https://github.com/ginuerzh/poker/tree/master/server)）。仅取其牌桌渲染编排，不取其赌博玩法文案。

**牌 / 筹码动画（全部 tween 编排，[Poker/animations.js](https://github.com/ginuerzh/poker/blob/master/Poker/animations.js)）**：
- 翻公共牌：宽度 tween 到 0（100ms）→ 换贴图 → 宽度 tween 回原值（100ms），逐张递归串联——"压扁翻面"模拟 3D 翻转。
- 筹码移动：位置 tween 100ms；收筹码入池：多枚筹码 50ms 间隔级联（`showCollectChip`）。
- 聚光灯：一张光斑贴图按 `atan2` 求角、tween `width/angle` 500ms 扫向目标（`showLight`）。
- 手牌抖动：8 个偏移点随机 tween（`showShake`）。
- **全部 `Phaser.Easing.Linear.None`**——没有任何缓动曲线；筹码飞行是直线而非抛物线。

**牌桌布局**：单文件 78KB 的 MainState 堆砌筹码池 / 加注滑条 / 座位贴图（[Poker/mainState.js](https://github.com/ginuerzh/poker/blob/master/Poker/mainState.js)）。

**工程**：无 TS / 测试 / CI；Phaser 2 已死（Canvas-only，无 WebGL 合批 / 滤镜）。
**值得抄的**：翻牌 / 下注 / 收池的**时序预算**（100ms 翻面、50ms 级联）与"光斑引导视线"思路。
**可超越的弱点**：Linear 缓动、直线筹码轨迹、Canvas-only、巨石状态文件——新设计用 ease-out + 抛物线 + 阴影缩放即可全面超越。

---

## 9. 对比矩阵

| 项目 | 栈 | 移动 | 动画 | 顺滑 | 真实感 | 工程 |
|---|---|---|---|---|---|---|
| ai-town | TS / Convex / React + Pixi 7 | 服务器网格 A*（MinHeap、曼哈顿） | 32px 4 向 ×3 帧，NEAREST | 16ms 定步长 + 历史缓冲变速回放；**样本保持、无插值/缓动** | 无光照阴影；预烘焙环境动画 | TS + jest；无 CI |
| generative_agents | Python/Django + 内联 Phaser 3 | 波前 BFS（150 步上限）；前端**整格瞬移** | 4 帧 @4fps，共用教程 atlas | 无（XHR 锁步轮询） | 无 | 无 TS/测试/CI |
| Nitro renderer/react | TS 4.4 / Pixi 6.5 / React 18 | 服务器寻路；客户端 **500ms 线性插值** | 部件 ×8 向 × 帧纸娃娃；帧推进绑更新计数 | 线性 lerp，无缓动；动画时钟不稳 | 静态阴影 + 等距 z 排序；无动态光 | 0 测试、无 CI；GPL |
| WorkAdventure | TS 5.9 / Phaser 4.2 / Svelte 5 | EasyStar A*（10ms 分片）；本地速度驱动 | 32px 4 向 [0,1,2,1]@10fps；多层换装 | **200ms 缓冲 + 线性插值 + 100ms 外推** | y 深度 + 描边；无光照阴影 | 435 测试文件 + vitest + CI |
| Phaser | JS 框架 | —（提供 Arcade 物理） | 精灵表 / 骨骼（spine 插件）[推断：未核实插件细节] | 可变步长 + delta 平滑 + panic | **法线贴图 Light2D / IBL / PointLight**；smoothPixelArt | MIT；细节未核实 |
| pixijs/filters | TS + GLSL/WGSL | — | — | — | **保 shading 换色 + 3D LUT 调色** | 单测 + CI + 双后端 |
| Nikaoto/subpixel | Lua/love2d + GLSL | — | — | **texel 吸附 + 覆盖率边缘 AA** | — | 无测试/CI/许可证 |
| ginuerzh/poker | Phaser 2 (Canvas) + Go | —（座位固定） | 牌 / 筹码 tween 编排 | 全 Linear，无缓动 | 光斑贴图扫射 | 无 TS/测试/CI |

---

## 10. 可超越点（按对"优雅 / 顺滑 / 真实感"的影响排序）

1. **运动学顺滑（影响最大，全体先行项目的共同空白）**：样本中没有任何一个同时做到「固定步长模拟 + 渲染插值 + 缓动」。ai-town 是样本保持、WA/Nitro 是纯线性、genagents 是瞬移、poker 全 Linear。新设计：**固定 tick（如 60Hz）确定性模拟 + 渲染帧间状态插值 + 起步/停步/转向 ease（加减速与朝向平滑）+ 亚像素平滑着色器（§5a/§7）**——四层叠加即可在顺滑度上严格超越全部样本。
2. **真实感光照（第二空白）**：四个场景类项目（ai-town / genagents / Nitro / WA）全部没有动态光照；Nitro 只有一片静态阴影。酒吧题材天然需要：法线贴图点光（吊灯 / 霓虹）+ LUT 氛围调色（§6）+ 随高度缩放的软阴影 + 光斑引导（§8 思路升级）。这是"比先行项目更真实"的最短路径。
3. **动画表现力**：样本普遍 4 方向 ×3 帧 @4–10fps。minifigure 的枢轴四肢（前序笔记 §2 专利事实）允许**部件级程序动画**（摆臂/摆腿相位连续、无膝刚性腿），配合 8 向或镜像 5 向、位移-步频耦合（步频 = 速度 / 步幅），超越所有帧表方案；Nitro 证明了部件化资产可行但把动画时钟绑在更新计数上——新设计必须用时间驱动。
4. **架构优雅**：genagents 的锁步轮询、poker 的 78KB 巨石、Nitro 的遗留格式与 hack、ai-town 为 5 个 NPC 背上 Convex 服务器——都说明**本地确定性模拟（无服务器）+ 薄渲染层**是更优雅的中间点：保留 ai-town 的可重放性（固定 tick + 输入日志），去掉其分布式机械；WA 的"快照间按时间求值"结构直接可用于本地 tick 间插值。
5. **资产管线**：手写 TS 精灵元数据（ai-town）、硬编码外部教程 atlas（genagents）、Habbo 遗留部件格式（Nitro）都不可取。现代做法：标准图集 JSON + **换色表分层**（§6 MultiColorReplace 保 shading 特性）让 5 个角色共享一套基础资产；Tiled 语义区域层（抄 genagents 的 access tile 思想，§2）。
6. **工程化**：只有 WA 达到 TS + 单测 + CI 的完整样板（435 测试文件）。新设计至少对齐：TypeScript、vitest 覆盖运动学/插值/寻路纯函数、CI 一条、渲染与模拟分离（模拟可无头跑测试）。

### 类别缺口说明

- **D 类（牌桌）**：未找到可信的**现代**（Phaser 3/4 或 Pixi 7/8）开源德州牌桌实现——检索结果要么 Phaser 2（2015 年代，ginuerzh/poker）、要么 DOM/CSS、要么 Unity/Pygame 非 web 栈。牌桌渲染只能参考 ginuerzh/poker 的编排时序 + 自行用现代栈重做；此缺口本身即是新设计的差异化机会。
- **A 类新变体**：Gather 克隆大量存在但多为玩具级（pixelhub 4★、small-village、gather-clone 等，见 §0），无可与 WA 并列的第二权威样本。

---

## 11. 给主设计的三个最高优先参考（结论）

1. **ai-town**：抄「固定 tick 引擎 + 历史缓冲回放」的骨架（abstractGame.ts / useHistoricalTime.ts）；超越其 sample-and-hold 与零缓动——补真正的帧间插值 + ease + 亚像素 AA。
2. **Nitro renderer**：抄「部件化 8 向化身 + 静态阴影 + 等距 z 排序 + 家具状态机」的场景范式（AvatarVisualization.ts / SortableSprite.ts）；超越其 500ms 线性橡皮筋与更新计数动画时钟（GPL：只借思路）。
3. **Phaser 4 + pixijs/filters + subpixel**：抄「smoothPixelArt / texel 吸附着色器 + 法线贴图点光 / IBL + 保 shading 换色 + LUT」四件套；四个场景类先行项目没有一个用过其中任何一件——这就是"更真实"的落点。
