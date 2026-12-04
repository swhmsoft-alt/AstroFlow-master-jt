# CURRENT STATE — AstroFlow 唯一状态快照

> **读取成本 ≤2KB。这是会话启动时唯一必须读的状态文件。**
> 详细历史：`memory-bank/activeContext.md`（档案）、`memory-bank/progress.md`（任务清单）。
> 本文件由每次任务收尾更新；`needs:deep` 标记表示需额外读 `activeContext.md` 顶部 40 行。

- **Last Updated:** 2026-12-04
- **needs:deep:** no

---

## 当前 Phase

**SESSION-BOOTSTRAP（会话启动结构性强制）已完成，等待用户验收。**

- 新增：会话启动入口（`.clinerules/.clinerules.md` §-1 + `.clinerules/workflows/newtask.md`）、状态真源（本文件）、两道可执行门禁（`check-session-context` / `check-system-belonging`）+ 路径归属表（`data/systems/scope-map.json`）。
- 纯规则层/工具链改动，**无站点代码变更，构建不受影响**。

**上一 Phase（已完成）：RC-PARTS**
- `/parts/custom-titanium-rc-parts/` 已上线：7 条 FAQ，SEO meta（Title 66 / Description 158），6 张真实实拍图替换完成（`/images/rc-parts/`），借来资源残留引用 0。
- 构建 **2389 页 / Complete! / exit 0**；门禁 G1–G8 全通过。**未部署** —— 部署属 Ops（`npm run deploy:inc`），不在 Cline 工作流内。

## 下一门禁

1. 用户确认后由用户执行 `npm run deploy:inc`（Cline 不碰 FTP 凭据）。
2. 部署后 PSI mobile 复测：P ≥ 85 / LCP ≤ 2500ms / CLS ≤ 0.1。
3. `memory-bank/progress.md` 「Pending」剩余项：`AXIS-NORM-2026-11-28` 口径规范化收尾（89 M 待提交）、`git push` 状态确认。

## 当前 system 判定提示

最近的活跃任务属于 **`three-path`**（页级结构 / 内链 / Schema）。
仅当任务对象是 `src/content/blog/**` 正文时，才切到 `content-quality`。
仅当任务涉及生图/素材台账时，才切到 `media`。

## 已知坑（命中即停，先查再动）

- **写文件一律用 Node `fs.writeFileSync`**；PowerShell `Set-Content -Encoding UTF8` 会写 BOM 并损坏中文。
- **大文件勿按行号累加插入** → 用 Node 分片写入 + 拼接。
- **长构建走 `npm run build:detached`**（Task Scheduler）；`Start-Process` 会被终端进程树 teardown 杀掉。
- **路径盘符大小写**：必须用 `npm run build`（`scripts/astro-build.mjs` 归一化根目录），否则全站 CSS 静默丢失。
- **新 URL 必须先授权**（`.clinerules.md` 红线）；所有 URL 以 `/` 结尾。
- **判断「页面显示什么」必须读构建产物 `dist/**/index.html`**，不得从源 JSON 字段反推。
- **一次报错 ≠ 一个结论**（如 1004 是 Key 形态问题，不是权限问题）→ 先查形态。

## 会话自检（动代码前跑）

```bash
node scripts/check-session-context.mjs --check
node scripts/check-system-belonging.mjs --ci
```
