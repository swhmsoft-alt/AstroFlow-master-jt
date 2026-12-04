# NEW-TASK — 会话启动工作流 / Session Bootstrap Workflow

> **无条件执行**。这是本工作区唯一的「进入规则集的那道门」。
> 触发时机：**会话的第一条用户消息**（任何内容，包括 `/newtask`、一句话提问、报错粘贴）。
> 目的：把「上下文恢复」从**靠人类记得提醒**变成**结构性强制**。

---

## 0. 为什么存在这个文件

本项目 180 天积累的规则集质量很高，但存在三个结构性缺陷：

1. **规则几乎全是「任务触发式」**（消费 Knowledge Package 时生效 / 生图时生效 / 建页时生效），
   于是当用户的话题不落在任何已知场景时，**整份规则集是静默的** —— AI 就会用通用假设接管任务。
2. **写入侧有纪律、读取侧没有对称约束**：规则写满「记录到 activeContext」，却从没写
   「下一会话必须先读 activeContext」。状态写得进去，没人保证读得回来。
3. **认知性规则没有可执行检查点**：违反时零反馈，只会静默漂移到被人类发现。

本工作流补的正是这三处：**入口（§1）+ 状态真源（§2）+ 可执行门禁（§3）**。

---

## 1. 四步启动（顺序固定，不得跳过）

### Step 1 — 读状态快照（1 个文件）
读 `memory-bank/CURRENT_STATE.md`（≤2KB，唯一状态快照）。
**不要**一上来就读 `activeContext.md` 全文（它有 180 天历史，几十万字符，会淹没上下文预算）。
只有当 `CURRENT_STATE.md` 里标注 `needs:deep` 时，才追加读 `activeContext.md` 顶部 40 行。

### Step 2 — 判定任务所属 system（四选一，不可空缺）

| system | 用途 | 典型路径 |
|---|---|---|
| `three-path` | **Google / AI / B2B 客户决策链三路径系统** —— 页面结构、URL 路由、内链闭环、JSON-LD Schema | `src/pages/`、`src/config/`、`src/lib/`、`src/components/`、`astro.config.mjs`、`data/keywords/`、`data/entities/` |
| `content-quality` | **网页内容质量系统 —— 仅供 blog 正文专用** | `src/content/blog/**` |
| `media` | 媒体生成管线（生图、视频、素材台账） | `scripts/media/`、`data/media/`、`public/images/`、`src/content/image-catalog.json` |
| `infra` | 构建与校验工具链本身 | `scripts/check-*`、`scripts/build-*`、`package.json`、`docs/`、`.clinerules/`、`memory-bank/` |

**归属判定硬规则：**
- **blog 正文 ≠ 页面结构。** `content-quality` 只裁决正文质量（可读性、结构、EEAT 覆盖），
  **绝不可**用于决定 URL、路由、内链、Schema、页面归属。
- **页面级改动一律走 `three-path`**，即使改动对象是某个 blog 的落地页入口。
- 若用户的需求同时跨两个 system → 先向用户确认主 system，并把另一个登记为
  「辅助 system」，不要把两套检查项混在一起执行。

### Step 3 — 输出「会话上下文摘要」给用户
在动任何代码之前，先输出这四行（这是人类唯一需要看的启动回执）：

```
会话上下文摘要
- 当前 Phase : <from CURRENT_STATE.md>
- 当前 system : <three-path | content-quality | media | infra>
- 下一门禁    : <from CURRENT_STATE.md>
- 可动白名单  : <本任务允许触碰的路径>
```

### Step 4 — 写入会话态 + 声明 system
```bash
node scripts/check-session-context.mjs --write --system "<system>" --phase "<phase>" --next-gate "<gate>"
```
此命令会写 `memory-bank/.session-context.json`（gitignored，本地态）。

---

## 2. 状态真源分工

| 文件 | 角色 | 生命周期 |
|---|---|---|
| `memory-bank/CURRENT_STATE.md` | **当前状态唯一快照**（≤2KB）：Phase / system / 下一门禁 / 已知坑 | tracked，每次任务收尾更新 |
| `memory-bank/.session-context.json` | 本次会话的 system 声明与启动时间 | gitignored，机器写 |
| `memory-bank/activeContext.md` | 历史档案（按时间倒序累积） | tracked，只追加 |
| `memory-bank/progress.md` | 已完成任务清单（Completed / Pending） | tracked，只追加 |

**收尾时必须做**（与读取侧对称的写入侧义务）：
1. 更新 `CURRENT_STATE.md` 的 Phase / 下一门禁；
2. 在 `progress.md` 追加一条 Completed 记录；
3. `node scripts/check-session-context.mjs --check --system "<system>"` 自检。

---

## 3. 可执行门禁（认知性规则的兜底）

| 命令 | 作用 | 失败含义 |
|---|---|---|
| `node scripts/check-session-context.mjs --check` | 会话态是否存在、是否过期、system/phase/门禁是否非空 | 没启动就干活 → 先补 Step 1–4 |
| `node scripts/check-system-belonging.mjs --ci` | 本次改动的文件是否全部落在所声明 system 的归属域内 | **跨系统串改**（本次事故的根因） |

两个脚本均可 `--ci` 退出码非 0，可直接接入 CI 或 `npm run build` 前置。

---

## 4. 反面清单（曾经真实犯过的错）

- ❌ 没读状态就凭通用假设接管任务 → 用错 system、选错阶段、重复劳动。
- ❌ 把 `content-quality`（blog 专用）的检查项套到页面结构决策上。
- ❌ 把 `three-path` 的建页 SOP 套到 blog 正文改写上。
- ❌ 因为「一次报错」就断定某个能力不存在（如 1004 ≠ 无生图权限）→ 先查形态，再谈结论。
- ❌ 自造一套已有机制（已有 MCP 工具就直接用；已有脚本就直接跑）。

---

## 5. 与其它规则文件的优先级

| 文件 | 关系 |
|---|---|
| `.clinerules/.clinerules.md` | URL 红线，优先级最高，任何路径操作必须遵守 |
| `.clinerules/工作区 Rules.txt` | 工程纪律（读取预算 / 计划落盘 / 临时文件清理） |
| `.clinerules/Buyer-Search-Intelligence-SOP.md` | `three-path` 系统的建页 SOP（仅在 `three-path` 下生效） |
| `.clinerules/knowledge-package-handling.md` | 仅在显式消费 Knowledge Package 时生效 |
| `.clinerules/media-generation.md` | 仅在 `media` 下生效 |

**本文件与 `.clinerules.md` 的 §0 并列，冲突时以更严格者为准。**
