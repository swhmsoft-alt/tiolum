/**
 * /how-it-works/ 装配数据层。
 *
 * 规则（沿用项目数据层约定）：
 * - 时间数字（响应时间 / 生产周期 / 后处理加时）一律从 CAPABILITIES 引用，
 *   本文件不复制数字，避免与其它页口径漂移；
 * - 步骤内容来自 src/lib/workflow.ts（8 步唯一事实源），这里只做装配与分组；
 * - 不出现价格、库存、SKU 编号、现货交期。
 */

import { CAPABILITIES } from './capabilities';
import { PROCESS_STEPS } from './workflow';

/* ------------------------------------------------------------------ *
 * Hero 指标带 —— 4 格，全部由 CAPABILITIES 派生
 * ------------------------------------------------------------------ */
export const WORKFLOW_METRICS = [
  {
    label: 'Acknowledgement',
    value: CAPABILITIES.responseTimes[0].time,
    hint: 'The drawing is confirmed as received before anything else happens',
  },
  {
    label: 'Engineering review',
    value: CAPABILITIES.responseTimes[1].time,
    hint: 'Feasibility, scope and tolerance checked per feature',
  },
  {
    label: 'Quotation',
    value: CAPABILITIES.responseTimes[2].time,
    hint: 'One consolidated offer with the document list attached',
  },
  {
    label: 'Steps in the loop',
    value: `${PROCESS_STEPS.length} documented steps`,
    hint: 'Each step ends with a document rather than a promise',
  },
] as const;

/* ------------------------------------------------------------------ *
 * 8 步环形导航 —— 紧凑轨道条目（阶段 / 产出）
 * ------------------------------------------------------------------ */
export const WORKFLOW_RAIL = PROCESS_STEPS.map((step) => ({
  n: step.n,
  stage: step.stage,
  output: step.output,
}));

/* ------------------------------------------------------------------ *
 * 步骤详情 —— 三栏职责 + 产出
 * ------------------------------------------------------------------ */
export const WORKFLOW_DETAIL = PROCESS_STEPS.map((step) => ({
  n: step.n,
  stage: step.stage,
  purpose: step.purpose,
  youProvide: step.youProvide,
  weDo: step.weDo,
  youReceive: step.youReceive,
  output: step.output,
}));

/* ------------------------------------------------------------------ *
 * 双时钟 —— 我们的响应 vs 合作方生产
 * ------------------------------------------------------------------ */
export const WORKFLOW_CLOCKS = {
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

/* ------------------------------------------------------------------ *
 * 图纸保密 —— 四条边界（不是重复圆标清单）
 * ------------------------------------------------------------------ */
export const WORKFLOW_CONFIDENTIALITY = [
  {
    point: 'The partner that runs your order is named in the order confirmation',
    detail: 'The customer relationship stays with us; the production slot is booked with a named supplier.',
  },
  {
    point: 'Your drawing, drawing record and inspection documents are archived under our reference',
    detail: 'Not theirs — the record that governs a repeat order is the one we hold.',
  },
  {
    point: 'No partner receives the file during engineering review, matching or quotation',
    detail: 'The release happens only after the mutual NDA is in place, and only as far as the agreed production scope requires.',
  },
  {
    point: 'A mutual NDA can be issued before the drawing is released for review',
    detail: 'Ask at RFQ stage and it is sent before any partner sees the file.',
  },
] as const;

/* ------------------------------------------------------------------ *
 * 复购 —— 三步流程
 * ------------------------------------------------------------------ */
export const WORKFLOW_REPEAT = [
  {
    step: 'You send the order reference',
    detail:
      'The drawing number or order number from the previous delivery, plus the new quantity.',
  },
  {
    step: 'We pull the archived record',
    detail:
      'Released drawing, material certificate, inspection plan and measured results — the exact state that was shipped.',
  },
  {
    step: 'You get a fast-track quotation',
    detail:
      'Same specification, updated lead time, and a clear statement if a drawing revision requires a new first article.',
  },
] as const;

/* ------------------------------------------------------------------ *
 * 闭环说明
 * ------------------------------------------------------------------ */
export const WORKFLOW_LOOP_NOTE =
  'Step 8 feeds step 1. The archived drawing, material certificate and inspection record become the input of the next order, so a repeat order skips the engineering review and starts from a known-good specification.';
