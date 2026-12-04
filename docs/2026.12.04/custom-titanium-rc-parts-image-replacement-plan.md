# /parts/custom-titanium-rc-parts/ 图片替换计划

- 日期：2026-12-04
- 范围：单页 `/parts/custom-titanium-rc-parts/`（English-only 垂直页）
- 关联实现记录：`docs/2026.12.04/custom-titanium-rc-parts-dev-plan.md` §6（该处已列出最终摄影目标路径，本文件是其**可执行化**版本：含数量对账、提示词、manifest、闸门）
- 目标目录：`public/images/rc-parts/`（当前不存在，由生成脚本自动创建）
- 格式：WebP（`quality: 82`），尺寸与页面槽位匹配

> ⚠️ **本文件只是计划。生成任何图片都会消耗 MiniMax 订阅额度，必须先取得人工逐项批准**（见 §5 待批准项）。在批准前，页面继续使用 §1 中的现有真实文件，图片路径与 alt 文本均不断链、无 404。

---

## 0. 现状核查结论（已逐槽位核实，含视觉复核）

我对页面 4 个卡片图逐张做了视觉识别（`understand_image`），确认了「引用站内其他页面资产且不合适」的具体原因：

| # | 槽位 | 当前文件 | 尺寸 | 视觉复核结论 | 判定 |
|---|---|---|---|---|---|
| 1 | Hero 背景 | `/uploads/Golden Hour CNC Workshop.webp` | 1600×900 | 通用 CNC 车间照，与 RC / OEM 套件主题无关联 | **替换** |
| 2 | OG / social 图 | `/images/products/titanium-socket-head-cap-screw-iso-4762.webp` | 750×500 (3:2) | 与 Card 01 **是同一个文件**，被重复占用为 OG 图 | **替换**（且需独立文件） |
| 3 | Card 01 · Custom Titanium Screw Kits | 同上 | 750×500 (3:2) | 4 颗六角头螺钉白底静物，左上角带 **"BOZE CNC-Ti" 橙色 logo**；非「成套套件」语义 | **替换** |
| 4 | Card 02 · CNC Turnbuckles & Linkages | `/images/products/titanium-linkage-pivot-bolt.webp` | 2048×1152 (2:1) | 单根枢轴螺栓白底，**右下角带「豆包AI生成」水印**，形态偏自行车/通用连杆销 | **替换**（水印是硬伤） |
| 5 | Card 03 · Drivetrain & Suspension Hardware | `/images/products/titanium-main-pivot-axle.webp` | 3072×1536 (2:1) | 电机轴/主转轴总成白底，**右下角带「豆包AI生成」水印**，形态为自行车主转轴 | **替换**（水印是硬伤） |
| 6 | Card 04 · FPV Drone & UAV Hardware | `/images/products/ti-parts-cat-uav-airframe-panel-bracket_min.webp` | 1024×768 (4:3) | 工业 UAV 机体支架（蜂窝减重孔 + 螺纹柱），无水印，材质与钛一致 | **替换**（形态可用但非 FPV 紧固件语义） |

**关键结论**：6 个槽位全部需要替换；其中 2 张带第三方 AI 水印（版权与观感双重问题），1 张带自家 logo 角标，1 张与另一槽位重复。

### 页面目前**没有**图片、但语义上值得配图的区块（可选批次）

| 区块 | 现状 | 说明 |
|---|---|---|
| Section 3 · Turnkey private-label workflow | 4 步工作流，纯文字 + deliverable 标签 | 步骤 04「私牌包装」是本页最强差异化点，目前无任何视觉承载 |
| Section 5 · AS9100D quality system | 4 个质量模块，纯文字 | 「检测」是 B2B 采购决策关键，缺少证据型画面 |

> 这 2 项属于**可选扩展批次 R2**，不随 R1 一并生成，避免无谓消耗额度。

---

## 1. R1 批次：必换槽位（6 张）

| # | 目标文件名 | 槽位 | 尺寸 | 内容要求 | alt 文本 |
|---|---|---|---|---|---|
| R1-1 | `hero-rc-titanium-parts.webp` | Hero 背景 | 1600×900 | RC 钛件成套实景：散置 / 排列的 Grade 5 钛紧固件与 CNC 小件，浅景深，暗示「OEM 批次」而非零售单品 | `Grade 5 titanium RC hardware set for OEM brands` |
| R1-2 | `rc-titanium-screw-kit-bom.webp` | Card 01 | 1200×900 | 按底盘位置分组的钛螺丝套件（可见 M3/M4 规格差异），平铺俯视 | `Grade 5 titanium RC screw kit organized by chassis location` |
| R1-3 | `cnc-titanium-turnbuckle-swiss-turning.webp` | Card 02 | 1200×900 | 车削中的钛转向拉杆 / 成品拉杆组（左旋/右旋螺纹端可见） | `CNC titanium turnbuckles for RC steering linkage` |
| R1-4 | `titanium-rc-drivetrain-hardware.webp` | Card 03 | 1200×900 | 传动轴 / 避震轴 / 六角轮毂紧凑排列 | `Titanium RC drivetrain and suspension hardware set` |
| R1-5 | `fpv-drone-titanium-standoffs.webp` | Card 04 | 1200×900 | M2/M3 钛螺柱 + 机架螺丝，FPV 机架语境 | `FPV drone titanium frame screws and standoffs` |
| R1-6 | `rc-titanium-og-image.webp` | OG / social | 1200×630 | 与 R1-1 同主题但构图更适合横版裁切（社交分享 1.91:1） | `Custom titanium RC parts manufacturing by BOZE` |

**数量对账**

| 批次 | 计划张数 | 说明 |
|---|---|---|
| R1 必换 | 6 | 覆盖全部现有槽位，无遗漏 |
| R2 可选 | 2 | workflow 私牌包装 + AS9100D 检测场景 |
| 合计 | 8 | 建议一次性授权 8，或先只批 R1 的 6 张 |

---

## 2. 尺寸与接口合规校验

MiniMax-H3-Image 的 `size` 约束：面积 ∈ [655 360, 20 000 000] px，宽高比 ∈ [1:3, 3:1]。本计划全部尺寸合法：

| 尺寸 | 面积 | 比例 | 判定 |
|---|---|---|---|
| 1600×900 | 1 440 000 | 1.78 | ✅ |
| 1200×900 | 1 080 000 | 1.33 | ✅ |
| 1200×630 | 756 000 | 1.90 | ✅ |

槽位与画幅匹配：
- Hero（`SubpageHero` 背景）→ 16:9
- 4 张能力卡（`aspect-[4/3]` 容器）→ **必须 4:3**，即 1200×900（当前 2:1 / 3:2 的现图进入该容器会被裁切，这也是「不合适」的一部分）
- OG 图 → 1200×630（符合 OG 主流 1.91:1）

---

## 3. 提示词规范（四段式，缺一不可）

每条 prompt 按四段构建：

1. **具体业务主体** — 明确 RC 零件类别（套件 / 转向拉杆 / 传动轴 / 螺柱 / 包装）+ 材质线索（Grade 5 Ti-6Al-4V）+ 工业语境（OEM 批次 / 车削工位 / 检测室）
2. **材质细节** — 钛的银灰金属反光、车削同心纹、冷镦头棱边、螺纹滚压痕、阳极氧化色差
3. **光照构图** — 冷白影棚光 / 车间漫射光 / 侧逆光轮廓光；明确机位（俯视 / 45° / 平视）
4. **风格硬约束** — `photorealistic, high detail, sharp focus, no text, no lettering, no logo, no watermark, no people`

**禁止**（针对本次替换的具体历史教训）：
- 禁止出现任何水印 / 角标 logo —— 现有 2 张「豆包AI生成」水印图与 1 张 logo 角标图正是因此被判定不合格
- 禁止出现可读文字 / 铭牌 / 包装上的品牌字样（私牌包装图尤其要注意：袋面必须空白）
- 禁止用钢（发黄 / 铁锈色）冒充钛
- 禁止出现人物
- 禁止出现明显 AI 畸形（多余肢体 / 融合零件 / 不对称螺纹）

---

## 4. 执行流程与闸门

```
① 人工批准张数与预算
        ↓
② 写入授权台账 data/media/approvals.json（tracked，git diff 可见）
        ↓
③ 提升硬预算 data/media/media-budget.json 的 maxImages（仅人工可改）
        ↓
④ 零消耗自检：node scripts/media/preflight-image.mjs --manifest data/media/jobs/rc-parts.json
        ↓
⑤ 干跑（不发送）：node scripts/media/generate-media.mjs --manifest data/media/jobs/rc-parts.json
        ↓
⑥ 后台执行：Start-Process node scripts/media/generate-media.mjs --manifest data/media/jobs/rc-parts.json --provider minimax-h3 --execute
        ↓
⑦ G7 视觉复核（逐张人工看图，失败的用同一授权额度重做，不新增额度）
        ↓
⑧ 替换代码中的图片路径（content.ts / RCPartsLanding.astro）
        ↓
⑨ npx astro build → 校验 dist HTML 内 img src 与 alt
```

### 必须使用的通道

按 `.clinerules/media-generation.md` §0.1，**首选 MCP 工具直连** `text_to_image`（MiniMax-H3-Image）；MCP 不可用时才走脚本通道 `scripts/media/generate-media.mjs --manifest ... --provider minimax-h3 --execute`。**禁止**新写生图框架、禁止改用免费源兜底。

### 强制后台执行

历史教训：前台执行长任务被终端关闭杀死，5 次计费调用打了水漂。生成任务**必须**用 `Start-Process ... -WindowStyle Hidden` 后台跑。

### 落地时的代码改动点（计划，执行阶段才动）

| 文件 | 改动 |
|---|---|
| `src/data/rc-parts/content.ts` | `RC_SEO.ogImage` → `/images/rc-parts/rc-titanium-og-image.webp`；4 张 `RC_CAPABILITIES[].image` → 对应新路径；4 条 `imageAlt` 同步为新图 alt |
| `src/components/parts/RCPartsLanding.astro` | `SubpageHero backgroundImage` → `/images/rc-parts/hero-rc-titanium-parts.webp` |
| `data/media/completed.json` | 由脚本自动写入 |

> 不改任何 URL 结构、不改页面文案、不改 schema。

---

## 5. 待人工决策项（**未批准前不执行任何计费调用**）

### 5.1 额度现状（阻塞点）

| 项 | 当前值 | 说明 |
|---|---|---|
| `media-budget.json` maxImages | 47 | 硬上限 |
| `media-budget.json` usedImages | 43 | 已用 |
| **剩余可生成** | **4** | 低于 R1 所需 6 张 |
| `approvals.json` 剩余未消耗授权 | 4 | 来自 `mill-products-2026-12-03` 授权（31 批用 27） |

**因此：R1 的 6 张需要人工同时做两件事 ——**
1. 新增一条 `approvals.json` 授权记录（RC 批次）；
2. 把 `media-budget.json` 的 `maxImages` 提到 47+6=53（R1）或 47+8=55（R1+R2）。

> 依据 `.clinerules/media-generation.md` §2 F6：**Cline 不得自行修改 `maxImages` / `maxVideos`**，提高上限等于自我授权，必须人工改。

### 5.2 待确认清单

- [ ] 批准张数：6（仅 R1）还是 8（R1 + R2 可选）
- [ ] 是否同时提升 `media-budget.json` 的 `maxImages`（需要人工手动改这一个数字）
- [ ] R2 的 2 张是否要（workflow 私牌包装图 / AS9100D 检测场景图）
- [ ] **推荐路径**：若最终使用真实 RC 摄影而非 AI 图，请人工把成品图按 §1 的目标文件名放入 `public/images/rc-parts/`，Cline 只负责路径替换与 alt 同步（**零额度消耗**）。AI 图无法保证套件规格的真实性，B2B 采购页用实拍更可信。

---

## 6. 验收门禁

| 门禁 | 命令 / 方法 | 期望 |
|---|---|---|
| G1 生图自检 | `node scripts/media/preflight-image.mjs --manifest data/media/jobs/rc-parts.json` | 尺寸全部合法、鉴权通过、零消耗 |
| G2 干跑 | `node scripts/media/generate-media.mjs --manifest data/media/jobs/rc-parts.json` | 列出与 §1 完全一致的条目，不发送请求 |
| G3 执行 | `Start-Process node scripts/media/generate-media.mjs --manifest ... --provider minimax-h3 --execute` | 全部 OK，无 FAIL |
| G4 视觉复核 | 人工逐张看 `$TEMP/media-preview/*.png` | 无水印 / 无 logo / 无畸形 / 主体形态正确 |
| G5 构建 | `npx astro build` | `[build] Complete!` |
| G6 产物校验 | 检视 `dist/parts/custom-titanium-rc-parts/index.html` | 6 处 `img src` 全部指向 `/images/rc-parts/`，`alt` 非空；无 404 路径 |
| G7 死链 | `node scripts/check-dead-links.mjs` | 0 broken |
| G8 清洁 | `git status --short` | 无临时文件 / 无 `rc-*.log` 残留 |

---

## 7. 风险与规避

| 风险 | 规避 |
|---|---|
| AI 图出现水印 / logo | prompt 硬约束 `no watermark, no logo, no lettering`；G4 人工复核；不合格用同授权额度重做 |
| AI 图把零件画成「自行车件」而非 RC 件 | prompt 必须写明 RC 语境（chassis / steering linkage / drivetrain / FPV frame），禁止 generic fastener 描述 |
| 4:3 卡片容器裁切掉主体 | prompt 要求 `entire assembly fully visible, generous margin around the subject` |
| 私牌包装图出现虚构品牌字样 | prompt 要求 `blank unprinted packaging surface, no text of any kind` |
| 额度超支 | 生成脚本三重闸门（预算 + 授权台账 + dry-run 默认）已就位，不绕过 |
| 前后台执行被杀死 | 必须 `Start-Process ... -WindowStyle Hidden` |

---

## 8. 计划清单速览

- [x] 现状盘点（6 槽位，逐张视觉复核）— §0
- [x] 目标文件清单 + 尺寸 + alt + 内容要求 — §1
- [x] 尺寸合法性校验 — §2
- [x] 提示词规范与禁止项 — §3
- [x] 执行流程与强制通道 — §4
- [x] 额度阻塞点与待确认清单 — §5
- [x] 验收门禁 — §6
- [x] 风险规避 — §7
- [ ] **人工批准张数与预算**（阻塞）
- [ ] 写入 `approvals.json` 授权记录
- [ ] 人工提升 `media-budget.json` 的 `maxImages`
- [ ] 编写 `data/media/jobs/rc-parts.json` manifest（批准后写，避免未批准即存在计费清单）
- [ ] G1–G8 执行与验证
- [ ] 替换 `content.ts` / `RCPartsLanding.astro` 图片路径与 alt
- [ ] 更新 `memory-bank/activeContext.md` + `progress.md`

---

## 9. 2026-12-04 路线决定：A（人工实拍）— 已落地

人工在三条路线中选择 **A：由人工提供真实 RC 产品摄影**，因此：

- **不消耗任何生成额度**，`media-budget.json` 未被修改（`usedImages=43` / `maxImages=47` 保持原状）。
- **未创建** `data/media/jobs/rc-parts.json`，**未写入** `approvals.json` 授权记录 ——
  路线 B/C 才需要这些，路线 A 不涉及计费。
- §1 的 R1/R2 文件清单、尺寸与 alt 文本**原样保留并转为交付契约**，见
  `docs/2026.12.04/rc-parts-photography-delivery-spec.md`。
- 页面代码**暂不改动**：图片尚未到位时切换路径会产生 404 图片，因此保持现状。

### 9.1 已交付的基础设施（零成本、零生成）

| 文件 | 作用 |
|---|---|
| `docs/2026.12.04/rc-parts-photography-delivery-spec.md` | 交付契约：文件名、尺寸、内容要求、禁止项（无水印/无文字/无 logo）、alt 文本、校验方法 |
| `public/images/rc-parts/.gitkeep` | 交付目标目录（保持目录存在，不参与构建） |
| `scripts/check-rc-parts-images.mjs` | 用 sharp 校验 6+2 个文件的**真实像素尺寸**，并报告代码处于「未替换」还是「已替换」状态 |
| `scripts/swap-rc-parts-images.mjs` | 精确匹配 + 幂等的替换脚本：改 `content.ts`（OG + 4 张卡图与 alt）与 `RCPartsLanding.astro`（hero 背景图） |

### 9.2 替换脚本的设计要点

- **门禁**：照片未到位时拒绝写入，避免上线 404 图片。
- **精确匹配**：每处 old 文本必须**恰好命中 1 次**才替换，否则报错退出，不会半应用。
- **幂等**：已替换过的项跳过，重复执行是 no-op。
- **CRLF 兼容**：读取时归一化为 LF 匹配，写回时还原原行尾 —— 否则 Windows 上的多行匹配会失败。
- **OG 与 Card 01 当前共用同一个借来文件**，两者用各自的完整上下文分别替换，互不干扰。
- `--verify` 模式：不写文件、不要求图片到位，仅校验替换目标是否仍然精确命中（当前 6/6 全部命中）。

### 9.3 剩余人工动作

1. 按交付契约把实拍图放进 `public/images/rc-parts/`（6 张必交，2 张 R2 可选）。
2. `node scripts/check-rc-parts-images.mjs` —— 确认存在且尺寸正确。
3. `node scripts/swap-rc-parts-images.mjs --apply` —— 切换路径与 alt。
4. `npx astro build`，抽查 `dist/parts/custom-titanium-rc-parts/index.html` 的 4 个 `<img>` 与 `og:image`。

