# `/mill-products/dental-titanium-disc/` 完全重构执行计划

> **落盘时间**:2026-11-30
> **状态**:计划已落盘,等待实施授权
> **性质**:完全重构(整页重写),**非修修补补**
> **需求来源**:`docs/2026.11.30/dental-titanium-disc.txt`(用户提供的重构文案大纲 + EAV 草稿 + 关键词策略)

---

## 0. 核心声明

| 项 | 结论 |
|---|---|
| 重构性质 | **完全重构**。`src/pages/mill-products/dental-titanium-disc.astro` 整体重写,旧文件内容几乎全部替换 |
| 旧版规模 | 634 行 / 14 个 H2 / 18 个 section / 6 张表 / 7 个同构卡网 |
| 新版规模 | 9 段骨架 M0–M8 / 2 张表 / 差异化模块 / 9 段全覆盖视觉位 |
| 保留物 | ① GRADE_DATA 力学数值 SSoT ② ISO 13485 三层授权口径 ③ URL 与 5 处入站路径 |
| 不做的事 | 不新增组件、不新增 URL、不手写 JSON-LD、不改 RFQ 表单字段、不做泛工业用途扩展 |

**判断标准**:新版页面不应被认出为"旧模板 + 改写"。旧版是参数罗列,新版是决策动线。

---

## 1. 已确认事实(执行时不得重新探索)

### 1.1 数据源与口径

- 力学/化学数值 SSoT = `src/data/titanium-grades.ts` → `GRADE_DATA`
  - Grade 23 Ti-6Al-4V ELI:`Rm ≥ 860 MPa (125 ksi)`、`Rp0.2 ≥ 795 MPa (115 ksi)`、`A5 ≥ 10%`、`KIC 70–85 MPa√m`、`O ≤ 0.13%`
  - CP Ti:Gr1 240/170/24% · Gr2 345/275/20% · Gr3 450/380/18% · Gr4 550/485/15%
- 直径口径:**Ø98 mm 名义**(部分来源标 98–98.5)。禁止单独写 "98.5 mm" 作为唯一值
- 三种公开接口几何:Open system Ø98(中央台阶)/ Zirkonzahn Ø95 / Amann Girrbach Ø89(侧缺口)
- 厚度阶梯:`TK10 TK12 TK14 TK16 TK18 TK20 TK22 TK25`(Ø98 毛坯,8 档)

### 1.2 合规红线(已由用户 2026-11-03 确认,沿用)

1. **ASTM E2375 不适用于实心盘坯** —— 该标准针对管材,实心盘无内部几何。替换为:ASTM E112 晶粒度 + ASTM E18 硬度 + CMM 尺寸 + ASTM E1417 着色渗透
2. **ISO 13485:2016 由授权合同制造伙伴持有**,不是宝鸡博泽金属制品有限公司持有。BOZE 为被授权方,授权书与证书范围可索取
3. **毛坯是半成品材料产品**,不是器械注册;CE / FDA 器械注册责任在实验室或终端制造商
4. BOZE 是**采购 + 加工协调方**,不是熔炼厂、不是轧制钛盘厂
5. 品牌名(Roland / VHF / Imes-Icore / Yenadent / Zirkonzahn / Amann Girrbach)**仅用于标识已公开的夹具几何**,不含任何合作或背书含义
6. MOQ / 交期 = 报价确定值,不是承诺值

### 1.3 现有真实图片(已核实,直接复用,不得裁切/覆盖/去水印)

| 文件 | 尺寸 | 画面 | 用途 |
|---|---|---|---|
| `public/images/products/titanium-dental-disc-98mm-01.webp` | 740×560 / 9702 B | 双盘并置,机加面同心车纹 | 备用 |
| `public/images/products/titanium-dental-disc-98mm-02.webp` | 740×560 / 8710 B | 单盘特写,抛光边缘 + 机加面 | **M1 主图** |
| `public/images/products/titanium-dental-disc-98mm-03.webp` | 740×560 / 10314 B | 不同厚度对比,可见机加边轮廓 | 备用 |
| `public/images/products/titanium-dental-disc-98mm-04.webp` | 740×560 / 8518 B | 叠盘,直径与端面一致性 | **M2 配图** |
| `public/images/products/titanium-dental-disc-blank.svg` | 3363 B | Ø98 盘坯正视 + 中央台阶 + 同心车纹 + 炉批打标 | 技术图 / fallback |

4 张实拍左上角烙有 "BOZE CNC-Ti" 品牌角标(2026-11-04 用户确认:有意为之,不得裁切/覆盖/去除)→ 原图直用,零处理。

---

## 2. 页面骨架 M0–M8(9 段)与视觉位

> **页面基线**:图文并茂是核心。每个模块 / 组件 / 卡片都预留占位图,新版必须逐段落实视觉位。

| 段 | id | H2 目标 | 模块形态 | 视觉载体 | 图源 |
|---|---|---|---|---|---|
| **M0** | — | Hero(首屏定位) | `SubpageHero` | 背景图 | **AI 图 1** 五轴牙科铣床加工钛盘坯 |
| **M1** | `product` | 产品本体:Ø98 开系统盘坯 | `ImageTextSplit` 左图右文 + 5 bullets + RFQ CTA | 主图 | **实拍 -02** |
| **M2** | `grade-selection` | 材质牌号与临床修复体选型 | 双栏:牌号对比表 + 选型决策卡 | 配图 + SVG | **实拍 -04** + 牌号对比 SVG |
| **M3** | `geometry` | 几何尺寸与牙科铣床兼容性 | 三直径 SVG 等比图 + 接口矩阵 + 厚度阶梯 SVG | **内联 SVG** | SVG(尺寸真值) |
| **M4** | `metallurgy` | 冶金一致性、可追溯性与合规文件 | 横向时间轴 SVG + 控制点卡 | 时间轴 + **AI 图 2** 真空退火氛围 |
| **M5** | `specification` | EAV 核心规格表(16 行) | 主表 + Source 列 | 表 + **AI 图 3** CMM 计量实验室 |
| **M6** | `milling` | 数控切削工艺参数建议 | Do/Don't 双栏卡片 + 边界说明 | 卡片 + **AI 图 4** 冷却液/钛屑 |
| **M7** | `evidence` | 证据包与诚实定位 | `TrustBadges` + `QualityControl` + 诚实定位卡 | 组件自带 | — |
| **M8** | `faq` + `related` | FAQ + 相关链接 + 询盘 | 编号 FAQ 布局 + Related 卡 + RFQ | 无需图 | — |

### 2.1 表格数量控制(旧 6 张 → 新 2 张)

| 旧表 | 去向 |
|---|---|
| `productIntroduction` 10 行参数表 | 并入 **M5 EAV 表**(含 Source 列),不再单列 |
| `interfaceMatrix` 5 列表 | 并入 **M3**,但改为 SVG 图 + 精简矩阵卡(非表格形态) |
| `gradeMatrix` 6 列表 | → **M2 牌号对比**(保留表格,这是选型核心) |
| `specAttributes` 12 行 EAV 表 | → **M5 16 行 EAV 表**(扩展 + Source 列) |
| `chemistryControls` 4 列表 | → 降级为 **M4 内的 5 张 interstitial 卡**(非表格) |
| `millingEnvelope` 3 列表 | → **M6 Do/Don't 卡片**(非表格) |

**新表格只有 2 张**:M2 牌号对比表、M5 EAV 规格表。

---

## 3. 关键词部署(brief 第四节,做减法)

### 3.1 唯一核心实体锚点

- **核心实体**:`Dental Titanium Disc`(单复数自然交替)
- **核心修饰限定**:`CAD/CAM Milling` + `Ti-6Al-4V ELI (ASTM F136)`
- **精准出现位点**:`Title` / `H1` / 首段前 50 词 / 1–2 个核心 H2。正文其余处写 `the disc` / `milling blanks`,不硬重复全称

### 3.2 意图变体分工

| 买家用语 | 落位模块 |
|---|---|
| Dental Titanium Milling Blanks / Pucks | 首段括号一次 + EAV 表 `Product Category` 行 |
| ASTM F136 / Grade 23 / ISO 5832-3 | M2 H2 小标题 + M5 EAV 表 |
| 98mm / Step Titanium Disc | M3 几何兼容模块 |
| Implant Abutment / Bar Titanium Disc | M2 临床应用列表 + M8 FAQ |

### 3.3 负向词清理(必须执行)

1. **删除泛工业用途**:航空航天 / 化工换热器 / 船舶零件 —— 本页只做牙科
2. **删除无关牌号**:不引入普通 Grade 5 (Ti-6Al-4V) 的参数表;只保留 Ti-6Al-4V ELI (Gr23) 与 CP Ti Gr2/Gr4
3. **删除百科凑字段落**:钛元素发现史之类一律不写

### 3.4 明确不做(写进 M7 诚实定位)

- 不做航空航天 / 化工换热器 / 船舶零件
- 不做成品义齿 / 冠 / 基台(只供坯料)
- 不宣称自身持有 ISO 13485
- 不宣称毛坯是已注册医疗器械
- 不固定 MOQ / 交期

### 3.5 B2B 询盘属性

底部与侧栏 CTA 保持 B2B 规格选型逻辑,引导提交 `Grade + Diameter + Thickness + Estimated Quantity`。
**RFQ 表单零改动,不新增任何字段。**

---

## 4. EAV 核心规格表(M5)

> 每行带 **Source** 列,明确数字归属,避免被读作新捏造。完整 16 行内容见 §4.1。

### 4.1 行内容

| # | Attribute | Value | Standard | Source |
|---|---|---|---|---|
| 1 | Product Category | CAD/CAM Dental Milling Blank / Medical Titanium Ingot Disc | — | Published catalogue |
| 2 | Material Grades | Ti-6Al-4V ELI (Grade 23); CP Titanium (Grade 2, Grade 4) | ASTM F136 / F67 | Published catalogue |
| 3 | Applicable Standards | ASTM F136, ISO 5832-3 (ELI); ASTM F67, ISO 5832-2 (CP Ti) | — | GRADE_DATA SSoT |
| 4 | Quality Management System | Manufactured under an ISO 13485:2016-certified authorised contract manufacturing partner | ISO 13485:2016 | Partner arrangement |
| 5 | Standard Outer Diameters | Ø98 mm nominal (central register step); Ø95 mm Zirkonzahn; Ø89 mm Amann Girrbach | CAD/CAM interface geometry | Published catalogue |
| 6 | Standard Thicknesses | TK10, TK12, TK14, TK16, TK18, TK20, TK22, TK25 | — | Published catalogue |
| 7 | Dimensional Tolerances | Diameter ±0.05 mm; Thickness ±0.05 mm; Parallelism ≤ 0.02 mm | Order specification | Published catalogue |
| 8 | Tensile Strength (Ti-6Al-4V ELI) | ≥ 860 MPa (125 ksi), annealed | ASTM F136 | **GRADE_DATA SSoT** |
| 9 | Yield Strength (Ti-6Al-4V ELI) | ≥ 795 MPa (115 ksi), 0.2% offset | ASTM F136 | **GRADE_DATA SSoT** |
| 10 | Elongation (Ti-6Al-4V ELI) | ≥ 10% (in 4D) | ASTM F136 | **GRADE_DATA SSoT** |
| 11 | Fracture Toughness (Ti-6Al-4V ELI) | KIC 70–85 MPa√m | ASTM F136 | **GRADE_DATA SSoT** |
| 12 | Hardness | 30–36 HRC (ELI); 160–210 HV (CP Gr2–4) | ASTM E18 | GRADE_DATA SSoT |
| 13 | Surface Finish | Precision CNC turned & ground, Ra ≤ 0.8 μm, burr-free, oil-free | Order specification | Published catalogue |
| 14 | Inspection Methods | CMM dimensional; ASTM E112 grain size; ASTM E18 hardness; ASTM E1417 dye penetrant where specified. **UT per ASTM E2375 not applicable to a solid disc blank** | ASTM E112 / E18 / E1417 | Corrected |
| 15 | Traceability Marking | Laser-engraved grade, size and unique heat-lot number on the rim; EN 10204 3.1 MTR | EN 10204 3.1 | Published catalogue |
| 16 | Clinical Applications | Custom implant abutments, crowns, multi-unit bridges, All-on-4/6 implant bars | — | Published catalogue |

**Compatible Milling Systems** 不进 EAV 表,置于 M3 模块正文(已公开夹具几何,含 Zirkonzahn / Amann Girrbach 定制说明)。

---

## 5. AI 生图清单(4 张,MiniMax `image-01`)

### 5.1 执行管线

- **入口**:`scripts/media/generate-media.mjs`(项目内唯一受控入口:预算闸门 / dry-run 默认 / 完成后状态 / 无自动重试 / 调用审计日志)
- **脚本改动**:新增 `--manifest <path>` 参数读取清单;默认仍指向现有 hydrofoil 清单,**旧行为不变**
- **清单文件**:`data/media/jobs/dental-disc.json`
- **批准清单文档**:`docs/2026.11.30/dental-disc-media-brief.md`(提示词 + 验收判据,人工可审)
- **输出目录**:`public/images/products/dental-disc/`
- **记账**:`data/media/media-budget.json` `maxImages` +4;`data/media/approvals.json` 追加 grant(`grantedBy: user (chat approval)`,4 张,dental-disc 批次)
- **执行顺序**:`--dry-run` 核对 → 注入 `MINIMAX_API_KEY` → **后台执行**(不可前台;历史事故:前台进程被终端 teardown 杀掉,5 张白烧)
- **不自动重试**:失败即报告;重写提示词后再跑需人工确认

### 5.2 提示词基线(每张都带,防风格漂移)

```
Studio industrial B2B photograph, medical-grade titanium component,
cool white studio lighting with soft rim light, plain very light grey
seamless background, sharp focus, high detail, photorealistic,
no text, no logo, no watermark, no people, 3:2 aspect ratio
```

### 5.3 四张图

| # | 文件 | 尺寸 | 专有后缀(接基线之后) | 验收判据 |
|---|---|---|---|---|
| 1 | `dental-disc-hero-mill.webp` | 1600×900 | `Five-axis dental CAD/CAM milling centre, a circular titanium disc blank clamped in the chuck, spindle cutting, fine coolant mist, bright titanium swarf in the foreground` | 必须是**圆盘坯**;不得出现孔位 / 螺纹 / 齿形 / 刻字 |
| 2 | `dental-disc-vacuum-anneal.webp` | 1400×900 | `Circular titanium disc blanks resting on a vacuum annealing fixture inside a bright clean industrial furnace chamber, even cool lighting` | 不得出现熔炼浇口 / 钢锭 / 板材形态 |
| 3 | `dental-disc-cmm-lab.webp` | 1400×900 | `Coordinate measuring machine probe inspecting a circular titanium disc blank on a granite inspection table, clean metrology laboratory` | 不得出现刻字 / 显示屏文字 / 人手 |
| 4 | `dental-disc-coolant-swarf.webp` | 1400×900 | `Close-up of a carbide end mill cutting a circular titanium disc blank with a high-pressure coolant jet and curled bright titanium swarf` | 不得出现火星 / 熔化 / 烧焦色 |

### 5.4 AI 图使用红线

1. **AI 图不承担任何数字**(尺寸、公差、Ra、批次号)—— AI 会画错字。数字全部由 SVG + EAV 表承担
2. **AI 图不冒充真实产品照片**(`memory-bank/ai-image-generation.md` §5 规则 1)。alt 与图注须表明为场景/示意
3. **AI 不画结构细节**(孔位、螺纹、齿形)—— 圆盘坯无此类结构,故适用
4. 生成后逐张用 `understand_image` 核对;不合格 → 重写提示词 → 人工确认后再跑
5. AI 产物不进 `public/images/hubs/`(该目录有 webp+png+svg 契约);`image-catalog.json` 的 `status` 不得改为 `real`

---

## 6. 内部链接矩阵

### 6.1 出站(Tier 1,5 条,置于 M8)

| 锚文本 | 目标 |
|---|---|
| All Titanium Mill Products | `/mill-products/` |
| Titanium Bar & Rod Stock | `/mill-products/bars-rods/` |
| Titanium Grade Library | `/materials/` |
| Material Traceability | `/capabilities/traceability/` |
| Request a Quotation | `/rfq/` |

### 6.2 入站 5 处(SOP Step 4,全部到位才算 CLOSED-LOOP)

| # | 来源 | 文件 | 动作 |
|---|---|---|---|
| 1 | 顶部 NAV 下拉 | `src/config/site.ts` → `NAVIGATION` | **已存在**(Phase G-10 已建 Mill Products → Dental Titanium Discs)→ 仅核对,不重复新增 |
| 2 | Footer | 继承 `NAVIGATION` | 自动获得,核对即可 |
| 3 | 父 Hub 交叉链 | `src/pages/mill-products/index.astro` | 核对 productForms 8 项含本产品;必要时加 1 锚点 |
| 4 | 关键词自动内链 | `data/keywords/main-db.json` | 追加 6 条短语 → 影响 117+ markdown |
| 5 | rehype 自动内链 | `astro.config.mjs` → `keywordMap` | 追加 6 条短语 |

### 6.3 关键词短语(6 条,两处保持一致)

```
dental titanium discs for CAD/CAM milling
ASTM F136 titanium milling blanks
dental titanium disc blank
titanium CAD/CAM milling disc
Grade 23 titanium disc blank
dental titanium milling puck
```

> 全部 URL 以 `/` 结尾;所有 href 走既有内链层,不硬编码路径。

---

## 7. 文件改动清单(10 项)

### 7.1 改写(2)

| # | 文件 | 动作 |
|---|---|---|
| 1 | `src/pages/mill-products/dental-titanium-disc.astro` | **整体重写**。18 段 → 9 段(M0–M8);6 表 → 2 表;7 卡网 → 差异化模块;新增内联 SVG(直径对比图 / 厚度阶梯 / 追溯时间轴)+ Do-Don't 卡片 + 编号 FAQ;复用 `SubpageHero` `ImageTextSplit` `TrustBadges` `QualityControl` `Section` `Card` `Button`;**不新增组件、不新增 URL、不手写 JSON-LD** |
| 2 | `src/config/hero.ts` | 更新该页 hero 条目:`h1` / `subtitle` / `badge` / `keyMetrics` / `entityChips` / `backgroundImage`(指向 AI 图 1) |

### 7.2 入站(3)

| # | 文件 | 动作 |
|---|---|---|
| 3 | `astro.config.mjs` | `keywordMap` +6 条 |
| 4 | `data/keywords/main-db.json` | +6 条 |
| 5 | `src/pages/materials/grade-23.astro` | +1 锚点(Ti-6Al-4V ELI → dental disc) |
| 6 | `src/pages/titanium-cnc-machining-services/grade-23-titanium-cnc-machining/` | +1 锚点 |
| 7 | `src/pages/mill-products/index.astro` | 核对 productForms;必要时 +1 锚点 |

### 7.3 新增(3)

| # | 文件 | 动作 |
|---|---|---|
| 8 | `docs/2026.11.30/dental-disc-media-brief.md` | 4 张图的批准清单(提示词 + 验收判据) |
| 9 | `data/media/jobs/dental-disc.json` | 生图清单(4 job) |
| 10 | `public/images/products/dental-disc/*.webp` | 4 张 AI 场景图(sharp q=82) |

### 7.4 记账(2)

| # | 文件 | 动作 |
|---|---|---|
| 11 | `data/media/media-budget.json` | `maxImages` +4 |
| 12 | `data/media/approvals.json` | 追加 grant(4 张,dental-disc 批次) |

### 7.5 脚本改动(1)

| # | 文件 | 动作 |
|---|---|---|
| 13 | `scripts/media/generate-media.mjs` | 新增 `--manifest <path>`;默认仍指 hydrofoil 清单,旧行为不变 |

### 7.6 记忆(1)

| # | 文件 | 动作 |
|---|---|---|
| 14 | `memory-bank/activeContext.md` | 追加 **「brief-first / 目标规格而非 diff」** 规则 + 本次重构记录 |
| 15 | `memory-bank/progress.md` | 追加本次 Phase 完成条目 |

---

## 8. 允许读取的文件白名单(实现阶段)

> 依据 `.clinerules/工作区 Rules.txt` 纪律第 2 条:计划落盘后,读取范围冻结为下列清单。清单外文件需先说明理由并取得确认。

**可读(已读,无需重读)**
`docs/2026.11.30/dental-titanium-disc.txt` · `memory-bank/activeContext.md` · `memory-bank/ai-image-generation.md` · `memory-bank/image-catalog-workflow.md` · `memory-bank/image-catalog-status.md` · `astro.config.mjs` · `src/pages/mill-products/dental-titanium-disc.astro` · `src/config/hero.ts` · `src/data/titanium-grades.ts` · `src/lib/schema.ts` · `src/lib/auto-inline-links.ts` · `src/layouts/BaseLayout.astro` · `src/components/ui/SubpageHero.astro` · `src/components/ui/ImageTextSplit.astro` · `src/components/ui/Section.astro` · `src/components/ui/Card.astro` · `src/components/ui/Button.astro` · `src/components/ui/Image.astro` · `src/components/landing/TrustBadges.astro` · `src/components/landing/QualityControl.astro` · `src/pages/materials/grade-23.astro` · `data/keywords/main-db.json` · `scripts/check-keyword-map.mjs` · `scripts/check-image-catalog.mjs` · `scripts/media/generate-media.mjs` · `data/media/media-budget.json` · `data/media/approvals.json` · `docs/IMAGE_GUIDELINES.md`

**实现阶段需补读(仅限这些)**
`src/components/landing/QualityControl.astro`(props 确认) · `src/components/landing/TrustBadges.astro`(props 确认) · `src/pages/mill-products/index.astro`(productForms 核对) · `src/pages/titanium-cnc-machining-services/grade-23-titanium-cnc-machining/`(锚点位置) · `src/config/site.ts`(NAVIGATION 核对) · `src/pages/image-catalog/index.astro`(仅若需新增 catalog 条目)

**禁止**:全仓库递归扫描、`Get-ChildItem -Recurse` 做发现式枚举、无精确 pattern 的 `search_codebase`。

---

## 9. 验证门禁(G1–G6)

| 门禁 | 命令 | 期望 |
|---|---|---|
| G1 | `node scripts/check-undefined-slugs.mjs` | 0 issues |
| G2 | Task Scheduler 脱离终端执行 `astro build`(不可 `Start-Process` / `&` / `spawn(detached)`) | `[build] Complete!` |
| G3 | 渲染页 grep `@type` | CollectionPage + ItemList + Product + FAQPage + BreadcrumbList;`name`/`text` 空值 0;ld+json 块 = 1(F4 合规);尾斜杠违规 0;`dist/sitemap-*.xml` 已收录 |
| G4 | `node scripts/check-keyword-map.mjs` | 0 broken(keywordMap + main-db 两路) |
| G5 | 人工核对 5 处入站 | NAV / Footer / 父 Hub / main-db / keywordMap 全部到位 |
| G6 | `git status --short` | 无 Cline 创建的 `*.log` / `_*.mjs` / 临时文件残留 |

**附加门禁**

| 门禁 | 内容 |
|---|---|
| G7 | 4 张 AI 图逐张 `understand_image` 视觉验收通过 |
| G8 | 页面渲染后统计:section 数 = 9;table 数 = 2;`<img>` 数 ≥ 8(实拍 2 + AI 4 + SVG 2) |
| G9 | 页面全文不含负向词:航空航天 / 化工换热器 / 船舶 / Grade 5 参数表 / 钛元素发现史 |
| G10 | 页面全文无"ISO 13485 certified"的自我持有表述(必须带 partner / authorised 限定语) |

> G8 / G9 / G10 为本次重构特有的验收项,用于防止"改写后结构回退"。

---

## 10. 执行顺序(严格按序)

1. **S1** 落盘本计划 + `docs/2026.11.30/dental-disc-media-brief.md`(提示词批准清单)
2. **S2** 记账:`media-budget.json` +4、`approvals.json` 加 grant
3. **S3** `scripts/media/generate-media.mjs` 增加 `--manifest`;新增 `data/media/jobs/dental-disc.json`
4. **S4** dry-run 核对 → 后台执行生图 → 4 张产物落盘 → G7 逐张验收
5. **S5** 重写 `src/pages/mill-products/dental-titanium-disc.astro`(M0–M8)
6. **S6** 更新 `src/config/hero.ts`
7. **S7** 入站 5 处:`astro.config.mjs` / `main-db.json` / `materials/grade-23.astro` / `grade-23-titanium-cnc-machining/` / `mill-products/index.astro`
8. **S8** G1 → G2 → G3 → G4 → G5 → G8 → G9 → G10 → G6
9. **S9** 回写 `memory-bank/activeContext.md` + `memory-bank/progress.md`

---

## 11. 假设与限制(显式声明)

1. **AI 图为场景/示意图**,非真实产品照片;alt 与图注必须如实标注。
2. **MOQ 30 pcs / 1–3 days / 70% advance** 为已发布产品目录基线值,与页面级"报价确定"口径并存不矛盾;新页面沿用同一口径。
3. **Ø98 mm 名义** 为统一口径;brief 中的 98.5 mm 不单独作为唯一值出现。
4. **实拍图角标** "BOZE CNC-Ti" 保留,不做任何处理。
5. **本计划不含部署**:Cline 职责止于 commit + push;`npm run deploy:inc` 由用户执行。
6. **本计划不触碰 RFQ 表单**:不新增字段、不改校验、不改提交逻辑。
7. **4 张 AI 图为一次性额度**:执行即消耗,不设重试预算;不合格需人工确认后才可再跑。

---

## 12. 变更记录

| 日期 | 动作 | 主体 |
|---|---|---|
| 2026-11-30 | 计划落盘,待实施授权 | Cline |
