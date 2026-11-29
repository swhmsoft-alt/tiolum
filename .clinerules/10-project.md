# 10 · 项目规约（titolum-site）

## 技术栈
- Astro 7 + Tailwind CSS 4（Vite 插件方式），纯静态站点，无框架组件。
- Node >= 22.12.0，ESM（`"type": "module"`）。

## 目录职责
| 路径 | 职责 |
|---|---|
| `src/pages/` | 路由页与动态路由（`[slug].astro` 等） |
| `src/components/` | 可复用 UI 组件 |
| `src/layouts/` | 页面骨架（Layout / Base 等） |
| `src/content/` | 内容集合目录（当前为空） |
| `src/lib/` | 数据层：业务数据与 schema（`brand.ts` `capabilities.ts` `caseStudies.ts` `equipment.ts` `focus.ts` `industries.ts` `materials.ts` `part-products.ts` `parts.ts` `schema.ts` `seo.ts` `workflow.ts`） |
| `src/styles/` | 全局样式与 Tailwind 入口 |
| `public/` | 静态资源，直接透传，不参与构建哈希 |
| `scripts/` | 构建期脚本：`audit-geo.mjs`（GEO 审计）、`make-og-image.mjs`（OG 图生成） |

## 命令
- 开发：`npm run dev`（后台模式 `astro dev --background`；`astro dev stop` / `astro dev status` / `astro dev logs` 管理）
- 构建：`npm run build` ← **唯一验收命令**
- 部署：`npm run deploy`（wrangler，`wrangler.jsonc` 为 Workers 配置）

## 构建链路
`astro.config.mjs`（含 `@astrojs/sitemap`）→ `npm run build` → `dist/` → `wrangler.jsonc` 部署至 Cloudflare Workers。

## 硬性约定
- 验收：`npm run build` 成功即视为完成，立即停止工具调用，不做二次验证。
- 根目录 `fix*.cjs` / `update-*.cjs` 为**一次性历史脚本**，禁止复用、禁止修改、禁止新增同类脚本。
- 新增功能优先写在 `src/` 内，不在根目录堆放临时脚本。
- 样式走 Tailwind 工具类；需自定义时才动 `src/styles/`。
