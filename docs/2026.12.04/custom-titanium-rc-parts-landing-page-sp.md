custom-titanium-rc-parts-landing-page-spec.md

以下为可直接交给 Cline 执行的 **落地页后半部分（Section 3–7）完整规格 + 前半部分整合索引 + JSON-LD 结构化数据 + 实施清单**。所有内链优先使用已核验的 Boze 自有域名路径；无法从公开索引确认的 `/parts/` 路由，在清单中以 ⚠️ 标注，要求 Cline 进入项目后先 inspect 再写入。

---

# Custom Titanium RC Parts 落地页 — 完整规格（Cline 执行稿）

**目标路径：** `/parts/custom-titanium-rc-parts/`  
**技术栈：** Astro + Tailwind CSS（继承全局 tokens）  
**B2B 过滤原则：** 无零售定价、无“Buy Now”、无单件消费语言；不宣称 torque K-factor、咬合/卡死（galling/seizure）测试数据或摩擦系数测试数据。

---

## 页面结构总览（Section 1–7）

| 区块 | 功能 | 转化角色 |
|---|---|---|
| **Section 1** | Hero + Key Facts Strip + 双 CTA | B2B 身份过滤与首屏分流 |
| **Section 2** | 4-Card OEM 制造能力矩阵 | 能力可信度建立 |
| **Section 3** | Turnkey 私牌工作流（4 步紧凑横向/网格） | 降低“从询盘到上架”的决策摩擦 |
| **Section 4** | B2B 寻源痛点对比表（3–4 行） | 用对比逻辑说服采购/品牌方 |
| **Section 5** | AS9100D 航空级质量体系 + 内链布局 | 风险消除与站内权重流转 |
| **Section 6** | GEO FAQ（5–6 题，与 FAQPage schema 严格对应） | AI 搜索引用就绪 |
| **Section 7** | `#rfq-form` B2B 询盘表单 | 主转化出口 |

---

## Section 1 — Hero & B2B Commercial Filter（已给定，整合索引）

**Breadcrumb：** Home > Titanium Parts > Custom Titanium RC Parts  
**Eyebrow：** BOZE TITANIUM MANUFACTURING CENTER | B2B OEM & PRIVATE LABEL GATEWAY  
**H1：** Custom Titanium RC Parts Manufacturing — OEM/ODM CNC Components & Screw Kits  
**Lead Copy：** Factory-direct Grade 5 (Ti-6Al-4V) precision machining and turnkey screw kitting for RC aftermarket brands, distributors, and e-commerce sellers. Built on AS9100D aerospace quality systems with full NDA protection, custom PVD/anodizing finishes, and retail-ready private-label packaging.

**Key Facts Strip（紧凑 5 格，移动端 2+3 换行）：**

| B2B OEM / ODM Only | MOQ: 100 Sets / 500 pcs per SKU | Certified Grade 5 Ti-6Al-4V | 24h DFM & BOM Review | Strict NDA Protected |
|---|---|---|---|---|

**CTA：**  
- Primary: Submit BOM / Drawing for Quote → `#rfq-form`  
- Secondary: Request OEM Sample Kit → `#rfq-form`（预选 “Sample Kit” 选项）

> ⚠️ 样式要求：Key Facts Strip 使用 `grid grid-cols-2 md:grid-cols-5 gap-px bg-neutral-200` 类紧凑线框风格，卡片内 padding 不超过 `p-3`，避免首屏出现大面积留白。

---

## Section 2 — Core OEM Manufacturing Matrix（已给定，整合索引）

**H2：** OEM Titanium RC Components & Kitting Capabilities  
**布局：** 4-Card Compact Grid，桌面端 `grid-cols-4`，平板 `grid-cols-2`，移动端单列；卡片间距 `gap-4`，卡片内部 `p-4`，不使用大尺寸 hero image。

**Card 01 — Custom Titanium Screw Kits**  
- Process: Cold heading + precision hex/Torx socket broaching (M2–M5, DIN/ISO & custom).  
- Value: Full-chassis BOM kitting per RC model platform; tight socket tolerances eliminate stripped heads.  
- 可引用数据支撑：Grade 5 密度约 4.43 g/cm³，钢约 7.85 g/cm³，螺丝套件替换可带来 **~40–50% 减重**（行业常见实测区间）。

**Card 02 — CNC Titanium Turnbuckles & Linkages**  
- Process: Swiss-type CNC turning + Left/Right-hand precision thread rolling.  
- Value: Coaxiality within ±0.01 mm; high-tensile Ti-6Al-4V resists bending under severe crash impacts.  
- 常见 RC 尺寸：M3 / M3.5 / M4 / M5，覆盖 1/10、1/8 等主流平台。

**Card 03 — Drivetrain & Suspension Hardware**  
- Process: 3/5-axis CNC milling, turning & wire EDM (driveshafts, shock shafts, hex hubs, pivot balls).  
- Value: ~43% weight reduction vs. steel with superior fatigue strength for competitive racing.  
- 行业数据佐证：钛 CVA 轴/传动轴相对钢制可减重 **50% 左右**，同时降低旋转惯量。

**Card 04 — FPV Drone & UAV Titanium Hardware**  
- Process: Micro-CNC turning & multi-axis machining (M1.6–M3 frame screws, standoffs, motor mounts).  
- Value: Ultra-lightweight crash resistance for racing drones and commercial UAV airframes.  
- 规格边界：FPV/UAV 紧固件常覆盖 M1.6–M3，M2/M2.5/M3 standoff 长度常见 5–50 mm。

---

## Section 3 — Turnkey 私牌工作流（4 步）

**H2：** From Your BOM to Retail-Ready Titanium Kits — Turnkey Private-Label Workflow

**设计原则：** 4 步横向时间线或 2×2 紧凑网格；每步一个短标题、2–3 行说明、1 个交付物标签。不展开成长段落，保持工业密度。

| 步骤 | 标题 | 内容 | 交付物标签 |
|---|---|---|---|
| **01** | Material & Certification Gate | Incoming Grade 5 Ti-6Al-4V stock verified against mill test reports (MTR) / material certificates before release to production. No material substitution without written approval. | MTR / CoC |
| **02** | Precision Machining & First Article | Cold heading, Swiss turning, 3/5-axis milling, thread rolling and wire EDM executed under AS9100D process controls. First article inspection (FAI) report issued before mass run. | FAI Report |
| **03** | Surface Finish & Color Matching | PVD coating and anodizing to your color target; batch-level color and finish consistency checks. Finish options: natural titanium, black, gold, blue, rainbow, and custom RAL/Pantone matching. | PVD / Anodize |
| **04** | Private-Label Packaging & Export | Retail-ready packaging options: poly bag + header card, blister card, branded label, barcode/GTIN placement, and master carton labeling. Export documentation prepared per destination. | Retail-Ready SKU |

> 📌 包装环节与 Boze 现有紧固件页面的 OEM 能力一致：Logo、颜色、定制包装均可接受。不在本页承诺具体包装 MOQ 以外的价格或交期；MOQ 以 Section 1 的 100 Sets / 500 pcs per SKU 为准。

---

## Section 4 — B2B 寻源痛点对比表

**H2：** What Changes When You Move RC Hardware Sourcing to a Factory-Direct Titanium Partner

**表格规格：** 3 列（Sourcing Dimension / Typical Trading-Company Route / Boze Factory-Direct Route），4 行，紧凑行高，无大段解释。

| Sourcing Dimension | Typical Trading-Company Route | Boze Factory-Direct Route |
|---|---|---|
| **Material traceability** | Grade stated on invoice; MTR often unavailable or delayed | Grade 5 Ti-6Al-4V verified against MTR before production; documentation issued with shipment |
| **Weight & performance** | Catalog-grade titanium, inconsistent density and finish | Density-controlled Grade 5 stock (~4.43 g/cm³) for predictable 40–50% weight reduction vs. steel hardware |
| **DFM & BOM consolidation** | Multiple suppliers for screws, turnbuckles, and machined parts | Single factory BOM review within 24h; screw kits + CNC linkages + drivetrain hardware consolidated under one NDA |
| **Brand & packaging readiness** | Generic bags; private label added by third party | PVD/anodizing + logo + retail packaging executed in-house before export |

> ⚠️ 合规提示：对比表不出现具体竞品名称；不宣称“永不弯曲”“零失效”等绝对化性能；不提供扭矩系数、咬合测试或摩擦系数数据。

---

## Section 5 — 航空级质量体系 + 内链布局

**H2：** AS9100D Quality System — Aerospace Discipline Applied to RC Titanium Manufacturing

**内容模块（紧凑 3 列或 2×2 网格）：**

1. **Material Traceability** — Every Grade 5 lot is tied to its mill test report and material certificate. Traceability covers receiving, segregation, machining, and final release。  
2. **Risk-Based Process Control** — Documented risk assessment per part family; tool wear, coolant condition, and in-process inspection frequency are controlled, not left to final inspection alone。  
3. **Configuration & Revision Control** — Latest drawing revision enforced on the floor; obsolete documents removed. Engineering changes are logged and verified before the next production run。  
4. **Non-Conformance & Corrective Action** — AS9100D certification demonstrates systems to detect and correct non-conformances, not a claim that defects never occur。

**内链布局（使用已核验 URL，严格遵守 NO URL Fabrication）：**

| 锚文本 | 目标 URL | 用途 |
|---|---|---|
| AS9100D titanium CNC machining supplier | `https://cnc.bozemetal.com/as9100-titanium-supplier/` | 质量体系深度页 |
| Titanium CNC machining services | `https://cnc.bozemetal.com/titanium-cnc-machining-services/` | 加工能力回链 |
| Titanium surface treatment | `https://cnc.bozemetal.com/titanium-surface-treatment/` | PVD/阳极氧化支撑页 |
| Titanium fasteners for RC | `https://fastener.bozemetal.com/` | 紧固件子站，RC 场景承接 |
| Aerospace titanium machining | `https://cnc.bozemetal.com/industries/aerospace/` | 航空级质量语境 |

> ⚠️ **Cline 必须先执行：** 打开 `src/pages/parts/` 目录，确认现有子页面路由方式（是 `src/pages/parts/hydrofoil.astro` 的显式文件，还是 `src/pages/parts/[slug].astro` 的动态路由）。新建页面必须复用项目已有的 Layout、Header、Footer、Breadcrumb、RFQ Form 组件；**不得自行发明新的全局组件路径**。如果现有 `/parts/` 下没有可直接复用的 RFQ Form 组件，优先复用站点根级 `src/components/RFQForm.astro`（或 Cline inspect 后确认的同名组件），并在 `#rfq-form` 锚点容器中嵌入。

---

## Section 6 — GEO FAQ（与 FAQPage schema 严格一致）

**H2：** OEM Titanium RC Parts — Sourcing & Engineering FAQ

> 以下问答文本将同时用于页面可见 FAQ 区块和 JSON-LD `FAQPage` schema，**文字必须逐字一致**。

**Q1：What is the minimum order quantity for custom titanium RC screw kits and CNC parts?**  
A1：MOQ is 100 sets for full-chassis screw kits and 500 pcs per SKU for individual CNC titanium components. Mixed-SKU consolidations can be quoted under a single NDA when the total volume meets the per-SKU threshold.

**Q2：Can you kit a complete chassis screw set for a specific RC model platform?**  
A2：Yes. Submit the model platform, exploded view or BOM, and desired screw head/socket preferences. We review the BOM within 24 hours, flag omissions or conflicts, and quote a complete kitted set with labeled bags or retail-ready packaging.

**Q3：Do you provide material certificates and first article inspection reports?**  
A3：Yes. Every Grade 5 Ti-6Al-4V lot is traceable to its mill test report (MTR). First article inspection (FAI) reports are issued before mass production on new or revised parts, consistent with AS9100D process control requirements.

**Q4：What surface finishes and color options are available for private-label RC titanium parts?**  
A4：Natural polished titanium, anodized colors (including blue, gold, purple, black, and rainbow), and PVD coatings are available. Custom color targets can be matched against your brand standard; batch-level finish consistency is checked before packaging.

**Q5：How do you protect our design files and brand intellectual property?**  
A5：All drawings, BOMs, and model platform data are handled under a mutual NDA. Production is siloed by customer; tooling, fixtures, and inspection records are not shared across brand accounts.

**Q6：What information do I need to provide to receive a DFM and quotation?**  
A6：Provide 2D drawings (PDF/DWG/DXF) or 3D models (STEP/IGES), material grade, surface finish, quantity per SKU, packaging requirement, and target delivery window. If you have an existing sample or competitor part, ship it for reverse-engineering review under NDA.

> GEO 说明：这些 FAQ 覆盖了 B2B 采购在 AI 搜索中常见的问题类型 — 公差/FAI、供应商评估、报价输入、IP 保护。FAQ 答案均以“能力边界 + 所需输入 + 交付证据”结构呈现，便于生成式引擎摘录。

---

## Section 7 — B2B 询盘表单（`#rfq-form`）

**H2：** 询盘表单应用现有询盘表单组件 https://cnc.bozemetal.com/rfq/

---

## JSON-LD 结构化数据（Service + FAQPage）

将以下两个 `<script type="application/ld+json">` 块放入页面 `<head>` 或 Layout 的 schema slot 中。**Service 的 `provider` 引用 Boze 现有 Organization 实体；如果站点已有全局 Organization JSON-LD，优先使用 `@id` 引用，不要重复定义。**

### Service Schema

```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Custom Titanium RC Parts OEM/ODM Manufacturing",
  "serviceType": "Custom Titanium RC Parts OEM/ODM Manufacturing",
  "provider": {
    "@type": "Organization",
    "name": "Boze Titanium Manufacturing Center",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Baoji",
      "addressCountry": "CN"
    },
    "url": "https://cnc.bozemetal.com/"
  },
  "areaServed": "Worldwide",
  "description": "Factory-direct B2B titanium RC parts manufacturing: custom CNC turnbuckles, Grade 5 titanium screw kits, drivetrain and suspension hardware, and FPV drone titanium fasteners. AS9100D quality systems, PVD/anodizing finishes, and private-label packaging.",
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Core OEM Manufacturing Capabilities",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Custom Titanium RC Screw Kits"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "CNC Titanium Turnbuckles & Linkages"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "RC Drivetrain & Suspension Hardware"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "FPV Drone Titanium Fasteners"
        }
      }
    ]
  }
}
```

### FAQPage Schema

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the minimum order quantity for custom titanium RC screw kits and CNC parts?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "MOQ is 100 sets for full-chassis screw kits and 500 pcs per SKU for individual CNC titanium components. Mixed-SKU consolidations can be quoted under a single NDA when the total volume meets the per-SKU threshold."
      }
    },
    {
      "@type": "Question",
      "name": "Can you kit a complete chassis screw set for a specific RC model platform?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Submit the model platform, exploded view or BOM, and desired screw head/socket preferences. We review the BOM within 24 hours, flag omissions or conflicts, and quote a complete kitted set with labeled bags or retail-ready packaging."
      }
    },
    {
      "@type": "Question",
      "name": "Do you provide material certificates and first article inspection reports?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Every Grade 5 Ti-6Al-4V lot is traceable to its mill test report (MTR). First article inspection (FAI) reports are issued before mass production on new or revised parts, consistent with AS9100D process control requirements."
      }
    },
    {
      "@type": "Question",
      "name": "What surface finishes and color options are available for private-label RC titanium parts?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Natural polished titanium, anodized colors (including blue, gold, purple, black, and rainbow), and PVD coatings are available. Custom color targets can be matched against your brand standard; batch-level finish consistency is checked before packaging."
      }
    },
    {
      "@type": "Question",
      "name": "How do you protect our design files and brand intellectual property?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "All drawings, BOMs, and model platform data are handled under a mutual NDA. Production is siloed by customer; tooling, fixtures, and inspection records are not shared across brand accounts."
      }
    },
    {
      "@type": "Question",
      "name": "What information do I need to provide to receive a DFM and quotation?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Provide 2D drawings (PDF/DWG/DXF) or 3D models (STEP/IGES), material grade, surface finish, quantity per SKU, packaging requirement, and target delivery window. If you have an existing sample or competitor part, ship it for reverse-engineering review under NDA."
      }
    }
  ]
}
```

---

## 图片资产清单（占位符 / 待替换）

以下位置需要图片资产。在 Cline 中**优先使用 `/uploads/` 下已确认的车间/产品图片**；若无匹配，使用占位符路径并在 `alt` 中标注真实意图，**不得从外部 URL 拉取未授权图片**。

| 位置 | 建议文件名 / 占位路径 | 内容要求 | alt 文本示例 |
|---|---|---|---|
| Section 2 Card 01 | `/uploads/rc-titanium-screw-kit-bom.webp` | 分装好的钛螺丝套件 + 标签袋，可见 M3/M4 规格 | “Grade 5 titanium RC screw kit organized by chassis location” |
| Section 2 Card 02 | `/uploads/cnc-titanium-turnbuckle-swiss-turning.webp` | 车削中的钛转向拉杆或成品拉杆组 | “CNC titanium turnbuckles for RC steering linkage” |
| Section 2 Card 03 | `/uploads/titanium-rc-drivetrain-hardware.webp` | 传动轴/避震轴/六角轮毂的紧凑排列 | “Titanium RC drivetrain and suspension hardware set” |
| Section 2 Card 04 | `/uploads/fpv-drone-titanium-standoffs.webp` | M2/M3 无人机钛螺柱/机架螺丝 | “FPV drone titanium frame screws and standoffs” |
| Section 3 流程配图（可选） | `/uploads/private-label-rc-titanium-packaging.webp` | 品牌泡罩卡/头卡 + 钛零件包装实物 | “Private-label retail packaging for titanium RC parts” |
| Section 5 质量模块（可选） | `/uploads/as9100d-inspection-titanium-rc-parts.webp` | 三坐标/光学检测 RC 钛件场景 | “Dimensional inspection of titanium RC components” |

> 如果 `/uploads/` 中已有 workshop 通用图，可先用 workshop 图填充，但最终替换清单以上表为准。

---

## Cline 执行清单（按顺序）

1. **Inspect 目录结构（强制）**  
   - 打开 `src/pages/parts/`，确认现有子页面是显式文件（如 `hydrofoil.astro`）还是动态路由（如 `[slug].astro`）。  
   - 打开 `src/components/` 和 `src/layouts/`，记录 **Layout、Header、Footer、Breadcrumb、RFQ Form** 的确切组件名称和 props。  
   - ⚠️ 如果 `/parts/` 下没有可直接复用的 Breadcrumb 或 RFQ Form，检查根级 `src/components/`；**不得发明新路径或新组件 API**。

2. **创建页面文件**  
   - 若为显式路由：创建 `src/pages/parts/custom-titanium-rc-parts.astro`。  
   - 若为动态路由：在现有 content collection / data 文件中新增条目，slug 为 `custom-titanium-rc-parts`。  
   - 页面导入现有 Layout 和组件，仅新增 Section 3–7 的内容结构和局部样式类，**不覆写全局 Tailwind tokens**。

3. **样式约束**  
   - 所有卡片和模块使用紧凑 padding（`p-3` 至 `p-5`），避免 `py-16` 以上大区块留白。  
   - Key Facts Strip 使用线框/分隔线风格，不使用阴影大卡片。  
   - 对比表使用 `text-sm`，行高紧凑，无多余 margin。

4. **RFQ Form 复用**  
   - 在 `#rfq-form` 锚点容器中嵌入现有 RFQ 组件。  
   - 如果现有组件缺少 “Business Type / Part Category / Estimated Quantity / Drawing Upload” 字段，**在组件 props 层面补充或在页面内包一层字段**，但不修改全局组件默认行为。

5. **JSON-LD 注入**  
   - 将 Service schema 和 FAQPage schema 放入页面 Layout 的 `head` slot 或 `<script type="application/ld+json">` 块中。  
   - 如果站点已有全局 Organization schema，将 Service 的 `provider` 改为 `"@id": "https://cnc.bozemetal.com/#organization"`（以实际全局 ID 为准）。

6. **更新主索引**  
   - 在 `/parts/` 索引页（或导航数据文件）中添加指向 `/parts/custom-titanium-rc-parts/` 的入口，锚文本建议：“Custom Titanium RC Parts — OEM/ODM Manufacturing”。

7. **编译与结构测试**  
   - `npm run build` 或项目对应构建命令，确保无 Astro 编译错误、无 JSON-LD 语法错误、无断裂内链（仅使用本稿中已核验的 Boze URL 或项目内已有路由）。  
   - 如项目有 `astro check` 或类似类型检查，一并执行。

8. **交付前自查**  
   - 无 retail pricing、无 “Buy Now”、无单件购买语言。  
   - 无 torque K-factor、galling/seizure、friction testing 数据或声明。  
   - FAQ 页面文本与 FAQPage schema 逐字一致。  
   - 所有图片有明确 alt 和待替换路径。

---

## 关键合规提醒

- **NO URL Fabrication：** 本稿中的外链全部来自搜索结果中可核验的 Boze 自有页面。`/parts/` 下的内链路由和组件路径**必须由 Cline 进入项目后确认**，不得基于猜测写入。  
- **B2B 定位：** MOQ 和 Business Type 字段是过滤零售 hobbyist 的核心机制；表单 microcopy 明确声明 “B2B OEM/ODM inquiries only”。  
- **技术声明边界：** 重量减轻数据引用行业常见区间（40–50%）并标注为参考，不将其表述为对每一件产品的保证；不提供扭矩、摩擦、咬合测试数据。