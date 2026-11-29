# ARCHITECTURE · titolum-site

> 按需读取文档。仅在任务确实需要以下细节时打开本文件。

## 页面链路
1. `src/pages/*.astro` 定义路由，页面内引入 `src/layouts/` 下的 Layout 组件。
2. Layout 负责 `<head>`（SEO/OG/meta）与全局样式挂载，页面组件只负责主体内容。
3. 复用 UI 抽到 `src/components/`；纯数据/工具放 `src/lib/`，保持无 UI 依赖。

## 样式
- Tailwind CSS 4，通过 `@tailwindcss/vite` 接入，入口见 `astro.config.mjs` 与 `src/styles/`。
- 页面级样式优先工具类；需复杂选择器或主题变量时才写进 `src/styles/`。

## 数据与内容
- 数据层集中在 `src/lib/`，为 TypeScript 模块（非 Astro content collection）：`brand` `capabilities` `caseStudies` `equipment` `focus` `industries` `materials` `part-products` `parts` `schema` `seo` `workflow`。
- `src/content/` 目录当前为空；如需引入 content collection，须同步新增 `config.ts` 定义 schema。
- 页面数据一律从 `src/lib/` 读取，不在 `.astro` 内硬编码业务文案。

## 构建与部署
- `astro.config.mjs` 配置集成（`@astrojs/sitemap`）、输出与路径。
- `npm run build` → `dist/`；`npm run deploy` 走 `wrangler.jsonc` 部署至 Cloudflare Workers。
- 构建期脚本位于 `scripts/`：`audit-geo.mjs`（GEO/结构审计）、`make-og-image.mjs`（OG 图生成），由 package.json scripts 调用。

## 目录约定
- 组件文件名用 PascalCase（`Hero.astro`）；页面文件用 kebab-case（`about.astro`）。
- 静态资源放 `public/`，走原路径引用，不参与构建哈希。
- 不在项目根目录新增临时脚本；临时产物放 `scratch/`。
