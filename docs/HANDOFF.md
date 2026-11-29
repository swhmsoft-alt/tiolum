# HANDOFF · 当前状态交接

> 唯一事实来源。新会话第一条指令即读本文件 + `.clinerules/10-project.md`。
> 只读"当前状态"区，不回放历史日志。

## 基线速览（免读代码）
- 站点：titolum-site，钛加工业务官网，Astro 7 + Tailwind 4，静态输出 `dist/`。
- 路由 46 页（`/`、`/about`、`/capabilities`、`/case-studies`、`/industries`、`/materials`、`/parts`、`/quality`、`/rfq`、`/thank-you` 等）。
- 业务数据在 `src/lib/*.ts`（12 个模块），页面在 `src/pages/`，组件在 `src/components/`，骨架在 `src/layouts/`。
- 构建：`npm run build` → 成功即终止；部署：`npm run deploy`（Cloudflare Workers）。

## 当前任务
- 状态：空闲 / 待指派
- 目标：（一句话）

## 已改文件坐标表
| 路径 | 行 | 改动 |
|---|---|---|
| `.clinerules/10-project.md` | 全文件 | 新增：项目规约 |
| `.clinerules/20-session.md` | 全文件 | 新增：/newtask 纪律与交接协议 |
| `docs/HANDOFF.md` | 全文件 | 新增：交接状态文件 |
| `docs/ARCHITECTURE.md` | 全文件 | 新增：按需架构文档 |
| `AGENTS.md` | 1-18 | 重写为指针页（原 22 行含 Astro 文档链接） |
| `CLAUDE.md` | 1-3 | 重写为指向 AGENTS.md |
| git | commit `6b91a48` | 已推送到 origin/main |

## 待办
- [ ] （按优先级，最多 5 条）

## 已知风险 / 技术债
- 根目录堆积一次性脚本 `fix*.cjs`、`update-*.cjs`（历史遗留，勿动勿复用）。
- `build.log` / `npm-out.txt` / `build-check.txt` 为历史日志产物，禁止直读。
- `dist/`、`.wrangler/` 为构建产物，不手工编辑。

## 本次变更日志
- 2026-11-29　建立 AI 协作基线：新增 `.clinerules/10-project.md`、`.clinerules/20-session.md`、`docs/HANDOFF.md`、`docs/ARCHITECTURE.md`；重写 `AGENTS.md` 为指针页；删除重复的 `CLAUDE.md`。
