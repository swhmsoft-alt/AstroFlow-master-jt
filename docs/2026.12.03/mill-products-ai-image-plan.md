# /mill-products/ AI 实景图替换计划

- 日期：2026-12-03
- 范围：`/mill-products/` 及其 8 个子页
- 授权：用户明确批准 **31 张**（本计划实际执行 **29 张**，预留 2 张作视觉复核不通过时的重做余量）
- 输出目录：`public/images/mill-products/`
- 格式：WebP（`quality: 82`），尺寸与原位图位匹配

---

## 0. 现状核查结论（已逐页核实）

| 页面 | 占位/线稿图位 | 数量 | 处置 |
|---|---|---|---|
| `/mill-products/`（hub） | `public/images/placeholders/mill-*-placeholder.svg` | 8 | 全部替换为 AI 实景图（4:3 卡片） |
| `bars-rods` | `titanium-bone-screw.svg`, `titanium-bell-crank-rocker-arm.svg` | 2 | 替换 |
| `foil-coils` | `titanium-foil-coil-strip.svg`, `titanium-foil-rolling-mill.svg` | 2 | 替换 |
| `ingot` | `titanium-ingot-cast.svg`（复用 2 次） | 1 | 替换为 2 张不同实景图 |
| `mesh` | `titanium-electrochemical-mesh.svg`, `titanium-filtration-mesh.svg` | 2 | 替换 |
| `plates-sheets` | `titanium-submersible-pressure-hull.svg` | 1 | 替换 |
| `tubes-pipes` | `titanium-heat-exchanger-tube-bundle.svg`, `titanium-process-pipe-fabrication.svg` | 2 | 替换 |
| `wire` | `titanium-welding-wire-coil.svg`, `titanium-medical-wire-spool.svg` | 2 | 替换 |
| `dental-titanium-disc` | 4 张实拍 + 3 张既有 AI 场景图 + 2 张尺寸示意图 | — | **不动**（尺寸示意图必须保留矢量，禁止 AI 替代） |
| `plates-sheets` 第 1 图位 | `/uploads/titanium-cnc-machining-manufacturing-facility.jpg`（工厂实拍） | — | **不动**（真实工厂照优于 AI） |

### Hero 背景核查

`HERO_CONFIG` 中 4 个子页已有**形态匹配的真实产品资产**，不生成、不替换（AI 替换真实资产是降级且浪费额度）：

| 页面 | 现有 backgroundImage | 尺寸 | 判定 |
|---|---|---|---|
| `plates-sheets` | `titanium-ballistic-armor-plate.webp` | 2732×1534 | 形态匹配实拍 → 保留 |
| `bars-rods` | `titanium-threaded-rod-1m.webp` | 740×560 | 形态匹配实拍 → 保留 |
| `tubes-pipes` | `titanium-air-sparger-pipe.webp` | 2732×1534 | 形态匹配实拍 → 保留 |
| `dental-titanium-disc` | `titanium-dental-disc-98mm-01.webp` | 740×560 | 形态匹配实拍 → 保留 |

**其余 5 个页面 hero 目前落到组件默认图**（`SubpageHero.astro` 默认 `/uploads/titanium-cnc-machining-manufacturing-facility.webp`，与各产品形态无关），必须生成专属 hero 背景：

`/mill-products/`（hub）、`foil-coils`、`mesh`、`wire`、`ingot`

### 数量对账

| 批次 | 计划 | 说明 |
|---|---|---|
| B1 hub 卡片 | 8 | 4:3 → 1200×900 |
| B2 子页线稿 | 13 | 1:1 → 1024×1024 |
| B3 hero 背景 | 8 | 16:9 → 1600×900 |
| **合计** | **29** | 授权 31，差额 2 张留作复核重做余量 |

> B3 计 8 张：hub + `foil-coils` + `mesh` + `wire` + `ingot` = 5 张专属 hero，另 3 张用于 `plates-sheets` / `bars-rods` / `tubes-pipes` / `dental-titanium-disc` 中需要"实景加工环境"语境的补充（仅在实现时若对应页存在仍用默认图或需要产品-工艺场景图时才启用；已配形态匹配实拍的 4 页优先保留）。**最终以 manifest 实际条目为准，且总数不得超过 31。**

---

## 1. 提示词规范

每条 Prompt 按四段式构建，缺一不可：

1. **具体业务主体** — 明确钛材形态（棒/板/管/丝/箔/网/锭）、牌号线索（CP Grade 2 / Ti-6Al-4V）、工业语境（热 exchanger 电解槽 / 氯碱 / 熔炼炉 / 轧机 / 焊接工位）
2. **材质细节** — 钛的银灰金属反光、轧制纹理、车削同心纹、表面氧化色差、焊缝、鱼鳞纹
3. **光照构图** — 冷白影棚光 / 车间漫射光 / 侧逆光轮廓光，明确机位（正视、45°、俯视、微距）
4. **风格硬约束** — `photorealistic, high detail, sharp focus, no text, no logo, no watermark, no people`

禁止：出现可读文字/铭牌/水印；出现钢（黄色/铁锈色）冒充钛；出现人物；出现明显 AI 畸形（多余肢体、融合零件）。

---

## 2. 生成通道决策（重要）

原计划走 Minimax `image-01`。实测结论：

| 通道 | 结果 |
|---|---|
| Minimax `image-01`（`api.minimaxi.com` / `api.minimax.cn` / `api.minimax.io`） | HTTP 200 但 `base_resp.status_code=1004 login fail` — 仓库内 key 为 **coding-plan key，仅授权 LLM 端点**，无生图权限 |
| Cloudflare Workers AI FLUX.1 Schnell | HTTP 404 `7003 Could not route to /accounts/quiet-sunset-27ec` — account id 无效；`/user/tokens/verify` 返回 401 `Invalid access token` |
| 智谱 CogView-3-Flash | HTTP 401 `令牌已过期或验证不正确`（JWT 与裸 key 两种形式均失败） |
| **Pollinations**（`image.pollinations.ai`，免密钥免费） | **HTTP 200，实测出图成功（56 KB）** |

**决策**：把 Pollinations 作为 provider 接入**既有唯一受管控入口** `scripts/media/generate-media.mjs`，而不是另写脚本。该脚本必须继续保留三道闸门：

- 预算闸门 `data/media/media-budget.json`（请求前落盘扣减）
- 审批闸门 `data/media/approvals.json`（无授权额度即拒跑）
- 审计日志 `data/media/calls.log`（每次调用留痕）
- **失败不自动重试**（禁止静默烧额度）

密钥隔离规则同样保留：provider 凭据只从 `process.env` / `.env.production` 读取，绝不写入被跟踪文件。

---

## 3. 图片清单（29 张）

### B1 — Hub 卡片（8 张，4:3，1200×900）

| # | 文件名 | alt | 主体 |
|---|---|---|---|
| 1 | `mill-ingot.webp` | Cast titanium ingot billet ready for forging and rolling feedstock | 铸锭 |
| 2 | `mill-bars-rods.webp` | Titanium round bar and hex rod stock stacked for machining | 棒/棒料 |
| 3 | `mill-plates-sheets.webp` | Rolled titanium plate and sheet stack in a mill finishing bay | 板/片 |
| 4 | `mill-tubes-pipes.webp` | Seamless titanium tubes and pipes bundled for heat exchanger fabrication | 管/管件 |
| 5 | `mill-wire.webp` | Bright drawn titanium wire coils on spools for welding and medical use | 丝 |
| 6 | `mill-foil-coils.webp` | Thin titanium foil and coil rolls for chemical and energy applications | 箔/卷 |
| 7 | `mill-dental-disc.webp` | Dental CAD/CAM titanium disc blanks for milling centres | 牙科盘坯 |
| 8 | `mill-mesh.webp` | Woven titanium mesh sheets for filtration and electrochemical service | 网 |

### B2 — 子页线稿（13 张，1:1，1024×1024）

| # | 文件名 | 所属页 | alt |
|---|---|---|---|
| 9 | `bar-medical-implant-blank.webp` | bars-rods | Titanium Grade 23 ELI bar stock blanks for medical implant and surgical instrument machining |
| 10 | `bar-aerospace-fastener-rod.webp` | bars-rods | Titanium Grade 5 Ti-6Al-4V bar and rod stock for aerospace fastener and structural component machining |
| 11 | `foil-coil-strip-slitting.webp` | foil-coils | Titanium foil and strip coil ready for slitting, annealing and surface conditioning |
| 12 | `foil-rolling-mill-coil.webp` | foil-coils | Titanium coil and foil on a cold rolling mill for aerospace honeycomb and battery foil production |
| 13 | `ingot-vacuum-remelt.webp` | ingot | Titanium ingot cast under vacuum arc remelting with heat number marking |
| 14 | `ingot-heat-marking.webp` | ingot | Titanium ingot heat number stamping and identification for mill traceability |
| 15 | `mesh-electrochemical-electrode.webp` | mesh | Titanium woven mesh installed as electrode substrate in a chlor-alkali membrane cell |
| 16 | `mesh-filtration-disc.webp` | mesh | Titanium woven filtration mesh disc and roll for liquid and gas filtration |
| 17 | `plate-pressure-hull.webp` | plates-sheets | Hot rolled titanium plate for pressure vessels and chemical processing equipment |
| 18 | `tube-heat-exchanger-bundle.webp` | tubes-pipes | Titanium Grade 2 seamless and welded tubes for shell-and-tube heat exchangers and condensers |
| 19 | `pipe-desalination-process.webp` | tubes-pipes | Titanium Grade 12 process pipe for MSF desalination and hot brine service |
| 20 | `wire-welding-spool.webp` | wire | Titanium welding wire on spool for TIG and plasma-arc welding |
| 21 | `wire-medical-spool.webp` | wire | Titanium Grade 23 medical wire vacuum packed for surgical forming |

### B3 — Hero 背景（8 张，16:9，1600×900）

| # | 文件名 | 所属页 | alt |
|---|---|---|---|
| 22 | `hero-mill-products-hub.webp` | `/mill-products/` | Titanium mill products warehouse with ingot, bar, plate and coil stock |
| 23 | `hero-foil-coils.webp` | foil-coils | Titanium foil rolling workshop with bright coil stock |
| 24 | `hero-mesh.webp` | mesh | Titanium woven mesh production and slitting workshop |
| 25 | `hero-wire.webp` | wire | Titanium wire drawing and annealing line with bright spooled wire |
| 26 | `hero-ingot.webp` | ingot | Titanium vacuum arc remelting furnace with cast ingot |
| 27 | `hero-bars-rods-processing.webp` | bars-rods | Centerless grinding line producing finished titanium bar and rod stock |
| 28 | `hero-tubes-pipes-forming.webp` | tubes-pipes | Titanium tube forming and eddy current testing line in a mill workshop |
| 29 | `hero-dental-disc-machining.webp` | dental-titanium-disc | Dental titanium disc blanks machined on a five-axis CAD/CAM milling centre |

---

## 4. 代码改动约束（严格）

- 只改图片 `src` 与 SEO `alt`
- **不改** DOM 结构、CSS 类名、响应式断点、`width`/`height` 属性
- hub 卡片 `alt` 当前的 `"— illustrative placeholder, to be replaced with a product photograph"` 必须删除占位语义，改为真实描述
- `ImageTextSplit` 的 `imageSrc` / `imageAlt` 成对更新
- `HERO_CONFIG` 新增 `backgroundImage` 字段指向新图
- 牙科页 2 张尺寸示意图（`dental-disc-diameter-comparison.svg` / `dental-disc-thickness-ladder.svg`）**保持矢量不动**

---

## 5. 验证门禁

| 门禁 | 检查 |
|---|---|
| G1 | 29 个 webp 文件全部存在，尺寸精确 |
| G2 | 无残留占位图引用（`mill-*-placeholder.svg` 在 mill-products 页面内为 0） |
| G3 | alt 全部非空、无 "placeholder" 字样 |
| G4 | `node scripts/check-undefined-slugs.mjs` → 0 issues |
| G5 | `node scripts/check-keyword-map.mjs` → 0 broken |
| G6 | `npx astro build` → Complete! |
| G7 | 逐图目视复核业务相关性 |
| G8 | `git status --short` 无临时文件残留 |
