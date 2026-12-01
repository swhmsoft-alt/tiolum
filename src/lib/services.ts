/**
 * services.ts — /titanium-cnc-machining-services/ 装配数据层
 *
 * 规则：
 * - 能力数字（公差 / 批量 / 交期 / 材料 / 检验 / 包络）一律引用 CAPABILITIES，
 *   本文件不重复写死；派生值也必须从 CAPABILITIES 推导。
 * - 页面只负责版式与装配；文案结构化后在此定义一次。
 * - 不出现价格、库存、SKU、客户名。
 * - 影像资产 id 见 src/lib/media.ts（svc-* 系列为本页专属，不与其它页重复）。
 */

import { CAPABILITIES } from './capabilities';

/* ------------------------------------------------------------------ *
 * Hero 指标带
 * ------------------------------------------------------------------ */

/** 公差短式：'±0.05 mm (evaluated by feature and drawing)' → '±0.05 mm' */
const toleranceShort = CAPABILITIES.tolerance.split(' (')[0];

/** 铣削路线短式：'3-axis CNC milling' → '3-axis' */
const routeShort = CAPABILITIES.processes.map((item) => item.split(' ')[0]).join(' / ');

export const SERVICE_METRICS = [
  {
    label: 'Tolerance',
    value: toleranceShort,
    note: 'evaluated per feature against your drawing',
  },
  {
    label: 'Milling routes',
    value: routeShort,
    note: 'geometry and tool reach checked before quoting',
  },
  {
    label: 'Titanium grades',
    value: String(CAPABILITIES.materials.length),
    note: CAPABILITIES.materials.map((item) => item.split(' ')[0]).join(', '),
  },
  {
    label: 'Documents per order',
    value: String(CAPABILITIES.inspection.length),
    note: 'FAI, dimensional report and material certificate 3.1',
  },
] as const;

/* ------------------------------------------------------------------ *
 * 能力快照表（Capability Snapshot）
 * ------------------------------------------------------------------ */

/** 能力快照行 —— Item / Specification / Boundary 三列。 */
export const CAPABILITY_ROWS = [
  {
    item: 'Process',
    spec: CAPABILITIES.processes.join(', '),
    boundary: '5-axis is handled as a routed route at enquiry stage.',
  },
  {
    item: 'Tolerance',
    spec: CAPABILITIES.tolerance,
    boundary: 'Evaluated by feature and drawing; not a blanket guarantee.',
  },
  {
    item: 'Materials',
    spec: CAPABILITIES.materials.join(', '),
    boundary: 'Grades outside this list may be reviewed case by case.',
  },
  {
    item: 'Batch',
    spec: CAPABILITIES.batchRange,
    boundary: 'Repeat orders are quoted from the archived drawing record.',
  },
  {
    item: 'Finishing',
    spec: CAPABILITIES.finishing.join(', '),
    boundary: 'Only processes our manufacturing partners actually support are listed.',
  },
  {
    item: 'Typical machining envelope',
    spec: `Milling ${CAPABILITIES.maxPartSize.millingValue} · Turning ${CAPABILITIES.maxPartSize.turningValue}`,
    boundary: CAPABILITIES.maxPartSize.note,
  },
  {
    item: 'Inspection',
    spec: CAPABILITIES.inspection.join(', '),
    boundary: 'Inspection plan is agreed before quotation, not after production.',
  },
  {
    item: 'Supply chain',
    spec: CAPABILITIES.supplyChain,
    boundary: 'The manufacturing partner that runs your order is named in the order confirmation.',
  },
] as const;

/* ------------------------------------------------------------------ *
 * 服务模块（What the Service Covers）
 * ------------------------------------------------------------------ */

/**
 * 四个服务元素 —— 决定件能不能做、以及能不能被文档化。
 *
 * feature = true 的模块是本段的唯一视觉焦点（占左侧大格并带影像），
 * 其余三个为紧凑条目。
 */
export const SERVICE_MODULES = [
  {
    id: 'process',
    heading: '3-Axis and 4-Axis Titanium Milling',
    lead: `Every part is machined within ${CAPABILITIES.processes.join(' and ')}.`,
    body: 'Before anything is quoted we check that the geometry, the tool reach and the fixturing actually work in that envelope. If a drawing needs simultaneous multi-axis control, we tell you at enquiry stage and route it to a multi-axis partner rather than quote it optimistically.',
    points: [
      `Process scope: ${CAPABILITIES.processes.join(', ')}`,
      `Typical machining envelope: ${CAPABILITIES.maxPartSize.millingValue}`,
      'Tool reach, datum scheme and feature access checked against your drawing',
    ],
    media: 'svc-dfm-feature-check',
    feature: true,
  },
  {
    id: 'tolerance',
    heading: `Tolerance and DFM Review at ${toleranceShort}`,
    lead: 'Tolerance is not a blanket number pasted into every quotation — it is evaluated feature by feature.',
    body: 'Hole position, flatness, bore concentricity and seal-face flatness are read against your drawing, and the features that cannot hold the callout are named during the engineering review, before you commit.',
    points: [
      `Standard tolerance: ${CAPABILITIES.tolerance}`,
      'DFM review: datum scheme, feature accessibility, tool reach, distortion risk in thin sections',
      'A go / no-go decision with the reason attached',
    ],
    media: 'svc-inspection-gauge',
    feature: false,
  },
  {
    id: 'batch',
    heading: 'Batch Sizes and How They Are Quoted',
    lead: 'Prototype, small batch and production batch quantities are quoted on the same inspection footing.',
    body: 'The batch size changes the scheduling and the setup approach; it does not change the document set you receive.',
    points: [
      `Batch quantities: ${CAPABILITIES.batchRange}`,
      ...CAPABILITIES.leadTimes.map((item) => `${item.batch}: ${item.days}`),
      `Finishing add-on: ${CAPABILITIES.finishingAddOn}`,
    ],
    media: 'svc-batch-tray-run',
    feature: false,
  },
  {
    id: 'finishing',
    heading: 'Surface Finishing',
    lead: 'Finishing is a separate processing step with its own line on the quotation and its own record.',
    body: 'It is quoted separately so you can see exactly what is included in the machining scope and what is not.',
    points: [...CAPABILITIES.finishing],
    media: 'svc-finishing-blast-cabinet',
    feature: false,
  },
] as const;

/* ------------------------------------------------------------------ *
 * 供应链与检验（Supply Chain and Inspection Services）
 * ------------------------------------------------------------------ */

/** 供应链三个块 —— 主块（双源报价）+ 两块（检验追溯 / 出口交付）。 */
export const SUPPLY_BLOCKS = [
  {
    id: 'dual-source',
    heading: 'Dual-Source Quotation',
    lead: 'The same drawing revision is quoted independently by two manufacturing partners in Baoji.',
    body: 'We compare the process plan, the material source, the inspection capability and the lead time — not only the commercial terms — and merge the two into one offer you can compare against the market.',
    href: '/quality/',
    actionLabel: 'How dual sourcing protects you',
    media: 'svc-dual-source-review',
    primary: true,
  },
  {
    id: 'inspection',
    heading: 'Inspection and Material Traceability',
    lead: 'The inspection plan is agreed before quotation, so the document set is known before you order.',
    body: 'Each document travels with the batch it describes, and the material certificate is checked against the grade you specified.',
    list: [...CAPABILITIES.inspection],
    media: 'svc-inspection-report',
    primary: false,
  },
  {
    id: 'delivery',
    heading: 'IP Protection and Export Delivery',
    lead: 'Your drawing is reviewed internally first. No partner sees it before a mutual NDA is in place.',
    body: 'After production the parts leave Baoji with export documents — commercial invoice, packing list, bill of lading, certificate of origin where it applies — and the drawing record is archived so a repeat order starts from a known-good specification.',
    href: '/how-it-works/',
    actionLabel: 'See the eight-step process',
    media: 'svc-export-crate-seal',
    primary: false,
  },
] as const;

/* ------------------------------------------------------------------ *
 * 响应时间流程（Response Timeline）
 * ------------------------------------------------------------------ */

/**
 * 响应时间节点 —— 每步的时间与「你收到什么」。
 * 此前这段三元嵌套写在页面里，与数据分离；现下沉到数据层。
 */
export const RESPONSE_STEPS = [
  {
    step: CAPABILITIES.responseTimes[0].step,
    time: CAPABILITIES.responseTimes[0].time,
    output: 'Acknowledgement and drawing review started',
  },
  {
    step: CAPABILITIES.responseTimes[1].step,
    time: CAPABILITIES.responseTimes[1].time,
    output: 'Feasibility, tolerance and DFM notes',
  },
  {
    step: CAPABILITIES.responseTimes[2].step,
    time: CAPABILITIES.responseTimes[2].time,
    output: 'Consolidated dual-source offer with confirmed lead time',
  },
  {
    step: CAPABILITIES.responseTimes[3].step,
    time: CAPABILITIES.responseTimes[3].time,
    output: 'Order confirmation, inspection plan and archived drawing record',
  },
] as const;

/* ------------------------------------------------------------------ *
 * 非铣削件的三条路线（Route Boundary）
 * ------------------------------------------------------------------ */

/**
 * 三条路线 —— 不是拒接清单，是「这类件怎么走」。
 * notOffered 的条目按路线归组，避免五条同构色块平铺。
 */
export const ROUTE_GROUPS = [
  {
    id: 'referred',
    title: 'Referred to a specialist partner',
    lead: 'The route sits outside the 3/4-axis milling scope, and a partner with the right process is the better answer.',
    items: [
      {
        item: '5-axis complex surfaces',
        reason:
          'not a 3/4-axis milling route — reviewed at enquiry stage, and routed to a multi-axis partner when the geometry justifies it',
      },
      {
        item: 'Welded titanium baskets or racks',
        reason:
          'welding and assembly rather than machining — built assemblies are quoted as a combined route with the welding partner',
      },
    ],
  },
  {
    id: 'joint',
    title: 'Quoted as a joint route',
    lead: 'The machined part and the adjacent process are quoted together and delivered as one order.',
    items: [
      {
        item: 'Sintered titanium filter elements',
        reason:
          'a powder-metallurgy process rather than CNC machining — we review the drawing and can quote it with a sintering partner',
      },
      {
        item: 'MMO-coated titanium anodes',
        reason:
          'a coating and electrochemical process rather than machining — the machined substrate and the coating route are quoted together',
      },
    ],
  },
  {
    id: 'review',
    title: 'Engineering review decides the route',
    lead: 'Still machined in titanium, but the strategy has to be agreed before the quote is written.',
    items: [
      {
        item: 'Ultra-thin-wall or high-deformation parts',
        reason:
          'machined with a distortion-management route agreed per drawing — setup strategy, stock allowance and finishing sequence are planned before cutting',
      },
    ],
  },
] as const;

/* ------------------------------------------------------------------ *
 * FAQ（可见问答与 JSON-LD 同源）
 * ------------------------------------------------------------------ */

export const SERVICE_FAQS = [
  {
    q: 'What tolerance can you hold?',
    a: `Typically ${CAPABILITIES.tolerance}. Tolerance is confirmed per feature against your drawing before quoting.`,
  },
  {
    q: 'Will my drawing be shared with the manufacturing partners?',
    a: 'Not before a mutual NDA is in place. Drawings are reviewed internally first; a partner receives the file only after scope is confirmed, and only as far as the agreed production scope requires.',
  },
  {
    q: 'Do you accept small batches?',
    a: `Yes. ${CAPABILITIES.batchRange}. Small batches are quoted with the same inspection process as larger orders.`,
  },
  {
    q: 'Can you do 5-axis machining?',
    a: '5-axis complex surfaces sit outside the 3/4-axis scope of our manufacturing partners. We review the drawing at enquiry stage and, where the geometry justifies it, route the part to a multi-axis partner and deliver it as one order with the same inspection documentation.',
  },
] as const;
