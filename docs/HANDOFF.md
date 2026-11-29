# HANDOFF · 当前状态交接

> 唯一事实来源。新会话第一条指令即读本文件 + `.clinerules/10-project.md`。
> 只读"当前状态"区，不回放历史日志。

## 基线速览（免读代码）
- 站点：titolum-site，钛加工业务官网，Astro 7 + Tailwind 4，静态输出 `dist/`。
- 路由 46 页（`/`、`/about`、`/capabilities`、`/case-studies`、`/industries`、`/materials`、`/parts`、`/quality`、`/rfq`、`/thank-you` 等）。
- 业务数据在 `src/lib/*.ts`（12 个模块），页面在 `src/pages/`，组件在 `src/components/`，骨架在 `src/layouts/`。
- 构建：`npm run build` → 成功即终止；部署：`npm run deploy`（Cloudflare Workers）。

## 当前任务
- 状态：批次 1/2/3/4 **全部完成**（实体优先 + 信任证据链 + 主题集群 + 互补 H1 + 影像资产 + 审计增强）
- 验收：`npm run build` 成功；`npm run audit:geo` → checked=44 hardFail=0，六维满分，issues 全空

## 已改文件坐标表
| 路径 | 行 | 改动 |
|---|---|---|
| `src/lib/entities.ts` | 1-211 | **新增**：`ENTITY_FACTS`（6 字段实体识别卡）、`ENTITY_ROLE`（控制/不控制）、`EVIDENCE_CHAIN`（8 环：主张→证据→交付时机→核验方式）、`TOPIC_CLUSTERS`（5 簇问题域）；数值全部引用 `CAPABILITIES`，无编造实体/证书/地址 |
| `src/components/TopicCluster.astro` | 1-62 | **新增**：通用集群导航组件，数据来自 `TOPIC_CLUSTERS`，支持 `heading`/`intro`/`ids` 参数 |
| `src/pages/about.astro` | 1-165 | **重写**：实体识别卡 → 我们控制/不控制 → 证据链表 → 主题集群 → CTA；H1 改为价值主张句，title 保持关键词型；补 `/quality/` 链接（审计 ④ 修复） |
| `src/lib/schema.ts` | 17-87 | `organizationSchema()` 增补 `slogan`（取 `BRAND.tagline`）、`knowsLanguage`、`hasOfferCatalog`（3 项 Offer 指向服务页，无价格/库存） |
| `public/llms.txt` | 1-92 | 重构为「实体陈述 + Entity 块 + Evidence Chain 块 + Topic Clusters 五簇」；删除原 Materials/Industries 平铺段（已并入集群） |

### 批次 2（互补 H1）
| 路径 | 行 | 改动 |
|---|---|---|
| `src/pages/index.astro` | 186-188 | H1 改为「Titanium parts machined to your drawing — and the machining scope behind them」；title 保持 `Titanium CNC Machining and Custom Parts` |
| `src/pages/titanium-cnc-machining-services/index.astro` | 117-119 | H1 改为「Grade 5 titanium parts cut to drawing, with the scope confirmed before quotation」 |
| `src/pages/capabilities.astro` | 40-42 | H1 改为「What we machine in titanium, what we decline, and how we confirm fit before quoting」 |
| `src/pages/quality.astro` | 49-51 | H1 改为「Every titanium claim here is tied to a document that ships with the order」 |
| `src/pages/how-it-works.astro` | 39-41 | H1 改为「From your drawing to a delivered titanium part, one documented step at a time」 |
| `src/pages/case-studies/index.astro` | 40-42 | H1 改为「Anonymised examples of how titanium parts were specified, machined and checked」 |
| `src/pages/industries/index.astro` | 53-55 | H1 改为「The failure mode in your service environment decides the titanium grade and geometry」 |
| `src/pages/materials/index.astro` | 59-61 | H1 改为「Four titanium grades, compared by how they behave in service and on the machine」 |
| `src/pages/parts/index.astro` | 79-81 | H1 改为「Five titanium part families, each machined to your drawing rather than pulled from stock」 |
| `src/pages/rfq.astro` | 46-48 | H1 改为「Send a drawing and get a manufacturability decision, not an auto-generated price」 |
| `src/pages/contact.astro` | 64-66 | H1 由「Contact {BRAND.name}」改为「Send the drawing — a titanium engineer replies, not a form」 |
| `src/pages/materials/[grade].astro` | 83-85 | H1 改为 `{grade.name} titanium: what it buys you in service, and what it asks of the machine`（"costs" 触发 forbiddenSoft，已改词） |
| `src/pages/industries/[industry].astro` | 88-90 | H1 改为 `{industry.name}: titanium parts chosen for the failure mode you actually have` |
| `src/pages/case-studies/[slug].astro` | 117-119 | H1 改为 `{title} — how the part was specified, machined and verified` |
| `src/pages/parts/[family]/index.astro` | 106-108 | H1 改为 `{family.title} machined to your drawing, not pulled from stock` |
| `src/pages/parts/[family]/[product].astro` | 113-115 | H1 改为 `{product.nameEn} — machined to your drawing, tolerance confirmed before production` |

### 批次 3（影像资产）
| 路径 | 行 | 改动 |
|---|---|---|
| `docs/影像资产清单.md` | 1-全 | **新增**：现有 4 张 AI 生成图清单（alt 文案/用途/来源）+ 待补真实素材规格（P1–P8 照片、V1–V2 视频、字幕）+ 落地检查项 + 授权凭证四字段要求 |
| `scripts/generate-media.mjs` | 1-全 | **新增**：MiniMax `image-01` 生成 4 张技术渲染示意图到 `public/img/`（需 `MINIMAX_API_KEY`） |
| `public/img/machining-scope.jpg` | — | **新增** 84.8 KB AI 生成示意（/capabilities/） |
| `public/img/inspection-report.jpg` | — | **新增** 168 KB AI 生成示意（/quality/） |
| `public/img/material-grades.jpg` | — | **新增** 82 KB AI 生成示意（/materials/） |
| `public/img/process-loop.jpg` | — | **新增** 141 KB AI 生成示意（/how-it-works/） |
| `src/components/IllustrativeImage.astro` | 1-63 | **新增**：影像位组件，强制渲染 `Illustrative rendering` 徽标 + 图注，真实素材到位后置 `illustrative={false}` 移除标注 |
| `src/components/PartSchematic.astro` | 164 | **删除**末尾残留片段 `</g>` `)}`（git HEAD 已有）；前 6 处 `</g> )}` 为正常 SVG 闭合，勿动 |
| `docs/HANDOFF.md` | 全文件 | 本文件更新 |

### 批次 4（审计增强 + FAQ/结论前置）
| 路径 | 行 | 改动 |
|---|---|---|
| `scripts/audit-geo.mjs` | 132-190 | **新增** `ENTITY_CONFLICTS`（自称工厂/制造商/in-house/自有设备/未验证认证/他牌实体名）、`EVIDENCE_ELEMENTS`（证据文件·交付时机·核验方式）、`EVIDENCE_CRITICAL_PAGES`（about/capabilities/quality/how-it-works/services）、`checkEntityConsistency()`、`checkEvidenceChain()` |
| `scripts/audit-geo.mjs` | 335-338 | **新增** `h1Text` 提取（首个 H1 纯文本） |
| `scripts/audit-geo.mjs` | 413-433 | **新增** 批次 2 检查：H1 须命中站点主题词（TOPIC_WORDS）、H1 与 title 不得完全重复 |
| `scripts/audit-geo.mjs` | 455-461 | 接入 checkPage：实体一致性命中 → `hard.push('实体一致性')`（硬门槛）；证据链缺口 → issue |
| `scripts/audit-geo.mjs` | 487-488 | 报告新增 `entityConflicts` / `evidenceChainGaps` 字段 |
| `src/lib/faqs.ts` | 1-全 | **新增**：`COMMON_FAQS`（6 条通用问）+ `PAGE_FAQS`（capabilities/quality/how-it-works/materials/rfq 页面级问），数字全部引用 `CAPABILITIES` |
| `src/components/FaqSection.astro` | 1-33 | **新增**：FAQ 可见区块（与 `faqSchema()` 同源，不会漂移） |
| `src/components/KeyTakeaway.astro` | 1-27 | **新增**：结论前置段组件（页首 H1 之后） |
| `src/pages/capabilities.astro` | 10-16, 33-38, 53-55, 460-464 | 接入 KeyTakeaway + FaqSection + `faqSchema(faqs)` + IllustrativeImage |
| `src/pages/quality.astro` | 8-13, 19-24, 62-64, 226-230 | 同上 |
| `src/pages/materials/index.astro` | 14-21, 28, 49, 73-75, 292-296 | 同上 |
| `src/pages/how-it-works.astro` | 11-17, 23-28, 52-54, 292-296 | 同上 |
| `src/pages/rfq.astro` | 10-15, 21, 33, 59-61, 303-307 | 同上 |

### 批次 5（收尾修正 + 格式修复 + FAQ 一致性检查）
| 路径 | 行 | 改动 |
|---|---|---|
| `src/pages/contact.astro` | 64-66 | H1 原为「Contact {BRAND.name}」，不含站点主题词 → 改「Send the drawing — a titanium engineer replies, not a form」 |
| `src/pages/materials/[grade].astro` | 83-85 | H1 中 "costs" 触发 forbiddenSoft → 改 "what it asks of the machine" |
| `public/img/*.png` → `*.jpg` | — | **重命名**：4 张图实为 JPEG 编码，`.png` 扩展名会导致静态服务器 Content-Type 错配 |
| `src/pages/capabilities.astro` | 62 | `src="/img/machining-scope.png"` → `.jpg` |
| `src/pages/quality.astro` | 71 | `src="/img/inspection-report.png"` → `.jpg` |
| `src/pages/materials/index.astro` | 96 | `src="/img/material-grades.png"` → `.jpg` |
| `src/pages/how-it-works.astro` | 61 | `src="/img/process-loop.png"` → `.jpg` |
| `scripts/generate-media.mjs` | 27, 35, 43, 51 | 输出文件名 `.png` → `.jpg`（与实际编码一致） |
| `docs/影像资产清单.md` | 15-25 | 清单表增列「实际像素」「体积」；补格式说明（JPEG 数据流 / WebP 需另引 sharp） |
| `scripts/audit-geo.mjs` | 238-259 | `parseJsonLd()` 增返回 `items`（全部 JSON-LD 实体） |
| `scripts/audit-geo.mjs` | 261-290 | **新增** `checkFaqConsistency()`：FAQPage 的每个问题必须在可见正文中出现、答案非空 |
| `scripts/audit-geo.mjs` | 373 | `const { types, valid, items } = parseJsonLd(html)` |
| `scripts/audit-geo.mjs` | 523-525 | 接入 checkPage：FAQ 一致性问题计入 issues（软提示，不判 hardFail） |

## 待办
- [x] 批次 2：16 处 H1 全站改写为互补 H1（meta title 承担关键词，H1 承担价值主张）
- [x] 批次 3：`docs/影像资产清单.md` 已建立；`PartSchematic.astro` 残留已清理；4 张 AI 生成示意图已落地并带强制标注
- [x] 批次 4：`audit-geo.mjs` 已加「实体一致性」「证据链完整性」两项检查；5 个关键页已补 FAQ + 结论前置段
- [ ] **需用户授权/确认**：真实影像素材（P1–P8 / V1–V2）仍需用户提供授权实拍；替换后须移除页面上的 `Illustrative rendering` 标注
- [ ] 首页 `about`/`contact` 等 trust 页的 `PAGE_FAQS` 尚未接入（当前只接入 5 个关键页），可按需扩展
- [ ] `MINIMAX_API_KEY` 明文曾出现在终端/会话命令中，**建议轮换该密钥**（仓库内无落盘，仅 `process.env` 引用）
- [ ] `docs/# 待完成工作.txt` 为未跟踪的历史遗留文件，未纳入本次改动范围

## 已知风险 / 技术债
- 根目录堆积一次性脚本 `fix*.cjs`、`update-*.cjs`（历史遗留，勿动勿复用）。
- `build.log` / `npm-out.txt` / `build-check.txt` 为历史日志产物，禁止直读。
- `dist/`、`.wrangler/` 为构建产物，不手工编辑。
- 本轮终端输出捕获异常，构建/审计均用 `scratch/run-cmd.mjs <prefix> <cmd>`（后台执行 + 落盘 `*.log`/`*.code`）验证；该脚本可保留复用。
- `public/img/` 4 张图为 AI 生成，**不得**在文案中表述为工厂实拍或客户零件；真实素材替换流程见 `docs/影像资产清单.md` 第四节。
- `MINIMAX_API_KEY` 明文存于 `C:\Users\User\.cline\data\settings\cline_mcp_settings.json`（MCP 配置），未落盘到仓库。


## 本次变更日志
- 2026-11-29　建立 AI 协作基线：新增 `.clinerules/10-project.md`、`.clinerules/20-session.md`、`docs/HANDOFF.md`、`docs/ARCHITECTURE.md`；重写 `AGENTS.md` 为指针页；删除重复的 `CLAUDE.md`。
- 2026-11-29　批次 1 落地实体优先 + 信任证据链 + 主题集群：新增 `src/lib/entities.ts`、`src/components/TopicCluster.astro`，重写 `src/pages/about.astro`，`src/lib/schema.ts` 补 `slogan`/`knowsLanguage`/`hasOfferCatalog`，`public/llms.txt` 重构为实体/证据链/集群三段式。`npm run build` 成功；`npm run audit:geo` → 44 页、hardFail=0、全站均分 100、`/about/` 100 分且 issues 为空。
- 2026-11-29　批次 2 落地：16 处 H1 由「复制 meta title」改为价值主张型互补 H1；`audit-geo.mjs` 增加 H1 主题词命中与 H1≠title 重复检查（TARGET_KEYWORDS 未改，仍只校验 meta title 口径）。修正 `/materials/[grade]` H1 中 "costs" 触发 forbiddenSoft、`/contact/` H1 不含主题词两处连带问题。
- 2026-11-29　批次 3 落地：`docs/影像资产清单.md` 建立（含真实素材规格与授权凭证要求）；新增 `scripts/generate-media.mjs` 用 MiniMax `image-01` 生成 4 张技术渲染示意图；新增 `IllustrativeImage.astro` 强制 `Illustrative rendering` 标注；接入 /capabilities/ /quality/ /materials/ /how-it-works/；清理 `PartSchematic.astro` 末尾残留 `</g> )}`（曾误删 6 处正常闭合，已回滚后用精确正则重做）。
- 2026-11-29　批次 4 落地：`audit-geo.mjs` 增加实体一致性（自称工厂/未验证认证/他牌实体名 → 硬门槛）与证据链完整性（关键页须齐备证据文件·交付时机·核验方式）两项检查；新增 `src/lib/faqs.ts` + `FaqSection.astro` + `KeyTakeaway.astro`，5 个关键页补 FAQ（与 `faqSchema()` 同源）与结论前置段。正向验证：向 dist 注入「We are a manufacturer」后审计正确报 hardFail=1，重建后恢复 checked=44 hardFail=0、六维满分、issues 全空。
- 2026-11-29　批次 5 收尾：修 `/contact/` H1 无主题词、`/materials/[grade]` H1 触发 forbiddenSoft 两处；4 张 AI 图由 `.png` 更名 `.jpg`（实际为 JPEG 编码，避免 Content-Type 错配）并同步 4 处页面引用、生成脚本与资产清单；`audit-geo.mjs` 增加 FAQ 结构化数据与可见内容一致性检查（`checkFaqConsistency`），正向验证可捕获被篡改的问句。最终 `npm run build` 成功（46 页）、`npm run audit:geo` → checked=44 hardFail=0、六维满分、issues 全空。
