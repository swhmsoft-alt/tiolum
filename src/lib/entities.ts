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
  boundaries: [
    'We do not machine 5-axis complex surfaces, welding, coating or powder metallurgy.',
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
 */
export const EVIDENCE_CHAIN = [
  {
    claim: `Machined to ${CAPABILITIES.tolerance}`,
    evidence: 'Dimensional inspection report and first article inspection (FAI)',
    when: 'Shipped with the order, against the drawing revision that was quoted',
    verify:
      'Compare each reported dimension with your drawing; a feature outside tolerance is a rework or credit case, not an argument.',
  },
  {
    claim: 'The material is the grade you ordered',
    evidence: 'Material certificate 3.1 (EN 10204)',
    when: 'Shipped with the order',
    verify:
      'Check the grade designation and the standard on the certificate against the grade you specified (ASTM B348, AMS 4928 where applicable).',
  },
  {
    claim: 'The quotation comes from more than one manufacturing partner',
    evidence: 'Dual-source quotation record per enquiry',
    when: 'Issued with the quotation, before you commit',
    verify:
      'Ask for the quotation to be re-confirmed from a second manufacturing partner.',
  },
  {
    claim: 'The part is manufacturable as drawn',
    evidence:
      'Engineering review note — scope, tolerance feasibility and finishing route',
    when: 'Issued before the quotation, with the manufacturability decision',
    verify:
      'The note states what we accepted, what we queried and what we declined; anything we could not confirm is named rather than assumed.',
  },
  {
    claim: 'Your drawing and your part stay confidential',
    evidence: 'Mutual NDA, signed before the drawing is released to production',
    when: 'Before any drawing reaches a manufacturing partner',
    verify:
      'Ask for the NDA in advance; it is signed before the drawing is shared, and the drawing is shared only as far as the agreed production scope requires.',
  },
  {
    claim: 'Three-dimensional form-and-position tolerances are measured, not estimated',
    evidence: 'Separate CMM report, arranged where the drawing or inspection plan requires it',
    when: 'Issued as a separate document when such tolerances are on the drawing',
    verify:
      'The report is a separate document with the measuring laboratory named — it is not folded into the shop-floor dimensional report.',
  },
  {
    claim: 'Batch size and delivery date are real',
    evidence: 'Order acknowledgement naming the batch and the confirmed lead time',
    when: 'On order placement, matching the quotation',
    verify:
      'The lead time quoted at order stage is the manufacturing partner\'s production time; our own review and quotation time is stated separately.',
  },
  {
    claim: 'We decline work outside our scope',
    evidence: 'Written scope decision — refusal or referral, with the reason',
    when: 'At enquiry stage, before any commercial discussion',
    verify:
      'Items outside 3/4-axis milling, welding, coating and powder-metallurgy processes are named in writing with the reason.',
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
 */
export const ABOUT_COPY = {
  eyebrow: 'About',
  /** H1：承担价值主张 + 主题词，须与 meta title 互补而非重复。 */
  h1: 'A titanium components supplier in Baoji, China — and the engineering review that happens before we quote.',
  /** 身份定位：类型 / 位置 / 服务对象 / 做什么。 */
  intro:
    'Titolum is a titanium components supplier based in Baoji, China. We supply standard and drawing-based titanium components to overseas equipment builders, automation integrators and industrial operators. Production is carried out by manufacturing partners in Baoji selected for the requirements of each project. Titolum manages engineering review, production coordination, quality documentation and delivery through a single point of contact, from the first drawing review to the finished part. Our role is to make titanium component sourcing predictable — identifying manufacturing risk before quotation, routing each part to the right production route, and keeping inspection requirements aligned with the drawing and the agreed specifications.',
  /** 正文段落。顺序即叙事顺序。 */
  body: [
    'Whether a titanium part comes out well is rarely decided by the machine. It is decided by how the process steps were arranged before anyone cut metal.',
    'Titanium’s low thermal conductivity concentrates heat near the cutting zone, increasing the thermal load on the cutting edge and making tool selection and cutting conditions critical. Carbide tooling is generally preferred for CNC milling titanium, while tool geometry, cutting conditions and workholding must be selected for the material and feature being machined. Titanium’s low elastic modulus means a workpiece without adequate rigidity can change shape under clamping. How much stock to leave, where to establish the datums, and how to sequence roughing and finishing to manage distortion — these are process-planning decisions that must be addressed before machining begins, and we settle them before we quote.',
    'Every enquiry starts with a preliminary feasibility assessment against the drawing and the production requirements you provide: whether the geometry fits 3-axis and 4-axis milling, whether the grade is available, and which features need clarification before detailed work begins. Where the part is workable, a formal engineering review follows, feature by feature — which dimensions need the process order changed to keep their stock, which features fall where the part is too thin to hold stiffness and need a different tool path, how the route is sequenced so distortion is managed before finishing rather than after. You get that assessment in writing, together with what we accepted, what we queried and what we declined — including the features that may require clarification or adjustment before production. The scope of the review, and any engineering work chargeable beyond it, is agreed at enquiry stage.',
    'Standard and drawing-based titanium components, machined in Grade 2 commercially pure titanium, Grade 5 (Ti-6Al-4V), Grade 7 and Grade 9, in 3-axis and 4-axis CNC milling. Standard parts are machined to the dimensions or part number you name; drawing parts to the geometry and tolerances you supply. Both routes end in the same engineering review and the same inspection standard. From prototype quantities to production batch, subject to part geometry, material availability and production requirements.',
    'Quality documentation is managed by Titolum and travels with the parts. First article inspection records the first-off dimensions, the dimensional report is issued against the drawing revision that was quoted, and the material certificate 3.1 (EN 10204) matches the grade supplied. Where required by the drawing or the agreed inspection plan, coordinate measuring machine (CMM) inspection can be arranged and documented separately. Our review time and the plant’s manufacturing time are quoted separately and never merged into one convenient figure.',
    'A mutual NDA is signed before the drawing is released to production. Your drawings are handled by Titolum as confidential project information and shared with manufacturing partners only as required for the agreed production scope.',
    'Corrosion-resistant parts for chemical and electroplating lines, structural components for automation cells, brake interfaces for custom frame builders, replacement parts reproduced from an old drawing in a plant — where the part ends up settles the grade, the stock and the workholding. The approach is settled first; the price follows it.',
  ],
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
