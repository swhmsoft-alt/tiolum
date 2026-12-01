/**
 * /capabilities/ 装配数据层。
 *
 * 规则（沿用项目数据层约定）：
 * - 能力数字（公差 / 材料 / 批量 / 包络 / 交期 / 检验文件）一律从
 *   CAPABILITIES 引用，本文件不复制数字，避免与其它页口径漂移；
 * - 特征级评审规则来自 src/lib/part-products.ts 的 INQUIRY_SCREENING_RULES，
 *   这里只做按处理方式的分组装配；
 * - 牌号对照行来自 src/lib/materials.ts，零件族来自 src/lib/parts.ts；
 * - 不出现价格、库存、SKU 编号、现货交期、拒绝式表述。
 */

import { CAPABILITIES } from './capabilities';
import { INQUIRY_SCREENING_RULES } from './part-products';
import { PART_FAMILIES } from './parts';
import { FOCUS_FAMILY_SLUG } from './focus';

export { GRADE_MATRIX_COLUMNS, GRADE_MATRIX_ROWS } from './materials';

/* ------------------------------------------------------------------ *
 * Hero 指标带 —— 4 格，全部由 CAPABILITIES 派生
 * ------------------------------------------------------------------ */
export const CAPABILITY_METRICS = [
  {
    label: 'Main route',
    value: CAPABILITIES.processes.join(' · '),
    hint: 'Plate, block and prismatic parts with hole patterns and machined faces',
  },
  {
    label: 'Tolerance',
    value: CAPABILITIES.tolerance,
    hint: 'Evaluated per feature and drawing, not a blanket guarantee',
  },
  {
    label: 'Grades',
    value: CAPABILITIES.materials.join(' · '),
    hint: 'Quoted against the standard written on your drawing',
  },
  {
    label: 'Batch sizes',
    value: 'Prototype · Small batch · Production',
    hint: 'Quantity confirmed per order against the capacity available',
  },
] as const;

/* ------------------------------------------------------------------ *
 * 能力快照 —— 供 CapabilityTable 的 Item / Specification / Boundary
 * ------------------------------------------------------------------ */
export const CAPABILITY_ROWS = [
  {
    item: 'Process',
    spec: CAPABILITIES.processes.join(', '),
    boundary:
      'Multi-axis, welding and coating routes are quoted as joint routes against the same drawing',
  },
  {
    item: 'Materials',
    spec: CAPABILITIES.materials.join(', '),
    boundary: 'Grades outside this list are reviewed case by case',
  },
  {
    item: 'Tolerance',
    spec: CAPABILITIES.tolerance,
    boundary: 'Evaluated by feature and drawing; not a blanket guarantee',
  },
  {
    item: 'Typical machining envelope',
    spec: `Milling ${CAPABILITIES.maxPartSize.millingValue} · Turning ${CAPABILITIES.maxPartSize.turningValue}`,
    boundary: CAPABILITIES.maxPartSize.note,
  },
  {
    item: 'Batch sizes',
    spec: 'Prototype · Small batch · Production',
    boundary: CAPABILITIES.batchRange,
  },
  {
    item: 'Finishing',
    spec: CAPABILITIES.finishing.join(', '),
    boundary:
      'Only processes our manufacturing partners actually support are listed; finishing is quoted as a separate line',
  },
  {
    item: 'Inspection',
    spec: CAPABILITIES.inspection.join(', '),
    boundary: 'Inspection plan is agreed before quotation, not after production',
  },
  {
    item: 'Welding',
    spec: 'Optional step, quoted as a combined route with the machining',
    boundary:
      'Route confirmed in writing per order; welded baskets and rack assemblies are not taken',
  },
] as const;

/* ------------------------------------------------------------------ *
 * 非铣削件的三条路线 —— 特征级规则按处理方式分组
 * ------------------------------------------------------------------ */
export const CAPABILITY_ROUTE_GROUPS = [
  {
    id: 'referred',
    title: 'Referred to a specialist partner',
    lead:
      'The operation sits outside the 3/4-axis milling route, and a partner who runs that process is the better answer. You still get one order, one drawing record and one set of inspection documents.',
    items: INQUIRY_SCREENING_RULES.filter((rule) => rule.action === 'refer').map((rule) => ({
      item: rule.item,
      reason: rule.reason,
    })),
  },
  {
    id: 'joint',
    title: 'Quoted as a joint route',
    lead:
      'The part and the adjacent process are quoted together and delivered as one order. The machining route stays ours; the additional process is quoted with the partner that runs it.',
    items: INQUIRY_SCREENING_RULES.filter((rule) => rule.action === 'joint-route').map((rule) => ({
      item: rule.item,
      reason: rule.reason,
    })),
  },
  {
    id: 'review',
    title: 'Engineering review decides the route',
    lead:
      'Still machined in titanium, but the strategy has to be settled before the quote is written — sequence, setup, distortion control and the inspection plan are agreed with you first.',
    items: INQUIRY_SCREENING_RULES.filter((rule) => rule.action === 'engineering-review').map(
      (rule) => ({
        item: rule.item,
        reason: rule.reason,
      }),
    ),
  },
] as const;

/* ------------------------------------------------------------------ *
 * 零件族 —— 与 /parts/ 同源，供 FamilyBento 使用
 * ------------------------------------------------------------------ */
export const CAPABILITY_FAMILIES = PART_FAMILIES.map((family) => ({
  slug: family.slug,
  name: family.name,
  title: family.title,
  shortDescription: family.shortDescription,
}));

export const CAPABILITY_FOCUS_SLUG = FOCUS_FAMILY_SLUG;

/* ------------------------------------------------------------------ *
 * 其他工艺路线 —— 逐条给出「这类件怎么走」，不是拒接清单
 * ------------------------------------------------------------------ */
export const CAPABILITY_OTHER_ROUTES = CAPABILITIES.notOffered.map((item) => ({
  item: item.item,
  reason: item.reason,
}));

/* ------------------------------------------------------------------ *
 * 焊接边界 —— 两栏对照
 * ------------------------------------------------------------------ */
export const WELDING_SIDES = [
  {
    id: 'not-taken',
    title: 'Not taken without a written route',
    accent: 'warn' as const,
    items: CAPABILITIES.weldingBoundary.notAccepted,
  },
  {
    id: 'taken',
    title: 'Taken with written confirmation',
    accent: 'ti' as const,
    items: CAPABILITIES.weldingBoundary.conditionallyAccepted,
  },
];

export const WELDING_OBLIGATIONS = CAPABILITIES.weldingBoundary.obligations;

/* ------------------------------------------------------------------ *
 * 检测边界 —— 站内可检 vs 需外协
 * ------------------------------------------------------------------ */
export const INSPECTION_SIDES = [
  {
    id: 'in-route',
    title: 'Checked within the machining route',
    accent: 'ti' as const,
    items: CAPABILITIES.inspectionBoundary.inHouse,
  },
  {
    id: 'external',
    title: 'Arranged with an external inspection partner',
    accent: 'warn' as const,
    items: CAPABILITIES.inspectionBoundary.outsourced,
  },
];

export const INSPECTION_NOTE = CAPABILITIES.inspectionBoundary.note;

/* ------------------------------------------------------------------ *
 * 双源供应链 —— 三步评审流程
 * ------------------------------------------------------------------ */
export const SUPPLY_STEPS = [
  {
    step: 'Drawing intake and NDA',
    time: CAPABILITIES.responseTimes[0].time,
    output:
      'Your drawing is reviewed internally first; no partner sees it before a mutual NDA is in place.',
  },
  {
    step: 'Dual-source quotation',
    time: CAPABILITIES.responseTimes[2].time,
    output:
      'Two manufacturing partners quote the same drawing revision independently, and the two quotes are compared.',
  },
  {
    step: 'Route confirmed',
    time: 'Confirmed per order',
    output:
      'One offer reaches you, with the drawing record and the inspection documents issued against the same batch.',
  },
] as const;

/* ------------------------------------------------------------------ *
 * 两个时钟 —— 我们的响应 vs 合作方生产
 * ------------------------------------------------------------------ */
export const DUAL_CLOCK = {
  response: {
    title: 'Our response',
    lead: 'How long we take to answer you: acknowledgement, engineering review and the quotation itself.',
    rows: CAPABILITIES.responseTimes.map((row) => ({ label: row.step, value: row.time })),
  },
  production: {
    title: 'Manufacturing time at the manufacturing partner',
    lead: 'How long the parts take once the order is confirmed and the partner schedules the batch.',
    rows: CAPABILITIES.leadTimes.map((row) => ({
      label: row.batch,
      value: row.days,
      note: row.note,
    })),
    addOn: `Surface finishing adds ${CAPABILITIES.finishingAddOn}.`,
  },
} as const;
