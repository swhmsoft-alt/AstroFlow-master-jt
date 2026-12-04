# Media Generation Rules (计费媒体生成管控)

> **Scope:** 本文件约束**任何**会消耗 MiniMax 订阅额度（H3 Image、Hailuo 视频等）的行为。
> 优先级：与 `.clinerules/.clinerules.md`（URL 红线）同级，冲突时以更严格者为准。

---

## 0. ⚡ 唯一生图通道 / THE ONLY IMAGE CHANNEL ⚡

> **本节是本文件最高优先级。任何会话在动手生图之前，必须先读这一节。**

### 0.1 首选：直接用 MCP 工具（就像其他项目一样）

**不要自造生图机制。** 本机已配置标准 `minimax-mcp`，生图就是一次工具调用：

| 项 | 值 |
|---|---|
| **MCP Server** | `MiniMax Image`（Cline 配置 `~/.cline/data/settings/cline_mcp_settings.json`） |
| **包** | `minimax-mcp`（PyPI，标准版，含 `text_to_image` / `image_edit`） |
| **工具** | `text_to_image` |
| **默认模型** | `MiniMax-H3-Image`（高速版 `MiniMax-H3-Image-Highspeed`） |
| **关键参数** | `prompt`、`size="WxH"`、`aspect_ratio`、`area`、`n`、`output_directory` |
| **底层端点** | `POST {host}/v1/images/generations`，返回 `data[0].url` |

用法示例（与用户在其他项目中一致）：

```
text_to_image(
  prompt = "<提示词>",
  size   = "1200x900",
  n      = 1,
  output_directory = "public/images/..."
)
```

> ⚠️ `size` 与 `aspect_ratio`/`area` **互斥**，同时传会 400。传 `size` 时不要再传 `aspect_ratio`。
> ⚠️ 新增 MCP 工具需重启 Cline 才可见。若当前会话看不到 `text_to_image`，
> 说明 MCP 还没加载，此时才用 §0.2 的脚本通道。

### 0.2 备选：批量脚本通道（仅当 MCP 不可用或需要批处理）

| 项 | 值 |
|---|---|
| **Endpoint** | `POST https://api.minimax.cn/v1/images/generations` |
| **Model** | `MiniMax-H3-Image` |
| **Auth** | `Authorization: Bearer <订阅 Key>`（**无** GroupId 参数） |
| **Body** | `{ "model", "prompt", "size": "<W>x<H>", "n": 1, "response_format": "url" }` |
| **入口脚本** | `scripts/media/generate-media.mjs --provider minimax-h3 --execute` |

### 0.3 ⚠️ 1004 的真正原因：Key 被尖括号包住（2026-12-03 实测）

**这是本项目踩过的最大一个坑，也是"其他项目很简单、这里却很复杂"的根源。**

Cline MCP 配置里的 Key 曾经被存成字面量 `<sk-cp-xxxx>`（**带尖括号**）。
于是发出去的请求头是 `Authorization: Bearer <sk-cp-xxxx>`，
MiniMax 一律返回：

```
base_resp.status_code = 1004
"login fail: Please carry the API secret key in the 'Authorization' field"
```

实测对照（同一 Key，仅差两个尖括号）：

| Key 形态 | 端点 | 结果 |
|---|---|---|
| `<sk-cp-…>` 带尖括号 | 任何端点 | `1004 login fail` |
| `sk-cp-…` 无尖括号 | `/v1/coding_plan/search` | ✅ 正常返回 |
| `sk-cp-…` 无尖括号 | `/v1/images/generations` | ✅ 鉴权通过（400 unknown model = 已进渲染器） |

**教训：1004 = Key 形态不对 或 Key 类型不对，绝不等于"这个 Key 没有生图权限"。**
本次事故中，我据此错误推断"订阅 Key 无生图权限"，于是另建了一套自制机制 + 转投
Pollinations 免费源 → 图片质量不合格，且掩盖了真正的单字符级根因。

**排查顺序（下次遇到 1004 先做这个，别再猜）：**

1. 打印 Key 的首尾字符（**不要打印明文**，只看长度和首尾 3 字符）：
   ```js
   const k = cfg.mcpServers.MiniMax.env.MINIMAX_API_KEY;
   console.log(k.length, JSON.stringify(k.slice(0,3)), JSON.stringify(k.slice(-3)));
   ```
2. 去掉首尾 `<` `>` 后重试。
3. 用**无效 model** 探活（零消耗，鉴权期就失败，不会渲染）：
   ```
   POST /v1/images/generations  {"model":"zzz-not-a-real-model"}
   → 400 "must be one of MiniMax-H3-Image, MiniMax-H3-Image-Highspeed"
   ```
   看到这句 = 鉴权已通过、端点正确、模型名正确。**只有这一步通过，才谈得上下游额度。**

### 0.4 严禁使用 / NEVER USE

| # | 禁止 | 原因（均为已实测事实） |
|---|---|---|
| **N1** | ❌ 因 1004 就断定"Key 无生图权限" | 见 §0.3。1004 的第一嫌疑是 Key 形态，不是权限 |
| **N2** | ❌ 免费源替代（Pollinations / FLUX 等免密钥通道） | 图片质量不合格，且会**掩盖真实故障**。已于 2026-12-03 删除该 provider |
| **N3** | ❌ Cloudflare Workers AI / Zhipu CogView | `.env.production` 中凭据已失效；FLUX.1 Schnell 恒定 512×512 |
| **N4** | ❌ 先用小请求"探一下参数"再正式生成 | 参数由官方文档确定（见 §0.5），探针＝烧额度 |
| **N5** | ❌ 自造一套生图框架（provider 抽象 / 免费源兜底 / 复杂重试） | 本项目已有 MCP 工具直连。先用现成的，别加戏 |

### 0.5 尺寸规则（`size` 参数）

- 面积须 ∈ **[655,360 , 20,000,000]** 像素
- 宽高比须 ∈ **[1:3 , 3:1]**
- 也可用 `aspect_ratio`(`X:Y`) + `area`(`1K`/`2K`/`4K`) 组合；**两者不可同时传**（会 400）
- `size` 与 `aspect_ratio` **同时传会 400**
- 本站常用尺寸合规性：`1200×900` ✅ `1024×1024` ✅ `1600×900` ✅
- 接口**不幂等**，`n>1` 会多次计费；每张单独请求最安全

### 0.6 Key 读取顺序（不写盘、不入 git）

```
1. process.env.MINIMAX_API_KEY
2. ~/.cline/data/settings/cline_mcp_settings.json
   → mcpServers.MiniMax.env.MINIMAX_API_KEY
```
> 该文件在**仓库之外**且已被 gitignore。**严禁**把 Key 写入任何被 git 跟踪的文件。

### 0.7 额度消耗说明

- MCP `text_to_image` 与脚本通道**共用同一把订阅 Key、同一份额度**
- 图片仅受**周窗口**限制，不受 5h 窗口限制
- MCP 走 `resource_mode=url` 时返回图片 URL（24h 有效），不落地文件

### 0.8 核心原则 / Core Principle

> **额度是有限的企业资源，不是可以随手消耗的调试预算。**
> 每一次计费调用都必须对应一个**已批准的具体交付物**。
> 「先探一下参数」**不是**合法理由。
> 「先试试别的免费源」**同样不是**合法理由。
> **能用现成 MCP 工具解决的，不要写脚本。**

---

## 1. 三层防护 / Three-Layer Guard

| 层 | 机制 | 位置 | 强制性 |
|---|---|---|---|
| L1 | **密钥隔离** — 生成脚本只从 `process.env.MINIMAX_API_KEY` 读取；无环境变量时回退读取仓库外的 `~/.cline/data/settings/cline_mcp_settings.json`（订阅 Key）。**绝不写入被 git 跟踪的文件** | `scripts/media/generate-media.mjs` | 硬性 |
| L2 | **预算闸门** — `data/media/media-budget.json` 记录 `maxImages` / `usedImages`；脚本在**发请求前**扣减并落盘，超限直接退出（exit 2） | `data/media/media-budget.json` | 硬性 |
| L3 | **默认 dry-run** — 不加 `--execute` 只打印计划，不发任何请求 | `scripts/media/generate-media.mjs` | 硬性 |

---

## 2. 禁止行为 / Forbidden

| # | 禁止 | 原因 |
|---|---|---|
| F1 | 在 **Plan 模式**下调用任何计费生成接口 | 计划阶段不产出交付物，只消耗额度 |
| F2 | 以「探测参数 / 试一下 / 看返回什么」为由发起计费调用 | 参数应通过文档或 dry-run 确定，不靠付费试错 |
| F3 | 直接 `curl` / `fetch` MiniMax 生成接口 | 绕过 L2 预算闸门与 L1 密钥隔离（自检脚本 `preflight-image.mjs` 的鉴权 ping 除外，它不发生图请求） |
| F4 | 自动重试失败的生成任务 | 静默烧额度；失败必须人工确认后再决定 |
| F5 | 未经人类**逐项批准**就生成候选图、备选图、探索图 | 每张候选图都是计费调用 |
| F6 | 自行修改 `data/media/media-budget.json` 的 `maxImages` / `maxVideos` | 提高上限等于自我授权，必须人工改 |
| F7 | 一次性生成超出已批准数量的图片 | 例：批准 6 张，实际发 10 个请求 |
| F8 | 把 `MINIMAX_API_KEY` 写进任何被 git 跟踪的文件 | 密钥泄露 |
| F9 | 改用 §0.2 列出的任何禁用通道 | 见该节 N1–N5，各条均已实测 |

---

## 3. 唯一允许的工作流 / The Only Allowed Workflow

```
① 读取批准清单（docs/钛水翼媒体资源清单.md 等）
        ↓
② 确认本轮授权数量（人类明确给出数字，例如「A/B2/C」= 跑 6 张）
        ↓
③ 生图 —— 首选 MCP 工具直连（§0.1）：
   text_to_image(prompt, size, n=1, output_directory)
   MCP 不可用时才走脚本通道（§0.2）：
   node scripts/media/preflight-image.mjs --manifest <清单>   ← 零消耗自检
   node scripts/media/generate-media.mjs --manifest <清单>    ← dry-run
   Start-Process node ... generate-media.mjs --provider minimax-h3 --execute
        ↓
④ 校验产出尺寸/内容，更新预算与调用日志
```

**要点：** 脚本通道的第 ④ 步**必须一次性并行提交所有已批准任务**，不得分批试跑。
**首选永远是 §0.1 的 MCP 工具直连** —— 不为简单的事另造机制。

---

## 4. 额度现状 / Quota Ledger

本项目已发生额度浪费（记录在案，防止重演）：

| 事件 | 消耗 | 原因 |
|---|---|---|
| 参数探测 | 33 次图片 + 3 次视频 | 以试错方式确定尺寸/模型参数 |
| 首次 `--execute` | 5 次图片（0 产出） | 前台执行，终端关闭导致进程被杀死，已计费但未落盘 |
| **正式生成** | 5 张图片 | 5 张交付物全部成功 |
| mill-products 走错通道 | 0 张（免费源） | 见下方教训 2 |

> **教训 1：** 前台执行长任务是本项目额度事故的**直接技术原因**。
> 任何耗时生成任务**必须**用 `Start-Process ... -WindowStyle Hidden` 后台执行。
>
> **教训 2（2026-12-03，最贵的一条）：** 「1004」被误读为「该 Key 无生图权限」，
> 导致自建一套生图机制 + 转投 Pollinations 免费源 → 图片质量不合格，
> 且掩盖了真正的根因：**Key 在配置里被尖括号包住**（§0.3）。
> **一次 1004 不等于任何权限结论。先查 Key 的形态，再谈通道。**
>
> **教训 3：** 有现成的 MCP 工具（`text_to_image`）就别另写框架。
> 多一层抽象 = 多一个会错的地方，也多一份要维护的复杂度。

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
| `~/.cline/data/settings/cline_mcp_settings.json` | **主通道**：MCP server `MiniMax Image`（`minimax-mcp` → `text_to_image`）+ `MiniMax`（coding-plan → `web_search`） |
| `scripts/media/generate-media.mjs` | 备选批量入口（provider `minimax-h3`） |
| `scripts/media/preflight-image.mjs` | **零消耗**通道自检（鉴权 + 尺寸合法性 + manifest 校验） |
| `data/media/media-budget.json` | 硬预算闸门 |
| `data/media/approvals.json` | 人类授权台账（tracked，未授权即拒跑） |
| `data/media/completed.json` | 已完成任务（防重复计费） |
| `data/media/calls.log` | 调用审计日志 |
| `docs/钛水翼媒体资源清单.md` | 批准清单（提示词与验收标准来源） |
