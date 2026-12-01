import { PART_FAMILIES } from './parts';
import {
  INSPECTION_BOUNDARY,
  PENDING_PARAMETER_NOTE,
  PENDING_PARAMETERS,
  PROCESS_CHAIN,
  WELDING_BOUNDARY,
} from './equipment';

/**
 * Capability data — the single source of truth for every capability number.
 *
 * Rule (enforced by the project rules): capability claims must be imported
 * from this file. Never hardcode tolerance, materials, batch range, size
 * limits or lead times in page prose or tables.
 *
 * Source of the figures:
 * - Machining envelope: Baoji titanium machining practice for structural
 *   Grade 5 / TC4 work at general-purpose tolerance.
 * - Tolerances: general-purpose titanium milling for Grade 5, evaluated
 *   per feature and drawing.
 * - Lead times: Baoji shop scheduling for Grade 5 (TC4) with locally
 *   available stock, split by batch size.
 * - Finishing add-on: separate local processing step, quoted separately.
 */

export const TOLERANCE = '±0.05 mm (evaluated by feature and drawing)';

export const CAPABILITIES = {
  processes: ['3-axis CNC milling', '4-axis CNC milling'] as const,

  tolerance: TOLERANCE,

  materials: ['Grade 2', 'Grade 5 (Ti-6Al-4V)', 'Grade 7', 'Grade 9'] as const,

  materialStandards: [
    'Grade 2 — ASTM B348 Grade 2',
    'Grade 5 (Ti-6Al-4V) — ASTM B348 Grade 5 / AMS 4928',
    'Grade 7 — ASTM B348 Grade 7',
    'Grade 9 (Ti-3Al-2.5V) — ASTM B348 Grade 9',
  ] as const,

  /**
   * Part families — sourced from src/lib/parts.ts so the family list, the
   * /parts/ index and the family pages can never drift apart.
   */
  partFamilies: PART_FAMILIES.map((family) => ({
    name: family.name,
    slug: family.slug,
    description: family.shortDescription,
  })),

  /**
   * 批量口径 —— 只用三档词，不给数量数字。
   *
   * 钛加工的批量分级本身有客观数量标准，但站点不写数字：
   * 写死一个数就等于给自己设上限（"超过 500 不接"），而实际接不接得动
   * 取决于图纸、材料、当期产能与订单组合，必须逐单评审。
   * 三档词 = 原型 / 小批量 / 大批量量产，对应 industries 与服务页的用法。
   */
  batchRange:
    'Prototype, small batch and production batch quantities, confirmed against your drawing and the capacity available for each order',

  /**
   * 加工包络 —— 常规评审包络，不是拒接上限。
   *
   * 数字是产线的实际能力描述，供采购方判断"我的件在不在范围内"；
   * 超出常规包络的件我们会评估工艺路线（拆分装夹、调整毛坯策略、
   * 评估更适合的工艺方），而不是直接退回。
   */
  maxPartSize: {
    /** 完整表述（含"machining envelope"语义），供单独引用时使用。 */
    milling: 'Typical machining envelope 400 × 300 × 250 mm',
    turning: 'Typical machining envelope Ø300 mm',
    /** 裸数值 —— 供已经在表头/条目名里说明"包络"的表格使用，避免重复表述。 */
    millingValue: '400 × 300 × 250 mm',
    turningValue: 'Ø300 mm',
    note:
      'The final machining envelope is confirmed per drawing during engineering review. Parts outside the typical envelope are assessed for a workable route rather than declined outright.',
  },

  finishing: ['As machined', 'Passivation', 'Bead blasting', 'Anodizing (where the grade supports it)'] as const,

  inspection: [
    'First article inspection (FAI)',
    'Dimensional inspection report',
    'Material certificate 3.1 (EN 10204)',
  ] as const,

  /**
   * 工艺路线归属 —— 不是拒接清单。
   *
   * 这些工艺不在我们的铣削路线里，但每一类都有明确的处理方式：
   * 评审时我们和你确认方案，能联合交付就交付，不合适就说明该找谁。
   * 逐条写"我们不做"等于替自己关门，B2B 询盘站的写法是"这类件怎么走"。
   */
  notOffered: [
    { item: '5-axis complex surfaces', reason: 'not a 3/4-axis milling route — reviewed at enquiry stage, and routed to a multi-axis partner when the geometry justifies it' },
    { item: 'Ultra-thin-wall or high-deformation parts', reason: 'machined with a distortion-management route agreed per drawing — setup strategy, stock allowance and finishing sequence are planned before cutting' },
    { item: 'Sintered titanium filter elements', reason: 'a powder-metallurgy process rather than CNC machining — we review the drawing and can quote it with a sintering partner' },
    { item: 'MMO-coated titanium anodes', reason: 'a coating and electrochemical process rather than machining — the machined substrate and the coating route are quoted together' },
    { item: 'Welded titanium baskets or racks', reason: 'welding and assembly rather than machining — built assemblies are quoted as a combined route with the welding partner' },
  ] as const,

  supplyChain: 'Dual-source quotation across our manufacturing partners in Baoji, China',

  /**
   * Manufacturing lead time at the manufacturing partner, by batch size band.
   * This is NOT our response time — see RESPONSE_TIMES below.
   * The bands are indicative; the actual quantity is confirmed per order
   * after engineering review, together with the plant's own scheduling.
   */
  leadTimes: [
    { batch: 'Prototype quantities', days: '3–5 working days', note: 'Local stock cutting; setup and tolerance trimming dominate.' },
    { batch: 'Small production batches', days: '5–10 working days', note: 'Standard shop scheduling, including deburring and cleaning.' },
    { batch: 'Production batches', days: '10–18 working days', note: 'Suitable for automatic-feed turning and dedicated machining centres.' },
  ] as const,
  /** Additional time when post-processing is required. */
  finishingAddOn: '2–3 working days for blasting, pickling or anodizing',

  /**
   * Our own response commitments as the supplier.
   * Kept strictly separate from CAPABILITIES.leadTimes, which are the
   * manufacturing partner's production times. Never merge these two into a
   * single promise.
   */
  responseTimes: [
    { step: 'Acknowledgement', time: 'within 1 business day' },
    { step: 'Engineering review', time: 'typically 1–2 business days, depending on drawing complexity' },
    { step: 'Quotation', time: '2–4 business days after the review is confirmed' },
    { step: 'Lead time', time: 'confirmed per order; small batches and repeat orders are quoted separately' },
  ] as const,

  /** Trust bar phrases — reused across pages. */
  trustBar: [
    'Dual-source quotation',
    'FAI and dimensional report',
    'English engineering review',
    'Mutual NDA before your drawing is released',
  ] as const,

  /**
   * 设备链 —— 能力页展示"用什么设备做哪道工序"。
   * 只呈现设备类型与用途；参数一律待确认（见 pendingParameters）。
   */
  equipmentChain: PROCESS_CHAIN,

  /** 检测边界 —— 站内可检 vs 需三坐标外协。 */
  inspectionBoundary: INSPECTION_BOUNDARY,

  /** 焊接边界 —— 明确不承接与有条件承接。 */
  weldingBoundary: WELDING_BOUNDARY,

  /** 尚待按铭牌与实测确认的参数，站点不给出数字。 */
  pendingParameters: PENDING_PARAMETERS,

  pendingParameterNote: PENDING_PARAMETER_NOTE,

  /** Primary keyword patterns, per the domain decision document. */
  keywords: [
    'titanium CNC machining ±0.05 mm',
    'custom titanium machined parts',
    '3-axis 4-axis titanium machining',
  ] as const,
} as const;

export type Capability = typeof CAPABILITIES;
