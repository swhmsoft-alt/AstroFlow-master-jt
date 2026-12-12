# Media Generation Rules (计费媒体生成管控)

> **Scope:** 本文件约束**任何**会消耗 MiniMax 订阅额度（H3 Image、Hailuo 视频等）的行为。
> 优先级：与 `.clinerules/.clinerules.md`（URL 红线）同级，冲突时以更严格者为准。
>
> **2026-12-12 重写：** 自建媒体管线（`scripts/media/generate-media.mjs`、`data/media/`、
> `scripts/generate-ai-images.mjs`、`src/lib/ai-image-provider.mjs`）**已全部删除**。
> 唯一通道改为**官方 `mmx` CLI**。

---

## 0. ⚡ 唯一生图通道：官方 `mmx` CLI ⚡

> **本节是本文件最高优先级。任何会话在动手生图之前，必须先读这一节。**

### 0.1 安装与认证

```bash
npm install -g mmx-cli          # 已安装：mmx-cli@1.0.31
mmx auth login --api-key <订阅 Key>
mmx auth status                  # 确认 Method / Source / Key 尾号
mmx quota                        # 查看 TokenPlan 配额面板
```

- CLI 落在 `%APPDATA%\npm\mmx.cmd`（Windows），本机需要把它加进 `PATH` 才能调用。
- 区域由 `mmx` 自动探测（中国区 → `api.minimax.cn`）。可用 `mmx config set --key region --value cn` 固定。
- 订阅 Key 从仓库外读取，**不打印明文、不写入任何被 git 跟踪的文件**：
  `~/.cline/data/settings/cline_mcp_settings.json` → `mcpServers.MiniMax.env.MINIMAX_API_KEY`

### 0.2 生图命令形态（唯一合法形态）

```bash
mmx image generate \
  --model MiniMax-H3-Image \
  --prompt "<提示词>" \
  --size 1200x900 \
  --output-format webp \
  --output-compression 88 \
  --out <绝对路径>.webp \
  --quiet
```

| 参数 | 规则 |
|---|---|
| `--size` 与 `--aspect-ratio` / `--area` | **互斥**，同时传会 400 |
| `--size` 面积 | ∈ [655,360 , 20,000,000] 像素，宽高比 ∈ [1:3 , 3:1] |
| `--n` | 接口**不幂等**，`n>1` 会多次计费；每张单独请求最安全 |
| `--output-format` | 支持 `jpg`（默认）/ `png` / `webp` —— **直接出 WebP，无需二次压缩** |
| `--out` | 单图专用，指定精确文件路径 |

### 0.3 严禁使用 / NEVER USE

| # | 禁止 | 原因 |
|---|---|---|
| **N1** | ❌ 自建生图脚本 / provider 抽象 / 免费源兜底 | 已删干净。官方 CLI 已覆盖全部能力 |
| **N2** | ❌ Cloudflare Workers AI / Zhipu CogView | 凭据已失效；FLUX.1 Schnell 恒定 512×512 |
| **N3** | ❌ 免费源替代（Pollinations 等免密钥通道） | 图片质量不合格，且会**掩盖真实故障** |
| **N4** | ❌ 因 `1004` 就断定「Key 无生图权限」 | 1004 = Key 形态不对（历史上被写成 `<sk-cp-…>` 带尖括号） |
| **N5** | ❌ 直接 `curl` / `fetch` MiniMax 生成接口 | 绕过 CLI 的鉴权、区域、落盘与审计 |
| **N6** | ❌ 前台执行长时间批量生图 | 终端关闭会导致进程被杀，**已计费但未落盘**（本项目踩过，5 张全丢） |

---

## 1. 管控机制（改由 CLI + 人类授权承担）

原三层防护（密钥隔离 / 预算闸门 / dry-run）随自建脚本一起删除，替代如下：

| 层 | 机制 |
|---|---|
| L1 密钥隔离 | `mmx` 自持凭据（`~/.mmx/config.json`，仓库外）；仓库内**零密钥** |
| L2 预算闸门 | `mmx quota` 面板（周窗口 + 5h 窗口）；**每次生成前先看面板** |
| L3 授权 | 生成前必须有人类在本轮明确批准张数与用途；未批准不生成 |

---

## 2. 禁止行为 / Forbidden

| # | 禁止 | 原因 |
|---|---|---|
| F1 | 在 **Plan 模式**下调用任何计费生成接口 | 计划阶段不产出交付物，只消耗额度 |
| F2 | 以「探测参数 / 试一下」为由发起计费调用 | 参数由 `mmx image generate --help` 确定，不靠付费试错 |
| F3 | 自动重试失败的生成任务 | 静默烧额度；失败必须人工确认后再决定 |
| F4 | 未经人类**逐项批准**就生成候选图、备选图、探索图 | 每张候选图都是计费调用 |
| F5 | 一次性生成超出已批准数量的图片 | 例：批准 6 张，实际发 10 个请求 |
| F6 | 把 API Key 写进任何被 git 跟踪的文件 | 密钥泄露 |
| F7 | 前台跑批量生图 | 见 N6 |

---

## 3. 唯一允许的工作流 / The Only Allowed Workflow

```
① 读取批准清单（人类本轮明确给出的张数与用途）
        ↓
② mmx auth status / mmx quota  → 确认已登录且额度够
        ↓
③ 逐张生成（后台执行，Start-Process + 日志）：
   mmx image generate --model MiniMax-H3-Image --prompt "..." \
     --size WxH --output-format webp --out <绝对路径>.webp --quiet
        ↓
④ 用 read_files 逐张验收
        ↓
⑤ 更新页面引用 + alt，删除临时文件
```

**要点：** 第 ③ 步**必须一次性提交所有已批准任务**，不得分批试跑；
耗时任务**必须**用 `Start-Process ... -WindowStyle Hidden` 后台执行并落日志。

---

## 4. 视频生成特殊规则

- 视频模型调用**更贵**，默认不生成。
- 优先用**本地转码**（ffmpeg）替代 API 生成：上采样、压缩、抽帧均不消耗额度。
- 只有在本地手段无法满足验收标准、且人类明确批准时，才允许调用视频接口。

---

## 5. 违规处理

任何违反本文件的行为，视为**未授权的额度消耗**，必须：
1. 立即停止所有生成调用；
2. 如实向人类报告实际消耗与根因。

---

## 6. 相关文件

| 文件 | 作用 |
|---|---|
| `~/.mmx/config.json` | CLI 凭据与区域配置（仓库外） |
| `~/.cline/data/settings/cline_mcp_settings.json` | 订阅 Key 来源（仓库外，gitignored） |
| `scripts/media/build-video.mjs` | 本地 ffmpeg 视频构建（**零额度消耗**，与生成通道无关） |
| `docs/钛水翼媒体资源清单.md` | 批准清单（提示词与验收标准来源） |
