/**
 * /quality/ 装配数据层。
 *
 * 规则（沿用项目数据层约定）：
 * - 检验文件、能力数字、检测边界、焊接义务一律从 CAPABILITIES 引用，
 *   本文件不复制数字，避免与其它页口径漂移；
 * - 不出现价格、库存、SKU 编号、现货交期；
 * - 页面层只做「装配」，不写业务判断。
 */

import { CAPABILITIES } from './capabilities';

/* ------------------------------------------------------------------ *
 * Hero 指标带 —— 4 格，全部由 CAPABILITIES 派生
 * ------------------------------------------------------------------ */
export const QUALITY_METRICS = [
  {
    label: 'Tolerance',
    value: CAPABILITIES.tolerance,
    hint: 'Evaluated feature by feature against your drawing',
  },
  {
    label: 'Documents per order',
    value: CAPABILITIES.inspection.join(' · '),
    hint: 'Each issued against the drawing revision that was quoted',
  },
  {
    label: 'Batch scope',
    value: 'Prototype · Small batch · Production',
    hint: 'Small batches run through the same inspection process as larger orders',
  },
  {
    label: 'Plan timing',
    value: 'Before quotation',
    hint: 'You know which documents you will hold before you commit',
  },
] as const;

/* ------------------------------------------------------------------ *
 * 交付文件矩阵 —— 文件 / 交付时机 / 它证明什么
 *
 * 口径（批次 34）：本页是全站检验文件与检验方法的唯一权威页。
 * - CAPABILITIES.inspection 是「随货核心三项」的简写口径，
 *   本表是「完整文件集」，两者是包含关系，不是两套并列清单；
 * - CMM 报告不是常规随货文件，而是按图纸要求另行出具的独立报告，
 *   与本页检测边界段、FAQ 的口径一致。
 * ------------------------------------------------------------------ */
export const QUALITY_DOCUMENTS = [
  {
    document: 'First article inspection (FAI)',
    timing: 'Before the batch continues',
    proves:
      'The first part of the batch was measured against the drawing while the batch was still small enough to correct.',
  },
  {
    document: 'Dimensional inspection report',
    timing: 'Before shipment',
    proves:
      'The measured features of the delivered batch, with the recorded values to compare against your own drawing.',
  },
  {
    document: 'Material certificate 3.1 (EN 10204)',
    timing: 'With the delivered batch',
    proves:
      'The grade and standard of the material actually used, so the certificate can be checked against what you specified.',
  },
  {
    document: 'Finishing record (where a surface treatment is applied)',
    timing: 'Before shipment',
    proves:
      'Which finishing route was run and how the surface condition was checked against the specification.',
  },
  {
    document: 'Packing photos',
    timing: 'Before loading',
    proves: 'The condition and count of the parts as they were packed, before they leave the workshop.',
  },
  {
    document: 'CMM report for form and position tolerances',
    timing: 'As a separate document, where the drawing requires it',
    proves:
      'Three-dimensional geometric tolerances measured rather than estimated, with the measuring laboratory named on the report.',
  },
] as const;

/* ------------------------------------------------------------------ *
 * 检验流程 —— 阶段 / 这一步检查什么 / 这一步产出什么文件
 * ------------------------------------------------------------------ */
export const QUALITY_FLOW = [
  {
    stage: 'Drawing review',
    detail: 'Critical dimensions and tolerance features are identified before production starts.',
    output: 'Inspection plan agreed before quotation',
  },
  {
    stage: 'First article inspection',
    detail: 'The first part is measured against the drawing before the rest of the batch continues.',
    output: 'FAI report',
  },
  {
    stage: 'Dimensional inspection',
    detail: 'Key features are recorded across the batch and the recorded values are shared.',
    output: 'Dimensional inspection report',
  },
  {
    stage: 'Finishing confirmation',
    detail: 'The surface treatment is checked against the specification before packing.',
    output: 'Finishing record where applicable',
  },
  {
    stage: 'Pre-packing final check',
    detail: 'A visual and dimensional spot check is carried out and the packing is photographed.',
    output: 'Packing photos',
  },
] as const;

/* ------------------------------------------------------------------ *
 * 检测边界 —— 站内可检 vs 需外协
 * ------------------------------------------------------------------ */
export const QUALITY_MEASURE_SIDES = [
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

export const QUALITY_MEASURE_NOTE = CAPABILITIES.inspectionBoundary.note;

/* ------------------------------------------------------------------ *
 * 焊接后复检 —— 三条书面义务
 * ------------------------------------------------------------------ */
export const QUALITY_WELD_OBLIGATIONS = CAPABILITIES.weldingBoundary.obligations;

/* ------------------------------------------------------------------ *
 * 双源检验保护 —— 三条机制
 * ------------------------------------------------------------------ */
export const QUALITY_DUAL_SOURCE_POINTS = [
  {
    point: 'Two partners quote the same drawing revision independently',
    detail:
      'Not one quote copied into two envelopes — the same revision goes out separately to two qualified suppliers.',
  },
  {
    point: 'The comparison includes inspection capability, not only price',
    detail:
      'Process plan, material source, inspection capability and lead time are compared before one offer is written.',
  },
  {
    point: 'A partner who cannot meet the inspection requirement is flagged, not silently dropped',
    detail:
      'Switching to the other quote because it is cheaper would move the problem to your goods-in. This is a quality control mechanism, not a bargaining tactic.',
  },
] as const;

/* ------------------------------------------------------------------ *
 * 路线归属 —— 非铣削件「这类件怎么走」
 * ------------------------------------------------------------------ */
export const QUALITY_ROUTES = CAPABILITIES.notOffered.map((item) => ({
  item: item.item,
  reason: item.reason,
}));
