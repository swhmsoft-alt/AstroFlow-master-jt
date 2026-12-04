# AI Image Generation Workflow

> Phase 1 MVP — text-to-image pipeline for the titanium site.

---

## 0. ⚠️ 当前有效通道（2026-12-03 更新，先读这一节）

> 下面 §1–§8 描述的是**旧的** Cloudflare / Zhipu 流程，其中
> `.env.production` 的凭据**已失效**，FLUX.1 Schnell 恒定 512×512。
> **不要再用那套。**

### 0.1 首选：MCP 工具直连

| 项 | 值 |
|---|---|
| MCP Server | `MiniMax Image`（`~/.cline/data/settings/cline_mcp_settings.json`） |
| 包 | `minimax-mcp`（PyPI 标准版，0.0.20） |
| 工具 | `text_to_image`（另有 `image_edit`） |
| 模型 | `MiniMax-H3-Image` / `MiniMax-H3-Image-Highspeed` |
| 底层 | `POST {host}/v1/images/generations` → `data[0].url` |

用法与用户其他项目一致：

```
text_to_image(prompt="…", size="1200x900", n=1, output_directory="…")
```

### 0.2 备选：脚本通道（仅 MCP 不可用 / 需要批处理时）

`scripts/media/generate-media.mjs --provider minimax-h3 --execute`
（配套 `scripts/media/preflight-image.mjs` 为零消耗自检）

### 0.3 🔑 1004 事故根因（2026-12-03，务必记住）

**Cline MCP 配置里的 Key 被存成字面量 `<sk-cp-xxxx>`（带尖括号）。**
请求头因此变成 `Authorization: Bearer <sk-cp-xxxx>`，
MiniMax 一律返回 `base_resp 1004 "login fail"`。

同一把 Key，仅去掉首尾两个尖括号后：

| 端点 | 结果 |
|---|---|
| `/v1/coding_plan/search` | ✅ 正常返回 |
| `/v1/images/generations`（假 model） | ✅ 400 `must be one of MiniMax-H3-Image, MiniMax-H3-Image-Highspeed` |

**教训链：**

1. `1004` **不等于**"该 Key 无生图权限"。第一嫌疑是 **Key 的形态**（尖括号 / 引号 /
   换行 / 截断），其次才是 Key 类型与端点。
2. 我据 1004 错误推断"订阅 Key 无生图权限"，于是**另建了一套自制生图机制**
   （provider 抽象层、免费源兜底、复杂重试逻辑）+ 转投 Pollinations 免费源
   → 图片质量不合格，且把真正的单字符级根因彻底掩盖。
3. **有现成的 MCP 工具就别另写框架。** 多一层抽象 = 多一个会错的地方。

### 0.4 排查 1004 的标准动作（零消耗）

```js
// 1) 只看长度和首尾 3 字符，绝不打印明文
const k = cfg.mcpServers.MiniMax.env.MINIMAX_API_KEY;
console.log(k.length, JSON.stringify(k.slice(0,3)), JSON.stringify(k.slice(-3)));
// 期望：'sk-' 开头、无 '<' '>' 包裹
```

```bash
# 2) 无效 model 探活（鉴权期即失败，不渲染、不烧额度）
POST /v1/images/generations  {"model":"zzz-not-a-real-model"}
# → 400 "must be one of MiniMax-H3-Image, MiniMax-H3-Image-Highspeed"
#   看到这句 = 鉴权 OK、端点 OK、模型名 OK
```

3) 确认无误后，再决定是否发起真正的生图调用。

### 0.5 尺寸规则

- 面积 ∈ **[655,360 , 20,000,000]** px，宽高比 ∈ **[1:3 , 3:1]**
- `size` 与 `aspect_ratio` / `area` **互斥**（同传 400）
- 本站在用：`1200×900` ✅ `1024×1024` ✅ `1600×900` ✅
- 接口**不幂等**，`n>1` 多次计费

---

## 1. Why this exists

`src/content/image-catalog.json` already carries curated `prompt` + `alt` for every
hub image, but only `.svg` placeholders exist on disk — there is no way to turn a
catalog prompt into a real asset today. This pipeline closes that loop: one command,
one prompt, one image on disk, one ledger entry.

Deliberately **not** in scope for Phase 1 (per the approved plan): no standalone MCP
server, no Astro page changes, no edits to `image-catalog.json`, no paid credits.

---

## 2. Architecture

```
npm run generate:ai-images -- --prompt "..." | --catalog-id "<id>"
        |
        v
scripts/generate-ai-images.mjs      CLI · retry · fallback chain · sharp post-process
        |
        +--> src/lib/ai-image-provider.mjs   provider registry + key resolution
        |        +--> Cloudflare Workers AI  (@cf/black-forest-labs/flux-1-schnell)
        |        +--> Zhipu BigModel         (cogview-3-flash)
        |
        +--> public/images/ai/<category>/<file>.{png,webp}
        |
        +--> data/ai-images/manifest.json    ledger (prompt, provider, model, size)
```

### File inventory

| File | Role |
|---|---|
| `src/lib/ai-image-provider.mjs` | Provider registry, key resolution (process.env → .env.production), Zhipu JWT signer. Mirrors `src/lib/ai-provider.mjs`. |
| `scripts/generate-ai-images.mjs` | The CLI. Parses args, resolves the prompt source, calls the provider, post-processes with sharp, writes files and the ledger. |
| `data/ai-images/manifest.json` | Ledger of every generated image. |
| `public/images/ai/` | Default output root. |
| `.env.production` | Secrets (`CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_API_TOKEN`, `ZHIPU_API_KEY`). Gitignored. |

---

## 3. Commands

```bash
# Preview the plan — no API call, no file written
npm run generate:ai-images:dry -- --prompt "a CNC machining scene"

# Generate from an explicit prompt (adhoc → public/images/ai/adhoc/<slug>.{png,webp})
npm run generate:ai-images -- --prompt "Photorealistic titanium workshop"

# Generate from the catalog (prompt + alt + 1200x800 read from the SSOT)
npm run generate:ai-images -- --catalog-id titanium-cnc-machining-services.hub

# Primary + fallback chain
npm run generate:ai-images -- --catalog-id <id> --provider cloudflare --fallback zhipu

# List providers and their credential requirements
node scripts/generate-ai-images.mjs --list-providers
```

Useful flags: `--out-dir` · `--usage scene|product` · `--width` / `--height` ·
`--steps` (CF, default 4) · `--seed` · `--alt` · `--force` · `--dry-run`.

---

## 4. Provider facts (verified against official docs)

| | Cloudflare FLUX.1 Schnell | Zhipu CogView-3-Flash |
|---|---|---|
| Model id | `@cf/black-forest-labs/flux-1-schnell` | `cogview-3-flash` |
| Endpoint | `POST /client/v4/accounts/{id}/ai/run/@cf/.../flux-1-schnell` | `POST https://open.bigmodel.cn/api/paas/v4/images/generations` |
| Input | `prompt`, `steps`, `seed` — **no width/height** | `model`, `prompt`, `size` |
| Output | **512×512 always** | multi-resolution (e.g. 1024×1024, 1344×768, 1152×864) |
| Response | envelope `{ result: { image: "<base64>" }, success, errors }` | `data[0].url` (downloaded) or `data[0].b64_json` |
| Free tier | 10,000 Neurons/day, resets 00:00 UTC, ~43 Neurons/image → **~230 images/day** | free model, account-tier concurrency limit |

---

## 5. Visual-quality red lines

AI cannot reliably reproduce **hole positions, gear forms, thread pitches, or
structural details**. On a titanium site this is a credibility risk, not a cosmetic one.

| Image type | Allowed | Notes |
|---|---|---|
| Machining environment / coolant / swarf / shop atmosphere | ✅ | `--usage scene` |
| Anodizing, passivation, heat-treat, QA/CMM atmosphere | ✅ | `--usage scene` |
| Blog covers, industrial application context | ✅ | `--usage scene` |
| Titanium dental disc / threaded fastener / precision bracket **close-ups** | ⚠️ | `--usage product` only, with explicit review |

Rules:
1. Never present an AI image as a **real product photograph**. The ledger stamps
   `usage` and a `note` on every entry.
2. `--usage product` prints a warning in the plan output.
3. `usage: "product"` entries must be reviewed before they ever sit in a Product slot.
4. AI output does **not** satisfy the `hubs/` contract (webp + png + **svg**).
   AI files therefore live under `public/images/ai/`, and `image-catalog.json`
   `status` is **not** flipped to `real` by this pipeline.

---

## 6. Secrets

Resolution order: `process.env` → `.env.production`. The provider module never
embeds a key, and the script never prints key values.

```bash
# .env.production (gitignored)
CLOUDFLARE_ACCOUNT_ID=
CLOUDFLARE_API_TOKEN=
ZHIPU_API_KEY=
```

---

## 7. Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| `Missing CLOUDFLARE_API_TOKEN` | key not set | fill `.env.production` (see §6) |
| `HTTP 429 — daily free Neuron quota exhausted` | 10,000 Neurons/day used | wait for the 00:00 UTC reset, or use `--fallback zhipu` |
| `[catalog] No entry with id` | wrong id | the error lists every available id |
| Image looks soft | 512×512 upscaled to 1200×800 | expected for CF FLUX.1 Schnell; the ledger records `upscaled: true` |
| `文件已存在，跳过` | output present | pass `--force` to overwrite |

---

## 8. Hard rules

1. Prompt text lives **only** in `src/content/image-catalog.json`. Never copy a
   catalog prompt into the script.
2. Never write AI output into `public/images/hubs/` — that directory has a
   webp+png+svg contract the pipeline cannot honour.
3. Never set a catalog entry's `status` to `real` from an AI-generated file.
4. Never inline an API key in tracked source. `.env.production` only.

| Auth | `Authorization: Bearer <CLOUDFLARE_API_TOKEN>` | `Bearer <key>`; `id.secret` keys are signed as a JWT (HS256, `sign_type=SIGN`) |

**Consequence of the 512×512 ceiling:** CF output is square; the catalog target is
1200×800 (3:2). The script does `fit:'cover'` + `position:'centre'` (crop-then-scale,
no stretching) and records `sourceSize` / `upscaled: true` in the ledger so the
interpolation is never hidden.
