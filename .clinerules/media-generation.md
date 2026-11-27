# Media Generation Rules (计费媒体生成管控)

> **Scope:** 本文件约束**任何**会消耗 MiniMax / 其他计费媒体生成额度（image-01、Hailuo 视频等）的行为。
> 优先级：与 `.clinerules/.clinerules.md`（URL 红线）同级，冲突时以更严格者为准。

---

## 0. 核心原则 / Core Principle

> **额度是有限的企业资源，不是可以随手消耗的调试预算。**
> 每一次计费调用都必须对应一个**已批准的具体交付物**。
> 「先探一下参数」**不是**合法理由。

---

## 1. 三层防护 / Three-Layer Guard

| 层 | 机制 | 位置 | 强制性 |
|---|---|---|---|
| L1 | **密钥隔离** — 生成脚本只从 `process.env.MINIMAX_API_KEY` 读取；`.env.production` 中的 key 由人工在会话中临时注入 | `scripts/media/generate-media.mjs` | 硬性 |
| L2 | **预算闸门** — `data/media/media-budget.json` 记录 `maxImages` / `usedImages`；脚本在**发请求前**扣减并落盘，超限直接退出（exit 2） | `data/media/media-budget.json` | 硬性 |
| L3 | **默认 dry-run** — 不加 `--execute` 只打印计划，不发任何请求 | `scripts/media/generate-media.mjs` | 硬性 |

---

## 2. 禁止行为 / Forbidden

| # | 禁止 | 原因 |
|---|---|---|
| F1 | 在 **Plan 模式**下调用任何计费生成接口 | 计划阶段不产出交付物，只消耗额度 |
| F2 | 以「探测参数 / 试一下 / 看返回什么」为由发起计费调用 | 参数应通过文档或 dry-run 确定，不靠付费试错 |
| F3 | 直接 `curl` / `fetch` MiniMax 生成接口 | 绕过 L2 预算闸门与 L1 密钥隔离 |
| F4 | 自动重试失败的生成任务 | 静默烧额度；失败必须人工确认后再决定 |
| F5 | 未经人类**逐项批准**就生成候选图、备选图、探索图 | 每张候选图都是计费调用 |
| F6 | 自行修改 `data/media/media-budget.json` 的 `maxImages` / `maxVideos` | 提高上限等于自我授权，必须人工改 |
| F7 | 一次性生成超出已批准数量的图片 | 例：批准 6 张，实际发 10 个请求 |
| F8 | 把 `MINIMAX_API_KEY` 写进任何被 git 跟踪的文件 | 密钥泄露 |

---

## 3. 唯一允许的工作流 / The Only Allowed Workflow

```
① 读取批准清单（docs/钛水翼媒体资源清单.md 等）
        ↓
② 确认本轮授权数量（人类明确给出数字，例如「A/B2/C」= 跑 6 张）
        ↓
③ node scripts/media/generate-media.mjs          ← dry-run，零消耗，核对清单
        ↓
④ 人类注入密钥：$env:MINIMAX_API_KEY='...'
        ↓
⑤ node scripts/media/generate-media.mjs --execute ← 一次性并行提交全部任务
        ↓
⑥ 校验产出尺寸/内容，更新预算与调用日志
```

**要点：** 第 ⑤ 步**必须一次性并行提交所有已批准任务**，不得分批试跑。

---

## 4. 额度现状 / Quota Ledger

本项目已发生额度浪费（记录在案，防止重演）：

| 事件 | 消耗 | 原因 |
|---|---|---|
| 参数探测 | 33 次图片 + 3 次视频 | 以试错方式确定尺寸/模型参数 |
| 首次 `--execute` | 5 次图片（0 产出） | 前台执行，终端关闭导致进程被杀死，已计费但未落盘 |
| **正式生成** | 5 次图片 | 5 张交付物全部成功 |

> **教训：** 前台执行长任务是本项目额度事故的**直接技术原因**。
> 任何耗时生成任务**必须**用 `Start-Process ... -WindowStyle Hidden` 后台执行，
> 绝不允许用前台 `node script` 跑生成任务。

---

## 5. 视频生成特殊规则

- 视频模型调用**更贵**，默认 `maxVideos = 0`。
- 优先用**本地转码**（ffmpeg）替代 API 生成：上采样、压缩、抽帧均不消耗额度。
- 只有在本地手段无法满足验收标准、且人类明确批准时，才允许调用视频接口。

---

## 6. 违规处理

任何违反本文件的行为，视为**未授权的额度消耗**，必须：
1. 立即停止所有生成调用；
2. 在 `data/media/media-budget.json` 的 `wastedImages` / `wasteReason` 中如实记录；
3. 向人类报告实际消耗与根因。

---

## 7. 相关文件

| 文件 | 作用 |
|---|---|
| `scripts/media/generate-media.mjs` | 唯一允许的生成入口 |
| `data/media/media-budget.json` | 硬预算闸门 |
| `data/media/completed.json` | 已完成任务（防重复计费） |
| `data/media/calls.log` | 调用审计日志 |
| `docs/钛水翼媒体资源清单.md` | 批准清单（提示词与验收标准来源） |
