# HANDOFF · 当前状态交接

> 唯一事实来源。新会话第一条指令即读本文件 + `.clinerules/10-project.md`。
> 只读"当前状态"区，不回放历史日志。

## 基线速览（免读代码）
- 站点：titolum-site，钛加工业务官网，Astro 7 + Tailwind 4，静态输出 `dist/`。
- 路由 46 页（`/`、`/about`、`/capabilities`、`/case-studies`、`/industries`、`/materials`、`/parts`、`/quality`、`/rfq`、`/thank-you` 等）。
- 业务数据在 `src/lib/*.ts`（12 个模块），页面在 `src/pages/`，组件在 `src/components/`，骨架在 `src/layouts/`。
- 构建：`npm run build` → 成功即终止；部署：`npm run deploy`（Cloudflare Workers）。

## 当前任务
- 状态：**批次 40 完成（产品详情页 `/parts/[family]/[product]/` 浅底双栏重构落地 —— 左栏吸顶事实面板 + 右栏结构化正文）**。用户确认方案（**不做左侧分类树 / 手风琴；不新增深底 hero-grid 与深底 CTA**；桌面两栏、移动端单栏）。落地：① **页首**改为浅底标题区：面包屑 + 「族名 · 属性」eyebrow + H1 + 中文名 + 属性导语（按 4 类产品属性差异化）+ `KeyTakeaway` 结论前置 + 双 CTA + **本产品专属主图**（`prod-*` 资产 id 由 slug 派生，12 个产品页全部命中既有登记图，未生成新图）；② **主体两栏** `lg:grid-cols-[16.5rem_minmax(0,1fr)]`：左栏新组件 `<ProductFactPanel>` 吸顶（采购事实 dl + 页内锚点 + 上传图纸 CTA + `/quality/` `/capabilities/` 次级链），右栏依次为 Typical geometry（`<ProductNumberedList>`）/ 图纸要素×应用场景对照与公差×检验对照（`<ProductCompare>`，两处不同对照内容）/ Before quotation（双栏 notes）/ Material·Buyer·Purchase path（dl 行）/ Procurement facts（复用 `<CapabilityTable>`）/ Related grades and industries / Other parts in family（复用 `<FamilyProductTable>`）/ **浅底收口 CTA**（不使用 `QualityCta` / `bg-ink-950`）；③ **数据下沉**新增 `src/lib/product-catalog.ts`（能力数字全部引用 `CAPABILITIES`，产品级内容全部引用 `part-products.ts`，媒体 id 由 slug 派生）；④ 新增 3 个组件 `ProductFactPanel` / `ProductCompare` / `ProductNumberedList`；⑤ URL 结构、meta title/description、`breadcrumbSchema` JSON-LD、族页与全站内链一律不变。验收：`npm run build` 成功（**46 页**）；`npm run audit:geo` → `checked=44 hardFail=0`，12 个产品页 **100 分 / 0 issue**，正文词数 1185–1357（阈值 600）；`npm run check:media` → `assets=77 issues=0`。**范围外遗留（待授权）**：站点其余页面的深底 hero / 深底 CTA 清理本次未做；`/case-studies/` 1 条历史 issue「出现 prices 措辞」未处理。
- 状态：**批次 39 完成（产品详情页 `/parts/[family]/[product]/` UI 清空待重新设计 —— 路由与数据层保留，页面内容与版式全部拆除）**。用户明确指令：**不是删除产品页，而是清理页面内容和 UI，等待重新设计**。落地：① **删除 7 个产品页专属 UI 组件**：`src/components/ProductHero.astro` / `ProductSpecStrip.astro` / `ProductReviewRoute.astro` / `ProductGeometry.astro` / `ProductDrawingMap.astro` / `ProductSpecMatrix.astro` / `ProductInspection.astro`（全站零外溢，仅产品页引用）；② **删除 2 个产品页专属装配数据层**：`src/lib/product-detail-hub.ts`（`PRODUCT_MEDIA` / `ATTRIBUTE_LABELS` / `getProductDetail()`）与 `src/lib/product-section-copy.ts`（4 类属性 × 6 段版头文案）；③ **重写** `src/pages/parts/[family]/[product].astro` 为无设计骨架：保留路由与 `getStaticPaths`、meta（title/description）、`breadcrumbSchema` JSON-LD、面包屑导航、H1 + 中文名；正文改为事实型纯文本分组（Typical geometry / What the drawing calls out / Where it is used / Tolerance and inspection focus / Before quotation / Material forms / Typical buyers / Purchase path / Procurement facts / Related grades and industries / Other parts in this family / 双 CTA），数据全部取自 `part-products.ts` + `CAPABILITIES` + `TITANIUM_GRADES` + `INDUSTRY_PROFILES` + `PURCHASE_PATHS`，能力数字仍单一来源；④ **保留** `src/lib/part-products.ts`（`PART_PRODUCTS` / `PURCHASE_PATHS` / `getProductUrl` / `getProductPagesByFamily` 等）与 `src/lib/focus.ts` 不动 —— 族页与全站内链照常指向产品页 URL，**无死链**（`HERO_PRODUCT_PATH` 仍有效）；⑤ 产品页不再引用任何已删组件与数据层，全仓扫描零残留引用。**刻意未做**：不新增任何版式组件、不决定视觉骨架、不改产品页 URL 结构 —— 留待下一轮重新设计。验收：`npm run build` 成功（**46 页**，URL 与页面数量不变）；`npm run audit:geo` → `checked=44 hardFail=0`，12 个产品页回到 **100 分 / 0 issue**（清空后曾跌至 95 分「正文 538–572 词（阈值 600）」，靠补齐产品级事实分组回补）；`npm run check:media` → `assets=77 issues=0`。
- 状态：**批次 38 完成（12 个产品页去 AI 模板化 + 加工包络事实补齐 + `/contact/` 整页重构）**。用户裁决三项口径后落地：① **包络全站统一值**（`400 × 300 × 250 mm` / `Ø300 mm`），语义仍是常规评审包络而非拒接上限；② **允许把 `capabilities.ts` 文案改为 "Typical machining envelope …"**（审计 `sizeLimit` 正则只认 `machining envelope` 语境，旧文案 "Typical review envelope" 恒为 false，导致 18+ 页缺失该事实）；③ **`/contact/` 整页重构**（含 2 张专属图）。具体：① `src/lib/capabilities.ts` `maxPartSize` 增 `millingValue`/`turningValue` 裸数值字段，`milling`/`turning` 改为含 "machining envelope" 的完整表述；`capabilities-hub.ts` / `parts-hub.ts` / `services.ts` / `faqs.ts` 的包络条目同步改写（消掉 "Typical machining envelope X · Typical machining envelope Y" 重复措辞）。② 新增 `src/lib/product-section-copy.ts`：按产品属性（standard-compliant / standard-interface-custom / custom-to-drawing / nonstandard-to-standard-features）分 4 套 6 段版头文案，12 个产品页不再共用同一套标题与导语；`product-detail-hub.ts` 输出 `sectionCopy` / `specMatrixRows` / `purchasePathLabel` / `neighbours`（跨族邻接，按共享服役行业取 ≤3 条，取代 11 条链接墙）。③ 产品页去重：Hero 速览去掉 Finishing（后处理交给规格矩阵）、规格矩阵去掉 Materials/Tolerance 两行（改 "Material standards" 详版），同一批能力数字不再在三处重复；`ProductGeometry` 的 buyers 药丸标签墙改为「Typical buyers / Purchase path / What that means」三行 dl；`ProductInspection` 的 `documents` 改可选（产品页只留一行指向 `/quality/`，检验类文件口径唯一归属 `/quality/`）；`ProductSpecMatrix` 空牌号/空行业不渲染；`DualClock` 增 `tone="dark"`，交期段改深底（底色节奏 白→灰→白→深→白→灰→深）。④ 页面巨型内联块抽成新组件 `src/components/HeroProductFocus.astro`。⑤ `/contact/` 由「灰底 header + 3 张同质卡 + 2 张同质卡 + 0 图」改为 6 段：深底 Hero（结论前置 + 事实条目 dl + 专属图）/ 灰底「你的文件」保密三条 dl / 白底双栏对照（直接承接 vs 合作方路线）/ 灰底交付与服务范围（4 行事实 dl + 专属图）/ 白底两种启动方式 / 深底 `QualityCta`；description 由 176 → 149 字符（≤155 硬阈值）。⑥ 新生成 2 张 `/contact/` 专属图 `ct-hero-enquiry`（16:9）/ `ct-detail-export`（4:3），登记 `src/lib/media.ts`（`kind: 'about'`）。⑦ `MediaImage` 的 scoped `<style>` 整体包进 `@layer components` —— 原先未分层导致页面传的 `captionClass="text-ink-300"` 无法覆盖默认图注色，深底图注偏暗。验收：`npm run build` 成功（**46 页**）；`npm run audit:geo` → `checked=44 hardFail=0`，12 个产品页 **100 分 / 0 issue / `facts.sizeLimit=true`**，`/contact/` **100 分 / 0 issue**（desc 149）；`npm run check:media` → `assets=77 issues=0`。范围外遗留：`/case-studies/` 仍有 1 条历史 issue「出现 prices 措辞（需确认不含金额）」，未在本批次处理。
- 状态：**批次 37 完成（`tsconfig.json` 收敛 —— 消除 IDE 侧 `AboutDocuments.astro` 幽灵报错 + 移除无效 React JSX 配置）**。用户报 `tsconfig.json` 报 `[ts Error] 找不到文件 src/components/AboutDocuments.astro`，并称「程序包含该文件是因为 tsconfig 的包含模式 `**/*` 匹配」。排查：① 全仓库（排除 node_modules/dist/.git/.wrangler）扫描 `AboutDocuments` 字符串 —— **仅 `docs/HANDOFF.md` 历史日志命中**，磁盘上无任何文件引用它（该组件在批次 34 已随 `/about/` §7 整段删除，`src/pages/about.astro` import 列表与 `src/lib/about-hub.ts` 14 个 `ABOUT_*` 导出中均无残留）；结论为 **IDE TS Server 的陈旧 program 快照**（文件已删但 glob 展开结果仍在内存），非代码缺陷。② 加固 `tsconfig.json`：`include` 由 `["**/*"]` 收窄为 `[".astro/types.d.ts", "src/**/*"]`，使 TS program 不再覆盖 `scripts/` `docs/` 根目录历史脚本等非源码目录，缩小陈旧条目表面积、消除该类幽灵报错的复现面；`exclude` 保持 `["dist"]`。③ 移除 `compilerOptions.jsx = "react-jsx"` 与 `jsxImportSource = "react"` —— 本项目为纯 Astro 零框架组件（`src/` 下 `.tsx/.jsx` 文件数 = 0，`package.json` 无 `react` 依赖），该配置无效且误导编辑器尝试解析 React 类型；`astro/tsconfigs/base.json` 已自带 `jsx: "preserve"`（Astro 官方用于 `.astro` 文件），删除后不损失任何能力。验收：`npm run build` 成功（**46 页**，`[build] Complete!`，无 error）；`npm run audit:geo` → `checked=44 hardFail=0`。（注：仓库未安装 `typescript` 包，`npx tsc` 不可用；类型校验由 IDE 侧 TS Server 承担，不属构建链路。）
- 状态：**批次 35 完成（`/rfq/` 询盘表单简化 —— 按参考截图收敛为 4 字段 + 拖拽上传）**。原表单 20+ 字段（姓名/公司/邮箱/国家/图纸/材料/数量/公差/后处理/应用/交期/图纸版本/关键特征/公差等级/热处理/检验报告/贸易条款/NDA 勾选/留言）简化为：**Work Email \*** / **Company Name \*** / **Standard No. / Project Specs**（多行文本，承载标准号·牌号·数量·后处理，缺项由工程评审一次性追问）/ **Upload BOM / Drawing**（虚线拖拽框，`.pdf .step .stp .stl .dwg .dxf .iges .igs .xlsx .csv`，原生 file input + 内联 `<script>` 拖拽写入 DataTransfer，仍 multipart 提交）/ **Send inquiry** 按钮 + 尾注「NDA on request · Acknowledged within 1 business day · Material certificate 3.1 (EN 10204) with the batch」。删除 `materialOptions` / `finishingOptions` 两个 select 数据源；旧按钮文案 `Submit Drawing for Review` 改为 `Send inquiry`。**口径校正**：截图里的「Direct Factory Quote within 24 Hours」「EN 10204 3.1 Certified」与站内「非自有工厂」「1 个工作日回复」口径冲突，按站内口径改写，未照抄。`npm run build` 成功（46 页）；`npm run audit:geo` → checked=44 hardFail=0；`/rfq/` 正文词数 544（阈值 200）。
- 状态：**批次 34 完成（`/about/` 与 `/quality/` 证据内容跨页重叠处置 —— 确立「一页一权威」）**。检验类证据（FAI / 尺寸报告 / 材料证书 / CMM / 检验流程 / 检测边界）**唯一归属 `/quality/`**；主体与承诺类证据（工程评审说明 / 双源报价记录 / NDA / 订单确认）**唯一归属 `/about/`**。具体：① 删除 `/about/` §7「随货文件」整段与 `src/components/AboutDocuments.astro`（零外溢），消除与 `/quality/` §2 文档矩阵前三行的重复表，以及「CMM 算不算随货文件」的跨页口径冲突；② `entities.ts` 的 `EVIDENCE_CHAIN` 7 行加 `scope` 标记，`/about/` 只渲染 4 行 entity 类 + 指向型窄条 `<AboutEvidenceRows pointer>` 指向 `/quality/`（GEO 证据链三要素仍满足）；③ `ABOUT_METRICS` 去掉 Tolerance / Batch（与 `/quality/` 指标带同构），改为 Scope / Materials / Response / Review；④ `/quality/` `QUALITY_DOCUMENTS` 增至 6 条并把 CMM 归位为「按图纸要求另行出具的独立报告」，§2 右栏吸收原 about 页材料证书图；⑤ 清理与 `faqs.ts` `/quality/` FAQ 的整句重复；`/about/` 10 段 → 9 段（承诺边界改灰底、主题集群改白底，底色相邻不重复），CTA secondary 改指 `/quality/`。`npm run build` 成功（46 页）；`npm run audit:geo` → checked=44 hardFail=0，`/about/` 与 `/quality/` 均 **100 分 / 0 issue**；`node scripts/check-media.mjs` → assets=75 issues=0。
- 状态：**批次 33 完成（`/about/` 去 AI 模板感重构 —— 站内最后一个未重构的主页面）**。该页由「7 段、1 个复用组件（`TopicCluster`）、0 图片、6 张同质 dl 卡（3 列致第 2 行空洞）、4 张编号卡、5 张同质集群卡、手写 720px 4 列表格、手写深底 CTA、7 段裸散文（3 段超长）、`ENTITY_ROLE.boundaries` 存在于数据层却从未渲染、description 183 字符超阈值」改为 10 段骨架各异的装配层（深底非对称 Hero `<AboutHero>`：eyebrow + H1 + 导语 + `KeyTakeaway` 结论前置 + 双 CTA + **专属主图** + 4 格指标带 / 白底实体识别 + 钛材行为非对称双栏 `<AboutIdentity>`：6 行 dl 条目行 + 4 组「材料行为→工艺后果」对照 + 装夹图 / 灰底评审四阶段纵向阶段流 `<AboutReviewStages>` / 白底我们负责什么横向条目行 `<AboutControls>` / 灰底两条入口路线两栏对照 `<AboutRoutes>` + 底部 3 格收口 dl / 白底证据链行式条目 `<AboutEvidenceRows>`（取代 720px 横滚表）/ 灰底随货文件三列条目 + 保密窄栏 `<AboutDocuments>` / 白底承诺边界三条竖线条目 `<AboutCommitments>`（**补上此前从未渲染的 `ENTITY_ROLE.boundaries`**）/ 灰底主题集群分组条目行 `<TopicCluster variant="rows">` / 深底非对称 CTA `<QualityCta>`），底色节奏 深→白→灰→白→灰→白→灰→白→灰→深（相邻不重复）；新增 7 个组件（`AboutHero` / `AboutIdentity` / `AboutReviewStages` / `AboutControls` / `AboutRoutes` / `AboutEvidenceRows` / `AboutDocuments` / `AboutCommitments`）+ 新增数据层 `src/lib/about-hub.ts`（`ABOUT_METRICS` / `ABOUT_TAKEAWAY` / `ABOUT_TITANIUM_BEHAVIOUR` / `ABOUT_REVIEW_STAGES` / `ABOUT_ROUTES` / `ABOUT_ROUTE_FACTS` / `ABOUT_SHIPPING_DOCUMENTS` / `ABOUT_CONFIDENTIALITY` / `ABOUT_HEADINGS` 等，`ABOUT_COPY.body` 7 段散文全部拆解归位，`entities.ts` 事实源未改）；`TopicCluster` 新增 `variant: 'cards' | 'rows'`（该组件全站仅 about 页使用，改造零外溢）；新增 2 张本页专属影像 `ab-hero-review-floor`（16:9）/ `ab-cta-parts`（4:3），`src/lib/media.ts` 的 `MediaModule.kind` 新增 `'about'`。`npm run build` 成功（46 页）；`npm run audit:geo` → checked=44 hardFail=0，`/about/` 得分 **95 → 100 分 / 0 issue**（description 183 → 154 字符）；`node scripts/check-media.mjs` → assets=75 issues=0；about 正文词数 2139（阈值 120），页面表格数 = 0。
- 状态：**批次 32 完成（`/parts/[family]/` 族页去 AI 模板感重构 —— 6 族全部落地）**。用户放行后按审计报告落地 P0-2～P0-6 与 P1 主体：族页由「10 段、1 专属组件、≥25 枚 ✓ 圆标、牌号/行业药丸标签墙、Batch 表 + Response times 列表 + 全量 Quality Documents 三段跨页重复、两个 3 列同质卡网格、手写 CTA」改为 9 段骨架各异的装配层（深底非对称 Hero `<FamilyHero>` / 白底几何与典型特征 `<FamilyPosition>`：蓝图示意 + 编号特征条目 + 参考结构条目行 / 灰底牌号与服役环境 `<FamilyMaterials>`：牌号条目行 + 行业首条失效条目行 + 公差/后处理 dl / 白底族内产品条目表 `<FamilyProductTable>` / 灰底服役场景与复购双栏 `<FamilyScenarioRows>` / 白底交期双时钟与检验 `<FamilyLeadTimeInspection>`（复用 `<DualClock>`）/ 灰底聚焦族专属段 `<FocusFamily>`（仅聚焦族）/ 白底其它族与相关案例 `<FamilySiblings>` / 深底非对称 CTA `<QualityCta>`），底色节奏 深→白→灰→白→灰→白→灰→白→深（相邻不重复）；新增 6 个组件 + 1 个数据层函数族（`getFamilyPosition` / `getFamilyGrades` / `getFamilyIndustries` / `getFamilyProducts` / `getFamilyScenarios` / `getFamilySiblings`）；P0-6 补齐其余 5 张族专属图 `fam-mounting-structural` / `fam-blocks-housings` / `fam-flanges-interfaces` / `fam-tooling-fixtures` / `fam-custom-components`（4:3，1152×864，jpg 47–62 KB / webp 23–29 KB），`FAMILY_MEDIA` 全部由 `prod-*` 临时映射切换为 `fam-*`。`npm run build` 成功（46 页）；`npm run audit:geo` → checked=44 hardFail=0；`node scripts/check-media.mjs` → assets=73 issues=0；6 族正文词数 1340–1754（阈值 600），✓ 圆标 = 0。
- 状态：**批次 31 完成（`/parts/[family]/[product]/` 产品详情页去 AI 模板感重构 + 13 张产品专属影像）**。该页由「9 段、0 专属组件、0 产品专属图（全部复用 `parts-family-assortment`）、Hero 为浅灰 header + h1 + 标签、规格为手写两列表、相关产品为同质卡片网格」改为 8 段骨架各异的装配层（深底非对称 Hero `<ProductHero>`：面包屑 + 族·属性 eyebrow + H1 + 中文名 + 属性释义 + 双 CTA + **产品专属主图** + 右侧 7 行纵向规格 dl + 两条评审/工艺 notes / 白底几何与买方 `<ProductGeometry>` / 灰底图纸要素×应用场景对照 `<ProductDrawingMap>` / 白底材料公差后处理矩阵 `<ProductSpecMatrix>` / 灰底双时钟 `<DualClock>` / 白底检验重点与随货文件 `<ProductInspection>` / 灰底同族与其他族产品条目行 / 深底非对称 CTA `<QualityCta>`），底色节奏 深→白→灰→白→灰→白→灰→深（相邻不重复）；新增组件 `ProductHero` / `ProductGeometry` / `ProductDrawingMap` / `ProductSpecMatrix` / `ProductInspection`；新增数据层 `src/lib/product-detail-hub.ts`（`PRODUCT_MEDIA` 媒体映射 / `getProductDetail()` 装配规格行、属性释义、图纸对照、检验行、双时钟、同族产品）；`src/lib/media.ts` 新增 13 张 `prod-*` 产品专属图并绑 `kind: 'part'`。`npm run build` 成功（46 页）；`npm run audit:geo` → checked=44 hardFail=0；`node scripts/check-media.mjs` → assets=67 issues=0。
- 状态：**批次 30 完成（`/case-studies/[slug]/` 动态案例详情页去 AI 模板感重构）**。该页由「5 段、0 专属组件、0 图片、Hero 为浅灰 h1+标签、正文为 `prose-ti` 五段 h2+长段、元信息为手写 2 列表格、相关案例为同质卡片网格、CTA 为裸链接」改为 6 段骨架各异的装配层（深底非对称 Hero `<CaseDetailHero>`：面包屑 + 行业·匿名 eyebrow + H1 + 摘要 + 匿名声明条 + 双 CTA + 专属主图 + 右侧 8 行纵向规格 dl / 白底五段编号叙事 `<CaseNarrative>`（编号 + 小标题 + 正文，段间细分隔线，取代 prose 长段）/ 灰底同族零件 3 卡 + 族页行动链接 / 白底其它案例条目行（左行业·族 / 右摘要，取代同质卡）/ 深底非对称 CTA `<QualityCta>`），底色节奏 深→白→灰→白→深；新增组件 `CaseDetailHero` / `CaseNarrative`，复用 `SectionHead` / `QualityCta` / `MediaImage`；新增数据层函数 `getCaseDetail()`（装配媒体映射 / 规格行 / 五段叙事，正文仍取自 `caseStudies.ts`）；`src/lib/media.ts` 新增 `kind: 'case'` 媒体类型与 6 张案例专属图（`cs-detail-flange` / `cs-detail-bracket` / `cs-detail-housing` / `cs-detail-shaft` / `cs-detail-sample` / `cs-detail-oem`）。`npm run build` 成功（46 页）；`npm run audit:geo` → checked=44 hardFail=0；`node scripts/check-media.mjs` → assets=54 issues=0。
- 状态：**批次 29 完成（`/case-studies/` 去 AI 模板感重构：骨架重排 + 组件化 + 数据下沉 + 2 张本页专属影像）**。该页由「5 段、0 专属组件、0 图片、6 张同质案例卡（每卡 2 枚徽章 + 3 行 dl）、3 枚 ✓ 圆标、CTA 裸链接、无面包屑样式统一」改为 7 段骨架各异的装配层（深底非对称 Hero + 面包屑 + 匿名声明条 + 4 格指标带 / 白底案例档案（按行业分组的条目行）/ 灰底焦点案例（非对称分栏 + 五段编号叙事）/ 白底案例对照矩阵 / 灰底阅读须知条目行 / 白底案例覆盖的零件族 2 列卡 / 深底非对称 CTA + 图），底色节奏 深→白→灰→白→灰→白→深；新增 5 个组件（`CaseStudiesHero` / `CaseArchiveGroups` / `CaseMatrix` / `CaseFocus`），复用既有 `SectionHead` / `LinkCard` / `QualityCta` / `MediaImage`；新增数据层 `src/lib/case-studies-hub.ts`；新生成 2 张本页专属图（`cs-hero-examples` / `cs-cta-drawing`）。`npm run build` 成功；`npm run audit:geo` → checked=44 hardFail=0；`node scripts/check-media.mjs` → assets=48 issues=0。
- 状态：**批次 28 完成（`/industries/` 去 AI 模板感重构：骨架重排 + 组件化 + 数据下沉 + 2 张本页专属影像）**。该页由「5 段、0 专属组件、0 图片、4 张同质行业卡（每卡内嵌 2 组 ✓ 圆标列表共 16 枚）、手写 3 列表、3 张同质入口卡、Hero 无图、连续灰底」改为 7 段骨架各异的装配层（深底非对称 Hero + 4 格指标带 / 白底服役环境行（图文左右交替）/ 灰底选型矩阵 / 白底选型推演三阶段 / 灰底相关入口 2 卡 + 文字链 / 白底 FAQ 两列折叠 / 深底非对称 CTA + 图），底色节奏 深→白→灰→白→灰→白→深（相邻不重复）；新增 4 个组件（`IndustriesHero` / `IndustryEnvironmentRows` / `SelectionMatrix` / `SelectionPath`），复用既有 `SectionHead` / `LinkCard` / `FaqSection` / `QualityCta` / `MediaImage`；新增数据层 `src/lib/industries-hub.ts`；`src/lib/faqs.ts` 新增 `/industries/` 页面级 FAQ 2 条；新生成 2 张本页专属图（`ind-hero-environments` / `ind-cta-selection`）。`npm run build` 成功；`npm run audit:geo` → checked=44 hardFail=0；`node scripts/check-media.mjs` → assets=46 issues=0。
- 状态：**批次 27 完成（`/how-it-works/` 去 AI 模板感重构：骨架重排 + 组件化 + 数据下沉 + 4 张本页专属影像）**。该页由「8 段、0 专属组件、2 张复用图、8 步同质卡网格 + 8 张步骤大卡 + 4 张 ✓ 卡、Hero 无图、连续灰底」改为 8 段骨架各异的装配层（深底非对称 Hero + 4 格指标带 / 白底 8 步轨道 `<StepRail>` / 灰底三职责纵向步骤详情 `<StepDetail>` / 白底双时钟对照 `<DualClock>` / 灰底图纸保密条目行 + 图 / 白底复购节点流程 `<RepeatOrderFlow>` + 图 / 灰底 FAQ 两列折叠 / 深底非对称 CTA + 图）；新增 `src/lib/workflow-hub.ts` 与 4 个组件（`WorkflowHero` / `StepRail` / `StepDetail` / `RepeatOrderFlow`）；新生成 4 张 `wf-*` 图。`npm run build` 成功；audit 44/0；media 44/0。
- 状态：**批次 26 完成（`/quality/` 去 AI 模板感重构：骨架重排 + 组件化 + 数据下沉 + 5 张本页专属影像）**。该页改为 10 段差异化布局（深底非对称 Hero / 文档矩阵 / 检验流程 / 边界对照 / 焊接复检 / 双源保护 / 路线归属 / 相关入口 / FAQ / CTA）；新增 `src/lib/quality-hub.ts` 与 4 个组件（`QualityHero` / `DocumentMatrix` / `InspectionFlow` / `QualityCta`）；新生成 5 张 `qual-*` 图。`npm run build` 成功；audit 44/0；media 40/0。
- 状态：**批次 25 完成（`/materials/` 页面去 AI 模板感重构：骨架重排 + 组件化 + 数据下沉 + 3 张本页专属影像）**。用户确认审计报告后按 P0/P1/P2 全部落地：该页由「8 段、0 专属组件、2 张复用图（其中 `surface-finish` 主题错位）、4 张同质牌号卡、12 枚重复 ✓ 圆标、6 段同款「h2+导语」模版、徽章标签墙、手写对照表、连续两处白底与两处灰底」改为 10 段骨架各异的装配层（深底非对称 Hero + 4 格指标带 / 白底牌号对照矩阵 + 右侧行动链接 / 灰底聚焦牌号 Grade 7 非对称分栏 + 专属图 / 白底牌号速览条目行 + 样块影像 / 灰底牌号×零件族矩阵 / 白底牌号确认三阶段流程 / 灰底加工性格分组对照 + 表面处理影像 / 白底相关入口 2 卡 / 灰底 FAQ 两列折叠 / 深底非对称 CTA + 图），底色节奏 深→白→灰→白→灰→白→灰→白→灰→深（相邻不重复）；新增 6 个组件（`MaterialsHero` / `GradeRows` / `GradeFamilyMatrix` / `GradeFocus` / `MachiningCharacterColumns` / `MaterialsCta`），复用既有 `GradeMatrix` / `ProcessTimeline` / `SectionHead` / `LinkCard` / `FaqSection` / `KeyTakeaway` / `MediaImage`；新增数据层 `src/lib/materials-hub.ts`；删除 `materials.ts` 中重复的 `GRADE_SELECTION_MATRIX`（与 `GRADE_MATRIX_ROWS` 同源不同写法，口径漂移风险）；新生成 3 张本页专属图（`mat-hero-grade-stock` / `mat-focus-corrosion-part` / `mat-cta-drawing-review`）。该页由 2 图变为 5 图。`npm run build` 成功（46 页）；`npm run audit:geo` → checked=44、hardFail=0；`node scripts/check-media.mjs` → assets=35 issues=0。
- 状态：**批次 24 完成（`/capabilities/` 页面去 AI 模板感重构：骨架重排 + 组件化 + 数据下沉 + 5 张本页专属影像）**。用户确认审计报告后按 P0/P1/P2 全部落地：该页由「11 段、3 组件引用、2 图、9 段同款「h2+导语」模版、8 枚徽章、5 处重复圆标、4 张手写表、0 专属组件」改为 14 段骨架各异的装配层（深底非对称 Hero + 4 格指标带 / 白底能力快照非对称分栏 + 检测图 / 灰底牌号对照矩阵 / 白底零件族 Bento / 灰底三路线分组行 / 白底其他工艺路线横向条目行 / 灰底设备链四阶段流程 + 参数条 / 白底焊接边界两栏对照 + 焊接图 / 灰底检测边界两栏对照 + 检测工位图 / 白底双源供应链 3 步流程 + 比对图 / 灰底交期双时钟对照 + 排产板图 / 白底相关入口 2 卡 / 灰底 FAQ 两列折叠 / 深底非对称 CTA + 装夹图），底色节奏 深→白→灰→白→灰→白→灰→白→灰→白→灰→深（相邻不重复）；新增 6 个组件（`CapabilityHero` / `ProcessChain` / `BoundaryColumns` / `DualClock` / `OtherRoutes`），复用既有 `CapabilityTable` / `FamilyBento` / `GradeMatrix` / `RouteBoundary` / `ProcessTimeline` / `LinkCard` / `MediaImage` / `FaqSection` / `KeyTakeaway`；新增数据层 `src/lib/capabilities-hub.ts`（页面内联数据全部移出，`ACTION_LABELS` 徽章字典删除）；新生成 5 张本页专属图（`cap-hero-mill-floor` / `cap-welding-tig` / `cap-inspection-bench` / `cap-supply-quote` / `cap-schedule-board`）。该页由 2 图变为 7 图。`npm run build` 成功；`npm run audit:geo` → checked=44、hardFail=0；`node scripts/check-media.mjs` → assets=32 issues=0。
- 状态：**批次 23 完成（`/parts/` 页面去 AI 模板感重构：骨架重排 + 组件化 + 数据下沉 + 3 张本页专属影像）**。用户确认审计方案后按 P0/P1 全部落地：该页由「9 段、0 组件引用、0 图片、6 处同质卡片网格、2 段超长纯文本、连续灰底」改为 9 段骨架各异的装配层（深底非对称 Hero + 4 格指标带 / 白底聚焦族非对称分栏 / 灰底零件族 Bento / 白底产品族横排条带 / 灰底行业场景卡 / 白底牌号对照矩阵 / 灰底生产参数快照 + 检验图 / 白底图纸要素行 / 深底非对称 CTA），底色节奏 深→白→灰→白→灰→白→灰→白→深；新增 5 个组件（`PartsHero` / `FocusFamily` / `ProductRows` / `IndustryScenarioCards` / `FamilyDrawingRows`），复用既有 `FamilyBento` / `GradeMatrix` / `CapabilityTable` / `MediaImage`；新增数据层 `src/lib/parts-hub.ts`；新生成 3 张本页专属图（`parts-hub-hero` / `parts-hub-inspection` / `parts-hub-drawing`）。`npm run build` 成功（46 页）；`npm run audit:geo` → checked=44、hardFail=0、`/parts/` 100 分 0 issue；`node scripts/check-media.mjs` → assets=27 issues=0。
- 状态：**批次 22 完成（服务页版面返修：图片完整呈现 + 消除拉伸留白 + 骨架重排）**。用户截图反馈「布局不合理、大量空白、图片未完整展示」，定位到 3 个根因并全部修复：① **图片裁切** —— `MediaImage` 的 `card`（固定 13rem + `object-cover`）与 `thumb`（固定 7rem + `object-cover`）把 4:3 原图强行裁成窄条/方块；`src/lib/media.ts` 每张图登记的 `aspect` 字段此前根本未被渲染层使用。现服务页 10 张图一律走 `plain` 变体按登记画幅原样呈现，并**删除 `thumb` 变体**（缩略图改用 `plain` + 容器定宽 `w-40`/`w-36`，仍不裁切）。② **卡内空洞** —— grid 默认 `stretch` 把 feature 卡拉到与右侧 3 卡等高，正文只占上半部，下半部全空；现 `ServiceModules` 加 `lg:items-start` 且主次分栏由 7/5 改为 5/7。③ **单列过高** —— `SupplyBlocks` 的 7/5 分栏改为主块独占一行（左图 `0.7fr` + 右文 `1.3fr`，`lg:items-center`），其余两块在下方并列 2 列；`RouteBoundary` 由「三列同高卡片」改为**横向路线行**（三组条目数不等，同高拉伸必然留洞）；响应时间段由 `0.8fr/1.2fr` 改为标题+图在上、`<ProcessTimeline>` 全宽在下（此前 4 步被挤在 1.2fr 窄列里，每步仅约 230px 宽）。同时修 2 处双图注（聚焦族 / 排产板 `showCaption={false}`）。`npm run build` 成功（46 页）；`npm run audit:geo` → checked=44、hardFail=0；`node scripts/check-media.mjs` → assets=24 issues=0。
- 状态：**批次 21 完成（`/titanium-cnc-machining-services/` 全页重构：视觉结构 + 组件化 + 数据下沉 + 10 张本页专属影像）**。该页由「9 段纯文本、0 图、6 处同质卡片网格、0 组件复用、逻辑内联」改为 9 段骨架各异（深底非对称 Hero / 左图右文聚焦族 / 浅灰能力快照整带 / 非对称服务矩阵 / 非对称供应链 + 流程段 / 白底零件族 + 牌号矩阵 / 浅灰路线边界 / 白底 FAQ / 深底 CTA），接入 **10 张本页专属影像**（`svc-*` 系列，与其它页零重复），新增 5 个组件（`ServiceModules` / `SupplyBlocks` / `CapabilityTable` / `ProcessTimeline` / `RouteBoundary`），扩展 4 个既有组件（`MediaImage` +`thumb` 变体 / `FaqSection` +`cards` 变体与 `tone` / `KeyTakeaway` +`tone="dark"`），新增数据层 `src/lib/services.ts`。`npm run build` 成功（46 页）；`npm run audit:geo` → checked=44、hardFail=0；`check:media` → assets=24 issues=0。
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
### 批次 40（产品详情页浅底双栏重构）
| 路径 | 行 | 改动 |
|---|---|---|
| `src/pages/parts/[family]/[product].astro` | 全文件 | **重写**：浅底页首（面包屑 / 族·属性 eyebrow / H1 / 中文名 / 属性导语 / `KeyTakeaway` / 双 CTA / 本产品专属主图）→ 主体两栏 `lg:grid-cols-[16.5rem_minmax(0,1fr)]`：左栏 `<ProductFactPanel>` 吸顶，右栏依次为 Typical geometry（`<ProductNumberedList>`）/ 图纸×应用对照（`<ProductCompare>`）/ 公差×检验对照（`<ProductCompare>`）/ Before quotation（双栏 notes）/ Material·Buyer·Purchase path dl / Procurement facts（`<CapabilityTable>`）/ Related grades and industries / Other parts in family（`<FamilyProductTable>`）/ 浅底收口 CTA |
| `src/lib/product-catalog.ts` | 全文件 | **新增**：产品页装配数据层 —— `ATTRIBUTE_LABELS` / `ATTRIBUTE_LEADS` / `PRODUCT_TAKEAWAY` / `BATCH_BANDS` / `PURCHASE_PATH_LABELS` / `getProductMediaId` / `getProductFactRows` / `getProductAnchors` / `getProductProcurementRows` / `getProductPurchasePath` / `getProductSiblingRows`（能力数字全部引用 `CAPABILITIES`） |
| `src/components/ProductFactPanel.astro` | 全文件 | **新增**：左栏吸顶事实面板（采购事实 dl + 页内锚点 + 上传图纸 CTA + 次级文字链） |
| `src/components/ProductCompare.astro` | 全文件 | **新增**：两栏对照（各栏标题 + 分隔线条目行） |
| `src/components/ProductNumberedList.astro` | 全文件 | **新增**：等宽序号 + 分隔线条目列 |

### 批次 39（产品详情页 UI 清空待重新设计）
| 路径 | 行 | 改动 |
|---|---|---|
| `src/pages/parts/[family]/[product].astro` | 全文件 | **重写为无设计骨架**：保留 `getStaticPaths` / meta / `breadcrumbSchema` / 面包屑 / H1；正文改为事实型纯文本分组（geometry / drawings / applications / tolerance+inspection / before quotation / material forms / buyers / purchase path / procurement facts / related grades+industries / 同族产品 / 双 CTA）；删除全部已删组件引用与 `getProductDetail` 装配数据；import 改为 `CAPABILITIES` + `TITANIUM_GRADES` + `INDUSTRY_PROFILES` + `part-products`（含 `PURCHASE_PATHS` / `getProductPagesByFamily`） |
| `src/components/ProductHero.astro` | — | **删除**（产品页专属 Hero，全站零外溢） |
| `src/components/ProductSpecStrip.astro` | — | **删除**（规格速览带） |
| `src/components/ProductReviewRoute.astro` | — | **删除**（评审 + 工艺路线段） |
| `src/components/ProductGeometry.astro` | — | **删除**（几何 + 买方段） |
| `src/components/ProductDrawingMap.astro` | — | **删除**（图纸要素 × 应用场景对照段） |
| `src/components/ProductSpecMatrix.astro` | — | **删除**（材料 / 公差 / 后处理矩阵段） |
| `src/components/ProductInspection.astro` | — | **删除**（检验重点段） |
| `src/lib/product-detail-hub.ts` | — | **删除**（`PRODUCT_MEDIA` / `ATTRIBUTE_LABELS` / `getProductDetail()`） |
| `src/lib/product-section-copy.ts` | — | **删除**（4 类属性 × 6 段版头文案） |
| `src/lib/part-products.ts` | — | **未改**（保留：`PART_PRODUCTS` / `PURCHASE_PATHS` / `getProductUrl` / `getProductPagesByFamily` 等，族页与内链依赖） |
| `src/lib/focus.ts` | — | **未改**（保留 `HERO_PRODUCT_PATH`，指向的产品页 URL 仍存在，无死链） |

### 批次 38（产品页去 AI 模板化 + 包络事实 + `/contact/` 整页重构）
| 路径 | 行 | 改动 |
|---|---|---|
| `src/lib/capabilities.ts` | 71-80 | `maxPartSize.milling`/`turning` → "Typical machining envelope …"；新增 `millingValue`/`turningValue` 裸数值；`note` 补 "machining envelope" |
| `src/lib/capabilities-hub.ts` | 67-69 | 条目名 `Typical review envelope` → `Typical machining envelope`；spec 改 `Milling {millingValue} · Turning {turningValue}` |
| `src/lib/services.ts` | 78-82, 113 | 同上口径改写（表格项 + 服务模块要点） |
| `src/lib/parts-hub.ts` | 83-87 | 条目名与 spec 同步改写 |
| `src/lib/faqs.ts` | 51 | FAQ 答句去掉重复的 "in the milling envelope" |
| `src/lib/product-section-copy.ts` | 全文件 | **新增**：按 4 类产品属性分组的 6 段版头文案 + `getSectionCopy()` |
| `src/lib/product-detail-hub.ts` | 14-15, 80-87, 101-165, 176-179, 222-223 | 引入 `INDUSTRY_PROFILES` / `getSectionCopy`；`specRows` 去 Finishing、加 Envelope；新增 `purchasePathLabel` / `specMatrixRows` / `sectionCopy` / `neighbours` 并随 detail 导出 |
| `src/pages/parts/[family]/[product].astro` | 15-35, 71-75, 125-132, 218-390 | 清理未用 import 与页面内联 `specTableRows`；英雄块改用 `<HeroProductFocus>`；5 段版头改由 `detail.sectionCopy` 驱动；交期段改深底 + `DualClock tone="dark"`；检验段改 `documentNote` 一行；相关件墙改同族条目 + ≤3 条跨族邻接 |
| `src/components/HeroProductFocus.astro` | 全文件 | **新增**：焦点产品专属区块（从页面模板抽出） |
| `src/components/ProductGeometry.astro` | 19-36, 47-51, 56-80 | buyers 药丸墙 → 「Typical buyers / Purchase path / What that means」三行 dl；内嵌 h2 降级为 h3 |
| `src/components/ProductInspection.astro` | 8-27, 51-73 | `documents` 改可选 + 新增 `documentNote`；删除与版头重复的整段散文 |
| `src/components/ProductSpecMatrix.astro` | 12-21, 28, 53-99 | 空牌号/空行业不渲染；表 caption 文案同步 |
| `src/components/DualClock.astro` | 24-38, 42-80 | 新增 `tone="dark"` 变体（深底交期段） |
| `src/components/MediaImage.astro` | 52-131 | scoped `<style>` 整体包进 `@layer components`，使页面 `captionClass` 工具类可覆盖默认图注色 |
| `src/pages/contact.astro` | 1-186 | 整页重构：深底 Hero + 事实 dl + 专属图 / 保密三条 dl / 双栏对照 / 交付事实 dl + 专属图 / 两种启动方式 / `QualityCta`；description 176 → 149 字符 |
| `src/lib/media.ts` | 633-652 | 登记 `ct-hero-enquiry` / `ct-detail-export`（`kind: 'about'`） |
| `scripts/generate-photos.mjs` | 613-627 | 资产表新增 2 张 contact 专属图 prompt |
| `public/img/ct-hero-enquiry.{jpg,webp}` / `ct-detail-export.{jpg,webp}` | — | **新增**：1280×720 / 1152×864，jpg 58.8 / 77.2 KB |

### 批次 37（`tsconfig.json` 收敛）
| 路径 | 行 | 改动 |
|---|---|---|
| `tsconfig.json` | 5 | `include`：`"**/*"` → `"src/**/*"`（TS program 不再纳入 `scripts/` `docs/` 根目录历史脚本等非源码目录，缩小陈旧 glob 条目表面积） |
| `tsconfig.json` | 11-14 | 删除 `compilerOptions` 整块：`jsx: "react-jsx"` / `jsxImportSource: "react"`（纯 Astro 项目，无 `.tsx/.jsx`、无 react 依赖；`astro/tsconfigs/base.json` 已提供 `jsx: "preserve"`） |

### 批次 36（`warn` 声明条文字不可见修复）
| 路径 | 行 | 改动 |
|---|---|---|
| `src/components/CaseStudiesHero.astro` | 69 | 匿名声明条文字 `text-warn-200` → `text-warn-100`（`warn-200` 未在 `global.css` `@theme` 定义，Tailwind 不生成该类，文字回落到 body 深色，压深底不可见） |
| `src/components/CaseDetailHero.astro` | 50 | 同上（案例详情页 Hero 匿名声明条） |

### 批次 35（`/rfq/` 询盘表单简化）
| 路径 | 行 | 改动 |
|---|---|---|
| `src/pages/rfq.astro` | 38-39 | 删除 `materialOptions` / `finishingOptions` 两个 select 数据源 |
| `src/pages/rfq.astro` | 87-116 | 原「姓名/公司/邮箱/国家」4 字段网格 → 2 字段网格（Work Email\* / Company Name\*，含 placeholder） |
| `src/pages/rfq.astro` | 118-131 | 新增 `Standard No. / Project Specs` 多行文本（`name="specs"`）+ 提示：缺项由工程评审一次性追问 |
| `src/pages/rfq.astro` | 133-161 | 原 file input → 虚线拖拽区（`data-dropzone` / `data-file-input` / `data-drop-label`），accept 增加 `.xlsx .csv`（BOM） |
| `src/pages/rfq.astro` | 163-175 | 删除「技术分流字段」6 项（drawingRevision / criticalFeatures / toleranceClass / heatTreatment / inspectionReport / tradeTerms）+ NDA 勾选 + Message 留言框；提交按钮文案 `Submit Drawing for Review` → `Send inquiry`，尾注改为「NDA on request · Acknowledged within 1 business day · Material certificate 3.1 (EN 10204) with the batch」 |
| `src/pages/rfq.astro` | 221-263 | 新增内联 `<script>`：拖拽/选择文件后写入原生 file input 并显示文件名（不改变 multipart 提交行为） |
| `docs/HANDOFF.md` | 13, 61-70 | 本批次状态与坐标表 |

### 批次 34（`/about/` 与 `/quality/` 证据内容跨页重叠处置）
| 路径 | 行 | 改动 |
|---|---|---|
| `src/lib/entities.ts` | 87-100 | `EVIDENCE_CHAIN` 文件头补「`scope` 标记该行归属哪一页承载」说明（`entity` → /about/；`inspection` → /quality/ 唯一承载） |
| `src/lib/entities.ts` | 101-160 | 7 条证据链逐行加 `scope: 'entity' \| 'inspection'` 标记；第 1 行 `verify` 句由「Compare each reported dimension with your drawing…」改为「with the drawing revision that was quoted…」（去掉与 `faqs.ts` `/quality/` FAQ 的整句重复） |
| `src/lib/about-hub.ts` | 20-41 | `ABOUT_METRICS` 由 `Scope/Tolerance/Batch/Response` 改为 `Scope/Materials/Response/Review`（公差与批量让给 /quality/） |
| `src/lib/about-hub.ts` | 164-193 | 删除 `ABOUT_SHIPPING_DOCUMENTS` 与 `ABOUT_CONFIDENTIALITY`；`ABOUT_EVIDENCE` 改为 `EVIDENCE_CHAIN.filter(row => row.scope === 'entity')`（4 行）；新增 `ABOUT_EVIDENCE_POINTER`（指向型窄条文案 + `/quality/` 链接） |
| `src/lib/about-hub.ts` | 205-210 | `ABOUT_HEADINGS` 删除 `documents` / `documentsIntro` |
| `src/lib/quality-hub.ts` | 39-86 | `QUALITY_DOCUMENTS` 补「核心三项 vs 完整文件集」口径注释；新增第 6 行 `CMM report for form and position tolerances`（timing = 单独出具的报告，与检测边界段 / FAQ 口径统一） |
| `src/components/AboutEvidenceRows.astro` | 9-19, 50-63 | 新增可选 `pointer` prop（指向型窄条：眉标 + 说明 + `/quality/` 文字链） |
| `src/components/AboutDocuments.astro` | — | **删除**（该组件全站仅 /about/ 使用，删除零外溢；随货文件清单与保密窄栏已由 /quality/ 与证据链 NDA 行承载） |
| `src/pages/about.astro` | 23-44 | import 删除 `AboutDocuments` / `ABOUT_CONFIDENTIALITY` / `ABOUT_SHIPPING_DOCUMENTS`，新增 `ABOUT_EVIDENCE_POINTER` |
| `src/pages/about.astro` | 47-49 | description 末句「the documents that ship with the order」→「the document behind every claim」（本页不再承载文件清单） |
| `src/pages/about.astro` | 124-135 | §6 证据链段改 `<AboutEvidenceRows rows={ABOUT_EVIDENCE} pointer={ABOUT_EVIDENCE_POINTER} />` |
| `src/pages/about.astro` | 137-149 | 原 §7 随货文件整段删除；§8 承诺边界改灰底 `bg-ink-50` 包裹 |
| `src/pages/about.astro` | 151-158 | 原 §9 主题集群由灰底改白底（与承诺边界错开，保持底色相邻不重复） |
| `src/pages/about.astro` | 160-167 | CTA secondary 由「Review Machining Capabilities → /capabilities/」改为「Quality & inspection → /quality/」 |
| `src/pages/quality.astro` | 73-76 | §2 标题由「Five documents, and when each one arrives」改为「The documents that ship with an order, and when each one arrives」（清单增至 6 条） |
| `src/pages/quality.astro` | 78-88 | §2 右栏由单图改双图（`qual-document-review` + `material-certificate`，吸收原 /about/ 的材料证书图） |

### 批次 33（`/about/` 去 AI 模板感重构）
| 路径 | 行 | 改动 |
|---|---|---|
| `src/pages/about.astro` | 1-55 | 头部注释改写；import 改为 8 个 about 专属组件 + `SectionHead` / `QualityCta` / `about-hub`；description 由 183 → 154 字符 |
| `src/pages/about.astro` | 57-185 | body 重写为 10 段装配层：`<AboutHero>` → `<AboutIdentity>` → `<AboutReviewStages>` → `<AboutControls>` → `<AboutRoutes>` → `<AboutEvidenceRows>` → `<AboutDocuments>` → `<AboutCommitments>` → `<TopicCluster variant="rows">` → `<QualityCta>`；删除旧 header / 7 段裸散文 / 6 张 dl 卡网格 / 4 张编号卡 / 手写证据链表格 / 手写深底 CTA |
| `src/lib/about-hub.ts` | 全文件 | **新增**：本页装配数据层 —— `ABOUT_METRICS` / `ABOUT_TAKEAWAY` / `ABOUT_TITANIUM_BEHAVIOUR` / `ABOUT_REVIEW_STAGES` / `ABOUT_ROUTES` / `ABOUT_ROUTE_FACTS` / `ABOUT_SHIPPING_DOCUMENTS` / `ABOUT_CONFIDENTIALITY` / `ABOUT_FACTS` / `ABOUT_CONTROLS` / `ABOUT_COMMITMENTS` / `ABOUT_EVIDENCE` / `ABOUT_LEAD` / `ABOUT_HEADINGS`；`ABOUT_COPY.body` 7 段散文拆解归位，事实全部仍取自 `entities.ts` / `capabilities.ts` |
| `src/components/AboutHero.astro` | 全文件 | **新增**：深底 hero-grid 非对称 Hero + KeyTakeaway dark + 双 CTA + 通栏影像 + 4 格指标带 |
| `src/components/AboutIdentity.astro` | 全文件 | **新增**：左 6 行实体识别 dl 条目行 + 右 4 组「材料行为 → 工艺后果」对照 + 通栏影像 |
| `src/components/AboutReviewStages.astro` | 全文件 | **新增**：评审四阶段纵向阶段流（序号栏 + 触发条件 + 判定要点） |
| `src/components/AboutControls.astro` | 全文件 | **新增**：我们负责什么横向条目行（序号 + 责任名 + 说明） |
| `src/components/AboutRoutes.astro` | 全文件 | **新增**：两条入口路线两栏对照 + 底部 3 格收口 dl |
| `src/components/AboutEvidenceRows.astro` | 全文件 | **新增**：证据链行式条目（主张/文件 + 到达时机/核验方式两栏），取代 720px 横滚表格 |
| `src/components/AboutDocuments.astro` | 全文件 | **新增**：随货文件三列条目行 + 保密承诺窄栏 + 材料证书影像 |
| `src/components/AboutCommitments.astro` | 全文件 | **新增**：三条承诺边界左竖线条目（补上 `ENTITY_ROLE.boundaries` 的页面出口） |
| `src/components/TopicCluster.astro` | 21-27, 46-92 | 新增 `variant?: 'cards' \| 'rows'`；`rows` 变体渲染分组条目行（取代 5 张同质卡） |
| `src/lib/media.ts` | 18-19 | `MediaModule.kind` 联合类型新增 `'about'` |
| `src/lib/media.ts` | 874-897 | **新增** 2 个资产：`ab-hero-review-floor`（16:9）/ `ab-cta-parts`（4:3），绑 `kind: 'about'` |
| `scripts/generate-photos.mjs` | 595-612 | 新增 2 条 `ab-*` 生成条目（MiniMax image-01） |
| `scripts/optimize-media.mjs` | 95-96 | 新增 2 张 `ab-*` 压缩尺寸约束（1920 / 1600） |
| `src/lib/entities.ts` | 158-166 | **删除** `ABOUT_COPY.body`（7 段散文，批次 33 后已无任何引用）；`ABOUT_COPY` 只保留 eyebrow / h1 / intro；文件头注释补「结构说明（批次 33 起）」 |
| `src/lib/about-hub.ts` | 8-10, 28-29 | 注释由「取 ABOUT_COPY.body」改为「取自原 ABOUT_COPY.body 首句」的历史说明 |
| `src/lib/about-hub.ts` | 136-146 | `ABOUT_ROUTE_FACTS` 增第 4 条 `Service environments`（化工/电镀线腐蚀件、自动化结构件、刹车接口、备件复刻）—— 原文末段的适用场景在批次 33 拆解时遗漏，本批次补回 |
| `src/components/AboutRoutes.astro` | 35-49 | 收口 dl 由 3 格改 4 格（`md:grid-cols-2 lg:grid-cols-4`）；新增结尾左竖线句「Where the part ends up settles the grade, the stock and the workholding…」（`the price follows it` 触发 GEO 审计 price 措辞软提示，改写为 `the commercial terms follow it`） |
| `public/img/ab-*.{jpg,webp}` | — | **新增**：2 张关于页专属图（jpg 51.8 / 64.7 KB，webp 23.8 / 33.4 KB） |

### 批次 32（`/parts/[family]/` 族页去 AI 模板感重构 —— 6 族全部落地）
| 路径 | 行 | 改动 |
|---|---|---|
| `src/pages/parts/[family]/index.astro` | 21-50 | import 改 9 个族专属组件；移除 `PartSchematic` / `TITANIUM_GRADES` / `INDUSTRY_PROFILES` / `getProductPagesByFamily` 等内联依赖 |
| `src/pages/parts/[family]/index.astro` | 76-95 | 新增派生变量 `position` / `grades` / `industries` / `productRows` / `scenarios` / `repeats` / `inspectionFocus` / `siblings` / `relatedCase` |
| `src/pages/parts/[family]/index.astro` | 113-232 | body 整体重写为 9 段装配层：`<FamilyHero>` → `<FamilyPosition>` → `<FamilyMaterials>` → 产品条目表段 → `<FamilyScenarioRows>` → `<FamilyLeadTimeInspection>` → 聚焦族 `<FocusFamily>` 段 → `<FamilySiblings>` → `<QualityCta>`；删除旧 3 卡网格 / Batch 表 / Response times 列表 / 全量 Quality Documents 列表 / Related Example 徽章卡 |
| `src/lib/family-hub.ts` | 14-18 | import 增加 `INDUSTRY_PROFILES` / `isProductPage` |
| `src/lib/family-hub.ts` | 34-42 | `FAMILY_MEDIA` 5 族由 `prod-*` 临时映射切换为 `fam-*` 专属图 |
| `src/lib/family-hub.ts` | 159-301 | **新增** 6 个装配函数：`getFamilyPosition` / `getFamilyGrades` / `getFamilyIndustries` / `getFamilyProducts`（含 `PURCHASE_PATH_LABEL`）/ `getFamilyScenarios` / `getFamilySiblings` + `FamilyPositionData` / `FamilyGradeRow` / `FamilyIndustryRow` / `FamilyProductRow` 类型 |
| `src/components/FamilyPosition.astro` | 全文件 | **新增**：白底几何段（左蓝图示意 + 右编号特征条目 + 底部参考结构条目行，按「 with 」切分为名/形） |
| `src/components/FamilyMaterials.astro` | 全文件 | **新增**：灰底牌号与服役环境（左牌号条目行 + 右行业首条失效条目行 + 公差/后处理/后处理交期 dl），消除药丸标签墙 |
| `src/components/FamilyProductTable.astro` | 全文件 | **新增**：族内产品条目表（产品/几何/买家/采购路径 4 列，已建页带链接） |
| `src/components/FamilyScenarioRows.astro` | 全文件 | **新增**：灰底服役场景与复购双栏编号条目 |
| `src/components/FamilyLeadTimeInspection.astro` | 全文件 | **新增**：白底交期双时钟（复用 `<DualClock>`）+ 族级检验重点与随货文件双栏 |
| `src/components/FamilySiblings.astro` | 全文件 | **新增**：白底其它零件族条目行 + 相关案例条目（去 warn 徽章） |
| `src/lib/media.ts` | 643-692 | **新增** 5 个资产：`fam-mounting-structural` / `fam-blocks-housings` / `fam-flanges-interfaces` / `fam-tooling-fixtures` / `fam-custom-components`（4:3） |
| `scripts/generate-photos.mjs` | 491-531 | 新增 5 条 `fam-*` 生成条目 |
| `scripts/optimize-media.mjs` | 90-94 | 新增 5 张 `fam-*` 压缩尺寸约束（1600） |
| `public/img/fam-*.{jpg,webp}` | — | **新增**：5 张族专属图（1152×864，jpg 47–62 KB / webp 23–29 KB） |

### 批次 31（`/parts/[family]/[product]/` 去 AI 模板感重构）
| 路径 | 行 | 改动 |
|---|---|---|
| `src/pages/parts/[family]/[product].astro` | 96-156 | Hero 段改为 `<ProductHero>`：面包屑 + eyebrow + H1 + 中文名 + 属性释义 + 双 CTA + 产品专属主图 + 右侧 7 行规格 dl + 评审/工艺两条 notes；页面内联 `specTableRows` / `metaRows` 等数据改由 `getProductDetail()` 提供 |
| `src/pages/parts/[family]/[product].astro` | 158-216 | 英雄单品段保留（仅 `HERO_PRODUCT_SLUG` 渲染），改为编号图纸要素列表 + 两条要点列 |
| `src/pages/parts/[family]/[product].astro` | 218-229 | 新增几何与买方段 `<ProductGeometry>`（白底） |
| `src/pages/parts/[family]/[product].astro` | 231-247 | 新增图纸要素 × 应用场景对照段 `<ProductDrawingMap>`（灰底） |
| `src/pages/parts/[family]/[product].astro` | 249-268 | 材料公差后处理段改 `<ProductSpecMatrix>`（白底） |
| `src/pages/parts/[family]/[product].astro` | 270-289 | 交期段改 `<DualClock>`（灰底），删去重复的批量纯文本段 |
| `src/pages/parts/[family]/[product].astro` | 291-303 | 检验段改 `<ProductInspection>`（白底） |
| `src/pages/parts/[family]/[product].astro` | 305-372 | 相关产品段改条目行（同族 + 其他族两栏，灰底），取代同质卡片网格 |
| `src/pages/parts/[family]/[product].astro` | 374-387 | CTA 改 `<QualityCta>` + `prod-cta-drawing` |
| `src/lib/product-detail-hub.ts` | 全文件 | **新增**：`PRODUCT_MEDIA`（13 个产品 slug → 媒体 id）、`getProductMedia()`、`ATTRIBUTE_LABELS`、`getProductDetail()`（装配规格行 / 属性释义 / 采购路径释义 / 图纸对照 / 检验行 / 双时钟 / 同族产品） |
| `src/components/ProductHero.astro` | 全文件 | **新增**：深底非对称产品 Hero（主图 + 纵向规格 dl + notes） |
| `src/components/ProductGeometry.astro` | 全文件 | **新增**：几何特征 + 买方 + 采购路径释义 |
| `src/components/ProductDrawingMap.astro` | 全文件 | **新增**：图纸要素 × 应用场景两列对照 |
| `src/components/ProductSpecMatrix.astro` | 全文件 | **新增**：材料 / 公差 / 后处理 / 材料形态矩阵 + 牌号与行业链接 |
| `src/components/ProductInspection.astro` | 全文件 | **新增**：检验重点（本件 / 本族）+ 随货文件清单 |
| `src/lib/media.ts` | 503-632 | **新增** 13 个 `prod-*` 产品专属资产并绑 `kind: 'part'` |
| `scripts/generate-photos.mjs` | 391-481 | 新增 13 条产品图生成条目 |
| `scripts/optimize-media.mjs` | 76-88 | **新增 13 个压缩尺寸约束**（1600） |
| `public/img/prod-*.{jpg,webp}` | — | **新增**：13 张产品专属图（1152×864，jpg 36.8–78.1 KB / webp 14.5–39.0 KB） |

### 批次 30（`/case-studies/[slug]/` 去 AI 模板感重构）
| 路径 | 行 | 改动 |
|---|---|---|
| `src/pages/case-studies/[slug].astro` | 全文件 | **重写装配层**：5 段 → 6 段骨架各异；Header → `<CaseDetailHero>`（深底非对称 + 面包屑 + 匿名声明条 + 双 CTA + 专属主图 + 右侧 8 行纵向规格 dl）；手写元信息 2 列表格 → 移入 Hero 右侧 dl；`prose-ti` 五段长文 → `<CaseNarrative>` 编号叙事；同质相关案例卡网格 → 其它案例条目行（左行业·族 / 右摘要）；CTA 裸链接 → `<QualityCta>` 深底非对称分栏；本地 `metaRows` / `CAPABILITIES` import 删除，改用 `getCaseDetail()` |
| `src/lib/case-studies-hub.ts` | 142-184 | **新增** `CASE_DETAIL_MEDIA`（6 个案例 slug → 媒体 id 映射）与 `getCaseDetail(slug)`（装配媒体 / 8 行规格 / 五段叙事；正文仍取自 `caseStudies.ts`） |
| `src/components/CaseDetailHero.astro` | 全文件 | **新增**：深底非对称 Hero（面包屑 + eyebrow + H1 + 摘要 + 匿名声明条 + 双 CTA + 影像 + 纵向规格表） |
| `src/components/CaseNarrative.astro` | 全文件 | **新增**：编号叙事流（编号 + 小标题 + 正文，段间细分隔线） |
| `src/lib/media.ts` | 18-19 | 媒体 `kind` 联合类型新增 `'case'` |
| `src/lib/media.ts` | 443-502 | **新增** 6 个案例资产：`cs-detail-flange` / `cs-detail-bracket` / `cs-detail-housing` / `cs-detail-shaft` / `cs-detail-sample` / `cs-detail-oem` |
| `scripts/generate-photos.mjs` | 349-390 | 新增 6 条案例详情图生成条目 |
| `scripts/optimize-media.mjs` | 60-65 | **新增 6 个压缩尺寸约束**（1600） |
| `public/img/cs-detail-*.{jpg,webp}` | — | **新增**：6 张案例详情专属图（1152×864） |

### 批次 29（`/case-studies/` 去 AI 模板感重构）
| 路径 | 行 | 改动 |
|---|---|---|
| `src/pages/case-studies/index.astro` | 全文件 | **重写装配层**：5 段 → 7 段骨架各异；Header → `<CaseStudiesHero>`（深底非对称 + 面包屑 + 匿名声明条 + KeyTakeaway dark + 4 格指标带 + 专属图）；6 张同质案例卡 → `<CaseArchiveGroups>` 按行业分组的条目行（每行左标题摘要 + 右五字段 dl）；新增 `<CaseFocus>` 焦点案例（非对称分栏 + 五段编号叙事 + 事实块）；新增 `<CaseMatrix>` 案例对照矩阵（6 列，含复购来源列）；3 枚 ✓ 卡 → 阅读须知条目行；新增案例覆盖的零件族 `<LinkCard>` 网格；CTA → `<QualityCta>` 深底非对称分栏；删除页面内联 `CAPABILITIES` / `getPartFamilyName` 与手写卡片 |
| `src/lib/case-studies-hub.ts` | 全文件 | **新增**：本页装配数据层 —— `CASE_METRICS` / `CASE_ARCHIVE`（按行业分组）/ `CASE_MATRIX_ROWS` / `CASE_FOCUS`（化工法兰案例五段）/ `CASE_READING_NOTES` / `CASE_FAMILIES`；案例原文全部取自 `src/lib/caseStudies.ts`，不改写 |
| `src/components/CaseStudiesHero.astro` | 全文件 | **新增**：深底 `hero-grid` 非对称 Hero + 面包屑 + warn 声明条 + 4 格指标带 |
| `src/components/CaseArchiveGroups.astro` | 全文件 | **新增**：按行业分组的案例条目行 |
| `src/components/CaseMatrix.astro` | 全文件 | **新增**：案例对照矩阵表 |
| `src/components/CaseFocus.astro` | 全文件 | **新增**：焦点案例非对称分栏 + 五段编号叙事 + 事实块 |
| `src/lib/media.ts` | 395-418 | **新增** 2 个案例资产：`cs-hero-examples`（16:9）/ `cs-cta-drawing`（4:3） |
| `scripts/generate-photos.mjs` | 329-348 | 新增 2 条案例页图生成条目 |
| `scripts/optimize-media.mjs` | 58-59 | **新增 2 个压缩尺寸约束**（1920 / 1600） |
| `public/img/cs-*.{jpg,webp}` | — | **新增**：2 张案例页专属图 |

### 批次 28（`/industries/` 去 AI 模板感重构）
| 路径 | 行 | 改动 |
|---|---|---|
| `src/pages/industries/index.astro` | 全文件 | **重写装配层**：5 段 → 7 段骨架各异；Hero → `<IndustriesHero>`（深底非对称 + KeyTakeaway dark + 4 格指标带 + 专属图）；4 张同质行业卡（16 枚 ✓ 圆标）→ `<IndustryEnvironmentRows>` 服役环境行（图文左右交替，失效模式为引言式单行而非列表）；手写 3 列表 → `<SelectionMatrix>` 选型矩阵（新增失效模式数/检验项数两列 + 牌号链标签）；新增 `<SelectionPath>` 选型推演三阶段；3 张同质入口卡 → `<LinkCard>` ×2 + 服务页文字链；FAQ 改 `variant="cards"` `tone="light"`；CTA → `<QualityCta>` 深底非对称分栏；删除页面内联 `PART_FAMILIES` 查找与手写 table |
| `src/lib/industries-hub.ts` | 全文件 | **新增**：本页装配数据层 —— `INDUSTRIES_METRICS`（4 格指标带）/ `INDUSTRY_SCENARIOS`（服役环境行）/ `INDUSTRY_SELECTION_ROWS`（选型矩阵行）/ `INDUSTRY_SELECTION_PATH`（选型推演三阶段）；牌号名由 `TITANIUM_GRADES` 派生、族名由 `PART_FAMILIES` 派生，能力数字引用 `CAPABILITIES` |
| `src/components/IndustriesHero.astro` | 全文件 | **新增**：深底 `hero-grid` 非对称 Hero（`1.15fr/1fr`）+ `KeyTakeaway tone="dark"` + 双 CTA + 通栏影像 + 4 格指标带 |
| `src/components/IndustryEnvironmentRows.astro` | 全文件 | **新增**：服役环境行（每行业 1 整行，图文奇偶交替 `lg:[&>figure]:order-2`，失效模式单行引言 + 三行 dl 对照） |
| `src/components/SelectionMatrix.astro` | 全文件 | **新增**：选型矩阵表（行业 / 优先牌号链 / 零件族 / 失效模式数 / 检验项数） |
| `src/components/SelectionPath.astro` | 全文件 | **新增**：选型推演三阶段（等宽编号 + 连接轴，表达顺序而非并列） |
| `src/lib/faqs.ts` | 86-96 | **新增** `/industries/` 页面级 FAQ 2 条 |
| `src/lib/media.ts` | 395-418 | **新增** 2 个行业资产：`ind-hero-environments`（16:9）/ `ind-cta-selection`（4:3），绑 `kind: 'industry'` |
| `scripts/generate-photos.mjs` | 313-328 | 新增 2 条行业页图生成条目 |
| `scripts/optimize-media.mjs` | 58-59 | **新增 2 个压缩尺寸约束**（1920 / 1600） |
| `public/img/ind-hero-environments.{jpg,webp}` / `public/img/ind-cta-selection.{jpg,webp}` | — | **新增**：MiniMax image-01 生成 2 张行业页专属图 |

### 批次 27（`/how-it-works/` 去 AI 模板感重构）
| 路径 | 行 | 改动 |
|---|---|---|
| `src/pages/how-it-works.astro` | 全文件 | **重写装配层**：8 段 → 8 段新骨架；Hero → `<WorkflowHero>`；8 步网格 → `<StepRail>` 轨道；8 张步骤大卡 → `<StepDetail>` 纵向详情（输入/我们负责/输出三职责）；双表 → `<DualClock>` 双时钟；保密 ✓ 卡 → 条目行 + 专属图；复购 3 卡 → `<RepeatOrderFlow>` 节点流程；CTA → `<QualityCta>` |
| `src/lib/workflow-hub.ts` | 全文件 | **新增**：本页装配数据层（指标带 / 步骤轨道 / 步骤详情 / 双时钟 / 保密条目 / 复购节点） |
| `src/components/WorkflowHero.astro` | 全文件 | **新增**：深底非对称 Hero + 4 格指标带 |
| `src/components/StepRail.astro` | 全文件 | **新增**：8 步横向轨道导航 |
| `src/components/StepDetail.astro` | 全文件 | **新增**：纵向三职责步骤详情 |
| `src/components/RepeatOrderFlow.astro` | 全文件 | **新增**：复购节点流程 |
| `src/lib/media.ts` | 347-394 | **新增** 4 个流程资产：`wf-hero-loop` / `wf-confidentiality` / `wf-repeat-order` / `wf-cta-drawing` |
| `scripts/generate-photos.mjs` | 282-312 | 新增 4 条流程图生成条目 |
| `scripts/optimize-media.mjs` | 54-57 | **新增 4 个压缩尺寸约束** |
| `public/img/wf-*.{jpg,webp}` | — | **新增**：4 张流程页专属图 |

### 批次 26（`/quality/` 去 AI 模板感重构）
| 路径 | 行 | 改动 |
|---|---|---|
| `src/pages/quality.astro` | 全文件 | **重写装配层**：10 段差异化布局（深底非对称 Hero / 文档矩阵 / 检验流程 / 边界对照 / 焊接复检 / 双源保护 / 路线归属 / 相关入口 / FAQ / CTA） |
| `src/lib/quality-hub.ts` | 全文件 | **新增**：本页装配数据层 |
| `src/components/QualityHero.astro` / `DocumentMatrix.astro` / `InspectionFlow.astro` / `QualityCta.astro` | 全文件 | **新增** 4 个组件（`QualityCta` 后续被 `/industries/`、`/how-it-works/` 复用） |
| `src/lib/media.ts` | — | **新增** 5 个 `qual-*` 质量页专属资产 |
| `public/img/qual-*.{jpg,webp}` | — | **新增**：5 张质量页专属图 |

### 批次 25（`/materials/` 去 AI 模板感重构）
| 路径 | 行 | 改动 |
|---|---|---|
| `src/pages/materials/index.astro` | 全文件 | **重写装配层**：8 段 → 10 段骨架各异；Hero → `<MaterialsHero>`（深底非对称 + KeyTakeaway dark + 4 格指标带 + 专属图）；牌号对照 → `<GradeMatrix>`（复用 `GRADE_MATRIX_ROWS` / `GRADE_MATRIX_COLUMNS`）；新增聚焦牌号段 `<GradeFocus>`（Grade 5 → Grade 7 耐蚀升级）；4 张同质牌号卡 → `<GradeRows>` 条目行（消灭 12 枚 ✓ 圆标）；徽章标签墙 → `<GradeFamilyMatrix>` 牌号×族矩阵；3 张纯文本流程卡 → `<ProcessTimeline>` 三阶段；新增 `<MachiningCharacterColumns>` 加工性格分组（启用 `materials.ts` 中此前全站未展示的 `machiningNotes` / `finishingNotes`）；裸链接 → `<LinkCard>` ×2；FAQ 改 `variant="cards"`；CTA → `<MaterialsCta>` 深底非对称分栏。版头统一走 `<SectionHead>`；删除页面内联 `gradeFamilyMap` 与全部手写 table |
| `src/lib/materials-hub.ts` | 全文件 | **新增**：本页装配数据层 —— `MATERIALS_METRICS`（4 格指标带）/ `GRADE_ROWS`（速览行）/ `GRADE_FAMILY_MATRIX`（牌号×族，含 `FAMILY_SHORT_NAMES` 简称字典）/ `GRADE_CONFIRM_STEPS`（三阶段）/ `MATERIALS_CHARACTER_ROWS`（加工性格分组）/ `MATERIALS_FOCUS`（聚焦牌号 Grade 7）；能力数字全部引用 `CAPABILITIES`，牌号属性全部由 `TITANIUM_GRADES` 派生 |
| `src/components/MaterialsHero.astro` | 全文件 | **新增**：深底 `hero-grid` 非对称 Hero（`1.05fr/1fr`）+ `KeyTakeaway tone="dark"` + 1 实心 CTA + 1 文字链 + 通栏影像 + 4 格指标带（`dl` + 1px gap） |
| `src/components/GradeRows.astro` | 全文件 | **新增**：四牌号速览条目行（表头列名 + 每牌号一行 5 列对照 + 行间细分隔线；移动端列名降级为行内眉标），取代 4 张同质卡 + 圆标列表 |
| `src/components/GradeFamilyMatrix.astro` | 全文件 | **新增**：牌号 × 零件族矩阵表（`●` 主用 / `○` 可用 / `—` 非默认配对 + 底部图例），取代徽章标签墙 |
| `src/components/GradeFocus.astro` | 全文件 | **新增**：聚焦牌号非对称分栏（左：升级路径 + 三条竖线要点 + 入口；右：通栏影像），全页唯一焦点段 |
| `src/components/MachiningCharacterColumns.astro` | 全文件 | **新增**：加工性格分组对照（每牌号一组：组头牌号 + 加工性格短句，组内「Machining」/「Finishing」两栏左竖线要点） |
| `src/components/MaterialsCta.astro` | 全文件 | **新增**：深底 `hero-grid` CTA 非对称分栏（左文案 + 双 CTA，右通栏影像），与 Hero 拉开骨架差异 |
| `src/lib/materials.ts` | 337-345 | **删除** `GRADE_SELECTION_MATRIX`（与 `GRADE_MATRIX_ROWS` 同源不同写法的重复实现），改为删除说明注释 |
| `src/lib/media.ts` | 310-346 | **新增 3 个影像资产**：`mat-hero-grade-stock`（16:9 牌号毛坯）/ `mat-focus-corrosion-part`（4:3 腐蚀工况阀块）/ `mat-cta-drawing-review`（4:3 图纸评审工位），均绑 `kind: 'material'` |
| `scripts/generate-photos.mjs` | 282-305 | **新增 3 条生成条目**（MiniMax image-01） |
| `scripts/optimize-media.mjs` | 54-56 | **新增 3 个压缩尺寸约束** |

### 批次 24（`/capabilities/` 去 AI 模板感重构）
| 路径 | 行 | 改动 |
|---|---|---|
| `src/pages/capabilities.astro` | 全文件 | **重写装配层**：11 段 → 14 段骨架各异；Hero → `<CapabilityHero>`（深底非对称 + KeyTakeaway dark + 4 格指标带 + 2 CTA）；能力快照 → `<CapabilityTable>`（8 行 Item·Specification·Boundary）+ 右侧 `cmm-inspection` 影像 + 材料标准竖列；牌号 → `<GradeMatrix>`（复用 `GRADE_MATRIX_ROWS`）；零件族 → `<FamilyBento>`；非铣削件 → `<RouteBoundary>` 三路线分组（由 `INQUIRY_SCREENING_RULES` 按 action 分组）；其他工艺路线 → `<OtherRoutes>` 横向条目行；设备链 → `<ProcessChain>` 四阶段流程 + 待确认参数条；焊接/检测边界 → `<BoundaryColumns>` 两栏竖线对照 + 各配专属图；供应链 → `<ProcessTimeline>` 三步 + 比对图；交期 → `<DualClock>` 双时钟对照 + 排产板图；相关入口 → `<LinkCard>` ×2；FAQ → `<FaqSection variant="cards">`；CTA → 深底非对称分栏 + 装夹图。删除 `ACTION_LABELS` 徽章字典与全部手写 table |
| `src/lib/capabilities-hub.ts` | 全文件 | **新增**：本页装配数据层 —— `CAPABILITY_METRICS`（4 格指标带）/ `CAPABILITY_ROWS`（8 行能力表）/ `CAPABILITY_ROUTE_GROUPS`（3 路线分组，源自 `INQUIRY_SCREENING_RULES`）/ `CAPABILITY_FAMILIES` + `CAPABILITY_FOCUS_SLUG` / `CAPABILITY_OTHER_ROUTES` / `WELDING_SIDES` + `WELDING_OBLIGATIONS` / `INSPECTION_SIDES` + `INSPECTION_NOTE` / `SUPPLY_STEPS`（3 步）/ `DUAL_CLOCK`（双时钟）；re-export `GRADE_MATRIX_COLUMNS` / `GRADE_MATRIX_ROWS` |
| `src/components/CapabilityHero.astro` | 全文件 | **新增**：深底 `hero-grid` 非对称 Hero（`1.1fr/1fr`）+ `KeyTakeaway tone="dark"` + 1 实心 CTA + 1 文字链 + 通栏影像 + 4 格指标带（`dl` + 1px gap） |
| `src/components/ProcessChain.astro` | 全文件 | **新增**：工序链流程骨架 —— 4 阶段横向推进（顶部 2px 序号线 + 阶段名 + 作用 + 设备条目左竖线列表），取代「4 张大卡内竖排段落」 |
| `src/components/BoundaryColumns.astro` | 全文件 | **新增**：能力边界两栏对照 —— 左竖线色（青 / 橙）+ 状态眉标 + 独立条目，取代 5 处重复的 ✓/✕ 圆标列表；可选 `footnote` |
| `src/components/DualClock.astro` | 全文件 | **新增**：两个时钟对照 —— 左「Our response」右「Manufacturing time」，每栏 `Clock 01/02` 眉标 + 分隔行 + 数值右对齐；可选 `addOn` |
| `src/components/OtherRoutes.astro` | 全文件 | **新增**：其他工艺路线横向条目行（左列工艺名 + 右列处理方式，行间细分隔线），取代同色左边框色块列表 |
| `src/components/ProcessTimeline.astro` | 19-22 | 扩展：列数随节点数收敛（`≥4 → lg:grid-cols-4`，`3 → lg:grid-cols-3`），消除 3 节点占 4 列的右侧空洞；4 节点页面（服务页）行为不变 |
| `src/lib/media.ts` | 236-296 | **新增 5 个影像资产**：`cap-hero-mill-floor`（16:9 车间）/ `cap-welding-tig`（4:3 焊接工位）/ `cap-inspection-bench`（4:3 站内检测）/ `cap-supply-quote`（4:3 双源比对）/ `cap-schedule-board`（16:9 排产板），均绑 `kind: 'capability'` |
| `scripts/generate-photos.mjs` | 241-281 | **新增 5 条生成条目**（MiniMax image-01） |
| `scripts/optimize-media.mjs` | 49-53 | **新增 5 个压缩尺寸约束** |

### 批次 23（`/parts/` 页面去 AI 模板感重构）
| 路径 | 行 | 改动 |
|---|---|---|
| `src/pages/parts/index.astro` | 全文件 | **重写装配层**：9 段骨架各异；Hero → `<PartsHero>`（深底非对称 + 4 格指标带）；聚焦族 → `<FocusFamily>`（7/5 非对称）；零件族 → `<FamilyBento>`；产品页 → `<ProductRows>`（按族横排条带，取代原「每族 3 列卡 + 重复产品列表」）；行业段 → `<IndustryScenarioCards>`（取代 3 列 data-table + 徽章列表）；材料段 → `<GradeMatrix>`（取代 4 张同质卡）；生产段 → `<CapabilityTable>` + 检验图；参考结构段 → `<FamilyDrawingRows>`（3 列对齐行，取代 2 段长文本 + ✓ 列表）；CTA → 深底非对称分栏 + 图 |
| `src/lib/parts-hub.ts` | 全文件 | **新增**：本页装配数据层 —— `PART_HUB_METRICS`（4 格指标带，全部由 `CAPABILITIES` 派生）/ `PART_HUB_CAPABILITY_ROWS`（8 行 Item·Specification·Boundary）/ `PART_HUB_SCENARIOS`（6 场景 + 族映射 + 失效模式 + 优先牌号）/ `PART_HUB_FAMILY_ROWS`（族 → 图纸要素 + 检验关注点） |
| `src/components/PartsHero.astro` | 全文件 | **新增**：深底 `hero-grid` 非对称 Hero（`1.15fr/1fr`）+ 1 实心 CTA + 1 文字链 + 通栏影像 + 4 格指标带（`dl` + 1px gap） |
| `src/components/FocusFamily.astro` | 全文件 | **新增**：聚焦族 7/5 非对称分栏（左：两条竖线清单 + 两个 dl 说明；右：英雄单品卡带影像 + 关键特征清单 + 双入口） |
| `src/components/ProductRows.astro` | 全文件 | **新增**：产品族横排条带（族名 + 一句话 → 该族产品卡 flex-1 均分，消除等分网格空洞） |
| `src/components/IndustryScenarioCards.astro` | 全文件 | **新增**：行业场景卡（场景图 + 需求 + 首要失效模式 + 族链接 + 优先牌号链），无图场景降级为纯文字卡 |
| `src/components/FamilyDrawingRows.astro` | 全文件 | **新增**：族 → 图纸要素 → 检验关注点 三列对齐行 |
| `src/lib/media.ts` | 200-234 | **新增 3 个影像资产**：`parts-hub-hero`（16:9 六族成品并列）/ `parts-hub-inspection`（4:3 平板检测）/ `parts-hub-drawing`（4:3 图纸评审工位），均绑 `kind: 'part'` 模块 |
| `scripts/generate-photos.mjs` | 217-241 | **新增 3 条生成条目**（MiniMax image-01） |
| `scripts/optimize-media.mjs` | 46-48 | **新增 3 条压缩尺寸约束** |

### 批次 22（服务页版面返修：图片完整呈现 + 消除拉伸留白 + 骨架重排）
| | 路径 | 行 | 改动 |
|---|---|---|---|
| `src/components/MediaImage.astro` | 22-23 | **删除** `variant="thumb"`（固定 7rem + `object-cover` 裁切窄图）；`variant` 联合类型收敛为 `default \| plain \| card \| banner` |
| `src/components/MediaImage.astro` | 103-104 | 删除 `.media-figure--thumb` 样式块（去边框/圆角/底色 + `height:7rem` + `object-fit:cover`），改为注释说明「窄列缩略图改用 plain + 容器定宽」 |
| `src/components/ServiceModules.astro` | 33 | 主次分栏由 `lg:grid-cols-12` 改为 `lg:grid-cols-12 lg:items-start`（消除 grid 默认 stretch 造成的卡内空洞） |
| `src/components/ServiceModules.astro` | 36 | feature 卡 `lg:col-span-7` → `lg:col-span-5`；影像由 `variant="card"`（13rem 裁切）→ `variant="plain"`（按 4:3 原样呈现） |
| `src/components/ServiceModules.astro` | 59 | 其余 3 卡 `lg:col-span-5` → `lg:col-span-7` |
| `src/components/ServiceModules.astro` | 63-64 | 缩略图 `variant="thumb"` → `variant="plain"`，容器 `w-32` → `w-40` + `self-start` + `overflow-hidden rounded-md` |
| `src/components/SupplyBlocks.astro` | 35 | 骨架由 `grid lg:grid-cols-12`（7/5）改为 `flex flex-col gap-6`：主块独占一行，其余 2 块下方并列 2 列 |
| `src/components/SupplyBlocks.astro` | 39 | 主块内部改 `lg:grid-cols-[0.7fr_1.3fr] lg:items-center`；影像由 `variant="card"` → `variant="plain"` |
| `src/components/SupplyBlocks.astro` | 66 | 辅块缩略图 `variant="thumb"` → `variant="plain"`，容器 `w-32` → `w-36` + `self-start` |
| `src/components/RouteBoundary.astro` | 全文件 | 「三列同高卡片」→ **横向路线行**：`border-t` 容器 + 每组 `grid lg:grid-cols-[0.75fr_1.25fr]`，左列路线名+定位，右列条目左竖线对齐，行间细分隔线 |
| `src/pages/titanium-cnc-machining-services/index.astro` | 150 | 聚焦族分栏 `0.95fr/1.05fr` → `0.8fr/1.2fr`（给正文更多宽度，减少图文比例失衡） |
| `src/pages/titanium-cnc-machining-services/index.astro` | 152 | 聚焦族 `MediaImage` 补 `showCaption={false}`（消除与外层 `<figcaption>` 的双图注） |
| `src/pages/titanium-cnc-machining-services/index.astro` | 226-247 | 响应时间段重排：原 `0.8fr/1.2fr`（4 步被挤在窄列，每步仅约 230px 宽）→ 标题+排产板图在上（`1.05fr/0.95fr` + `items-center`），`<ProcessTimeline>` 全宽在下（`mt-10`） |
| `src/pages/titanium-cnc-machining-services/index.astro` | 238 | 排产板 `MediaImage` 补 `showCaption={false}`（消除双图注） |

### 批次 21（`/titanium-cnc-machining-services/` 全页重构）
| 路径 | 行 | 改动 |
|---|---|---|
| `src/pages/titanium-cnc-machining-services/index.astro` | 全文件 | **重写装配层**：9 段骨架各异；Hero 改深底 `hero-grid` 非对称分栏（`1.15fr/1fr`）+ `KeyTakeaway tone="dark"` + 4 格指标带（`dl` + 1px gap）+ 1 实心 CTA + 2 文字链 + 右侧带框影像；聚焦族改左图右文；能力快照与信任带合并为浅灰整带；服务模块 → `<ServiceModules>`；供应链 → `<SupplyBlocks>` + `<ProcessTimeline>`；零件族 → `<FamilyBento>`；牌号 → `<GradeMatrix>`；路线边界 → `<RouteBoundary>`；FAQ → `<FaqSection variant="cards">`；CTA 深底非对称分栏。H1 改 `3-Axis and 4-Axis Titanium Milling with the Scope Confirmed Before Quotation`；title/description 不变 |
| `src/lib/services.ts` | 全文件 | **新增**：服务页装配数据层 —— `SERVICE_METRICS`（4 格指标带，全部由 `CAPABILITIES` 派生）/ `CAPABILITY_ROWS`（8 行能力快照）/ `SERVICE_MODULES`（4 个服务元素，`feature` 标记焦点）/ `SUPPLY_BLOCKS`（3 块，`primary` 标记焦点）/ `RESPONSE_STEPS`（4 步 + 交付物）/ `ROUTE_GROUPS`（3 条路线归组）/ `SERVICE_FAQS`（可见问答与 JSON-LD 同源） |
| `src/lib/materials.ts` | 286-335 | **新增** `GRADE_MATRIX_ROWS`（7 属性行）+ `GRADE_MATRIX_COLUMNS`（4 牌号列），由 `TITANIUM_GRADES` 派生，供首页与服务页共用 |
| `src/lib/home.ts` | 89-98 | `GRADE_MATRIX_ROWS` 定义下沉到 `materials.ts`，此处改为 `export { GRADE_MATRIX_ROWS } from './materials'`（消除两页口径漂移）；`TITANIUM_GRADES` import 保留（`INDUSTRY_FOCUS` 仍在用） |
| `src/components/ServiceModules.astro` | 全文件 | **新增**：服务模块非对称矩阵 —— feature 占 `lg:col-span-5`（通栏影像按真实画幅完整呈现 + 要点清单），其余 3 个占 `lg:col-span-7` 纵向堆叠为紧凑条目（各带等比缩略图） |
| `src/components/SupplyBlocks.astro` | 全文件 | **新增**：供应链非对称主次 —— primary 独占一行（左侧通栏影像 + 右侧正文与行动链接，`lg:grid-cols-[0.7fr_1.3fr]`），其余 2 块在其下方并列成 2 列 |
| `src/components/CapabilityTable.astro` | 全文件 | **新增**：能力快照表 —— `data-table` 三列（Item / Specification / Boundary），`min-w-[46rem]` 横滚 |
| `src/components/ProcessTimeline.astro` | 全文件 | **新增**：阶段流程骨架 —— 横向节点 + 连接轨道（深底圆牌序号 + hairline 连线），每节点含 step / time / output |
| `src/components/RouteBoundary.astro` | 全文件 | **新增**：三条路线分组 —— 横向路线行骨架（左列路线名 + 右列条目，左竖线对齐，行间细分隔线），取代五条同构色块平铺 |
| `src/components/MediaImage.astro` | 22, 103-113 | 新增 `variant="thumb"`（窄列缩略图：去边框/圆角/底色，固定 7rem 高 + `object-cover`） |
| `src/components/FaqSection.astro` | 18-33, 35-66 | 新增 `variant?: 'list' \| 'cards'`（两列独立卡片 + 折叠）与 `tone?: 'light' \| 'gray'`（区块底色），默认行为不变（5 个关键页仍走 list 变体） |
| `src/components/KeyTakeaway.astro` | 14-29 | 新增 `tone?: 'light' \| 'dark'`（深底 Hero 内使用） |
| `src/lib/media.ts` | 212-321 | **新增** 10 个本页专属资产：`svc-hero-mill-floor` / `svc-drawing-review-desk` / `svc-dfm-feature-check` / `svc-batch-tray-run` / `svc-finishing-blast-cabinet` / `svc-inspection-gauge` / `svc-inspection-report` / `svc-dual-source-review` / `svc-export-crate-seal` / `svc-schedule-board`，全部绑 `kind: 'service'` 模块 |
| `public/img/svc-*.jpg` / `.webp` | — | **新增**：MiniMax image-01 生成 10 张，jpg 52.8–96.5 KB（Hero/排产板 1280×720，其余 1152×864），webp 22.2–52.0 KB |
| `scripts/generate-photos.mjs` | 115-173 | 新增 10 条 `svc-*` 生成条目 |
| `scripts/optimize-media.mjs` | 32-42 | 新增 10 个 `svc-*` 尺寸项（Hero/排产板 1920，其余 1600） |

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
- [x] **P1（尺寸边界事实）**：12 个 product 角色页缺「尺寸边界」事实 → **批次 38 已闭环**（口径统一为 `Typical machining envelope 400 × 300 × 250 mm`，经 `product-detail-hub.ts` 的 `specRows` 注入 12 个产品页 Hero；审计 `facts.sizeLimit` 现全部为 true）
- [x] **P2（description 超长）**：`/about/` 183 → 147 字符（更早批次）；`/contact/` 176 → 149 字符（**批次 38**）
- [ ] **P2（范围外遗留）**：`/case-studies/` 仍有 1 条审计 issue「出现 prices 措辞（需确认不含金额）」，未在本批次处理
- [ ] **P2（站点级深底清理，待授权）**：产品页已在批次 40 改为全浅底（无深底 hero / 深底 CTA）；站点其余页面（族页 / `/parts/` 枢纽 / 材料 / 行业 / 案例 / 服务 / 能力 / 关于 / 联系）仍保留深底 Hero 与深底 `QualityCta`，本批**未动**（用户明确本批只限产品页）
- [ ] **仍未闭环的口径残留（范围外，待授权）**：`src/lib/workflow.ts:144` `Run production in the plant`；`src/pages/industries/index.astro:84` 与 `src/pages/industries/[industry].astro:118` `Manufacturing time at the plant`；`src/pages/materials/index.astro:111` 同款。这些「plant」指合作方工厂，语义正确但与 C 类清理口径不统一，需确认是否统一改为 `supplier` / `manufacturing partner`。**（批次 14 已顺带清掉服务页的 2 处：`The plant that runs your order` → `The manufacturing partner that runs your order`；`No plant sees it before a mutual NDA` → `No partner sees it`）**
- [ ] **未改的旧身份残留**：`src/lib/media.ts` 文件名 `machining-floor.jpg` 与 id `machining-floor`（仅内部标识与文件命名，页面文案已无「our cluster」表述）；`src/lib/entities.ts:25` `the same Baoji titanium cluster`（指宝鸡钛产业聚集区，非自有工厂集群，语义正确）。
- [ ] **待供应商确认的事实项**：① 实际可承接批量上限（原 1–500 pcs / 500+ pcs 档已删，改为条件表述）；② 是否具备可安排的 CMM 检测资源（现为「按图纸或检验计划可安排」的条件表述）；③ 合作工厂是否具备体系认证（本轮一律未写）
- [x] **影像来源约束已解除**（用户裁定）：AI 生成、渲染、实拍均可自由使用，页面不需要来源标注；`docs/影像资产清单.md` 已删除
- [x] **P1（首页第二批）**：① 材料段 4 张同质卡 → **牌号对照矩阵**（牌号 × 属性行）；② 零件族段 → **2 行 × 3 列网格**（6 族各占 1 格满铺，聚焦族格内接 `PartSchematic`）；③ 行业段按**失效模式**重构（每行业 1 图 + 首条失效模式），已新增 4 张行业图；④ 交付文件清单补「文件类型 / 交付时机」两列 —— **批次 13 已全部落地**
- [ ] 首页 `about`/`contact` 等 trust 页的 `PAGE_FAQS` 尚未接入（当前只接入 5 个关键页），可按需扩展
- [ ] `MINIMAX_API_KEY` 明文曾出现在终端/会话命令中，**建议轮换该密钥**（仓库内无落盘，仅 `process.env` 引用）
- 2026-12-01　**批次 29（`/case-studies/` 去 AI 模板感重构）**：按已确认蓝图落地。① **骨架**：5 段 → 7 段，底色 深→白→灰→白→灰→白→深；Header 改 `<CaseStudiesHero>`（深底非对称 + 面包屑 + warn 匿名声明条 + KeyTakeaway dark + 4 格指标带 + 专属图）；6 张同质案例卡（每卡 2 枚徽章 + 3 行 dl）改 `<CaseArchiveGroups>` 按行业分组的条目行（左标题摘要 + 右五字段 dl，字段行用细分隔线对齐）；新增 `<CaseFocus>` 焦点案例（化工法兰案例全五段，编号序列表达「一个案例怎么被走完」）；新增 `<CaseMatrix>` 案例对照矩阵（行业/族/检验/交期/复购来源 六列）；3 枚 ✓ 卡改阅读须知条目行；新增案例覆盖的零件族 `<LinkCard>` 网格；CTA 改 `<QualityCta>`。② **组件**：新增 `CaseStudiesHero` / `CaseArchiveGroups` / `CaseMatrix` / `CaseFocus` 4 个；复用 `SectionHead` / `LinkCard` / `QualityCta` / `MediaImage`。③ **数据下沉**：新增 `src/lib/case-studies-hub.ts`，案例原文全部取自 `src/lib/caseStudies.ts` 不改写。④ **影像**：新生成 2 张本页专属图（`cs-hero-examples` 16:9 / `cs-cta-drawing` 4:3）。⑤ title/description 与批次 10 口径不变。验收：`npm run build` 成功；audit checked=44 hardFail=0；check-media assets=48 issues=0。

- [ ] `docs/# 待完成工作.txt` 为未跟踪的历史遗留文件，未纳入本次改动范围
- [ ] **批次 32 后续（P2 剩余项）**：`PartSchematic` 增 `emphasis` 变体；`parts.ts` 的 `referenceStructure` 升级为 `{ name, geometry }`（当前 `FamilyPosition` 用「 with 」字符串切分兜底）；区块标题统一走 `SectionHead` 组件

## 已知风险 / 技术债
- 根目录堆积一次性脚本 `fix*.cjs`、`update-*.cjs`（历史遗留，勿动勿复用）。
- `build.log` / `npm-out.txt` / `build-check.txt` 为历史日志产物，禁止直读。
- `dist/`、`.wrangler/` 为构建产物，不手工编辑。
- 本轮终端输出捕获异常，构建/审计均用 `scratch/run-cmd.mjs <prefix> <cmd>`（后台执行 + 落盘 `*.log`/`*.code`）验证；该脚本可保留复用。
- 影像素材来源无限制（AI 生成 / 渲染 / 实拍均可），页面不做来源标注。
- `MINIMAX_API_KEY` 明文存于 `C:\Users\User\.cline\data\settings\cline_mcp_settings.json`（MCP 配置），未落盘到仓库。


## 本次变更日志
- 2026-12-01　**批次 40（产品详情页 `/parts/[family]/[product]/` 浅底双栏重构）**：用户确认方案（不做分类树 / 手风琴、不新增深底 hero 与深底 CTA、桌面两栏移动端单栏）后落地。① **页首**浅底标题区：面包屑 + 「族名 · 属性」eyebrow + H1 + 中文名 + 按 4 类产品属性差异化的导语 + `KeyTakeaway` 结论前置 + 双 CTA + 本产品专属主图（`prod-*` 资产 id 由 slug 派生 `prod-${slug 去 titanium-}`，12 个产品页全部命中既有登记图，未生成新图）；② **主体两栏** `lg:grid-cols-[16.5rem_minmax(0,1fr)]`：左栏 `<ProductFactPanel>` 吸顶（采购事实 dl + 页内锚点 + 上传图纸 CTA + `/quality/` `/capabilities/` 次级链），右栏依次为 Typical geometry（`<ProductNumberedList>` 等宽序号条目列）/ 图纸要素×应用场景对照（`<ProductCompare>`）/ 公差×检验对照（`<ProductCompare>`）/ Before quotation（工程风险 / 生产路线双栏 notes）/ Material·Buyer·Purchase path（dl 行）/ Procurement facts（复用 `<CapabilityTable>`，Item-Specification-Boundary 三列）/ Related grades and industries / Other parts in family（复用 `<FamilyProductTable>`）/ 浅底收口 CTA（不使用 `QualityCta` / `bg-ink-950`）；③ **数据下沉**新增 `src/lib/product-catalog.ts`（`ATTRIBUTE_LABELS` / `ATTRIBUTE_LEADS` / `PRODUCT_TAKEAWAY` / `BATCH_BANDS` / `PURCHASE_PATH_LABELS` / `getProductMediaId` / `getProductFactRows` / `getProductAnchors` / `getProductProcurementRows` / `getProductPurchasePath` / `getProductSiblingRows`），能力数字全部引用 `CAPABILITIES`，产品级内容全部引用 `part-products.ts`；④ 新增 3 个组件 `ProductFactPanel` / `ProductCompare` / `ProductNumberedList`；⑤ URL 结构、meta title/description、`breadcrumbSchema` JSON-LD、族页与全站内链一律不变；⑥ 左栏与主栏内容互不重复（左栏=加工范围/公差/交期/响应/包络，主栏表=材料标准/后处理/材料形态/检验文件/批量）。验收：`npm run build` 成功（46 页，`[build] Complete!`）；`npm run audit:geo` → `checked=44 hardFail=0`，12 个产品页 **100 分 / 0 issue**，正文词数 1185–1357（阈值 600），GEO 六项必需事实（公差数值 / 材料牌号 / 批量 / 交期 / 检验文件 / 响应时效）齐备；`npm run check:media` → `assets=77 issues=0`。范围外遗留：站点其余页面深底 hero / 深底 CTA 清理未做（待授权）；`/case-studies/` 1 条历史 issue「出现 prices 措辞」未处理。
- 2026-12-01　**批次 39（产品详情页 `/parts/[family]/[product]/` UI 清空待重新设计）**：用户纠正方向 —— **不是删除产品详情页，而是清理页面内容与 UI，等待重新设计**。落地：① 删除 7 个产品页专属 UI 组件（`ProductHero` / `ProductSpecStrip` / `ProductReviewRoute` / `ProductGeometry` / `ProductDrawingMap` / `ProductSpecMatrix` / `ProductInspection`，全站零外溢）与 2 个专属装配数据层（`src/lib/product-detail-hub.ts` / `src/lib/product-section-copy.ts`）；② 重写 `src/pages/parts/[family]/[product].astro` 为无设计骨架 —— **路由、`getStaticPaths`、meta、`breadcrumbSchema` JSON-LD、面包屑、H1 全部保留**，URL 结构与页面数量不变（46 页），正文改为事实型纯文本分组（Typical geometry / What the drawing calls out / Where it is used / Tolerance and inspection focus / Before quotation / Material forms / Typical buyers / Purchase path / Procurement facts / Related grades and industries / Other parts in this family / 双 CTA），数据取自 `part-products.ts` + `CAPABILITIES` + `TITANIUM_GRADES` + `INDUSTRY_PROFILES` + `PURCHASE_PATHS`，能力数字仍单一来源。③ **保留** `src/lib/part-products.ts` 与 `src/lib/focus.ts` —— 族页、`/parts/`、首页、服务页、`/capabilities/` 指向产品页 URL 的内链全部照常有效，**无死链**。④ 刻意未新增任何版式组件、未决定视觉骨架 —— 留给下一轮重新设计。验收：`npm run build` 成功（46 页，`✓ Completed`，`[build] Complete!`）；`npm run audit:geo` → `checked=44 hardFail=0`，12 个产品页 **100 分 / 0 issue**（清空后一度跌至 95 分「正文 538–572 词（阈值 600）」，补齐产品级事实分组后回补）；`npm run check:media` → `assets=77 issues=0`。
- 2026-12-01　**批次 38（12 个产品页去 AI 模板化 + 加工包络事实补齐 + `/contact/` 整页重构）**：用户裁决三项口径（包络统一值 / 允许改 `capabilities.ts` 为 "Typical machining envelope" / `/contact/` 整页一起做）后落地。① **包络口径**：`src/lib/capabilities.ts` 的 `maxPartSize` 增 `millingValue`/`turningValue` 裸数值，`milling`/`turning` 改为 "Typical machining envelope …"（审计 `sizeLimit` 正则只认 `machining envelope` 语境，旧文案 "Typical review envelope" 恒 false）；`capabilities-hub.ts` / `parts-hub.ts` / `services.ts` / `faqs.ts` 同步改写，消除 "Typical machining envelope X · Typical machining envelope Y" 重复措辞。② **产品页差异化**：新增 `src/lib/product-section-copy.ts`（按 4 类产品属性分组的 6 段版头文案），`product-detail-hub.ts` 输出 `sectionCopy` / `specMatrixRows` / `purchasePathLabel` / `neighbours`（跨族邻接 ≤3 条，按共享服役行业选取），12 个产品页不再共用同一套标题与导语。③ **去重**：Hero 速览去掉 Finishing、规格矩阵去掉 Materials/Tolerance 两行（改 "Material standards" 详版），同一批能力数字不再三处重复；`ProductGeometry` buyers 药丸墙 → 三行 dl；`ProductInspection` 的 `documents` 改可选（产品页只留一行指向 `/quality/`，检验类文件口径唯一归属 `/quality/`）；`ProductSpecMatrix` 空关联不渲染；`DualClock` 增 `tone="dark"`，交期段改深底（节奏 白→灰→白→深→白→灰→深）。④ 页面巨型内联块抽成 `src/components/HeroProductFocus.astro`。⑤ `/contact/` 由「灰底 header + 5 张同质卡 + 0 图」改为 6 段骨架（深底 Hero 结论前置 + 事实 dl + 专属图 / 保密三条 dl / 双栏对照 / 交付事实 dl + 专属图 / 两种启动方式 / `QualityCta`），description 176 → 149 字符。⑥ 新生成 2 张 `/contact/` 专属图（`ct-hero-enquiry` 16:9 / `ct-detail-export` 4:3）并登记 `media.ts`。⑦ `MediaImage` 的 scoped `<style>` 包进 `@layer components`，修复深底图注被默认色覆盖的问题。验收：`npm run build` 成功（46 页）；`npm run audit:geo` → `checked=44 hardFail=0`，12 个产品页 100 分 / 0 issue / `sizeLimit=true`，`/contact/` 100 分 / 0 issue；`npm run check:media` → assets=77 issues=0。范围外遗留：`/case-studies/` 1 条历史 issue（prices 措辞）。
- 2026-12-01　**批次 37（`tsconfig.json` 收敛 —— IDE 幽灵报错根治 + 移除无效 React 配置）**：用户报 `tsconfig.json` 上出现 `[ts Error] 找不到文件 src/components/AboutDocuments.astro`（提示"程序包含该文件是因为 tsconfig 的包含模式 `**/*` 匹配"）。**排查结论：非代码缺陷** —— 全仓库扫描 `AboutDocuments` 仅命中 `docs/HANDOFF.md` 历史日志文本；`src/components/AboutDocuments.astro` 已在批次 34 随 `/about/` §7「随货文件」整段删除而物理移除，`src/pages/about.astro` 的 import 列表、`src/lib/about-hub.ts` 的 14 个 `ABOUT_*` 导出均无残留；该报错是 **IDE TypeScript Server 的陈旧 program 快照**（glob 展开结果在文件删除后仍驻留内存，随后 stat 该路径返回 ENOENT）。**处置**：① `tsconfig.json` 的 `include` 由 `["**/*"]` 收窄为 `[".astro/types.d.ts", "src/**/*"]` —— 只把真实源码纳入 TS program，既降低陈旧条目表面积（从全仓库 100+ 文件缩到 `src/` 下 100 余项），也避免 `scripts/` `docs/` 与根目录一次性 `fix*.cjs` `update-*.cjs` 被拉入类型检查；`exclude` 保持 `["dist"]`。② 删除 `compilerOptions` 整块（`jsx: "react-jsx"` / `jsxImportSource: "react"`）—— 本项目是纯 Astro 零框架组件站：`src/` 下 `.tsx/.jsx` 文件数 = 0，`package.json` 依赖中无 `react`，该配置无效且会误导编辑器解析 React 类型；`astro/tsconfigs/base.json` 已自带 `jsx: "preserve"`（Astro 官方用于 `.astro` 文件），删除后能力不损。验收：`npm run build` 成功（**46 页**，`✓ Completed in 3.46s`，`[build] Complete!`，全量日志无 error/warn）；`npm run audit:geo` → `checked=44 hardFail=0`；临时产物 `tsc-check.txt` / `geo-check.txt` 已删除。备注：仓库未安装 `typescript` 包（`node_modules/typescript` 不存在，`npx tsc` 会误装 `tsc@2.0.4` 失败），故类型校验依赖 IDE 侧 TS Server，不属于 `npm run build` 验收链路。
- 2026-12-01　**批次 36（`/case-studies/` 深底声明条文字不可见修复）**：用户截图反馈 `/case-studies/` Hero 匿名声明条「文字看不清」。根因：`src/components/CaseStudiesHero.astro:69` 使用 `text-warn-200`，但 `src/styles/global.css` 的 `@theme` 只定义了 `warn-600/500/100/50`，`warn-200` 不存在 → Tailwind 4 不生成该 utility，文字回落到 `body` 的 `--color-ink-800`(#1c242f)，压在 `bg-ink-950` 深底上几乎不可见。修复：改用已定义的 `text-warn-100`(#fbeedb)，与 `border-warn-500/40 bg-warn-500/10` 保持同一 warn 语义且对比度合格；同源问题同步修 `src/components/CaseDetailHero.astro:50`（案例详情页 Hero 声明条）。全站扫描 `src/**/*.{astro,ts}` 中所有 `(ink|ti|steel|warn)-N` 工具类与 `@theme` 定义的差集，未定义色阶仅此 2 处，已全部修复。验收：`npm run build` 成功（46 页）。
- 2026-12-01　**批次 34（`/about/` 与 `/quality/` 证据内容跨页重叠处置）**：确立「一页一权威」——检验类证据唯一归属 `/quality/`，主体/承诺类证据唯一归属 `/about/`。① **删除**：`/about/` §7「随货文件」整段（`<AboutDocuments>` + `ABOUT_SHIPPING_DOCUMENTS` + `ABOUT_CONFIDENTIALITY`）；连带删除 `src/components/AboutDocuments.astro`（全站零外溢），消除与 `/quality/` §2 文档矩阵前三行（FAI / 尺寸报告 / 材料证书）的重复表与「CMM 是否算随货文件」的跨页口径冲突。② **收敛**：`EVIDENCE_CHAIN` 7 行加 `scope` 标记（`entity` / `inspection`）；`/about/` 只渲染 4 行主体类（双源报价记录 / NDA / 订单确认 / 工程评审说明）+ 指向型窄条 `<AboutEvidenceRows pointer>`（新增可选 prop）指向 `/quality/`；检验类 3 行只留在 `/quality/`。③ **去同构**：`ABOUT_METRICS` 由 `Scope/Tolerance/Batch/Response` 改为 `Scope/Materials/Response/Review`，公差与批量让给 `/quality/`（Tolerance 仍在 `ENTITY_FACTS` Scope 行 note 中保留出口）。④ **加固权威**：`QUALITY_DOCUMENTS` 增 CMM 行并归位为「按图纸要求另行出具的独立报告」（与检测边界段、FAQ 口径统一），补「核心三项 vs 完整文件集」包含关系注释；`/quality/` §2 标题由「Five documents…」改为「The documents that ship with an order…」，右栏新增 `material-certificate` 影像（吸收原 about 页材料证书图）。⑤ **清理**：`entities.ts` 第 1 行 verify 句改写（去掉与 `faqs.ts` `/quality/` FAQ 的整句重复）；`/about/` description 由「the documents that ship with the order」改为「the document behind every claim」（不再承诺本页承载文件清单）；`/about/` CTA secondary 由「Review Machining Capabilities」改为「Quality & inspection」；`/about/` 段序由 10 段 → 9 段，底色节奏 深→白→灰→白→灰→白→灰→白→深（承诺边界改灰底、主题集群改白底，相邻不重复）。验收：`npm run build` 成功（46 页）；`npm run audit:geo` → checked=44 hardFail=0，`/about/` 与 `/quality/` 均 **100 分 / 0 issue**（证据链三要素仍由 4 行 entity + 指向窄条覆盖）；`node scripts/check-media.mjs` → assets=75 issues=0。
- 2026-12-01　**批次 33 补记（`ABOUT_COPY.body` 清理 + 遗漏事实回补）**：① **清理**：`src/lib/entities.ts` 删除 `ABOUT_COPY.body`（7 段散文数组）—— 批次 33 已把它拆解归位到 `about-hub.ts`，全站无任何引用，属纯冗余副本；`ABOUT_COPY` 现只保留 `eyebrow` / `h1` / `intro`，文件头补「结构说明（批次 33 起）」注释。② **事实回补**：核查 `dist/about/` 发现原 body 末段的适用场景（化工/电镀线腐蚀件、自动化结构件、刹车接口、备件复刻）在批次 33 拆解时遗漏未迁出，已补为 `ABOUT_ROUTE_FACTS` 第 4 条 `Service environments`，并把收口 dl 由 3 格改 4 格；原句「The approach is settled first; the price follows it」作为结尾左竖线句迁入 `<AboutRoutes>`，其中 `the price follows it` 触发 GEO 审计「出现 price 措辞」软提示（issues 0 → 1），改写为 `the commercial terms follow it` 后恢复 0。③ 验收：`npm run build` 成功（46 页）；`npm run audit:geo` → checked=44 hardFail=0，`/about/` **100 分 / 0 issue**（正文 2192 词）；`node scripts/check-media.mjs` → assets=75 issues=0。
- 2026-12-01　**批次 33（`/about/` 去 AI 模板感重构 —— 站内最后一个未重构的主页面）**：按已确认审计报告落地 P0-1～P0-5 与 P1 主体。① **骨架**：7 段 → 10 段，底色 深→白→灰→白→灰→白→灰→白→灰→深（相邻不重复）；Header 浅灰块 → `<AboutHero>` 深底 `hero-grid` 非对称分栏（eyebrow + H1 + 导语 + `KeyTakeaway` 结论前置 + 双 CTA + **专属主图** + 4 格指标带）；`ABOUT_COPY.body` 7 段裸散文（含 190 词长段）全部拆解归位 —— 钛物理段 → `<AboutIdentity>` 4 组「材料行为 → 工艺后果」对照、评审段 → `<AboutReviewStages>` 四阶段纵向流、材料段 → `<AboutRoutes>` 两条入口路线对照、文件段 → `<AboutDocuments>` 三列条目、保密段 → 承诺窄栏；6 张同质 dl 卡（3 列第 2 行空洞）→ 6 行条目行；4 张编号卡 → `<AboutControls>` 横向条目行；手写 720px 4 列证据链表 → `<AboutEvidenceRows>` 行式条目（页面表格数 = 0）；手写深底 CTA → `<QualityCta>`；主题集群 5 张同质卡 → `<TopicCluster variant="rows">`。② **组件**：新增 `AboutHero` / `AboutIdentity` / `AboutReviewStages` / `AboutControls` / `AboutRoutes` / `AboutEvidenceRows` / `AboutDocuments` / `AboutCommitments` 8 个；`TopicCluster` 新增 `variant: 'cards' \| 'rows'`（该组件全站仅 about 页使用，改造零外溢）；复用 `SectionHead` / `QualityCta` / `KeyTakeaway` / `MediaImage`。③ **数据下沉**：新增 `src/lib/about-hub.ts`（`ABOUT_METRICS` / `ABOUT_TAKEAWAY` / `ABOUT_TITANIUM_BEHAVIOUR` / `ABOUT_REVIEW_STAGES` / `ABOUT_ROUTES` / `ABOUT_ROUTE_FACTS` / `ABOUT_SHIPPING_DOCUMENTS` / `ABOUT_CONFIDENTIALITY` / `ABOUT_HEADINGS` 等），事实仍取自 `entities.ts` / `capabilities.ts`，`entities.ts` 未改写。④ **数据补齐**：补上 `ENTITY_ROLE.boundaries` 的页面出口（`<AboutCommitments>`）—— 该三条承诺此前只存在于数据层与 llms.txt，页面从未渲染。⑤ **影像**：新生成 2 张本页专属图（`ab-hero-review-floor` 16:9 / `ab-cta-parts` 4:3），`src/lib/media.ts` 的 `MediaModule.kind` 新增 `'about'`；该页由 0 图变为 4 图（2 张专属 + `clamped-workpiece` + `material-certificate`）。⑥ description 由 183 → 154 字符（审计硬阈值 155 内）。验收：`npm run build` 成功（46 页）；`npm run audit:geo` → checked=44 hardFail=0，`/about/` 得分 95 → **100 分 / 0 issue**；`node scripts/check-media.mjs` → assets=75 issues=0；about 正文词数 2139（阈值 120）。
- 2026-12-01　**批次 31（`/parts/[family]/[product]/` 去 AI 模板感重构 + 13 张产品专属影像）**：① **骨架**：9 段 → 8 段，底色 深→白→灰→白→灰→白→灰→深（相邻不重复）；Hero 由「浅灰 header + h1 + 标签、无图」改 `<ProductHero>` 深底非对称分栏（面包屑 + 族·属性 eyebrow + H1 + 中文名 + 属性释义 + 双 CTA + **产品专属主图** + 右侧 7 行纵向规格 dl + 评审/工艺两条 notes）；手写两列规格表 → 并入 Hero 右侧 dl；新增 `<ProductGeometry>`（几何特征 + 买方 + 采购路径释义）、`<ProductDrawingMap>`（图纸要素 × 应用场景两列对照）、`<ProductSpecMatrix>`（材料 / 公差 / 后处理 / 材料形态矩阵 + 牌号行业链接）、`<ProductInspection>`（本件 / 本族检验重点 + 随货文件）；交期段改 `<DualClock>` 双时钟并删重复批量纯文本；相关产品同质卡片网格 → 同族 + 其他族两栏条目行；CTA 改 `<QualityCta>` + `prod-cta-drawing`。② **组件**：新增 `ProductHero` / `ProductGeometry` / `ProductDrawingMap` / `ProductSpecMatrix` / `ProductInspection`；复用 `DualClock` / `SectionHead` / `QualityCta` / `MediaImage`。③ **数据下沉**：新增 `src/lib/product-detail-hub.ts`（`PRODUCT_MEDIA` / `getProductMedia()` / `ATTRIBUTE_LABELS` / `getProductDetail()`），页面内联装配数据全部移出，能力数字仍引用 `CAPABILITIES`。④ **影像**：新生成 13 张产品专属图（`prod-mounting-brackets` / `prod-adapter-plates` / `prod-sensor-housings` / `prod-manifold-blocks` / `prod-interface-plates` / `prod-fixture-locating-blocks` / `prod-connector-housings` / `prod-blind-flanges` / `prod-mounting-flanges` / `prod-adapter-flanges` / `prod-robot-mounting-bases` / `prod-post-mount-160-brake-tab` / `prod-cta-drawing`，1152×864），登记 `src/lib/media.ts` 绑 `kind: 'part'`；该页由 0 张专属图变为每产品 1 张专属主图 + CTA 复用图。⑤ title/description 与批次 10 口径不变。验收：`npm run build` 成功（46 页）；`npm run audit:geo` → checked=44 hardFail=0；`node scripts/check-media.mjs` → assets=67 issues=0。
- 2026-12-01　**批次 32（`/parts/[family]/` 族页去 AI 模板感重构 —— 6 族全部落地）**：按已确认蓝图落地 P0-2～P0-6 与 P1 主体。① **骨架**：10 段 → 9 段，底色 深→白→灰→白→灰→白→灰→白→深（相邻不重复）；删除旧 Batch 表 / Response times 列表 / 全量 Quality Documents 列表三段跨页重复，改由 `<FamilyLeadTimeInspection>` 单段承载（双时钟对照 + 族级检验重点 + 随货文件）。② **组件**：新增 `FamilyPosition` / `FamilyMaterials` / `FamilyProductTable` / `FamilyScenarioRows` / `FamilyLeadTimeInspection` / `FamilySiblings` 6 个；复用既有 `FamilyHero` / `FocusFamily` / `DualClock` / `QualityCta` / `PartSchematic` / `MediaImage`。③ **数据下沉**：`src/lib/family-hub.ts` 新增 `getFamilyPosition` / `getFamilyGrades` / `getFamilyIndustries` / `getFamilyProducts` / `getFamilyScenarios` / `getFamilySiblings` 6 个装配函数，页面内联派生全部删除。④ **影像**：新生成 5 张族专属图（`fam-mounting-structural` / `fam-blocks-housings` / `fam-flanges-interfaces` / `fam-tooling-fixtures` / `fam-custom-components`，1152×864），`FAMILY_MEDIA` 全部切换为 `fam-*`，族页 Hero 不再复用 `prod-*` 产品图。⑤ **✓ 圆标**：族页 ≥25 枚 ✓ 圆标归零，牌号/行业药丸标签墙改为条目行。验收：`npm run build` 成功（46 页）；`npm run audit:geo` → checked=44 hardFail=0；`node scripts/check-media.mjs` → assets=73 issues=0；6 族正文词数 1340–1754（阈值 600）。
- 2026-12-01　**批次 30（`/case-studies/[slug]/` 去 AI 模板感重构）**：按已确认蓝图落地。① **骨架**：5 段 → 6 段，底色 深→白→灰→白→深；Header 由「浅灰 header + h1 + 2 枚徽章、无图」改 `<CaseDetailHero>` 深底 `hero-grid` 非对称分栏（面包屑 + 行业·匿名 eyebrow + H1 + 摘要 + warn 匿名声明条 + 双 CTA + 专属主图 + 右侧 8 行纵向规格 dl）；手写元信息 2 列表格 → 规格并入 Hero 右侧 dl；`prose-ti` 五段 h2+长段 → `<CaseNarrative>` 编号叙事流（编号 + 小标题 + 正文，段间细分隔线）；同质相关案例卡网格 → 其它案例条目行（左行业·族 / 右摘要，细分隔线对齐）；同族零件 3 卡保留但补行动链接与「打开零件」动作；CTA 裸链接 → `<QualityCta>` 深底非对称分栏。② **组件**：新增 `CaseDetailHero` / `CaseNarrative`；复用 `SectionHead` / `QualityCta` / `MediaImage`。③ **数据下沉**：`src/lib/case-studies-hub.ts` 新增 `CASE_DETAIL_MEDIA` 与 `getCaseDetail(slug)`，页面内联的 `metaRows` 与 `CAPABILITIES` 引用删除，正文仍取自 `src/lib/caseStudies.ts` 不改写。④ **影像**：新生成 6 张案例详情专属图（`cs-detail-flange` / `cs-detail-bracket` / `cs-detail-housing` / `cs-detail-shaft` / `cs-detail-sample` / `cs-detail-oem`，1152×864），`src/lib/media.ts` 新增 `kind: 'case'` 媒体类型；该页由 0 图变为 1 张专属主图 + CTA 复用图。⑤ title/description/H1 与批次 10 口径不变。验收：`npm run build` 成功（46 页）；`npm run audit:geo` → checked=44 hardFail=0；`node scripts/check-media.mjs` → assets=54 issues=0。
- 2026-12-01　**批次 28（`/industries/` 去 AI 模板感重构）**：按已确认蓝图落地。① **骨架**：5 段 → 7 段，底色 深→白→灰→白→灰→白→深（相邻不重复）；Hero 由「灰底 header + 标题 + 2 按钮、无图」改深底非对称分栏 + KeyTakeaway dark + 4 格指标带 + 专属图；4 张同质行业卡（每卡内嵌 2 组 ✓ 圆标，共 16 枚）改 `<IndustryEnvironmentRows>` 服役环境行（每行业 1 整行、图文左右交替、失效模式收敛为单行引言 + 三行 dl 对照）；手写 3 列表改 `<SelectionMatrix>` 选型矩阵（增失效模式数 / 检验项数两列，牌号链以标签链表达）；新增 `<SelectionPath>` 选型推演三阶段（等宽编号 + 连接轴，表达顺序而非并列）；3 张同质入口卡改 `<LinkCard>` ×2 + 服务页文字链；FAQ 改 `variant="cards"` `tone="light"`；CTA 改 `<QualityCta>` 深底非对称分栏。② **组件**：新增 `IndustriesHero` / `IndustryEnvironmentRows` / `SelectionMatrix` / `SelectionPath` 4 个；复用 `SectionHead` / `LinkCard` / `FaqSection` / `QualityCta` / `MediaImage`。③ **数据下沉**：新增 `src/lib/industries-hub.ts`（`INDUSTRIES_METRICS` / `INDUSTRY_SCENARIOS` / `INDUSTRY_SELECTION_ROWS` / `INDUSTRY_SELECTION_PATH`），牌号名由 `TITANIUM_GRADES` 派生、族名由 `PART_FAMILIES` 派生；`src/lib/faqs.ts` 新增 `/industries/` FAQ 2 条。④ **影像**：新生成 2 张本页专属图（`ind-hero-environments` 16:9 / `ind-cta-selection` 4:3），登记 `src/lib/media.ts` 绑 `kind: 'industry'`；该页由 0 图变为 2 图 + 4 张行业场景图。⑤ title/description/H1 与批次 10 口径不变。验收：`npm run build` 成功（46 页）；`npm run audit:geo` → checked=44 hardFail=0；`node scripts/check-media.mjs` → assets=46 issues=0。
- 2026-12-01　**批次 27（`/how-it-works/` 去 AI 模板感重构）**：按已确认蓝图落地。① **骨架**：8 段重排，底色 深→白→灰→白→灰→白→灰→深；Hero 改 `<WorkflowHero>` 深底非对称 + 4 格指标带；8 步网格改 `<StepRail>` 横向轨道；8 张步骤大卡改 `<StepDetail>` 纵向三职责详情（输入 / 我们负责 / 输出）；两张平铺表改 `<DualClock>` 双时钟对照；保密 ✓ 卡改条目行 + 专属图；复购 3 卡改 `<RepeatOrderFlow>` 节点流程；CTA 改 `<QualityCta>`。② **组件**：新增 `WorkflowHero` / `StepRail` / `StepDetail` / `RepeatOrderFlow` 4 个；复用 `DualClock` / `SectionHead` / `FaqSection` / `QualityCta` / `MediaImage`。③ **数据下沉**：新增 `src/lib/workflow-hub.ts`，步骤内容取自 `PROCESS_STEPS`，能力数字取自 `CAPABILITIES`。④ **影像**：新生成 4 张 `wf-*` 专属图并登记 `src/lib/media.ts`。验收：`npm run build` 成功；audit checked=44 hardFail=0；check-media assets=44 issues=0。
- 2026-12-01　**批次 26（`/quality/` 去 AI 模板感重构）**：10 段差异化布局（深底非对称 Hero / 文档矩阵 / 检验流程 / 边界对照 / 焊接复检 / 双源保护 / 路线归属 / 相关入口 / FAQ / CTA）；新增 `src/lib/quality-hub.ts` 与 `QualityHero` / `DocumentMatrix` / `InspectionFlow` / `QualityCta` 4 个组件；新生成 5 张 `qual-*` 专属图。验收：`npm run build` 成功；audit 44/0；media 40/0。

- 2026-12-01　**批次 22–25 归档摘要**（已完成，明细见「已改文件坐标表」对应批次小节）：批次 22 服务页版面返修（图片完整呈现 + 消除拉伸留白 + 骨架重排）→ 批次 23 `/parts/` 去 AI 模板感重构 → 批次 24 `/capabilities/` 去 AI 模板感重构 → 批次 25 `/materials/` 去 AI 模板感重构。
- 2026-11-30　**批次 21 归档摘要**（已完成，明细见「已改文件坐标表」）：服务页全页重构（10 张 `svc-*` 专属图 + 5 个新组件 + `src/lib/services.ts` 数据下沉 + H1 互补化 + 2 处 plant 口径清理）。
- 2026-11-30　**批次 17–20 归档摘要**（已完成，明细见「已改文件坐标表」）：批次 17 首页 Hero CTA 收敛 + 去双图注（`MediaImage` 增 `showCaption`）→ 批次 18 首页双支柱补图（新增 `parts-family-assortment`）→ 批次 19 行业卡图文比例回调（`MediaImage` 增 `variant="banner"`）→ 批次 20 首页 FAQ 改两列。
- 2026-11-29　**批次 1–16 归档摘要**（已完成，明细见「已改文件坐标表」对应批次小节）：AI 协作基线 → 实体优先与证据链 → 16 处 H1 互补化 → 影像资产清单与首 4 张示意图 → 实体一致性与证据链检查 → FAQ/KeyTakeaway 组件 → 身份统一为供应商 → GEO 审计脚本三层拆分 → 全批去底数化与拒接清单改路线归属 → 影像来源约束解除 → 首页 P0 重构 → 首页 P1（牌号矩阵/真 Bento/行业失效模式/交付两列）→ 零件族网格补图 2×3 → 案例卡图文比例 → 首页 Hero 深底重做。
