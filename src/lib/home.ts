/**
 * home.ts — 首页装配数据层
 *
 * 规则：
 * - 首页的内容块数据只在这里定义一次，页面只负责版式与装配。
 * - 能力数字一律引用 CAPABILITIES，不在本文件重复写死。
 * - 不出现价格、库存、SKU、客户名。
 */

import { CAPABILITIES } from './capabilities';
import { FOCUS_FAMILY_PATH } from './focus';
import { TITANIUM_GRADES } from './materials';
import { INDUSTRY_PROFILES } from './industries';

/**
 * 双驱动枢纽 —— 首页并列两条主线：
 * A 驱动轴 = 加工服务（工艺与供应链），B 驱动轴 = 加工零部件（选型与行业）。
 */
export const DUAL_PILLARS = [
  {
    key: 'services',
    eyebrow: 'Pillar A — Machining Services',
    heading: 'Titanium CNC Machining Services',
    lead: 'Everything that has to happen around the cut, run as one accountable service.',
    media: 'clamped-workpiece',
    points: [
      `${CAPABILITIES.processes.join(' and ')}, confirmed against your geometry`,
      `Tolerance ${CAPABILITIES.tolerance}, evaluated per feature with a DFM review`,
      `Batch range ${CAPABILITIES.batchRange}`,
      'Dual-source quotation, FAI and material certificate 3.1 (EN 10204)',
      'Mutual NDA before your drawing reaches a plant',
    ],
    links: [
      { label: 'Service details', href: '/titanium-cnc-machining-services/' },
      { label: 'Capabilities and scope', href: '/capabilities/' },
      { label: 'Quality and inspection', href: '/quality/' },
      { label: 'How the order runs', href: '/how-it-works/' },
    ],
  },
  {
    key: 'parts',
    eyebrow: 'Pillar B — Machined Parts',
    heading: 'Custom Titanium CNC Machined Parts',
    lead: 'One focus family, one hero product, and five more families as the demand radar — all produced to your drawing.',
    media: 'parts-family-assortment',
    points: [
      'Brake and frame parts — our current focus category',
      'Titanium Post Mount 160 Brake Tab — the hero product',
      'Mounting and structural components',
      'Blocks, housings and manifolds',
      'Flanges, plates and interfaces',
      'Tooling, fixtures and end effectors',
      'Custom and OEM mechanical components',
    ],
    links: [
      { label: 'All part families', href: '/parts/' },
      { label: 'Focus family: brake and frame parts', href: FOCUS_FAMILY_PATH },
      { label: 'Choose a titanium grade', href: '/materials/' },
      { label: 'Parts by industry', href: '/industries/' },
      { label: 'Worked examples', href: '/case-studies/' },
    ],
  },
] as const;

/** 首页流程骨架 —— 从图纸到交付的五个阶段。 */
export const PROCESS_STEPS = [
  {
    step: 'Upload drawing',
    detail: '2D PDF or 3D STEP, with material, quantity, tolerance and finishing.',
  },
  {
    step: 'Engineering review',
    detail: 'We check manufacturability within 3/4-axis scope and confirm the route before quoting.',
  },
  {
    step: 'Dual-source quotation',
    detail: 'Two manufacturing partners quoted independently; you receive one consolidated offer.',
  },
  {
    step: 'Production & inspection',
    detail: 'FAI, dimensional report, material certificate before shipment.',
  },
  {
    step: 'Export delivery',
    detail: 'Export documents, packing photos, and archived drawing record for repeat orders.',
  },
] as const;

/**
 * 牌号对照矩阵 —— 首页材料段用。
 *
 * 结构：行 = 属性，列 = 牌号。四个牌号横向对照，
 * 取代「四张同质卡片」。（/materials/ 页另有完整对照矩阵）
 */
export const GRADE_MATRIX_ROWS = [
  {
    label: 'Standard designation',
    hint: 'How the bar is specified on the purchase order',
    values: TITANIUM_GRADES.map((grade) => grade.designation),
  },
  {
    label: 'Tensile strength',
    hint: 'ASTM B348 room-temperature minimum',
    values: TITANIUM_GRADES.map((grade) => grade.mechanical.tensile),
  },
  {
    label: 'Yield strength',
    hint: 'ASTM B348 room-temperature minimum',
    values: TITANIUM_GRADES.map((grade) => grade.mechanical.yield),
  },
  {
    label: 'Density',
    hint: 'Material constant, used for weight budget',
    values: TITANIUM_GRADES.map((grade) => grade.mechanical.density),
  },
  {
    label: 'Corrosion profile',
    hint: 'The medium the part will actually see',
    values: TITANIUM_GRADES.map((grade) => grade.selection.corrosionProfile),
  },
  {
    label: 'Machining character',
    hint: 'What it asks of the cutting edge',
    values: TITANIUM_GRADES.map((grade) => grade.selection.machiningCharacter),
  },
  {
    label: 'Typical use',
    hint: 'Where this grade is usually specified',
    values: TITANIUM_GRADES.map((grade) => grade.selection.primaryUse),
  },
] as const;

/**
 * 行业段 —— 按失效模式组织，而不是按行业名罗列。
 *
 * 每个行业：首条失效模式（决定牌号与几何的那一条）+ 优先牌号 + 行业图。
 */
export const INDUSTRY_FOCUS = INDUSTRY_PROFILES.map((industry) => {
  const gradeNames = industry.priorityGradeSlugs
    .map((slug) => TITANIUM_GRADES.find((grade) => grade.slug === slug)?.name)
    .filter((name): name is string => Boolean(name));

  return {
    slug: industry.slug,
    name: industry.name,
    href: `/industries/${industry.slug}/`,
    /** 首条失效模式 —— 选型真正要防的东西。 */
    primaryFailure: industry.failureModes[0],
    /** 其余失效模式（次级，说明面）。 */
    otherFailures: industry.failureModes.slice(1),
    /** 优先牌号名（按顺序）。 */
    priorityGrades: gradeNames,
    /** 行业场景图资产 id，见 src/lib/media.ts。 */
    media: `industry-${industry.slug}`,
  };
});

/** 随货交付文件清单 —— 带文件类型与交付时机两列。 */
export const ORDER_DOCUMENTS = [
  {
    document: 'First article inspection (FAI) report',
    type: 'Inspection report',
    timing: 'Before the first batch ships',
  },
  {
    document: 'Dimensional inspection report',
    type: 'Inspection report',
    timing: 'With the shipment',
  },
  {
    document: 'Material certificate 3.1',
    type: 'Material certificate (EN 10204)',
    timing: 'With the batch',
  },
  {
    document: 'Finishing record',
    type: 'Process record',
    timing: 'After finishing, before packing',
  },
  {
    document: 'Packing photos',
    type: 'Production record',
    timing: 'Before dispatch',
  },
  {
    document: 'Archived drawing and order record',
    type: 'Order record',
    timing: 'On repeat orders',
  },
] as const;