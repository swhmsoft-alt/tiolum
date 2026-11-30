# HANDOFF · 当前状态交接

> 唯一事实来源。新会话第一条指令即读本文件 + `.clinerules/10-project.md`。
> 只读"当前状态"区，不回放历史日志。

## 基线速览（免读代码）
- 站点：titolum-site，钛加工业务官网，Astro 7 + Tailwind 4，静态输出 `dist/`。
- 路由 46 页（`/`、`/about`、`/capabilities`、`/case-studies`、`/industries`、`/materials`、`/parts`、`/quality`、`/rfq`、`/thank-you` 等）。
- 业务数据在 `src/lib/*.ts`（12 个模块），页面在 `src/pages/`，组件在 `src/components/`，骨架在 `src/layouts/`。
- 构建：`npm run build` → 成功即终止；部署：`npm run deploy`（Cloudflare Workers）。

## 当前任务
- 状态：**批次 13 完成（首页 P1：牌号对照矩阵 / 零件族 2×3 网格 / 行业失效模式重构 / 交付文件两列）**。用户已确认 P1 四项并全部落地：材料段 4 张同质卡 → **牌号对照矩阵**（`GradeMatrix.astro`，行=属性 7 行 × 列=4 牌号）；零件族段 → **2 行 × 3 列网格**（`FamilyBento.astro`，6 族各占 1 格满铺，聚焦族格内嵌 `PartSchematic` 蓝图）；行业段 → **按失效模式重构**（`IndustryFailureCards.astro`，每行业 1 张场景图 + 首条失效模式 + 优先牌号链路），新增 **4 张行业图**；交付文件清单 → **表格补「文件类型 / 交付时机」两列**。`npm run build` 成功（46 页）；`npm run audit:geo` → checked=44、hardFail=0；`check:media` → assets=13 issues=0。
- 状态：**批次 12 完成（首页 P0 重构：底色节奏 + 影像 + 组件化 + 数据下沉）**。首页由「13 个 section、0 图、6 处同质卡片网格、0 组件复用」改为 13 个模块中 7 处接入影像（Hero 车间 / 聚焦族英雄单品 / 交付材料证书 / 流程段 / 案例 ×2 / RFQ 包装）、`SectionHead` + `LinkCard` + `CardBody` 三个新组件收敛同质网格、流程段改连接轨道 stepper、`src/lib/home.ts` 承接首页装配数据。`npm run build` 成功（46 页）；`npm run audit:geo` → checked=44、hardFail=0、首页 100 分 / 0 issue；`check:media` → assets=9 issues=0。
- 状态：**批次 11 完成（影像来源约束全面解除）**。用户裁定：AI 可自由生成任何图片 / 视频，不受来源约束；页面不做来源标注。已删除 `docs/影像资产清单.md`，并改写 `src/lib/media.ts`、`scripts/generate-photos.mjs`、`docs/HANDOFF.md` 中的来源限制条款。首页「纯文本味 / AI 味」审计已完成（见变更日志），重构方案待用户确认后执行。
- 状态：**批次 10 完成（全批去底数化 + 拒接清单改写为路线归属）**。批量口径改为三档词零数字（`Prototype, small batch and production batch quantities, confirmed against your drawing and the capacity available for each order`）；三页（`/`、`/titanium-cnc-machining-services/`、`/parts/`）meta title / description / H1 / 导语全部重写，description 压到 ≤155（审计硬阈值 `DESC_MAX=155`，不是 170）；全站「我们不做 X / declined / reject」改为「这类件我们怎么走」（refer / joint-route / engineering-review 三条路线）；审计 product 角色移除 `sizeLimit` 硬门槛、`FORBIDDEN_SOFT` 新增拒接清单式标题检测。`npm run build` 成功（46 页）；`npm run audit:geo` → checked=44、hardFail=0，三页得分 100 / 100 / 98。
- **去底数化新口径（后续会话必须遵守，不得写回数字）**：
  - 批量：**只写三档词** prototype / small batch / production batch，不写任何数量上限（`1–500 pcs`、`500+ pcs` 一律禁止）。
  - 公差：保留 `±0.05 mm`（能力描述，非上限）。
  - 加工包络：保留 `400 × 300 × 250 mm` / `Ø300 mm`，语义固定为 **typical review envelope（常规评审包络）**，不是拒接上限；页面上表头写「Typical review envelope」，不写「Max part size」。
  - 交期：只写三档档位名（Prototype / Small production / Production）+ 天数区间。
- 状态：**批次 9 完成（删除「不是工厂」自证式表述）**。用户裁定：实体定位 = `supplier`（钛合金零部件供应商），网站**只呈现供应商身份，不得出现任何「我们不是工厂 / 不是制造商」式自证或否认**。已删除 3 处 FAQ 自证问答、清理 3 处内部注释与 llms.txt 否定句；GEO 审计的 `SELF_OWNED_CLAIMS` 保留（仅防虚假声称自有工厂），不要求站点自证非工厂。`npm run build` 成功（46 页）；`dist/` 全站检索 `Do you own|not a factory|does not own manufacturing` = 0 命中。
- 状态：**批次 8 完成（GEO 审计脚本工程化改造）**。审计脚本拆分为「配置 / 规则 / 主流程」三层，修复 9 类误判漏判，重定义硬门槛为三项，⑤ 来源可信度改为可扣分项，报告新增问题分类/最低分/硬门槛分类统计与 404 单列。`npm run build` 成功（46 页）；`npm run audit:geo` → checked=44、hardFail=12（全部为 product 角色页「缺尺寸边界事实」，属真实内容缺口，已列入待办）。
- 用户冻结项：`about.astro`、`brand.ts`、`entities.ts`、`src/` 页面内容本轮未改。
- 核心口径：`manufacturing partners selected for the requirements of each project`；禁止声称自有工厂/自有设备/自身认证；不写合作工厂 ISO 9001。

### 批次 8（GEO 审计脚本工程化改造）
| 路径 | 行 | 改动 |
|---|---|---|
| `scripts/geo-audit.config.mjs` | 全文件 | **新增**：规则与阈值集中配置（站点/标题描述阈值/`KW_COVERAGE`/`FORBIDDEN_HARD+SOFT`/`NEGATION`/`FACTS`+`FACT_LABEL`/`ROLE_RULES`/`SELF_OWNED_CLAIMS`/`CERTIFICATION_NAMES`/`PARTNER_ATTRIBUTION`/`SELF_ATTRIBUTION`/`EVIDENCE_ELEMENTS`/`EVIDENCE_CRITICAL_PAGES`/`TARGET_KEYWORDS`） |
| `scripts/geo-audit.rules.mjs` | 全文件 | **新增**：纯规则函数（无 IO，可单测）—— `findForbidden`/`splitSentences`/`attributeSubject`/`checkCertificationAttribution`/`checkEntityConsistency`/`checkEvidenceChain`/`decodeEntities`/`stripTags`/`normalizeForMatch`/`parseJsonLd`/`checkFaqConsistency`/`roleOf`/`slugTokens`/`targetWords`/`matchFacts`/`ruleOf` |
| `scripts/audit-geo.mjs` | 1-45 | 头部注释改「硬门槛三项」；改为从 config + rules 两个模块导入，删除本地重复实现 |
| `scripts/audit-geo.mjs` | 约 120 | `FACTS` 遍历改用 `matchFacts(text)`；`ROLE_RULES[role]` 改 `ruleOf(url)` |
| `scripts/audit-geo.mjs` | 约 300 | 目标词覆盖：`every` 全命中 → **加权口径**（核心词必中 + 其余命中 ≥50%，`KW_COVERAGE`） |
| `scripts/audit-geo.mjs` | 约 350 | og:image **三分支容错**：站外绝对 URL 只校验 URL 合法；站内路径映射 `dist/` 校验文件；空值判缺失。消除「站外图恒报不存在」 |
| `scripts/audit-geo.mjs` | 约 380 | ⑤ 来源可信度重分配为 15 分可扣分：JSON-LD 3 + Breadcrumb 3 + og 2 + 生产资源口径 2 + 实体一致性 3 + FAQ 一致性 1 + 证据链 1（实体/证据链/FAQ 三类问题不再只进报告不扣分） |
| `scripts/audit-geo.mjs` | 约 400 | 实体一致性明确为**第三项硬门槛**（硬门槛列表：索引资格 / 事实与证据 / 实体一致性） |
| `scripts/audit-geo.mjs` | 约 360-470 | 报告聚合新增 `issueTypeCounts`（高频问题 Top 10）、`lowestScoringPages`（最低分 Top 10）、`hardFailByGate`（硬门槛分类统计）；`/404.html`、`/thank-you/`、其他 noindex 分组单列 |
| `scripts/audit-geo.mjs` | `FACTS` 正则（config 内） | `toleranceNum` 放宽为任意 `±0.0x mm`；`batch` 改为需上下文/数量且排除否定语境；`sizeLimit` 改为加工包络语境（不再任意 mm 命中） |
| `scripts/geo-audit.config.mjs` | `FORBIDDEN_HARD` | 金额检测补 `US$/HK$/A$/CA$` 前缀币种、`1,200 USD`「数字在前」、`dollars/euros` 字样 |
| `scripts/geo-audit.rules.mjs` | `splitSentences` | **新增**缩写保护切句（`e.g.`/`i.e.`/`Co.,`/`Rev. B`/`No. 3` 等），避免认证词与归属主语被拆散 |
| `scripts/geo-audit.rules.mjs` | `parseJsonLd` | 展平 `@graph`，支持多 script 块与数组 |
| `scripts/geo-audit.rules.mjs` | `checkFaqConsistency` | 遍历**全部** FAQPage 节点；可见性比对改归一化（折叠空白/去标点/小写），长问句不再因换行误报 |
| `scratch/audit-rules.test.mjs` | 全文件 | **新增**：40 例正反向用例（金额红线 9 + 事实正则 11 + 断句 4 + 认证主体 7 + JSON-LD/FAQ 4 + 证据链 2 + 目标词 2）全部通过 |
| `scratch/strip-dup.mjs` | 全文件 | **新增**：一次性整理工具（把已迁移到 rules 模块的重复实现从 audit-geo.mjs 删除） |

## 已改文件坐标表
### 批次 13（首页 P1：对照矩阵 / 真 Bento / 失效模式行业段 / 交付文件两列）
| 路径 | 行 | 改动 |
|---|---|---|
| `src/lib/materials.ts` | 33-47 | `TitaniumGrade` 增 `selection`（`corrosionProfile` / `machiningCharacter` / `primaryUse`）短句字段 |
| `src/lib/materials.ts` | 81-85, 130-134, 188-192, 241-245 | 4 个牌号补 `selection` 取值 |
| `src/lib/materials.ts` | 289-297 | `GRADE_SELECTION_MATRIX.rows` 去掉 slug 内联三元，改为引用 `grade.selection`（消除同一口径两处写法） |
| `src/lib/home.ts` | 12-13 | 新增 import `TITANIUM_GRADES` / `INDUSTRY_PROFILES` |
| `src/lib/home.ts` | 87-129 | **新增** `GRADE_MATRIX_ROWS`：7 个属性行（标准牌号 / 抗拉 / 屈服 / 密度 / 耐蚀画像 / 加工性格 / 典型用途），值全部由 `TITANIUM_GRADES` 派生 |
| `src/lib/home.ts` | 131-154 | **新增** `INDUSTRY_FOCUS`：由 `INDUSTRY_PROFILES` 派生 —— `primaryFailure`（首条失效模式）/ `otherFailures` / `priorityGrades`（牌号名链）/ `media`（`industry-<slug>` 资产 id） |
| `src/lib/home.ts` | 156-187 | `ORDER_DOCUMENTS` 由字符串数组改为对象数组（`document` / `type` / `timing`） |
| `src/components/FamilyBento.astro` | 全文件 | **新增**：零件族 Bento —— 6 个族各占 1 格，桌面端 **2 行 × 3 列满铺无空洞**（`sm:grid-cols-2 lg:grid-cols-3`）；聚焦族那一格内嵌 `PartSchematic` 蓝图示意 + 族首页/英雄单品双入口（网格唯一视觉焦点），其余 5 族为紧凑小格（标题 + 一句话 + 入口） |
| `src/components/FamilyBento.astro` | 72-96 | **（批次 14）** 5 个小格各接入本族 `PartSchematic`（compact 变体），描述下留出图形区（`flex-1` 居中），入口改为上边框分隔的独立行 —— 消除「只有 1 张图、另 2 栏大片空白」 |
| `src/pages/index.astro` | 450-492 | **（批次 15）** 案例卡结构重排：图片由「右下 `w-32` 窄条」改为**卡片顶部通栏主图**（`MediaImage variant="card"`，固定 13rem 高 + `object-cover` 裁切 + 图注带分隔线），图注不再竖排成一词一行；正文区 `flex-1`，`Read the example →` 用 `mt-auto` 贴底，上边框分隔 —— 消除大片空白 |
| `src/components/MediaImage.astro` | 22-23, 66-82 | **（批次 15）** 新增 `variant="card"`：去边框/圆角/底色，图片固定 `13rem` 高 + `object-fit: cover`，图注恢复 `1.25rem` 内边距与上边框（卡片顶部主图用） |
| `src/components/PartSchematic.astro` | 11-25, 32, 144-151, 170-183 | **（批次 14）** 新增 `variant?: 'default' \| 'compact'`：compact 去边框/底色/内边距/图注（并列小格用，避免 6 格重复同一句图注）；`.schematic--compact` 样式 + svg 按 viewBox 比例铺满宽度 |
| `src/components/GradeMatrix.astro` | 全文件 | **新增**：牌号对照矩阵 —— `data-table` 横滚（`min-w-[46rem]`），表头牌号名链向牌号页，行首属性带口径 hint |
| `src/components/IndustryFailureCards.astro` | 全文件 | **新增**：行业失效模式卡 —— 每行业 1 图 + `Primary failure mode` 眉标 + 左竖线引文式失效模式 + 优先牌号链 + 次级失效模式 + 行业页入口 |
| `src/pages/index.astro` | 25-30 | import 改 `GRADE_MATRIX_ROWS` / `INDUSTRY_FOCUS`，新增三个组件导入，移除 `LinkCard` / `INDUSTRY_PROFILES` 导入 |
| `src/pages/index.astro` | 316-323 | 零件族段 3 列同质网格 → `<FamilyBento>` |
| `src/pages/index.astro` | 327-348 | 材料段 4 张同质卡 → `<GradeMatrix>`，导语改「side by side」 |
| `src/pages/index.astro` | 350-365 | 行业段标题 `Parts by Industry` → `Start From the Failure Mode`，3 列同质卡 → `<IndustryFailureCards>` |
| `src/pages/index.astro` | 410-434 | 交付文件段：`ul` 清单 → `data-table` 三列表（Document / File type / Delivery timing） |
| `src/lib/media.ts` | 144-183 | **新增** 4 个行业资产：`industry-bicycle-frame-building` / `industry-chemical-processing` / `industry-electroplating` / `industry-industrial-automation`，各绑 `kind: 'industry'` 模块 |
| `public/img/industry-*.jpg` / `.webp` | — | **新增**：MiniMax image-01 生成 4 张行业场景图，1152×864，jpg 66.5 / 79.6 / 94.0 / 68.9 KB |
| `scripts/generate-photos.mjs` | 105-133 | 新增 4 条行业图生成条目 |
| `scripts/optimize-media.mjs` | 31-34 | 新增 4 个行业图尺寸项（1600） |

### 批次 12（首页 P0 重构：底色节奏 + 影像 + 组件化 + 数据下沉）
| 路径 | 行 | 改动 |
|---|---|---|
| `src/pages/index.astro` | 全文件 | **重写装配层**：Hero 改 7/5 非对称分栏 + 右侧 `machining-floor` 影像；1b 聚焦族改左图右文 + 英雄单品图 `brake-tab-hero`；Trust bar 改 3 列指标网格；双主线改圆点列表；零件族/材料/行业 3 处同质网格 → `LinkCard`；流程段改连接轨道 stepper（序号改深底圆牌 + hairline 连接线）；交付文件段改左图右清单；案例卡加小图；RFQ 改左右分栏 + 包装图；FAQ 保留折叠但换 `SectionHead`；模块内距 `py-14` → `py-16 md:py-20`；删除内嵌 `dualPillars`/`processSteps`/`documents` 三块数据，改为 `src/lib/home.ts` 引用 |
| `src/pages/index.astro` | 179-283 | 底色修复：1b Focus banner 由 `bg-ink-50` 改白底（原与 Trust bar 相邻同灰）；灰底收敛为 Trust bar 窄条 + 零件族/材料/行业整带 + 交付文件块；RFQ 深底保留为行动锚点 |
| `src/lib/home.ts` | 全文件 | **新增**：首页装配数据层 —— `DUAL_PILLARS`（能力数字引用 `CAPABILITIES`）、`PROCESS_STEPS`、`ORDER_DOCUMENTS` |
| `src/components/SectionHead.astro` | 全文件 | **新增**：统一区块版头（eyebrow / 标题 / 导语 / 右侧行动链接），`size` 与 `tone`（深底）两个变体 |
| `src/components/LinkCard.astro` | 全文件 | **新增**：统一卡片外壳（链接卡 / 静态卡两分支），`variant` = default / feature / compact |
| `src/components/CardBody.astro` | 全文件 | **新增**：卡片内部唯一层级（影像 → 标签 → 标题 → 次级标签 → 说明 → 行动），供 `LinkCard` 复用 |
| `src/components/MediaImage.astro` | 22-44, 53-58, 74-77 | 新增 `variant?: 'default' \| 'plain'`；`plain` 去边框与图注上边框，供分栏内裸图使用 |
| `src/lib/media.ts` | 131-143 | **新增**资产 `brake-tab-hero`（英雄单品渲染图），绑定 `brake-frame-parts` 与 `titanium-post-mount-160-brake-tab` 两个 part 模块 |
| `public/img/brake-tab-hero.jpg` / `.webp` | — | **新增**：MiniMax image-01 生成，42.7 KB jpg / 18.5 KB webp |
| `scripts/generate-photos.mjs` | 97-104, 136-142 | 新增 `brake-tab-hero` 生成条目；生成循环加「已存在则跳过」（`--force` 可覆盖），避免重生成冲掉已登记素材导致 alt/caption 脱钩 |
| `scripts/optimize-media.mjs` | 30, 33-40 | 新增 `brake-tab-hero.jpg` 尺寸表项；加 `--only=a.jpg,b.jpg` 参数，避免重压已优化的历史素材 |
| `scripts/check-media.mjs` | 25, 55-58 | **修 bug**：资产块分割正则改为兼容 CRLF（此前 `assets=0`，校验形同虚设）；孤儿图登记集合补 `.webp` 变体（此前所有 WebP 被误报为孤儿） |
| `scratch/p0-4-bg-rhythm.mjs` | 全文件 | **新增**：一次性精确替换脚本（P0-4 底色/间距 12 处），CRLF 兼容 |

### 批次 11（影像来源约束全面解除）
| 路径 | 行 | 改动 |
|---|---|---|
| `docs/影像资产清单.md` | 全文件 | **删除**（用户明确要求） |
| `src/lib/media.ts` | 8-11 | 注释规则改写：删除「不做来源推断」「不得出现价格/客户标识/厂牌」，改为「影像来源不受限制：实拍 / AI 生成 / 渲染均可，页面不标注来源」 |
| `scripts/generate-photos.mjs` | 1-6 | 头部注释改写：删除「不是工厂实拍」「页面文案不得表述为自有产线」「图注说明计算机生成图像」等来源限制与对已删文件的引用 |
| `docs/HANDOFF.md` | 214, 224 | 待办「需用户授权真实影像素材」→ 标记为已完成（约束已解除）；已知风险条目改为「影像素材来源无限制，页面不做来源标注」 |

### 批次 10（全批去底数化 + 拒接清单改路线归属）
| 路径 | 行 | 改动 |
|---|---|---|
| `src/lib/capabilities.ts` | 61-62 | `batchRange` 定稿为三档词零数字：`Prototype, small batch and production batch quantities, confirmed against your drawing and the capacity available for each order` |
| `src/pages/index.astro` | 27-29 | title `Custom Titanium CNC Machining Supplier | Titolum`；description 154 字符（≤155） |
| `src/pages/index.astro` | 182-193 | H1 `Custom Titanium CNC Machining Supplier for Precision Parts & Low-Volume Runs`；导语改为「Baoji 钛生产网络 + 三档批量 + ±0.05 mm + dual-source / NDA / FAI / EN 10204 3.1」 |
| `src/pages/index.astro` | 91 | processSteps「confirm or decline」→「confirm the route before quoting」 |
| `src/pages/index.astro` | 131 | FAQ「outside your scope」答案改为路线归属表述 |
| `src/pages/titanium-cnc-machining-services/index.astro` | 20-22 | title `Titanium CNC Machining Services: 3 & 4-Axis Milling | Titolum`；description 155 字符 |
| `src/pages/titanium-cnc-machining-services/index.astro` | 31 | 模块 body「we say so and decline」→「route it to a multi-axis partner」 |
| `src/pages/titanium-cnc-machining-services/index.astro` | 34 | 「Maximum envelope」→「Typical review envelope」 |
| `src/pages/titanium-cnc-machining-services/index.astro` | 50-53 | 模块标题改 `Batch Sizes and How They Are Quoted`；batchRange 引用去掉「Batch range:」前缀重复 |
| `src/pages/titanium-cnc-machining-services/index.astro` | 81 | FAQ「Can you do 5-axis」答案由「No. decline」改为「route to a multi-axis partner」 |
| `src/pages/titanium-cnc-machining-services/index.astro` | 203 | 能力表「5-axis is not in scope」→「5-axis is handled as a routed route at enquiry stage」 |
| `src/pages/titanium-cnc-machining-services/index.astro` | 226 | 表头「Max part size」→「Typical review envelope」 |
| `src/pages/titanium-cnc-machining-services/index.astro` | 444-456 | H2 `What We Do Not Machine` → `How Parts Outside the Milling Route Are Handled`；warn 色块改 ti 色块 |
| `src/pages/titanium-cnc-machining-services/index.astro` | 448 | 「before we price it」→「before we quote it」（消除 price 软提示） |
| `src/pages/parts/index.astro` | 24-26 | title `Custom Titanium CNC Machined Parts & Components | Titolum`；description 151 字符 |
| `src/pages/parts/index.astro` | 79-87 | H1 `Custom Titanium CNC Machined Parts in Grade 2, 5, 7 & 9`；导语改 Grade 2/5/7/9 + 零件族 + 三档批量 + FAI/3.1 |
| `src/pages/capabilities.astro` | 161 | 区块注释「What we do not machine」→「路线归属与信任块 —— 不是拒接清单」 |
| `src/pages/capabilities.astro` | 167 | 「before we price it」→「before we quote it」 |
| `src/pages/capabilities.astro` | 208-210 | 「These parts are not milled by us」→「take a different route rather than a flat rejection」 |
| `src/pages/capabilities.astro` | 234, 249 | 焊接两栏标题 `Not accepted` → `Not taken without a written route`；`Accepted with written confirmation` → `Taken with written confirmation` |
| `src/pages/quality.astro` | 210-222 | H2 `Scope Boundary` → `How Parts Outside the Milling Route Are Inspected`；导语改路线口径；warn 色块改 ti 色块 |
| `src/lib/faqs.ts` | 33-35 | COMMON_FAQS「outside your scope」答案改为三类路线表述 |
| `src/lib/faqs.ts` | 46-48 | capabilities FAQ「are not.」→「each take a defined route」 |
| `src/lib/entities.ts` | 170 | ABOUT_COPY 正文「what we declined」→「how each open point is handled … and the route for any part outside the milling envelope」 |
| `src/lib/entities.ts` | 171 | ABOUT_COPY 批量句改三档词零数字口径 |
| `src/pages/about.astro` | 139-140 | 「declined in writing」→「answered in writing with the route each one takes」 |
| `src/pages/contact.astro` | 52 | 「explicit list of parts we do not machine」→「the route each non-milling part type takes」 |
| `src/pages/rfq.astro` | 73, 283-284 | 「will be declined honestly」→「answered honestly, with the route each one takes」；删「what we do not machine」字样 |
| `src/pages/industries/index.astro` | 84-85 | 「declined at review stage」→「still reviewed, and we tell you which route each one takes」 |
| `src/pages/materials/index.astro` | 112-113 | 同上 |
| `src/pages/thank-you.astro` | 48 | 「not a silent decline」→「and the route it takes」 |
| `public/llms.txt` | 10 | Batch 行改三档词口径 |
| `public/llms.txt` | 13 | 删除「5-axis … are not machined」拒接句 |
| `public/llms.txt` | 38 | capabilities 链接描述「explicit list of what is not machined」→「the route each non-milling part type takes」 |
| `scripts/geo-audit.config.mjs` | 41-48 | `FORBIDDEN_SOFT` 新增 2 条：拒接清单式标题 / 「we do not machine」 |
| `scripts/geo-audit.config.mjs` | 96-99 | `ROLE_RULES.product` 移除 `sizeLimit`（12 个 hardFail 来源） |
| `scripts/geo-audit.config.mjs` | 187 | 服务页 `TARGET_KEYWORDS` 改 `titanium/machin/services/axis/milling` |

### 批次 9（删除「不是工厂」自证式表述）
| 路径 | 行 | 改动 |
|---|---|---|
| `src/lib/faqs.ts` | 20-23 | **删除** `COMMON_FAQS` 首条「Do you own the plants that make my parts?」问答（原答以 "No." 开头自证非工厂） |
| `src/pages/index.astro` | 117-120 | **删除** 首页内联 faqs 同款问答（schema 与可见区块同源，无需另改） |
| `src/pages/titanium-cnc-machining-services/index.astro` | 67-70 | **删除** 服务页内联 faqs 同款问答 |
| `src/lib/brand.ts` | 19-23 | 注释改写：删「Titolum does not own manufacturing facilities…Never upgrade this to a self-owned plant claim」，改为「生产资源统一用 partner 口径；实体以钛合金零部件供应商身份呈现」 |
| `public/llms.txt` | 8 | 删「Titolum does not own manufacturing facilities; production sits with the manufacturing partners named on each order.」→ 改为「Production for each order is carried out by the manufacturing partners named on that order.」 |
| `src/components/Footer.astro` | 5-6 | 注释改写：删「prevents a buyer from mistaking Titolum for a factory」 |
| `src/pages/titanium-cnc-machining-services/index.astro` | 11 | 注释「不声明自有工厂」→「生产资源统一用 manufacturing partners 口径」 |

### 历史批次
| 路径 | 行 | 改动 |
|---|---|---|
| `src/lib/equipment.ts` | 89, 149, 163, 170, 174 | `plant` → `supplier`（3 处）；`Machine counts across our manufacturing cluster` → `Machine counts in the supplier network`；`Certification status of the plants used for each order` → `...of the suppliers used for each order` |
| `src/lib/media.ts` | 48, 137 | `The machining floor of our cluster` → `of a partner workshop`；`two qualified plants in our cluster` → `two qualified suppliers in our network` |
| `src/lib/part-products.ts` | 228, 576, 1177, 1351 | `Hole tapping and counterboring are in-house operations` → `part of the machining route at the supplier`；`Housings are machined in our titanium plants` → `by our manufacturing partners`；`the plant confirms the welding route` → `the supplier confirms`；`capability of our manufacturing cluster` → `of our manufacturing partners` |
| `src/components/Footer.astro` | 107 | **全站硬失败源**：`We hold and operate a cluster of qualified titanium machining plants` → `We are a titanium components supplier in Baoji, China, working with manufacturing partners selected for each project.`（该文案出现在每个页面，导致上一轮 44 页全 hardFail） |
| `scripts/audit-geo.mjs` | 151-152 | `SELF_OWNED_CLAIMS` 两条正则补 `(titanium\s+)?`：`we operate our own titanium plants` 此前漏判 |
| `scripts/audit-geo.mjs` | 161-232 | 认证主体判定重写：新增 `attributeSubject()`「就近归属」算法；`PARTNER_ATTRIBUTION` 去掉 `plant`；`SELF_ATTRIBUTION` 去 `we are/we hold` 冗余项；`CERTIFICATION_NAMES` 去掉重复项与 `g` 标志（避免 lastIndex 状态） |
| `scripts/audit-geo.mjs` | 384 | `TARGET_KEYWORDS['/about/']`：`cluster` → `supplier`（旧身份遗留映射，标题本为 supplier 口径） |
| `scratch/cert-cases.mjs`、`scratch/inject.mjs`、`scratch/schema-check.mjs` | — | **新增**（临时验证工具）：认证主体 6 例正反向用例；dist 注入；JSON-LD Organization 描述提取。可保留复用 |

### 批次 6（身份统一：供应商口径，6+B 范围）
| 路径 | 行 | 改动 |
|---|---|---|
| `src/lib/brand.ts` | 16-24 | tagline/description 改为「钛合金零部件供应商」；`manufacturingCluster` 值改为 `manufacturing partners selected for each project` 并加注释「不得升级为自有工厂」 |
| `src/lib/entities.ts` | 19-25 | ENTITY_FACTS「Entity type」= Titanium components supplier；Base 改为合作伙伴同集群 |
| `src/lib/entities.ts` | 64-65, 77 | 「Production routing to manufacturing partners」；NDA 边界改为「不向制造合作伙伴释放」 |
| `src/lib/entities.ts` | 104-108, 121-129, 136 | 证据链：双源来自两个制造合作伙伴；NDA 核验加「仅按约定生产范围共享」；CMM 改为「按图纸或检验计划安排，单独出文件」；交期改为合作伙伴生产时间 |
| `src/lib/entities.ts` | 162-174 | ABOUT_COPY 全面改写：区分「初步可行性评估 → 正式工程评审」；删除 500 件批量与 4 栏 pillars；CMM 用自然英文；图纸保密改为「仅在约定生产范围内向合作伙伴共享」 |
| `src/pages/about.astro` | 1-156 | 接入 ABOUT_COPY（eyebrow/h1/intro/body）；删除「Where We Stop」区块；title/description 改供应商口径；移除未用 BRAND 导入 |
| `src/lib/schema.ts` | 7-11 | 注释改为供应商身份口径 |
| `public/llms.txt` | 3, 8-14, 22-26, 86-88, 93 | 实体陈述/Entity/证据链/边界全部改供应商口径；新增「Review stages」行（初步评估 vs 正式评审）；批量改为「prototype to production batch」 |
| `scripts/audit-geo.mjs` | 86-88 | FACTS.manufacturingCluster 正则改为匹配 manufacturing partners / production partners / supplier network |
| `scripts/audit-geo.mjs` | 137-199 | ENTITY_CONFLICTS 重写为 `SELF_OWNED_CLAIMS`（禁自称自有工厂/设备/制造商/hold and operate）+ `checkCertificationAttribution()`（按句判定认证主体：合作伙伴归属放行，本方归属判硬问题，主体不明也报错） |
| `scripts/audit-geo.mjs` | 383, 553-554 | 字段标签改「生产资源表述」；缺项提示改供应商口径 |
| `src/lib/capabilities.ts` | 53-54, 76, 83, 85-94, 100-104 | `batchRange` 去掉 1–500 具体数字；`notOffered` 理由改合作伙伴；`supplyChain` 改合作伙伴；leadTimes 三档由 `1–20/20–200/500+ pcs` 改为 Prototype/Small production/Production batches |
| `src/lib/faqs.ts` | 10, 21-22, 29-30, 77, 83 | 「Do you own the plants」答"No"+供应商口径；图纸流向改合作伙伴且限约定范围；CMM 措辞更新；交期口径改合作伙伴；顶部注释改口径 |
| `src/lib/workflow.ts` | 77-85, 103-105 | 步骤 3 改「Partner matching」；双源询价对象改合作伙伴 |
| `src/pages/index.astro` | 95, 118-127, 159-163, 191, 562 | 首页 FAQ 答 No+供应商口径；drawing 共享改合作伙伴；serviceSchema description 改「supplied from Baoji by our manufacturing partners」；offerCatalog 描述改 supplier；hero 与 CTA 改合作伙伴 |
| `src/pages/contact.astro` | 15, 32, 97-99 | description/note/正文改供应商口径与合作伙伴 |
| `src/pages/capabilities.astro` | 120, 204-205, 225-226, 369-371, 407-410 | 表面处理理由/工艺边界/焊接/双源/制造工期标题全部改合作伙伴 |
| `src/pages/quality.astro` | 200-203 | 双源逻辑改两个制造合作伙伴 |
| `src/pages/how-it-works.astro` | 53 | KeyTakeaway 制造时间改合作伙伴 |
| `src/pages/rfq.astro` | 274 | 报价来源改 qualified manufacturing partners |
| `src/pages/titanium-cnc-machining-services/index.astro` | 68-78, 85, 222, 298, 445-446 | FAQ 与正文全部改供应商/合作伙伴口径 |
| `src/pages/thank-you.astro` | 43 | 双源报价改制造合作伙伴 |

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
| `docs/影像资产清单.md` | 1-全 | ~~新增~~ → **已于批次 11 删除**（影像来源约束解除，该文件不再需要） |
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
- [x] 批次 6：身份统一为「钛合金零部件供应商」（6+B 范围），审计实体规则改为语义主体判定
- [x] 批次 7：C 类历史措辞清理（equipment/media/part-products）+ Footer 全站硬失败修复 + 认证主体「就近归属」规则 + 6 例正反向验证
- [x] 批次 8：GEO 审计脚本三层拆分（config/rules/main）+ 9 类误判漏判修复 + 硬门槛三项化 + ⑤ 可扣分 + 报告增强 + 40 例单测
- [ ] **P1（新暴露，真实内容缺口）**：12 个 product 角色页缺「尺寸边界」事实 → 审计 hardFail=12。收紧 `sizeLimit` 正则后暴露：这些页面确实没有写最大加工包络（`Up to 400 × 300 × 250 mm` / `Up to Ø300 mm` 只在 `/capabilities/` 与 FAQ 里）。可选修法：① 在 product 页加入 `CAPABILITIES.maxPartSize` 表述；② 或把 `sizeLimit` 从 product 的 required 降级为非硬门槛（需用户裁决口径）
- [ ] **P2（既有）**：`/about/` description 183 字符、`/contact/` description 176 字符超 170 上限（用户冻结范围，未改）
- [ ] **仍未闭环的口径残留（范围外，待授权）**：`src/lib/workflow.ts:144` `Run production in the plant`；`src/pages/industries/index.astro:84` 与 `src/pages/industries/[industry].astro:118` `Manufacturing time at the plant`；`src/pages/materials/index.astro:111` 同款；`src/pages/titanium-cnc-machining-services/index.astro:240` `The plant that runs your order`。这些「plant」指合作方工厂，语义正确但与 C 类清理口径不统一，需确认是否统一改为 `supplier` / `manufacturing partner`。
- [ ] **未改的旧身份残留**：`src/lib/media.ts` 文件名 `machining-floor.jpg` 与 id `machining-floor`（仅内部标识与文件命名，页面文案已无「our cluster」表述）；`src/lib/entities.ts:25` `the same Baoji titanium cluster`（指宝鸡钛产业聚集区，非自有工厂集群，语义正确）。
- [ ] **待供应商确认的事实项**：① 实际可承接批量上限（原 1–500 pcs / 500+ pcs 档已删，改为条件表述）；② 是否具备可安排的 CMM 检测资源（现为「按图纸或检验计划可安排」的条件表述）；③ 合作工厂是否具备体系认证（本轮一律未写）
- [x] **影像来源约束已解除**（用户裁定）：AI 生成、渲染、实拍均可自由使用，页面不需要来源标注；`docs/影像资产清单.md` 已删除
- [x] **P1（首页第二批）**：① 材料段 4 张同质卡 → **牌号对照矩阵**（牌号 × 属性行）；② 零件族段 → **2 行 × 3 列网格**（6 族各占 1 格满铺，聚焦族格内接 `PartSchematic`）；③ 行业段按**失效模式**重构（每行业 1 图 + 首条失效模式），已新增 4 张行业图；④ 交付文件清单补「文件类型 / 交付时机」两列 —— **批次 13 已全部落地**
- [ ] 首页 `about`/`contact` 等 trust 页的 `PAGE_FAQS` 尚未接入（当前只接入 5 个关键页），可按需扩展
- [ ] `MINIMAX_API_KEY` 明文曾出现在终端/会话命令中，**建议轮换该密钥**（仓库内无落盘，仅 `process.env` 引用）
- [ ] `docs/# 待完成工作.txt` 为未跟踪的历史遗留文件，未纳入本次改动范围

## 已知风险 / 技术债
- 根目录堆积一次性脚本 `fix*.cjs`、`update-*.cjs`（历史遗留，勿动勿复用）。
- `build.log` / `npm-out.txt` / `build-check.txt` 为历史日志产物，禁止直读。
- `dist/`、`.wrangler/` 为构建产物，不手工编辑。
- 本轮终端输出捕获异常，构建/审计均用 `scratch/run-cmd.mjs <prefix> <cmd>`（后台执行 + 落盘 `*.log`/`*.code`）验证；该脚本可保留复用。
- 影像素材来源无限制（AI 生成 / 渲染 / 实拍均可），页面不做来源标注。
- `MINIMAX_API_KEY` 明文存于 `C:\Users\User\.cline\data\settings\cline_mcp_settings.json`（MCP 配置），未落盘到仓库。


## 本次变更日志
- 2026-11-30　**批次 20（FAQ 改两列）**：用户要求 FAQ 一行两列。修法：`src/pages/index.astro:556-566` —— 外层由 `flex flex-col divide-y divide-ink-200 border-y border-ink-200`（单列全宽分隔线列表）改为 `grid gap-4 md:grid-cols-2`；每个 `<details>` 由无框 `py-5` 改为独立卡 `rounded-lg border border-ink-200 bg-white px-5 py-4 hover:border-ink-300`，正文去掉 `max-w-3xl` 限制（两列下会留大片右侧空白）。6 条 FAQ 排为 3 行 × 2 列，移动端仍单列。验收：`npm run build` 成功（46 页）。
- 2026-11-30　**批次 19（行业卡图文比例回调）**：用户截图指出行业段「图片体积大、文本体积小」—— 原因：`IndustryFailureCards.astro` 用 `variant="plain"` 渲染 4:3 原图（约 400px 高），而失效模式正文是 `text-sm`，图片完全压过文本。修法：① `MediaImage.astro` 新增 `variant="banner"` —— 图片定高 `9.5rem` + `object-fit: cover` 裁切成横幅，figure 底边加 `border-bottom` 分隔线，图注内边距收紧为 `0.625rem 1.5rem`；② `IndustryFailureCards.astro:33` 改用 `variant="banner"`（去 `plain` + 手动 border-b）；③ 文本层级同步放大：行业名 `text-lg` → `text-xl`，失效模式引文 `text-sm text-ink-800` → `text-base text-ink-900`，`dl` 行距 `gap-2` → `gap-2.5`。验收：`npm run build` 成功（46 页）。
- 2026-11-30　**批次 18（Two Ways In 双支柱补图）**：用户指出「Two Ways In」两张支柱卡是纯文字大卡，缺视觉锚点。修法：① `src/lib/home.ts` 的 `DUAL_PILLARS` 两条各加 `media` 字段（A=`clamped-workpiece` 装夹中的钛件、B=新资产 `parts-family-assortment`）；② `src/pages/index.astro:244-266` 支柱卡结构改为「顶部通栏图 + 正文」：外层 `card` 加 `overflow-hidden`，`MediaImage variant="card" showCaption={false}` 置于卡顶（13rem 定高 `object-cover` 裁切），正文内容包进 `flex-1 flex-col p-6` 内层 div，底部链接区仍靠 `mt-5 border-t` 贴底；③ **新生成 1 张影像** `parts-family-assortment.jpg`（MiniMax image-01，5 件不同形态钛件并列：法兰/支架/块体/安装板），已登记 `src/lib/media.ts:184-198`（绑 3 个 part 族模块）、`scripts/generate-photos.mjs:105-113`、`scripts/optimize-media.mjs:31`；压缩后 70.1 KB jpg / 36.1 KB webp。④ `MediaImage.astro` 新增 `showCaption?: boolean`（默认 true），支柱卡关闭内置图注避免与卡片正文语义重复。验收：`npm run build` 成功（46 页）；`npm run audit:geo` → checked=44 hardFail=0；`node scripts/check-media.mjs` → assets=14 issues=0；`dist/index.html` 抽查 `parts-family-assortment` = 2（jpg + webp）。
- 2026-11-30　**批次 17（Hero CTA 收敛 + 去双图注）**：用户截图指出三处问题 —— ①「Upload Drawing / Request Quote」文案过长；② 第三个链接「Machining services →」被挤到第二行（截图里 CTA 断成两排）；③ 图片框内 `MediaImage` 图注与框外 `<figure>` 图注同时出现，内容重复。修法：① CTA 文案改为「Request Quote」；② CTA 行改 `flex flex-wrap … lg:flex-nowrap`，三项均加 `shrink-0 whitespace-nowrap`，左栏宽度由 `1.05fr` 放宽到 `1.2fr`（gap 16→14），保证 lg 下三项同排一行；③ `MediaImage.astro` 新增 `showCaption?: boolean`（默认 true），Hero 内改 `showCaption={false}` 关闭内置图注，框外 `<figure>` 图注改为「Baoji, China · {媒体资产 caption}」，文案来源统一到 `src/lib/media.ts`（新增 `getMediaAsset('machining-floor')` 导入），消除硬编码重复描述。验收：`npm run build` 成功（46 页）；`npm run audit:geo` → checked=44 hardFail=0；`dist/index.html` 抽查 `>Request Quote<` = 1、旧文案 = 0。
- 2026-11-30　**批次 16（Hero 大气度重做，用户反馈「不够大气 美观」）**：原 Hero 为白底两栏，标题 4xl/5xl、参数条仅一行细字、三枚同质按钮、图片裸放右侧无框 → 视觉平、缺主次。修法：① Hero 整段改**深底**（`bg-ink-950`）+ `.hero-grid` CAD 细网格底纹（`src/styles/global.css:113-120`，56px 网格、7% 透明度）；② H1 提到 `lg:text-[3.4rem]`、`leading-[1.05]`、`tracking-tight`、白色，eyebrow 改 `text-ti-300`；③ 原来那行三段式参数条升级为**三格指标卡**（`dl` + 1px gap 分割线结构：TOLERANCE / MILLING ROUTES / GRADES，小标签大写 + 白字数值），`CAPABILITIES.tolerance` 一句降级为小标签下的数值；④ 删除「Upload your drawing… honestly」自证段（AI 味文案）；⑤ 三个同质按钮 → 1 个实心主 CTA（`bg-ti-600`，px-7 py-3.5）+ 2 个文字链（下划线式），层级拉开；⑥ 图片包进 `border-ink-700 + bg-ink-900 + p-2 + shadow-2xl` 白框内衬，原来 `MediaImage` 自带的图注上移到 `<figure>` 下方改为「Baoji, China · Production carried out by manufacturing partners selected per project」，避免图内双图注。配套：`MediaImage.astro` 新增 `captionClass` prop（深底场景改图注色）。验收：`npm run build` 成功（46 页）；`npm run audit:geo` → checked=44 hardFail=0。
- 2026-11-30　批次 15（案例卡图文比例重排）：用户截图指出 Anonymised Examples 段「图配文空白区域过大」—— 根因是案例卡把图片塞进右下角 `w-32`（128px）窄条，图注被迫竖排成一词一行（每行 1–2 词），图片高度反而由图注行数撑到 ~200px，同时卡片底部左侧留出大片空地。修法：① `MediaImage.astro` 新增 `variant="card"`（卡片顶部主图变体）—— 去边框/圆角/底色，图片固定 `13rem` 高 + `object-fit: cover` 裁切，图注恢复 `1.25rem` 内边距与上边框；② `index.astro` 案例卡重排为「顶部通栏主图 + 下方正文」，正文区 `flex-1`，`Read the example →` 改 `mt-auto` 贴底 + 上边框分隔，`w-32` 窄条整体删除。验收：`npm run build` 成功（46 页）；`dist/index.html` 抽查 `media-figure--card` = 2（两案例卡）、`w-32 shrink-0` = 0、`mt-auto self-start` = 2。
- 2026-11-30　批次 14（零件族网格补图 + 2×3 定稿）：用户指出零件族段「三张图只有一张」—— 聚焦族有 `PartSchematic` 蓝图，其余 5 格为纯文字卡片，导致同排 3 格出现大片空白。修法：① `PartSchematic.astro` 新增 `variant` prop（`default` / `compact`），`compact` 去掉边框、底色、内边距与图注，避免 6 格重复同一句「Typical geometry schematic…」；svg 按 viewBox 比例铺满宽度；② `FamilyBento.astro` 的 5 个小格各接入**本族 slug** 的 `PartSchematic`（`compact`），描述与入口之间留 `flex-1` 图形区，入口改为上边框分隔的独立行；③ 布局按用户裁定定为 **6 个族、2 行 × 3 列满铺**（此前实现的 2×2 大格跨列方案作废）。验收：`npm run build` 成功（46 页）；`dist/index.html` 抽查 `schematic-canvas` = 6（1 default + 5 compact）、`schematic-caption` = 2（仅 default 变体带图注）。
- 2026-11-30　批次 13（首页 P1）：用户确认 P1 四项，全部落地。① **材料段 → 牌号对照矩阵**：4 张同质卡换成 `GradeMatrix.astro`（行=属性 7 行 × 列=4 牌号，表头牌号链向牌号页，行首带口径 hint）；数据由 `src/lib/home.ts` 的 `GRADE_MATRIX_ROWS` 派生，值全部来自 `TITANIUM_GRADES`；同时在 `materials.ts` 给牌号补 `selection` 短句字段并让 `GRADE_SELECTION_MATRIX` 改引用它，消除同口径两处写法。② **零件族段 → 2 行 × 3 列网格**：新增 `FamilyBento.astro`，6 个族各占 1 格、桌面端 `lg:grid-cols-3` 两行满铺无空洞；聚焦族那一格内嵌 `PartSchematic` 蓝图示意 + 族首页/英雄单品双入口，作为网格唯一视觉焦点，其余 5 族为紧凑小格（用户裁定布局为「6 个族，2×3」，非大格跨越）。③ **行业段按失效模式重构**：新增 `IndustryFailureCards.astro`，每行业 1 张服役场景图 + `Primary failure mode` 眉标 + 引文式首条失效模式 + 优先牌号链 + 次级失效模式；段标题由 `Parts by Industry` 改为 `Start From the Failure Mode`；新增 **4 张行业图**（自行车架接口件 / 化工湿件 / 电镀挂具 / 自动化末端，MiniMax image-01 生成，1152×864），已登记 `src/lib/media.ts` 并绑 `kind: 'industry'` 模块。④ **交付文件清单补两列**：`ORDER_DOCUMENTS` 由字符串数组改为对象（document / type / timing），首页渲染由 `ul` 清单改为 `data-table` 三列表。验收：`npm run build` 成功（46 页）；`npm run audit:geo` → checked=44、hardFail=0；`node scripts/check-media.mjs` → assets=13 issues=0；`dist/index.html` 抽查确认矩阵表 / 行业图 / 蓝图 / 三列表均已渲染。
- 2026-11-30　批次 12（首页 P0 重构）：按上一轮审计报告的 P0 顺序落地。① **P0-4 底色冲突修复**：1b Focus banner 由 `bg-ink-50` 改白底（此前与 Trust bar 相邻同灰）；灰底收敛为「Trust bar 窄条 + 零件族/材料/行业整带 + 交付文件块」三处锚点，RFQ 深底保留为行动锚点，消除逐段机械交替；模块级内距 `py-14` → `py-16 md:py-20`。② **P0-1 引入影像**：首页从 0 图变为 7 处影像位 —— Hero 右侧 `machining-floor`、聚焦族左图右文 + 新生成英雄单品图 `brake-tab-hero`、交付文件段 `material-certificate`、案例卡 `cmm-inspection` / `surface-finish`、RFQ 段 `packing-and-shipping`；Hero 与聚焦族改非对称分栏建立主次层级；Hero 冗余参数句删除，改为带边框的指标带。③ **P0-2 组件收敛**：新增 `SectionHead.astro`（版头契约）/ `LinkCard.astro`（卡片外壳，default/feature/compact 三变体）/ `CardBody.astro`（卡片内部唯一层级），替换首页零件族 / 材料 / 行业三处同质网格；流程段 5 列同质卡改为带连接轨道的 stepper；`MediaImage` 加 `variant="plain"` 支持分栏裸图；廉价 ✓ 图标全部换为小圆点。④ **P0-3 数据下沉**：新增 `src/lib/home.ts`，承接 `DUAL_PILLARS`（能力数字仍引用 `CAPABILITIES`，不写死）/ `PROCESS_STEPS` / `ORDER_DOCUMENTS`，首页只留版式装配。⑤ **素材管道加固**：`generate-photos.mjs` 生成循环加「已存在则跳过」（`--force` 可覆盖），避免重生成冲掉已登记素材导致 alt/caption 脱钩；`optimize-media.mjs` 加 `--only=` 参数避免重压历史素材；新增 `brake-tab-hero` 生成条目与压缩尺寸项。⑥ **修 `check-media.mjs` 两个真 bug**：资产块分割正则不兼容 CRLF 导致 `assets=0`（校验长期形同虚设）、孤儿图登记集合未含 `.webp` 变体导致所有 WebP 误报 —— 修后 `assets=9 issues=0`。验收：`npm run build` 成功（46 页）；`npm run audit:geo` → checked=44、hardFail=0，首页 **100 分 / 0 issue**；`node scripts/check-media.mjs` → assets=9 issues=0。**未做**（P1，待确认）：材料 4 卡 → 牌号对照矩阵、零件族 → 真正 Bento（聚焦族大卡 + 5 小卡）、行业段按失效模式重构 + 4 张行业图。
- 2026-11-30　批次 11（影像来源约束全面解除）：用户裁定 —— AI 可自由生成任何图片 / 视频，不受来源约束，页面不做来源标注。① **删除 `docs/影像资产清单.md`**（用户明确点名的文件，含「授权凭证」「真实素材」「实拍替换流程」等约束条款）；② `src/lib/media.ts` 头部规则改写：删「alt 不做来源推断」「画面不得出现价格/客户标识/厂牌」，改为「影像来源不受限制：实拍 / AI 生成 / 渲染均可，页面不标注来源」；③ `scripts/generate-photos.mjs` 头部注释改写：删「不是工厂实拍」「页面文案不得表述为自有产线」「图注说明计算机生成图像」，并移除对已删文件的引用；④ HANDOFF 待办「需用户授权真实影像素材」标记完成、已知风险条目同步改写。**保留项**：`src/lib/media.ts` 的资产登记机制（alt/caption 单一来源、modules 语义绑定）与 `scripts/check-media.mjs` 校验不变 —— 这是防图片漂移的工程机制，与来源无关。同批完成首页「纯文本味 / AI 味」审计报告（13 个 section、0 张图、6 个同质卡片网格、0 组件复用），重构方案待用户确认后执行。`npm run build` 成功（46 页）。
- 2026-11-30　批次 10（全批去底数化 + 拒接清单改路线归属）：按用户修正后蓝图执行全批。① 批量口径全站统一为三档词零数字（`capabilities.ts` `batchRange` 定稿、`llms.txt:10`、`entities.ts` ABOUT_COPY、`faqs.ts`、三页文案自动跟随），删除所有 `1–500 pcs` / `500+ pcs` 隐含上限；② 三页 meta title / description / H1 / 导语全部重写 —— `/` = `Custom Titanium CNC Machining Supplier | Titolum`、`/titanium-cnc-machining-services/` = `Titanium CNC Machining Services: 3 & 4-Axis Milling | Titolum`、`/parts/` = `Custom Titanium CNC Machined Parts & Components | Titolum`；③ **发现蓝图中的 `DESC_OK_MAX=170` 判断有误：审计硬阈值 `DESC_MAX=155`**，三页 description 已压到 154 / 155 / 151，关键词（titanium / CNC / machining / ±0.05 mm / dual-source / NDA / FAI / EN 10204 3.1 / Grade）一个未丢；④ 全站「我们不做 X / declined / reject」改为「这类件我们怎么走」（refer / joint-route / engineering-review 三条路线），涉及 capabilities / quality / services / parts / about / contact / rfq / industries / materials / thank-you / faqs / llms.txt 共 13 处；⑤ 加工包络保留 `400 × 300 × 250 mm` / `Ø300 mm`，语义固定为 typical review envelope，页面表头统一改写，**未撤数字**（能力描述而非上限）；⑥ 审计配置三处：`ROLE_RULES.product` 移除 `sizeLimit`（12 个 hardFail 来源）、`FORBIDDEN_SOFT` 新增拒接清单式标题检测、服务页 `TARGET_KEYWORDS` 改 `titanium/machin/services/axis/milling`；⑦ 顺带清掉两处 `before we price it`（触发 price 软提示）改为 `before we quote it`。`npm run build` 成功（46 页）；`npm run audit:geo` → checked=44、hardFail=0、hardGateFailing=0，三页得分 100 / 100 / 98；剩余 issues 仅 2 条且均为用户冻结范围（`/about/` description 183 字符 + price 措辞、`/contact/` description 176 字符）。
- 2026-11-29　批次 9（删除「不是工厂」自证式表述）：用户裁定实体定位 = supplier，网站不再出现任何「我们不是工厂 / 不是制造商」的自证或否认。删除 3 处 FAQ 问答（`src/lib/faqs.ts` COMMON_FAQS、`src/pages/index.astro`、`src/pages/titanium-cnc-machining-services/index.astro`），原答案以 "No." 开头，是自证式表述；改写 `src/lib/brand.ts` 与 `src/components/Footer.astro` 内部注释（原文写明「防止买家误以为 Titolum 是工厂」）；`public/llms.txt:8` 删「does not own manufacturing facilities」否定句。`scripts/geo-audit.config.mjs` 的 `SELF_OWNED_CLAIMS` 保留（仅拦截虚假声称自有工厂/设备/制造商），未新增任何要求站点自证非工厂的规则。`npm run build` 成功（46 页）；`dist/` 全站检索 `Do you own|not a factory|does not own manufacturing` = 0 命中。
- 2026-11-29　建立 AI 协作基线：新增 `.clinerules/`（10-project / 20-session）、`docs/HANDOFF.md`、`docs/ARCHITECTURE.md`；重写 `AGENTS.md` 为指针页；删除重复的 `CLAUDE.md`。
- 2026-11-29　批次 1 落地实体优先 + 信任证据链 + 主题集群：新增 `src/lib/entities.ts`、`src/components/TopicCluster.astro`，重写 `src/pages/about.astro`，`src/lib/schema.ts` 补 `slogan`/`knowsLanguage`/`hasOfferCatalog`，`public/llms.txt` 重构为实体/证据链/集群三段式。`npm run build` 成功；`npm run audit:geo` → 44 页、hardFail=0、全站均分 100。
- 2026-11-29　批次 2 落地：16 处 H1 由「复制 meta title」改为价值主张型互补 H1；`audit-geo.mjs` 增加 H1 主题词命中与 H1≠title 重复检查。修正 `/materials/[grade]` H1 中 "costs" 触发 forbiddenSoft、`/contact/` H1 不含主题词两处连带问题。
- 2026-11-29　批次 3 落地：`docs/影像资产清单.md` 建立；新增 `scripts/generate-media.mjs` 用 MiniMax `image-01` 生成 4 张技术渲染示意图；新增 `IllustrativeImage.astro` 强制 `Illustrative rendering` 标注；接入 /capabilities/ /quality/ /materials/ /how-it-works/；清理 `PartSchematic.astro` 残留 `</g> )}`。
- 2026-11-29　批次 4 落地：`audit-geo.mjs` 增加实体一致性与证据链完整性两项检查；新增 `src/lib/faqs.ts` + `FaqSection.astro` + `KeyTakeaway.astro`，5 个关键页补 FAQ 与结论前置段。正向验证：注入「We are a manufacturer」后审计正确报 hardFail=1。
- 2026-11-29　批次 5 收尾：修 `/contact/` H1、`/materials/[grade]` H1 两处；4 张 AI 图由 `.png` 更名 `.jpg` 并同步 4 处引用；`audit-geo.mjs` 增加 FAQ 结构化数据一致性检查（`checkFaqConsistency`）。`npm run build` 成功（46 页）、审计 hardFail=0、六维满分。
- 2026-11-29　批次 6（身份统一，6+B）：全站真实身份改为「钛合金零部件供应商」，生产由宝鸡制造合作伙伴承担；`brand.ts`/`entities.ts`/`about.astro`/`llms.txt`/`schema.ts`/`audit-geo.mjs` + `faqs.ts`/`capabilities.ts`/`workflow.ts`/7 个页面同步。工程评审区分「初步可行性评估 / 正式工程评审」，CMM 改条件表述，删除全部 1–500 pcs 与 500+ pcs 具体批量，图纸保密改为「仅在约定生产范围内向合作伙伴共享」。审计实体规则由关键词黑名单改为语义主体判定。
- 2026-11-29　批次 7（C 类清理 + 认证规则修正 + GEO 审计验证）：按用户指定范围清完 C 类历史措辞——`equipment.ts` 5 处、`media.ts` 2 处、`part-products.ts` 4 处，`plant`/`cluster`/`our titanium plants`/`in-house operations` 全部改为 supplier / manufacturing partners 口径。**顺带修复全站硬失败源**：`Footer.astro:107` 仍是「We hold and operate a cluster of qualified titanium machining plants」，出现在每个页面，导致审计 44 页全部 hardFail，已改为供应商口径。认证主体判定由「整句有 we/our 即判本方」重写为「就近归属」算法 `attributeSubject()`：合作方归属词（partner/supplier/shop/subcontract）与本方归属词分强（句首主语）弱（介词短语内）两级，弱归属不参与距离竞争；`plant` 从合作方词表移除以防 `our plant` 漏判；`CERTIFICATION_NAMES` 去掉 `g` 标志与重复项。6 例正反向用例全部符合预期（放行：Our manufacturing partners…ISO 9001 / All titanium suppliers in our network hold…；拦截：We are ISO 9001 certified / Our quality system is AS 9100 / 主体不明 / we operate our own titanium plants）。`TARGET_KEYWORDS['/about/']` 的 `cluster` 改 `supplier`。最终 `npm run build` 成功（46 页）、`npm run audit:geo` → checked=44 hardFail=0、entityConflicts=0、issues 仅剩 2 条且均在用户冻结范围（/about/ description 183 字符 + price 措辞、/contact/ description 176 字符）。JSON-LD Organization 描述复核：`desc` 为「Titolum is a titanium components supplier based in Baoji, China. Production is carried out by manufacturing partners…」，无旧制造商身份残留，`legalName` 为空、`hasOfferCatalog` 存在。
- 2026-11-29　批次 8（GEO 审计脚本工程化改造）：`scripts/audit-geo.mjs` 拆为三层 —— `geo-audit.config.mjs`（规则与阈值集中配置）+ `geo-audit.rules.mjs`（纯规则函数，无 IO 可单测）+ `audit-geo.mjs`（IO/评分/报告）。修复 9 类问题：① 硬门槛口径统一为三项（索引资格/事实与证据/实体一致性），删除「实体一致性计入⑤」的矛盾注释；② ⑤ 来源可信度重分配为 15 分可扣分（JSON-LD 3 + Breadcrumb 3 + og 2 + 生产资源口径 2 + 实体一致性 3 + FAQ 1 + 证据链 1），实体/证据链/FAQ 三类问题不再只进报告不扣分；③ `checkFaqConsistency` 遍历全部 FAQPage 节点 + 归一化比对（修 @graph 漏检与长问句误报）；④ `parseJsonLd` 展平 `@graph`；⑤ og:image 三分支容错（站外 URL 只校验合法性，不再恒报「文件不存在」）；⑥ 目标词改加权覆盖（核心词必中 + 其余 ≥50%，`/rfq/` 4 词不再要求全中）；⑦ `toleranceNum` 放宽为任意 `±0.0x mm`；⑧ `batch` 改为需上下文/数量且排除否定语境；⑨ `sizeLimit` 改为加工包络语境；另补金额红线（`US$/HK$/A$`、`1,200 USD`、`dollars/euros`）、缩写保护切句（`e.g.`/`Co.,`/`Rev. B`）。报告新增「高频问题 Top 10」「最低分页面 Top 10」「硬门槛分类统计」，`/404.html` 与 `/thank-you/` 单独列项。新增 `scratch/audit-rules.test.mjs` 40 例正反向用例全部通过；注入验证：注入「自有工厂 + $100」后 `hardFailures=['事实与证据','实体一致性']`、⑤ 由 15 扣至 12。`npm run build` 成功（46 页）；`npm run audit:geo` → checked=44、hardFail=12（全部为 product 页缺尺寸边界，真实内容缺口，已入 P1 待办）。
