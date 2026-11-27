# Cline 开发任务规范：钛合金水翼机身及硬件多模态落地页 (Astro SSG)

## 1. 任务目标与路由约束
* **目标 URL 路径**：`src/pages/parts/titanium-hydrofoil-fuselage-and-hardware/index.astro`（上线 URL：`https://bozemetal.com`）
* **业务核心**：面向海外水翼品牌商的 Grade 5 钛合金水翼机身与海洋级紧固件（快锁 T 型螺母、桶形螺母、T30 梅花螺丝）**OEM 按图定制**落地页。
* **核心原则**：
  1. **获客（Google SEO & AI GEO）**：所有工程参数、规格、FAQ 输出为纯静态语义化 HTML + JSON-LD 结构化数据。
  2. **工程（图纸定制）**：突出 Ti-6Al-4V 材质认证、五轴流线型铣削、`±0.005mm` 接口公差、防电偶腐蚀及 1 件起订快速打样。
  3. **商业（询盘与复购）**：强化 CAD 图纸上传（NDA 保护）、样品包申请及批量配件补货转化。

---

## 2. 严格禁止事项 (Anti-Patterns & Security Constraints)
1. **严禁编造路径与链接**：严禁虚构或创造未在项目中真实存在的内部 URL、路由或资源路径。
2. **禁止纯文本与普通卡片堆砌**：严禁出现超过 3 行的无配图纯文本块或传统 Card Grid。
3. **禁止重型运行时依赖**：严禁将整页包装为 SPA 或引入超过 30KB 的第三方动画库。

---

## 3. Astro SSG 架构与性能规范
* **静态优先（Zero-JS by Default）**：页面主体布局与 SEO 内容在构建时（SSG）渲染为静态 HTML。
* **局部群岛水合（Astro Islands）**：仅对 `<FoilHotspotExplorer client:visible />` 与 `<FinishVisualizer client:visible />` 使用 `client:visible` 懒加载。
* **媒体资源优化**：图片使用 Astro 原生 `<Picture />` 或 `<Image />` 组件（`avif` / `webp`）；视频使用原生 `<video autoplay muted loop playsinline>`。

---

## 4. 视觉设计系统 (Marine Tech & Aerospace Titanium)
* **色彩规范**：深海暗色区背景 `#0A0F16`，钛银浅色区背景 `#F4F6F9`，海洋动力蓝 `#00A8E8`，高转化行动色 `#FF6B35`。
* **字体与排版**：技术公差与规格参数使用等宽字体（`font-mono`）。

---

## 5. 页面 6 大多模态模块规格
*(完整模块划分包含：沉浸式分屏首屏、水翼实战工况热区解剖器、实景评测时间轴对照、表面处理与紧固件多模态配置器、五轴制造与质控 Bento Grid、以及沉浸式工程询盘与 CAD 上传终端。具体结构详见源文档配置)*

---

## 6. Cline 分步执行指令 (Execution Steps)
按以下顺序逐步执行：
1. **Step 1（项目检查）**：检查 Astro 项目目录结构、Layout、Tailwind 配置及静态资源路径。
2. **Step 2（结构化数据与页面骨架）**：创建目标 `.astro` 文件，写入 SEO Meta、JSON-LD（`Product`、`FAQPage`、`VideoObject`）及静态骨架。
3. **Step 3（多模态交互群岛开发）**：编写两个轻量级交互组件确保零首屏阻塞。
4. **Step 4（媒体占位清单与构建验证）**：运行 `npm run build` 验证构建，并输出媒体资源替换清单。
