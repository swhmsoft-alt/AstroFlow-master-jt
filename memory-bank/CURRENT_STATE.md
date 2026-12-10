# CURRENT STATE — AstroFlow 唯一状态快照

> **会话启动时唯一必须读的状态文件。** 详细历史见 `memory-bank/activeContext.md`（档案）、`memory-bank/progress.md`（任务清单）。
> 本文件每次任务收尾更新；`needs:deep: yes` 时需额外读 `activeContext.md` 顶部 40 行。

- **Last Updated:** 2026-12-10 (F3 全量收尾)
- **needs:deep:** no


---

## 当前 Phase

**F3-DUPLICATE-ID-FIX — ✅ 已完成（全部门禁通过，待 commit + push 授权）**

- **规格来源**：`docs/schema-audit/f3-fix-handoff.md`（只读，逐文件实施规格 + 回归门禁）。
- **执行台账（接手先读这个）**：`memory-bank/f3-execution-progress.md` —— 记录已落盘内容、待实施 Step A–E、以及对 handoff §4 的修正。
- 前序产出：`docs/schema-audit/f3-duplicate-id-assessment.md`（只读评估报告）。
- 实测（`dist/` 2478 页）：同页重复 `@id` **241 页**（`#breadcrumb` 230 / `#service` 10 / `#webpage` 1）；派生 page-local 悬空 **176 条**（`mainEntityOfPage` 裸 URL）。
- 根因 = **Schema 双发**：blk0（`src/lib/schema.ts` → `buildPageGraph()`）与 blk1（页面级组件 / 内联块）对同一实体各发一次、同一 `@id`。内联块是独立 script，不在 blk0 的 `@graph` 内 → 删其一不会自动消除另一个。
- 严重级：**P1（非 P0）** —— 不触发 GSC 报错、不影响排名；代价是实体图谱边断裂 + 跨语言 `@id` 错指。
- **✅ 重要修正（原 §4 清单基本可关闭）**：`ISO 13485` / `AMS 2774` / `AMS 2759` 等标准号空洞 **在工作区已被修复**（`git show HEAD` 有洞、工作区无洞）→ 无需再改文案；仅剩 `dist/` 未重建（线上仍旧）。
- 历史 Phase：**SCHEMA-AUDIT-REMEDIATION（F1/F2/F4/F5/D8–D11 已落地）** · **SCHEMA-ENTITY-AUDIT（只读）** · **SCHEMA-PRODUCT→SERVICE 迁移（G1–G10 全绿）**

## 下一门禁

1. **✅ Step A — 验证已落盘改动**：`npx tsc --noEmit` → 0 error；`npm run build`（Task Scheduler `F3Build`）→ exit 0。
2. **✅ Step B — 10 个内联 Service 页迁移**：全部改为 `BaseLayout` props（`serviceOfferCatalog` / `serviceHasCertification` / `serviceAdditionalProperty` / `mentions`）；parts 两页保留独立 `#faq` / `#article`。
3. **✅ Step C — 作者页** `author/garrett-liu.astro`：删内联 WebPage，改用 `mainEntityId={personId}`，`personId` 斜杠修正，复用 `MANUFACTURING_CENTER_ID`。
4. **✅ Step D — 材料组件 canonical 本地化**：`GradeStructuredData.astro` 由请求路径推导 canonical（12 语言各自分区）；`StandardStructuredData.astro` `mainEntityOfPage` → `${canonicalURL.href}#webpage`。EN / DE / FR 三语言抽样验证 `mainEntityOfPage === #webpage` 全部为 true。
5. **✅ Step E — 门禁全绿**：
   - `check-duplicate-schema-ids` → 重复 `@id` **0** / 裸 URL 悬空 **0**（扫描 2478 页 / 4459 ld+json 块 / 48830 节点）
   - `check-schema-references` → dangling **0**（7943 unique @id）
   - `check-no-product-schema` → 0 个 Product 家族实体
   - `check-undefined-slugs` → 0 issue（15 个 `[...slug].astro`）
   - `check-keyword-map` → keywordMap 561 / main-db 521，broken **0**
   - `check-system-belonging --ci` → 无跨系统串改
   - `check-mill-products-schema` → 9 页通过
   - `tasks/validate_schema` → 全部 PASS；`tasks/audit_product_pages` → 0 残留 Product，460 Service 全 OK
   - `check-session-context --check` → OK
6. **📌 剩余待授权**：commit + push（部署属 Ops 范畴，不在 Cline 职责内）。
7. **📌 上一轮遗留（非本批）**：`/parts/titanium-pem-electrolyzer-parts/` 2 张用户 JPEG 未接入；Cookie 横幅遮挡 hero CTA；全局 4 处内联 style CTA；`/industries/energy/` PEM 模块 EN-only；部署后 PSI mobile 复测。

## 当前 system 判定提示

最近的活跃任务属于 **`three-path`**（页级结构/内链/Schema）。仅当对象是 `src/content/blog/**` 正文才切 `content-quality`；仅当涉及生图/素材台账才切 `media`。

## 已知坑（命中即停，先查再动）

- **写文件一律用 Node `fs.writeFileSync`**；PowerShell `Set-Content -Encoding UTF8` 会写 BOM 并损坏中文。本文件行尾混合（部分 CRLF），用 editor 精确匹配会失败 → 改用「写 `.tmp` 新文件 + Node 覆盖」。
- **大文件勿按行号累加插入** → 用 Node 分片写入 + 拼接。
- **长构建走 `npm run build:detached`**（Task Scheduler）；`Start-Process` 会被终端进程树 teardown 杀掉。
- **路径盘符大小写**：必须用 `npm run build`（`scripts/astro-build.mjs` 归一化根目录），否则全站 CSS 静默丢失。
- **新 URL 必须先授权**（`.clinerules.md` 红线）；所有 URL 以 `/` 结尾。
- **判断「页面显示什么」必须读 `dist/**/index.html`**，不得从源 JSON 字段反推。
- **一次报错 ≠ 一个结论**（如 1004 是 Key 形态问题）→ 先查形态。
- **rehype 自动内链每文本节点只加 1 条且最长优先** → 新关键词必须**各自独占段落**。`linkify()`（main-db→.astro）大小写敏感。
- **schema.org `Brand` 无 `parentBrand`** → 品牌层级走 `Organization.brand` + 业务 KG。
- **跨命名空间（`www.bozemetal.com` vs `cnc.bozemetal.com`）连接实体只能靠 `@id` 指针**，不要内联复制实体。

## 会话自检（动代码前跑）

```bash
node scripts/check-session-context.mjs --check
node scripts/check-system-belonging.mjs --ci
```
