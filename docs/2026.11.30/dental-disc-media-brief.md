# Dental Titanium Disc — AI 场景图批准清单

> **落盘时间**:2026-11-30
> **状态**:提示词已定稿,等待人工批准后一次性生成
> **模型**:MiniMax `image-01`(`https://api.minimaxi.com/v1/image_generation`)
> **唯一入口**:`scripts/media/generate-media.mjs --manifest data/media/jobs/dental-disc.json`
> **输出目录**:`public/images/products/dental-disc/`
> **预算**:本批次 4 张计费图片调用,无重试预算

---

## 1. 批准项

| # | 批准内容 | 状态 |
|---|---|---|
| 1 | 4 张场景图(见 §3) | 待人工批准 |
| 2 | 预算 `media-budget.json` `maxImages` +4(10 → 14) | 待人工批准 |
| 3 | 审批台账 `approvals.json` 追加 grant(4 张) | 待人工批准 |
| 4 | 提示词基线 + 4 条专有后缀(见 §2 / §3) | 待人工批准 |
| 5 | 执行方式:dry-run 核对 → 后台一次性并行提交(不重试) | 待人工批准 |

> **重要**:AI 产物为**场景/示意图**,不是真实产品照片。页面上的 alt 与图注必须如实标注,不得冒充实拍。

---

## 2. 提示词基线(每张都带,防风格漂移)

```
Studio industrial B2B photograph, medical-grade titanium component,
cool white studio lighting with soft rim light, plain very light grey
seamless background, sharp focus, high detail, photorealistic,
no text, no logo, no watermark, no people, 3:2 aspect ratio
```

每张图的最终提示词 = 基线 + 空格 + 该图专有后缀(§3 表格第 4 列原文)。

---

## 3. 四张图

| # | 文件 | 尺寸 | 专有后缀(接基线之后) | 验收判据 |
|---|---|---|---|---|
| 1 | `dental-disc-hero-mill.webp` | 1600×900 | `Five-axis dental CAD/CAM milling centre, a circular titanium disc blank clamped in the chuck, spindle cutting, fine coolant mist, bright titanium swarf in the foreground` | 必须是**圆盘坯**;不得出现孔位 / 螺纹 / 齿形 / 刻字 |
| 2 | `dental-disc-vacuum-anneal.webp` | 1400×900 | `Circular titanium disc blanks resting on a vacuum annealing fixture inside a bright clean industrial furnace chamber, even cool lighting` | 不得出现熔炼浇口 / 钢锭 / 板材形态 |
| 3 | `dental-disc-cmm-lab.webp` | 1400×900 | `Coordinate measuring machine probe inspecting a circular titanium disc blank on a granite inspection table, clean metrology laboratory` | 不得出现刻字 / 显示屏文字 / 人手 |
| 4 | `dental-disc-coolant-swarf.webp` | 1400×900 | `Close-up of a carbide end mill cutting a circular titanium disc blank with a high-pressure coolant jet and curled bright titanium swarf` | 不得出现火星 / 熔化 / 烧焦色 |

---

## 4. 使用红线(生成后同样适用)

1. **AI 图不承担任何数字** —— 尺寸、公差、Ra、批次号一律不画,全部由 SVG + EAV 表承担。
2. **AI 图不冒充真实产品照片** —— alt / 图注须标明"场景示意"。
3. **AI 不画结构细节** —— 孔位、螺纹、齿形等圆盘坯本就没有的结构不生成。
4. **不自动重试** —— 生成后逐张 `understand_image` 验收;不合格需重写提示词 + 人工确认后才可再跑(不设重试预算)。
5. **不进 `public/images/hubs/`** —— 该目录有 webp + png + svg 契约;`image-catalog.json` 的 `status` 不得改为 `real`。
6. **前端实拍图不受影响** —— `titanium-dental-disc-98mm-0*.webp` 四张实拍原图直用,含 "BOZE CNC-Ti" 角标,不得裁切/覆盖/去除。

---

## 5. 验收流程(G7)

| 步 | 动作 | 通过条件 |
|---|---|---|
| 1 | `node scripts/media/generate-media.mjs --manifest data/media/jobs/dental-disc.json`(dry-run) | 打印 4 个 job,零请求发出 |
| 2 | 人工注入 `$env:MINIMAX_API_KEY` | 进程环境变量可读 |
| 3 | 后台执行 `--execute` | 4 个文件落盘 `public/images/products/dental-disc/` |
| 4 | 逐张 `understand_image` | §3 验收判据全部满足 |
| 5 | 核对 `media-budget.json` / `approvals.json` / `calls.log` | 记账与实际调用数一致 |

---

## 6. 变更记录

| 日期 | 动作 | 主体 |
|---|---|---|
| 2026-11-30 | 清单落盘,待批准 | Cline |
