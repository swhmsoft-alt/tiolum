import { BRAND } from './brand';
import { CAPABILITIES } from './capabilities';

/**
 * Entity data — who Titolum is, stated as a checkable record.
 *
 * Rules (same discipline as capabilities.ts):
 * - Every number is imported from capabilities.ts. Never hardcode one here.
 * - Never state a legal entity name, a plant address, a certificate number
 *   or a founding year: none of them is verified. `BRAND.legalName` stays empty.
 * - Every claim must be traceable to a document that actually ships with an
 *   order (see EVIDENCE_CHAIN). A claim we cannot document does not belong here.
 */

/** Entity identification card — the six fields a buyer uses to identify us. */
export const ENTITY_FACTS = [
  {
    label: 'Entity type',
    value: 'Titanium components supplier',
    note: 'We supply standard and drawing-based titanium components. Production is carried out by manufacturing partners selected for the requirements of each project, and Titolum manages engineering review, production coordination, quality documentation and delivery.',
  },
  {
    label: 'Base',
    value: BRAND.location,
    note: 'Our manufacturing partners and the inspection chain are located in the same Baoji titanium cluster.',
  },
  {
    label: 'Working language',
    value: 'English',
    note: 'Engineering review, quotation and inspection documents are exchanged in English.',
  },
  {
    label: 'Scope',
    value: `${CAPABILITIES.processes.join(' and ')} · ${CAPABILITIES.materials.join(', ')}`,
    note: `Tolerance ${CAPABILITIES.tolerance}. Batch ${CAPABILITIES.batchRange}.`,
  },
  {
    label: 'Response commitment',
    value: CAPABILITIES.responseTimes[0].time,
    note: `Engineering review ${CAPABILITIES.responseTimes[1].time}; quotation ${CAPABILITIES.responseTimes[2].time}.`,
  },
  {
    label: 'Contact',
    value: BRAND.email,
    note: 'Send a 2D PDF or 3D STEP drawing and we confirm manufacturability before any commercial terms.',
  },
] as const;

/**
 * What we run and where we stop — the single source for the /about/
 * positioning blocks. Stated as scope, not as marketing.
 */
export const ENTITY_ROLE = {
  controls: [
    {
      title: 'Demand intake',
      detail: 'We screen incoming drawings for real fit, not volume.',
    },
    {
      title: 'Technical review',
      detail: 'We read the drawing and confirm scope before quoting.',
    },
    {
      title: 'Production routing to manufacturing partners',
      detail: 'At least two manufacturing partners quoted for every drawing.',
    },
    {
      title: 'Customer and transaction ownership',
      detail:
        'Drawing records, inspection documents and repeat orders stay with us — one company owns the drawing, the inspection and the delivery.',
    },
  ],
  /**
   * 我们怎么工作 —— 以及我们不承诺什么。
   *
   * 注意：这里不是"拒接清单"。B2B 询盘站不逐条关门，
   * 只保留三条与信任直接相关的承诺边界（价格不乱发、
   * 接了就必须能检验能交付、图纸先签 NDA）。
   */
  boundaries: [
    'We do not publish prices, stock levels or lead times that have not been confirmed.',
    'We do not accept work we cannot inspect, document and deliver on our own terms.',
    'We do not release your drawing to a manufacturing partner before the mutual NDA is signed.',
  ],
} as const;

/**
 * Evidence chain — claim → document → when it arrives → how you verify it.
 *
 * The fourth column is the point: a claim without a verification route is
 * not evidence, it is marketing. Documents named here are the same ones
 * listed in CAPABILITIES.inspection.
 *
 * `scope` 标记该行归属哪一页承载（批次 34）：
 * - 'entity'    —— 主体与承诺类证据（评审说明 / 双源报价记录 / NDA / 订单确认），
 *                  由 /about/ 呈现；
 * - 'inspection' —— 检验类证据（尺寸报告 / 材料证书 / CMM），
 *                  唯一归属 /quality/，/about/ 不再重复渲染，只给出指引。
 * 本表仍是全站总表（与 public/llms.txt 的 Evidence Chain 段对齐）。
 */
export const EVIDENCE_CHAIN = [
  {
    scope: 'inspection' as const,
    claim: `Machined to ${CAPABILITIES.tolerance}`,
    evidence: 'Dimensional inspection report and first article inspection (FAI)',
    when: 'Shipped with the order, against the drawing revision that was quoted',
    verify:
      'Compare each reported dimension with the drawing revision that was quoted; a feature outside tolerance is a rework or credit case, not an argument.',
  },
  {
    scope: 'inspection' as const,
    claim: 'The material is the grade you ordered',
    evidence: 'Material certificate 3.1 (EN 10204)',
    when: 'Shipped with the order',
    verify:
      'Check the grade designation and the standard on the certificate against the grade you specified (ASTM B348, AMS 4928 where applicable).',
  },
  {
    scope: 'entity' as const,
    claim: 'The quotation comes from more than one manufacturing partner',
    evidence: 'Dual-source quotation record per enquiry',
    when: 'Issued with the quotation, before you commit',
    verify:
      'Ask for the quotation to be re-confirmed from a second manufacturing partner.',
  },
  {
    scope: 'entity' as const,
    claim: 'Your drawing and your part stay confidential',
    evidence: 'Mutual NDA, signed before the drawing is released to production',
    when: 'Before any drawing reaches a manufacturing partner',
    verify:
      'Ask for the NDA in advance; it is signed before the drawing is shared, and the drawing is shared only as far as the agreed production scope requires.',
  },
  {
    scope: 'inspection' as const,
    claim: 'Three-dimensional form-and-position tolerances are measured, not estimated',
    evidence: 'Separate CMM report, arranged where the drawing or inspection plan requires it',
    when: 'Issued as a separate document when such tolerances are on the drawing',
    verify:
      'The report is a separate document with the measuring laboratory named — it is not folded into the shop-floor dimensional report.',
  },
  {
    scope: 'entity' as const,
    claim: 'Batch size and delivery date are real',
    evidence: 'Order acknowledgement naming the batch and the confirmed lead time',
    when: 'On order placement, matching the quotation',
    verify:
      'The lead time quoted at order stage is the manufacturing partner\'s production time; our own review and quotation time is stated separately.',
  },
  {
    scope: 'entity' as const,
    claim: 'The scope of every order is settled in writing before quotation',
    evidence:
      'Engineering review note — scope, tolerance feasibility and finishing route',
    when: 'Issued before the quotation, with the manufacturability decision',
    verify:
      'The note states what we accepted, what we queried and how each open point is handled; anything we could not confirm is named rather than assumed.',
  },
] as const;

/**
 * About-page copy — the approved "About us" text.
 *
 * 写作纪律（已定稿）：
 * - 第一段先给身份：是什么公司、在哪、服务谁、做什么 —— 客户读完要能回答
 *   "你们是谁"。
 * - 之后用钛的物理事实与工艺安排讲能力，不写形容词、不做自我评价。
 * - 只讲能做的：范围收敛用"专注 / 覆盖"，不用"不做 / 拒绝"。
 * - 不出现草图入口、标品入口以外的自造服务；标件按客户给的标准尺寸或件号加工。
 * - 不出现"把整条链组织起来"这类结构自曝表述。
 * - 数值一律引用 capabilities.ts / brand.ts，不在本文件硬编码。
 *
 * 结构说明（批次 33 起）：本对象只保留页首三件套（eyebrow / h1 / intro）。
 * 原有的正文段落数组（body）已在批次 33 拆解归位到 src/lib/about-hub.ts
 * 的结构化单元（钛材行为对照 / 评审四阶段 / 两条入口路线 / 随货文件 / 保密），
 * 不再以整段散文渲染，故此处不再保留冗余副本。
 */
export const ABOUT_COPY = {
  eyebrow: 'About',
  /** H1：承担价值主张 + 主题词，须与 meta title 互补而非重复。 */
  h1: 'A titanium components supplier in Baoji, China — and the engineering review that happens before we quote.',
  /** 身份定位：类型 / 位置 / 服务对象 / 做什么。 */
  intro:
    'Titolum is a titanium components supplier based in Baoji, China. We supply standard and drawing-based titanium components to overseas equipment builders, automation integrators and industrial operators. Production is carried out by manufacturing partners in Baoji selected for the requirements of each project. Titolum manages engineering review, production coordination, quality documentation and delivery through a single point of contact, from the first drawing review to the finished part. Our role is to make titanium component sourcing predictable — identifying manufacturing risk before quotation, routing each part to the right production route, and keeping inspection requirements aligned with the drawing and the agreed specifications.',
} as const;

/**
 * Topic clusters — the five questions the site answers, each with an entry
 * point. Used by the /about/ cluster block and by llms.txt, so the AI-facing
 * semantic index and the on-page navigation cannot drift apart.
 */
export const TOPIC_CLUSTERS = [
  {
    id: 'services',
    question: 'What do you actually machine, and how does the order move?',
    summary: `Scope, tolerance, finishing, batch sizes and lead times for ${CAPABILITIES.processes.join(' and ')}.`,
    links: [
      { label: 'Titanium CNC Machining Services', href: '/titanium-cnc-machining-services/' },
      { label: 'Machining Capabilities', href: '/capabilities/' },
      { label: 'How We Work', href: '/how-it-works/' },
      { label: 'Request a Quotation', href: '/rfq/' },
    ],
  },
  {
    id: 'parts',
    question: 'Which parts do you build, and what is the drawing-driven flow?',
    summary:
      'Part families and product types, each reviewed against your drawing. Nothing is stocked.',
    links: [
      { label: 'All Part Families', href: '/parts/' },
      { label: 'Brake & Frame Parts (focus)', href: '/parts/brake-frame-parts/' },
      { label: 'Blocks, Housings & Manifolds', href: '/parts/blocks-housings-manifolds/' },
      { label: 'Case Studies', href: '/case-studies/' },
    ],
  },
  {
    id: 'materials',
    question: 'Which titanium grade answers this service environment?',
    summary:
      'Grade 2, Grade 5, Grade 7 and Grade 9 compared by strength, corrosion profile and machining character.',
    links: [
      { label: 'All Titanium Grades', href: '/materials/' },
      { label: 'Grade 5 / Ti-6Al-4V', href: '/materials/grade-5-ti-6al-4v/' },
      { label: 'Grade 7', href: '/materials/grade-7/' },
      { label: 'Grade 9 / Ti-3Al-2.5V', href: '/materials/grade-9/' },
    ],
  },
  {
    id: 'industries',
    question: 'Which failure mode does my service environment produce?',
    summary:
      'Chemical processing, electroplating and industrial automation — what corrodes or wears, and which grade and part family answer it.',
    links: [
      { label: 'All Industries', href: '/industries/' },
      { label: 'Chemical Processing', href: '/industries/chemical-processing/' },
      { label: 'Electroplating Equipment', href: '/industries/electroplating/' },
      { label: 'Industrial Automation & Robotics', href: '/industries/industrial-automation/' },
    ],
  },
  {
    id: 'evidence',
    question: 'How do I verify a claim before I place the order?',
    summary:
      'Inspection method, the documents that ship with an order, and how each document is checked.',
    links: [
      { label: 'Quality & Inspection', href: '/quality/' },
      { label: 'How We Work', href: '/how-it-works/' },
      { label: 'Contact', href: '/contact/' },
    ],
  },
] as const;
