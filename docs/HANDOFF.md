# HANDOFF · 当前状态交接

> 唯一事实来源。新会话第一条指令即读本文件 + `.clinerules/10-project.md`。
> 只读"当前状态"区，不回放历史日志。

## 基线速览（免读代码）
- 站点：titolum-site，钛加工业务官网，Astro 7 + Tailwind 4，静态输出 `dist/`。
- 路由 46 页（`/`、`/about`、`/capabilities`、`/case-studies`、`/industries`、`/materials`、`/parts`、`/quality`、`/rfq`、`/thank-you` 等）。
- 业务数据在 `src/lib/*.ts`（12 个模块），页面在 `src/pages/`，组件在 `src/components/`，骨架在 `src/layouts/`。
- 构建：`npm run build` → 成功即终止；部署：`npm run deploy`（Cloudflare Workers）。

## 当前任务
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
- [x] 批次 6：身份统一为「钛合金零部件供应商」（6+B 范围），审计实体规则改为语义主体判定
- [x] 批次 7：C 类历史措辞清理（equipment/media/part-products）+ Footer 全站硬失败修复 + 认证主体「就近归属」规则 + 6 例正反向验证
- [x] 批次 8：GEO 审计脚本三层拆分（config/rules/main）+ 9 类误判漏判修复 + 硬门槛三项化 + ⑤ 可扣分 + 报告增强 + 40 例单测
- [ ] **P1（新暴露，真实内容缺口）**：12 个 product 角色页缺「尺寸边界」事实 → 审计 hardFail=12。收紧 `sizeLimit` 正则后暴露：这些页面确实没有写最大加工包络（`Up to 400 × 300 × 250 mm` / `Up to Ø300 mm` 只在 `/capabilities/` 与 FAQ 里）。可选修法：① 在 product 页加入 `CAPABILITIES.maxPartSize` 表述；② 或把 `sizeLimit` 从 product 的 required 降级为非硬门槛（需用户裁决口径）
- [ ] **P2（既有）**：`/about/` description 183 字符、`/contact/` description 176 字符超 170 上限（用户冻结范围，未改）
- [ ] **仍未闭环的口径残留（范围外，待授权）**：`src/lib/workflow.ts:144` `Run production in the plant`；`src/pages/industries/index.astro:84` 与 `src/pages/industries/[industry].astro:118` `Manufacturing time at the plant`；`src/pages/materials/index.astro:111` 同款；`src/pages/titanium-cnc-machining-services/index.astro:240` `The plant that runs your order`。这些「plant」指合作方工厂，语义正确但与 C 类清理口径不统一，需确认是否统一改为 `supplier` / `manufacturing partner`。
- [ ] **未改的旧身份残留**：`src/lib/media.ts` 文件名 `machining-floor.jpg` 与 id `machining-floor`（仅内部标识与文件命名，页面文案已无「our cluster」表述）；`src/lib/entities.ts:25` `the same Baoji titanium cluster`（指宝鸡钛产业聚集区，非自有工厂集群，语义正确）。
- [ ] **待供应商确认的事实项**：① 实际可承接批量上限（原 1–500 pcs / 500+ pcs 档已删，改为条件表述）；② 是否具备可安排的 CMM 检测资源（现为「按图纸或检验计划可安排」的条件表述）；③ 合作工厂是否具备体系认证（本轮一律未写）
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
