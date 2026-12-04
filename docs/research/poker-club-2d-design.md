# 德州扑克主题俱乐部 · 网页 2D 场景设计调研

> 日期：2026-12-04 ｜ 性质：纯美术 / 动画设计调研，**不含任何真实货币赌博功能**。
> 项目需求：网页 2D 俱乐部场景（德州扑克主题酒吧美术风格）；主要区域为牌桌、吧台、公告板（其余区域由设计补充）；5 个乐高像素风（LEGO minifigure 比例 pixel-art）小人在区域间环境式自主走动。
>
> 引用约定：所有事实性论断均指向**一手来源**（官方文档、规范、专利、源码、第一方页面），编号见文末参考来源。无法从一手来源核实的论断显式标注 **[推断]**；纯美术取舍标注 **[设计选择]**，不作为事实引用。

---

## 1. 浏览器像素风 2D 渲染：Canvas 2D vs PixiJS

### 1.1 Canvas 2D 所需 API（MDN 逐项核实）

| 能力 | 核实到的事实 | 来源 |
|---|---|---|
| 精灵表 blit | `drawImage(image, sx, sy, sWidth, sHeight, dx, dy, dWidth, dHeight)` 九参形式可从源图裁子矩形并缩放绘制到画布，正是 sprite-sheet 逐帧绘制所需；源尺寸按 intrinsic CSS pixels 计算 | [1] |
| 像素锐利 | `imageSmoothingEnabled` 默认 `true`（缩放会模糊）；设为 `false` 保留像素锐度，MDN 明确点名 pixel art / 游戏用途 | [2] |
| 帧循环 / delta-time | `requestAnimationFrame` 回调频率跟随显示器刷新率（常见 60Hz，也有 75/120/144Hz）；后台标签页 / 隐藏 iframe 中暂停；回调是一次性的，需自行续订；**必须用回调的 `timestamp` 参数计算动画进度，否则高刷屏上动画会跑得更快** | [3] |
| CSS 放大 | `image-rendering: pixelated` = 先最近邻放大到最接近的整数倍，再平滑插值到最终尺寸（非整数倍放大时避免伪影）；`crisp-edges` = 纯最近邻、保对比与边缘；该属性只对被缩放的图像生效 | [4] |
| HiDPI | `devicePixelRatio` = 物理像素 / CSS 像素之比（Retina 通常为 2，页面缩放会改变它）；MDN 给出的 canvas 修正模式：`canvas.width = cssSize × dpr`，再 `ctx.scale(dpr, dpr)` 归一化坐标系 | [5] |

### 1.2 PixiJS v8 官方文档核实

- `Application`：异步 `init()`，支持 **WebGL / WebGPU / Canvas2D** 三种渲染器（`preference` 选项，默认先试 WebGL）；提供 `stage` 场景图、TickerPlugin 帧循环、ResizePlugin 自适应；`resolution` 选项可设 `window.devicePixelRatio` 配合 `autoDensity` 输出高清。官方明确：**Canvas 渲染器只是 WebGL/WebGPU 不可用时的 fallback，且只支持功能子集**（filters、高级混合模式、部分 shader 效果不可用）。[6]
- `Assets`：Promise 式加载器，按扩展名选 loader，支持 spritesheet JSON、纹理、字体、bundle、后台加载与按 URL 缓存。[7]
- `Sprite`：单纹理显示对象，`anchor / position / scale / rotation`；`scale` 与 `width/height` 是同一缩放的两种写法。[8]
- `AnimatedSprite`（API 参考）：`textures[]` 帧数组、`animationSpeed`、`loop`、`play()/stop()/gotoAndPlay()`、`currentFrame/totalFrames`、`onComplete/onLoop` 回调——即内置逐帧动画状态机。[9]
- `Ticker`：`deltaTime`（60fps 时为 1.0 的帧率无关乘子）、`deltaMS`（真实毫秒）；`minFPS` 钳制慢帧 delta 防止物体瞬移，`maxFPS` 限帧省 CPU/GPU。[10]
- WebGL 买到什么（第一方性能宣称）：同一纹理的 sprite 共享 batching；官方首页宣称 `ParticleContainer` 100 万粒子 60fps、普通 `Container` 20 万 sprite 60fps、10 万静止 sprite 每帧 0.12ms CPU。[11]

### 1.3 结论：本项目用原生 Canvas 2D

本场景每帧绘制量 = **1 次静态背景 blit + 5 次精灵 blit ≈ 6 次 `drawImage`**。PixiJS 的 GPU batching 价值在 10⁵ 量级 sprite / 滤镜 / 粒子时才兑现 [11]，而它换来的成本是：一个库依赖、异步初始化、以及（若走 Canvas fallback）功能子集限制 [6]。5 个精灵 + 静态背景完全落在 Canvas 2D 的舒适区：九参 `drawImage` [1] + `imageSmoothingEnabled=false` [2] + rAF timestamp delta-time [3] + CSS `pixelated` [4] 就是全部所需。

**推荐栈：单页 HTML + 原生 JS（ES module）+ Canvas 2D，零运行时依赖。** 何时升级到 PixiJS：精灵数上百、需要滤镜 / 光照 / 粒子、或需要 WebGPU 时——届时 `Assets`+`AnimatedSprite`+`Ticker` 是现成对应物 [7][9][10]。

---

## 2. LEGO minifigure 比例：一手事实 → 像素网格规格

### 2.1 官方 / 专利 / 规范核实到的比例事实

1. **1978 年现代 minifigure 诞生**：可动四肢 + 两个黑点眼睛 + 黑色微笑；此前 1974 是积木拼搭人偶、1975 是无脸无活动四肢的"群众演员"。设计者 Jens Nygård Knudsen。[12][13]
2. **身高 = 恰好 4 块标准砖叠高**（不含头发 / 头饰），官方两处独立表述（40 周年新闻页 "exactly the same height as four LEGO bricks fitted together"；历史页 "being four LEGO bricks tall, without hair or headpiece"）。FAQ 页补充特征：**swivel head（转头）、arms that twirl（转臂）、legs that march a little stiffly（腿走得有点僵）、可秒换发型**。[12][13][14]
3. **黄色头部**源于 1970 年代早中期焦点小组反馈（偏好黄色而非白色）。[12]
4. **8 套模具**生产一个 minifigure，其中左右臂 / 左右腿模具互为镜像；1978 年的零件与今天的零件仍可互换混搭。[12]
5. **结构（专利 US4205482A，Interlego AG，发明人含 Jens N. Knudsen，优先权 1977-08-29）**：头顶带 coupling stud（可接积木）；双臂绕水平轴枢接于躯干；双腿经横向枢轴销挂在连接盘上、可独立前后摆；小腿后侧为平面；支持**站姿与坐姿**两种安装；"module m" = 相邻 stud 轴间距。[17]
6. **没有膝盖**：LEGO 官方播客文字稿（Bits N' Bricks S01E08，高级设计经理 Tara Wike）明确——塑料 minifigure 没有膝盖，数字形象**不应做出实体玩具不可能的弯曲 / 拉伸**；2010 年起有约 300 页的 *The Complete LEGO Minifigure Guidelines*（Matthew Ashton、Tara Wike 等编写）约束游戏 / 影视中的形象；官方认可"尽量贴近玩具的 stop-motion 式运动"作为一种合规动画风格，同时允许按游戏需要放宽。[16]
7. **砖块几何（专利 US3005282A，1958，Godtfred Kirk Christiansen / Interlego AG）**：stud 按正方网格排列，底部管状突起与 4 个 stud 围成的正方形中心同轴——即"stud-and-tube"耦合系统。**专利文本未给出毫米数值。**[18]
8. **毫米数值（LDraw 规范，社区标准，非 LEGO 官方出版）**：1 brick 宽 / 深 = 20 LDU，1 brick 高 = 24 LDU，1 plate 高 = 8 LDU，stud 直径 12 LDU、高 4 LDU；规范自述 "Real World Approximations: 1 LDU = 0.4 mm"，并**明确警告这只是近似**。由此换算：stud 间距 = 20 LDU ≈ **8 mm**，砖高 = 24 LDU ≈ **9.6 mm**，minifigure 身高 = 4 × 24 LDU = 96 LDU ≈ **38.4 mm ≈ 4 cm**。[19]
   - 注意：8 mm / 9.6 mm / 4 cm 的**物理真值**没有 LEGO 第一方出版物背书，这里的一手来源是 LDraw 规范本身（它拥有这些数字的定义）；"4 块砖高"这一**相对比例**才是 LEGO 官方直接确认的 [12][13]。毫米换算按 [推断] 对待，像素规格只依赖相对比例，不依赖毫米真值。
9. 放大版商品页（40649）确认 minifigure 的**头、臂、腿、手均可动**（"movable head, arms, legs and hands"）。[15]

**来源卫生备注**：`lego.com/en-us/minifigurehistory` 页面是愚人节讽刺文（"1976 年 4 月 1 日焦点小组"、"用理发店地板收集的真人头发做原型"），**不得作为事实来源**，本笔记已排除。

### 2.2 像素网格规格 [设计选择，受 §2.1 事实约束]

约束映射：4 砖身高 → 头:躯干:腿的整数分段；头顶 stud [17]；肩枢轴摆臂、髋枢轴摆腿 [17]；**无膝、腿整体刚性摆动** [16]；黄头 [12]；左右镜像模具 → 左右朝向帧可镜像绘制 [12]。

- **画布内部分辨率**：640 × 360（16:9），运行时整数倍放大（默认 ×2 → 1280 × 720）。
- **精灵 cell**：24 × 32 px（四周留白，脚底锚定在 cell 底边中点）。
- **人形本体**：16 宽 × 24 高（= 4 个 6px "砖段"，对应"4 砖高"比例 [12][13]）：

| 部件 | 像素规格 | 依据 |
|---|---|---|
| 头顶 stud | 2 × 1 px | 专利：头顶 coupling stud [17] |
| 头 | 8 宽 × 7 高（含 1px 颈部），圆柱感用 2 色明暗 | 官方"swivel head" [14]；大头比例 [12] |
| 躯干 | **梯形**：肩宽 12 → 腰宽 10，高 8 | 梯形轮廓是对官方形象 / 专利附图的风格化读数 **[推断]**（文字来源未描述"梯形"） |
| 臂 + 手 | 臂 2 宽 × 6 高挂于肩两侧，**C 形手** 3 × 3 开口环 | 肩枢轴 [17]、手可动 [15]；"C 形"为风格化读数 **[推断]** |
| 腿 | 两条各 5 宽 × 8 高，中间 2px 缝，**刚性整腿**绕髋摆动 | 髋枢轴 [17]；无膝 [16]；"march a little stiffly" [14] |
| 坐姿 | 腿整体前转 90° 的单一帧 | 专利明确支持 seated position [17] |

- **调色板**：全场景共享 ≤ 32 色 master palette；每角色 4 个可换色槽（躯干 / 腿 / 发 / 配件），头部默认 LEGO 黄 [12]。5 角色共用同一套身体模板、只换色槽 + 发型 / 头饰帧——依据正是官方"8 套模具、零件跨年代互换"的模块化事实 [12]。场景色：felt 绿、木棕、暗紫底、霓虹品红 / 青点缀（§4.3，[设计选择]）。

### 2.3 最小步行循环 [设计选择]

- **方向**：4 向（down / up / left / right）。开源先例 ai-town 的角色精灵表正是 4 向 × 3 帧、32 × 32 cell [24]；4 向对俯视角俱乐部足够，8 向收益不抵成本。
- **帧数**：每向 **4 帧**（contact → passing → contact(反侧) → passing），比 ai-town 的 3 帧 [24] 多一帧以表达"双腿并拢"的过渡，符合刚性腿钟摆运动。
- **运动规则**（全部由 §2.1 事实推出）：腿**不弯膝**，整腿绕髋前后摆（像素上表现为腿块 ±2px 水平偏移 + 1px 抬起）[16][17]；手臂反相小幅摆动（肩枢轴）[17]；躯干 / 头不扭曲、不拉伸 [16]；无垂直弹跳或仅 1px（贴近 stop-motion 的合规风格 [16]）。
- **播放**：walk 8 fps（0.5s 一个循环）；idle 2 帧 2 fps（眨眼 / 手部小动作）；sit / read / bar-stand 各 1 帧。左右向可只画 right、运行时水平镜像（镜像模具的像素类比 [12]），本设计仍画全 4 向以保持精灵表自描述。

---

## 3. 环境式自主移动：区域 / 航点模型的一手参考

### 3.1 Generative Agents（Smallville）——区域树 + 目的地选择 + 路径动画

Park et al., *Generative Agents: Interactive Simulacra of Human Behavior*, UIST 2023（arXiv 2304.03442，DOI 10.1145/3586183.3606763）[20]：

- 25 个 agent 生活在 sprite 风格小镇 Smallville；环境用 **Phaser** 网页游戏框架实现，地图与 **collision map 为手工绘制**。[20]
- 环境表示为**树**：根 = 世界，子节点 = 区域（cafe、bar、park、houses…），叶 = 物体（table、stove…）；agent 只记住自己见过的子图。[20]
- 目的地决策：把 agent 的环境树展平成自然语言，让 LLM **从根递归选到叶节点**（"该去哪个区域 → 哪个子区域 → 哪个物体"）。[20]
- 移动执行：选定叶节点后，"**use traditional game path algorithms to animate the agent's movement**"——即 LLM 只选目的地，走路交给传统游戏寻路。[20]
- 动作以 emoji 气泡抽象显示在头顶（如 ✍️📓）。[20]

**对本项目的启示**：区域（zone）→ 锚点（anchor）的两级结构 + "选目的地"与"走路"分离，是可直接照搬的骨架；LLM 决策层不是必需品（本项目用加权随机即可，见 §5.4）。

### 3.2 ai-town（a16z-infra/ai-town，GitHub main 分支源码）——开源 2D 小镇怎么走路

逐文件核实（raw 源码）：

- **`convex/aiTown/movement.ts`** [21]：
  - `movePlayer()` 只设置 `pathfinding = { destination, state: 'needsPath' }`，且**目的地必须是整数格点**；对话中的玩家禁止移动。
  - `findRoute()` 是**网格 A\***：4 邻域扩展，min-heap 按 `cost = 已走长度 + Manhattan(剩余)` 排序（即 f = g + h），`blocked()` 判定三类障碍——越界、`objectTiles` 层非空（家具 / 墙）、其他玩家距离 < `COLLISION_THRESHOLD`；不可达时退回"最接近目的地的 bestCandidate"；最后 `compressPath` 压缩稠密路径。
  - 每段路径带时间戳 `t`（按 `movementSpeed` 换算毫秒）与 `facing` 向量——**朝向由路径段驱动**。
- **`convex/aiTown/worldMap.ts`** [22]：世界 = `bgTiles`（背景层）+ `objectTiles`（障碍层）+ `animatedSprites`，`tileDim` 为方形 tile 像素边长。
- **`data/characters.ts`** [23]：角色精灵表 `32x32folk.png`；`movementSpeed = 0.75`，注释明确 **"Characters move at 0.75 tiles per second"**。
- **`data/spritesheets/f1.ts`** [24]：TexturePacker 风格 JSON——32 × 32 帧，行 = 方向（down / left / right / up），每向 3 帧（`down, down2, down3`…），`animations` 字典把帧名编成动画。
- **`convex/aiTown/agentOperations.ts`** [25]：`wanderDestination()` = **距边缘 ≥ 1 tile 的均匀随机格点**；闲逛与"活动"（`ACTIVITIES` 随机选一个，带 `duration` 与冷却）二选一；发送输入前 `sleep(Math.random()*1000)` 做随机抖动防同步。

### 3.3 A\* 的原始文献（如需引用算法本身）

Hart, P. E., Nilsson, N. J., Raphael, B. (1968). *A Formal Basis for the Heuristic Determination of Minimum Cost Paths*. IEEE Transactions on Systems Science and Cybernetics, **4**(2), 100–107. DOI 10.1109/TSSC.1968.300136。摘要（ADS 核实）：把问题域启发式信息纳入图搜索的形式化数学理论，并证明一类搜索策略的**最优性**。[26]（作者自存 PDF 见 [26] 第二链接；不引用任何教程博客。）

### 3.4 结论：开阔地板用航点直线 steering，网格 A\* 留给杂物迷宫

- ai-town 需要网格 A*，是因为它的地图是**任意 tile 杂物 + 动态玩家阻挡**（`objectTiles` 逐格判定 + 玩家碰撞阈值）[21][22]。
- 本俱乐部是**开阔地板 + 少量静态凸障碍**（一张牌桌、一条吧台、两组沙发、一个柜台），5 个 agent。这种规模下：手工标注 **8–12 个航点**（走廊节点 + 各区域锚点），相邻航点间**直线段**即可覆盖全部合法路线；运行时只需在 ≤ 12 节点的小图上做一次 BFS/Dijkstra（或直接预计算全对最短路径表），**不需要逐格 A\***。[设计选择，依据上述对比]
- 若未来加入大量动态杂物 / 可移动家具，再升级到 ai-town 式网格 A*（f = g + Manhattan h）[21]，算法正确性依据 Hart et al. [26]。
- 动态避让：5 个 agent 用"锚点独占 + 走廊让行（前方有人则停 0.5–1s）"即可；ai-town 的 `COLLISION_THRESHOLD` 近距阻挡 [21] 是同类简化先例。不做速度障碍 / RVO 等连续避让。

---

## 4. 德州扑克酒吧的场景真实性（仅装饰用途）

### 4.1 Poker TDA 官方规则中值得画出来的事实

核实版本：**TDA 2015 Rules v1.0（2015-08-20，含 Recommended Procedures 与 Illustration Addendum）**，官方 PDF [27]。
访问备注：pokertda.com 在本调研环境直连超时，正文经 **Wayback Machine 存档的官方 PDF 原件**读取 [27]；官网规则页（2026-10-19 存档）显示当前最新为 **2026 版**（经 Dropbox 分发）[28]，2026 版正文未读 **[推断：下列规则编号在最新版可能变动，但所引概念均为长期稳定规则]**。

| 可描绘的事实 | 规则出处（2015 版编号） |
|---|---|
| 锦标赛使用 **dead button**（按钮位随座位轮转，不因玩家缺席而跳过） | Rule 31 [27] |
| **Heads-up 时小盲注持有 button**，翻牌前先行动、其余轮次后行动 | Rule 33 [27] |
| 筹码应保持**可数的整齐堆叠**，TDA 推荐 **20 枚一摞**为标准 | Rule 24-A [27] |
| **flop = 3 张公共牌**（"4 张 flop"是错误，需随机抽 1 张作 burn） | Rule 36 [27] |
| 公共牌 streets 为 **pre-flop / flop / turn / river**，每条 street 前有 burn card | Rule 43 Addendum、RP-5 [27] |
| Hold'em 每人 **2 张底牌**（摊牌须全部亮出） | Rule 13-A [27] |
| 决赛桌人数 = 满员 + 1，**不超过 10 人**（9 人制赛事决赛桌坐 10） | Rule 11 [27] |
| **All-in 按钮**由荷官保管、放在全下玩家面前 | RP-1 [27] |
| 玩家须**保护手牌、筹码可见**，离桌须用 rack/bag 运筹码 | Rule 24、58 [27] |

→ 画面落点：桌面上画 **白色 dealer button 圆片、20 枚一摞的筹码堆、3+1+1 公共牌位、每座位前 2 张底牌、all-in 三角标**；这些是"看起来像正规扑克室"的最小事实集。

### 4.2 第一方牌桌制造商规格（BBO Poker Tables）

- **形状**：赌场扑克室标配**大椭圆（oval）桌**，荷官坐长边中央发牌；8 英尺椭圆桌是"职业风格"基准；圆桌很难坐满 10 人。[29]
- **尺寸 / 座位**：官方导购明确 **4 × 8 ft（约 1.2 × 2.4 m）舒适坐 8–9 人**；6–8 人可选圆桌。[30]
- **Racetrack**：指桌沿的**木质环形轨道，供玩家码放筹码**；"多数赌场用全 felt 桌面、无 racetrack"——两种画法都有现实依据。[30]
- **其他真实部件**：betting line（下注线）、dealer cutout（荷官位凹槽）+ drop box + chip rack、4 英寸杯托、软包扶手（padded armrest）、专业防水防污 felt。[30]
- 产品线中 **Elite Alpha 标称 10 Player**（页面标题 / 描述；正文为客户端渲染，未取到精确英寸规格 **[推断：具体长宽未核实]**）。[31]

→ 画面落点：主牌桌画成**椭圆 racetrack 桌**：外圈木色 armrest + 杯托圆点、内圈 felt 绿、白色 betting line、长边中央荷官位、9 个座位锚点（8–9 人舒适 [30]，决赛桌 ≤ 10 [27]）。

### 4.3 吧台与公告板：视觉线索 = 显式设计选择（非引用事实）

以下全部为 **[设计选择]**，目的是让场景"读作扑克主题酒吧"，不主张任何事实：

- **扑克符号**：♠♥♦♣ 四花色做霓虹灯牌、杯垫、公告板图钉、felt 桌布暗纹；黑红梅方只用红 / 黑 / 白三色高对比。
- **筹码母题**：吧台背景墙陈列放大筹码圆盘（红 / 蓝 / 绿 / 黑 / 白经典配色序列）；筹码兑换处窗口 + 筹码托盘。
- **材质对比**：felt 绿（牌桌）× 深木棕（吧台 / 地板）× 黄铜栏杆 × 暗紫环境底 × 品红 / 青霓虹——"酒吧暖光 + 赌场冷光"双光源。
- **公告板**：软木板 + 图钉纸片（"本周锦标赛"、"House Rules"、拍立得照片），纸片用 2–3 帧微动（翘角）制造生活感。
- **吧台**：L 形或直条柜台 + 3 张高脚凳 + 背后酒瓶陈列格 + 啤酒龙头；酒保活动范围限定柜台内侧。
- **边界声明**：场景内**不出现现金 / 充值 / 提现 / 赔率 UI**；筹码纯属装饰道具，呼应"纯美术、无真钱赌博"的项目需求。

---

## 5. 设计方案（由上述调研推出）

### 5.1 渲染 / 技术栈

- **单文件 `index.html` + 一个 ES module `main.js` + 静态 PNG 资产；零依赖、零构建。**
- 内部分辨率 **640 × 360**；`canvas.width/height` = 640×S / 360×S（S = 整数像素倍率，默认 2）；`ctx.imageSmoothingEnabled = false` [2]；所有精灵坐标取整到 art-pixel 网格。
- CSS：`canvas { image-rendering: pixelated; width: min(100%, 1280px); }`——非整数倍 CSS 缩放由 `pixelated` 的"先整数倍最近邻、再平滑"语义兜底 [4]。
- **DPR 策略**：纯像素美术采用**固定内部分辨率 + CSS pixelated 放大**，不追 `devicePixelRatio` 逐物理像素对齐（最近邻放大天然锐利 [4]）；若未来叠加 DOM/Canvas 文字 UI 需要高清，再按 MDN 的 `canvas.width = css × dpr; ctx.scale(dpr, dpr)` 模式处理 [5]。
- 帧循环：`requestAnimationFrame`，`dt = min((t − tPrev)/1000, 0.1)`——用回调 timestamp [3]，钳制上限防后台标签页恢复时瞬移（PixiJS `minFPS` 的同款思路 [10]）。
- 每帧：`drawImage(bg, 0, 0)` → 5 个精灵按脚底 y 排序（painter's order）→ 九参 `drawImage` 裁帧放大 [1]。**总计 ~6 次 blit/帧**，Canvas 2D 绰绰有余（§1.3）。

### 5.2 区域清单与布局

6 个区域 = 3 个需求区域 + 3 个论证补充：

| 区域 | 位置（640×360 坐标） | 锚点 / 容量 | 补充论证 |
|---|---|---|---|
| **牌桌** poker-table | 椭圆中心 (430, 235)，半轴 130×70 | 9 座位锚点（椭圆周向）+ 荷官位（长边中央 [29]） | 需求区域；场景视觉重心 |
| **吧台** bar | 柜台矩形 (240–520, y 30–70) | 3 凳锚点 (280/360/440, y 95)；酒保锚点 (380, 48) 柜台内侧 | 需求区域；"酒吧"身份的来源 |
| **公告板** board | 左上墙 (60–150, y 18–60) | 2 阅读位 (85, 88)、(125, 88)，面朝墙（up 帧） | 需求区域；信息叙事道具 |
| **入口门厅** entry | 左下门 (30, 300) | 出生点 / 离场点 (45, 315) | 补充：给"到达 / 离开"一个自然端点，走动有始有终（Smallville 的进出建筑 affordance [20]） |
| **休息区** lounge | 左下沙发组 (90–230, y 240–300) | 2 坐位 + 1 站位 (160, 320) | 补充：低能量 idle 目的地，避免 5 人全挤牌桌 / 吧台，节奏有疏密 |
| **筹码兑换处** cashier | 右上窗口 (555–625, y 30–85) | 1 窗口位 (585, 105) | 补充：强化扑克主题（§4.3），给新手角色一个"入门仪式"目的地；纯装饰，无交易功能 |

布局草图（俯视，非等比）：

```
+------------------------------------------------------------------+
| [公告板]          [==== 吧台 BAR ====]   🍺        [筹码兑换]     |
|  board            stools: · · ·      bartender      cashier      |
|   👁👁              (240–520, y30–70)                 (585,105)   |
|                                                                  |
|                        ·  ·  ·  ·  ·                             |
|  [门]               ·   ___________   ·        航点走廊           |
|  entry             ·  /  felt 椭圆  \  ·      (8–12 节点)         |
|  (45,315)          · |  牌桌 9 座位  | ·                          |
|                     · \___________/ ·                            |
|  [沙发][沙发]         ·  ·  ·  ·  ·                              |
|  lounge               dealer▲(长边中央)                          |
+------------------------------------------------------------------+
```

障碍矩形（供航点连线合法性校验，静态）：吧台柜台、牌桌椭圆外接矩形、两组沙发、兑换柜台。航点图手工标注：门厅 ↔ 休息区 ↔ 牌桌左 / 下 ↔ 吧台左 / 右 ↔ 公告板 ↔ 兑换处，相邻节点直线段不穿障碍。**运行时寻路 = ≤12 节点小图最短路（可启动时预计算全对表），段内直线 steering**（§3.4）。

### 5.3 五角色规格

共用 §2.2 身体模板（24×32 cell，16×24 本体，4 砖比例 [12][13]，无膝刚性腿 [16]），差异 = 换色槽 + 发型 / 配件帧：

| # | 角色 | 配色槽（躯干/腿/发） | 区域权重（目的地抽样） | 专属姿态帧 |
|---|---|---|---|---|
| 1 | 荷官 Dealer | 白衫 / 黑裤 / 黑发 + 领结 | 牌桌 0.7 / 吧台 0.2 / 休息 0.1 | 荷官位坐姿、发牌手势 |
| 2 | 酒保 Bartender | 黑马甲 / 黑裤 / 棕发 + 围裙 | 吧台 0.8 / 公告板 0.1 / 休息 0.1 | 柜台内侧站姿、擦杯 |
| 3 | 常客老周 | 红 polo / 蓝裤 / 灰发 | 牌桌 0.4 / 吧台 0.3 / 休息 0.3 | 坐姿持牌、吧台持杯 |
| 4 | 新手小乐 | 绿 T / 棕裤 / 金发 + 棒球帽 | 公告板 0.3 / 兑换 0.2 / 牌桌 0.3 / 入口 0.2 | 读板（up + 抬臂）、窗口张望 |
| 5 | 老板娘 Host | 品红裙 / 黑腿 / 黑长发 | 全区域均匀 + 趋向"有人的区域" | 挥手、叉腰 idle |

动画帧预算 / 角色：walk 4 向 × 4 帧 = 16，idle 2，sit 1，read 1，bar-stand 1，wave 1 → **22 帧**；精灵表 6 列 × 5 行 = **144 × 160 px PNG**（行 0–3 = down/left/right/up walk，行 4 = 姿态帧）。5 角色 + 640×360 背景，总资产预计 < 100 KB **[推断：未实际绘制，量级估算]**。

### 5.4 移动 / 状态机

```
        ┌────────────────────────────────────────────┐
        ▼                                            │
      idle ──(dwell 到期)──▶ choose-zone ──▶ walk ──(到锚点)──▶ activity
   (2帧2fps)              (加权随机[25])  (4向4帧8fps)         (sit-at-table /
        ▲                                     │               stand-at-bar /
        │                                     │               read-board /
        └────(走廊有人: 停 0.5–1s 让行)────────┘               lounge / cashier)
                                                                   │
                                                          (dwell 到期) → idle
```

- **choose-zone**：按角色权重抽区域 → 抽该区域**空闲锚点**（独占预约，防重叠；ai-town 用碰撞阈值 [21]，我们用更简单的锚点独占）→ 小图最短路 → 逐段直线走。灵感 = Smallville"树选目的地 + 传统寻路走路"[20] 与 ai-town `wanderDestination` 随机目的地 [25]，但把均匀随机换成**角色权重 + 锚点容量**。
- **walk**：`pos += dir × speed × dt`；speed = **40 art-px/s** [设计选择]（参照系：ai-town 0.75 tiles/s × 32 px = 24 px/s [23][24]，本场景略快以显得利落）；朝向取当前路径段主方向（ai-town 由路径段驱动 facing [21]）；动画帧 = `floor(animTime × 8) % 4`。
- **dwell**：idle 1–4s；sit-at-table 20–60s；stand-at-bar 10–30s；read-board 5–12s；lounge 15–45s；cashier 4–8s（全部 [设计选择]，随机区间 + 角色间随机相位抖动，防 5 人同步——ai-town 的 `sleep(random)` 抖动先例 [25]）。
- **activity 姿态**：sit = 坐姿帧 [17]；read-board = up 帧 + 抬臂；stand-at-bar = down 帧 + 持杯道具；头顶可选 emoji 气泡（Smallville 的动作抽象显示 [20]，本项目用 ♠ / 🍺 / 📌 等小图标，纯装饰）。
- **不做**：LLM 决策、对话系统、玩家操控、连续物理避让（§3.4、§5.6）。

### 5.5 资产管线

- **手绘 sprite sheet**（Aseprite / LibreSprite 等像素编辑器，[设计选择]），按 §5.3 的 144×160 网格导出 PNG；**导出即原始分辨率，禁止任何重采样**；运行时只做整数倍最近邻放大 [2][4]。
- 身体模板画一次 → 5 份换色（LEGO 模具模块化 / 跨年代互换的像素类比 [12]）；发型 / 配件单独帧叠加。
- 背景：单张 640×360 静态 PNG（地板、墙、吧台、牌桌、沙发、公告板、霓虹全部烘焙进去）；动态元素（霓虹闪烁、公告板纸片翘角）如需，用 2–3 帧小贴片叠加，不改背景。
- 帧数据用一个 JS 对象描述（帧名 → {x,y,w,h} + animations 字典），即 ai-town / TexturePacker 的 JSON-hash 结构 [24]——但本项目不需要加载器库，一个 `Image` + `onload` 即可（对照 PixiJS `Assets` 的能力清单 [7]，此处用不到）。
- 生成式 AI 出图仅作草图参考，**最终帧必须手工逐像素修整**以保证调色板一致与整数网格对齐 [设计选择]。

### 5.6 明确跳过（及何时再加）

| 跳过 | 理由 | 升级触发条件 |
|---|---|---|
| PixiJS / WebGL | 6 blit/帧用不上 GPU batching [11]；Canvas fallback 还是功能子集 [6] | 精灵 > 100、需滤镜 / 粒子 / 光照 |
| 网格 A* | 开阔地板 + 静态凸障碍，航点图足够（§3.4）[21][26] | 动态杂物 / 可移动家具 / 迷宫化布局 |
| LLM 行为层 | 环境式走动只需加权随机 + 状态机；Smallville 的 LLM 层服务于社会模拟而非走路 [20] | 需要对话 / 日程 / 记忆等社会行为 |
| 8 向 / 骨骼动画 | 4 向 × 4 帧刚性腿符合 LEGO 无膝约束 [16] 且成本最低 | 美术风格转向非 LEGO 比例 |
| DPR 逐物理像素对齐 | 固定缓冲 + CSS pixelated 已锐利 [4][5] | 叠加高清文字 / DOM UI |
| 真实赌博功能 | 项目需求明令禁止 | 永不（本项目范围内） |

---

## 6. 未能核实 / 显式 [推断] 清单

1. **毫米真值**（stud 8 mm、砖高 9.6 mm、minifig ≈ 4 cm）：一手来源为 LDraw 社区规范的"Real World Approximations"（1 LDU = 0.4 mm）[19]，非 LEGO 官方出版；LEGO 官方只确认"4 砖高"相对比例 [12][13]。像素规格不依赖毫米真值。
2. **梯形躯干 / C 形手**：官方文字与专利文本未描述该几何，系对官方形象与专利附图 [17] 的风格化读数。
3. **TDA 2026 现行版正文**：pokertda.com 直连超时，仅核实 2015 版 PDF（经 Wayback 存档原件）[27] 与规则页存档（确认 2026 版存在、经 Dropbox 分发）[28]；2015 版规则编号在 2026 版中可能变动。
4. **BBO Elite Alpha 精确英寸尺寸**：产品页正文客户端渲染未取到，仅核实标题 / 描述"10 Player"[31] 与官方导购"4×8 ft 坐 8–9 人"[30]。
5. **资产体积 < 100 KB**：未绘制，量级估算。
6. 已排除的不可靠来源：`lego.com/en-us/minifigurehistory`（愚人节讽刺页，见 §2.1 备注）。

---

## 参考来源（全部一手）

[1]: https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/drawImage "MDN: drawImage()"
[2]: https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/imageSmoothingEnabled "MDN: imageSmoothingEnabled"
[3]: https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame "MDN: requestAnimationFrame()"
[4]: https://developer.mozilla.org/en-US/docs/Web/CSS/image-rendering "MDN: image-rendering"
[5]: https://developer.mozilla.org/en-US/docs/Web/API/Window/devicePixelRatio "MDN: devicePixelRatio"
[6]: https://pixijs.com/8.x/guides/components/application "PixiJS v8: Application"
[7]: https://pixijs.com/8.x/guides/components/assets "PixiJS v8: Assets"
[8]: https://pixijs.com/8.x/guides/components/scene-objects/sprite "PixiJS v8: Sprite"
[9]: https://pixijs.download/v8.23.0/docs/scene.AnimatedSprite.html "PixiJS v8.23 API: AnimatedSprite"
[10]: https://pixijs.com/8.x/guides/components/ticker "PixiJS v8: Ticker"
[11]: https://pixijs.com/2d "PixiJS 2D 官方首页（性能宣称）"
[12]: https://www.lego.com/en-us/aboutus/news/2019/october/minifigure-40 "LEGO 官方：Minifigure 40 周年（2018-08-29）"
[13]: https://www.lego.com/en-us/history/articles/f-role-play "LEGO 官方历史：Role Play"
[14]: https://www.lego.com/en-us/themes/minifigures/about "LEGO 官方：What are LEGO Minifigures? FAQ"
[15]: https://www.lego.com/en-us/product/up-scaled-lego-minifigure-40649 "LEGO 官方商品页：Up-Scaled Minifigure 40649"
[16]: https://www.lego.com/cdn/cs/set/assets/blt6b793d2604b98954/bits_n_bricks_s01e08_lego_minfigures_a_conversation_feature_and_transcript.pdf "LEGO 官方播客文字稿：Minifigures Don't Have Knees（Tara Wike 访谈）"
[17]: https://patents.google.com/patent/US4205482A/en "专利 US4205482A：Toy figure（Interlego AG，1977 优先权）"
[18]: https://patents.google.com/patent/US3005282A/en "专利 US3005282A：Toy building brick（1958，Godtfred Kirk Christiansen）"
[19]: https://www.ldraw.org/article/218.html "LDraw File Format Specification（LDU 定义，社区标准）"
[20]: https://ar5iv.labs.arxiv.org/html/2304.03442 "Park et al., Generative Agents（arXiv 2304.03442 全文 HTML；abs: https://arxiv.org/abs/2304.03442，DOI 10.1145/3586183.3606763）"
[21]: https://github.com/a16z-infra/ai-town/blob/main/convex/aiTown/movement.ts "ai-town 源码：movement.ts（raw: https://raw.githubusercontent.com/a16z-infra/ai-town/main/convex/aiTown/movement.ts）"
[22]: https://github.com/a16z-infra/ai-town/blob/main/convex/aiTown/worldMap.ts "ai-town 源码：worldMap.ts"
[23]: https://github.com/a16z-infra/ai-town/blob/main/data/characters.ts "ai-town 源码：characters.ts（movementSpeed = 0.75 tiles/s）"
[24]: https://github.com/a16z-infra/ai-town/blob/main/data/spritesheets/f1.ts "ai-town 源码：f1.ts 精灵表（32×32，4 向 × 3 帧）"
[25]: https://github.com/a16z-infra/ai-town/blob/main/convex/aiTown/agentOperations.ts "ai-town 源码：agentOperations.ts（wanderDestination / activities）"
[26]: https://ieeexplore.ieee.org/document/4082128 "Hart, Nilsson, Raphael 1968, IEEE TSSC 4(2):100–107, DOI 10.1109/TSSC.1968.300136（作者自存 PDF: https://ai.stanford.edu/~nilsson/OnlinePubs-Nils/PublishedPapers/astar.pdf；摘要核实: https://ui.adsabs.harvard.edu/abs/1968IJSSC...4..100H/abstract）"
[27]: https://www.pokertda.com/wp-content/uploads/2011/01/Poker-TDA-Rules-2015-Version-1.0-full-longform-PDF-1.pdf "Poker TDA 2015 Rules v1.0 官方 PDF（本环境经 Wayback 存档读取: http://web.archive.org/web/20231110075538/https://www.pokertda.com/wp-content/uploads/2011/01/Poker-TDA-Rules-2015-Version-1.0-full-longform-PDF-1.pdf）"
[28]: https://www.pokertda.com/poker-tda-rules/ "Poker TDA 官方规则页（2026 版入口；存档核实: http://web.archive.org/web/20261019130813/https://www.pokertda.com/poker-tda-rules/）"
[29]: https://www.bbopokertables.com/poker-table-shapes "BBO Poker Tables（制造商）：桌形指南"
[30]: https://www.bbopokertables.com/texas-holdem-poker-tables "BBO Poker Tables（制造商）：Holdem 桌导购（4×8 ft / 8–9 人 / racetrack / betting line）"
[31]: https://www.bbopokertables.com/elite-alpha "BBO Poker Tables：Elite Alpha（10 Player，标题/描述）"
