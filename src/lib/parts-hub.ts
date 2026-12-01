/**
 * /parts/ 枢纽页装配数据层。
 *
 * 规则（沿用项目数据层约定）：
 * - 能力数字（公差 / 材料 / 批量 / 交期 / 检验文件 / 包络）一律从
 *   CAPABILITIES 引用，本文件不复制数字，避免与 /capabilities/ 口径漂移；
 * - 零件族文案来自 src/lib/parts.ts，行业失效模式与优先牌号来自
 *   src/lib/industries.ts + src/lib/materials.ts，本文件只做装配；
 * - 不出现价格、库存、SKU 编号、现货交期、拒绝式表述。
 */

import { CAPABILITIES } from './capabilities';
import { INDUSTRY_PROFILES } from './industries';
import { PART_FAMILIES } from './parts';
import { TITANIUM_GRADES } from './materials';

/* ------------------------------------------------------------------ *
 * Hero 指标带 —— 4 格，全部由 CAPABILITIES 派生
 * ------------------------------------------------------------------ */
export const PART_HUB_METRICS = [
  {
    label: 'Tolerance',
    value: CAPABILITIES.tolerance,
    hint: 'Evaluated feature by feature against the drawing',
  },
  {
    label: 'Grades machined',
    value: CAPABILITIES.materials.join(' · '),
    hint: 'ASTM B348 and AMS 4928 material standards',
  },
  {
    label: 'Batch sizes',
    value: 'Prototype · Small batch · Production',
    hint: 'Quantity confirmed per order against available capacity',
  },
  {
    label: 'Inspection documents',
    value: CAPABILITIES.inspection.join(' · '),
    hint: 'Inspection plan agreed before the quotation is written',
  },
] as const;

/* ------------------------------------------------------------------ *
 * 生产参数快照 —— 供 CapabilityTable 的 Item / Specification / Boundary
 * ------------------------------------------------------------------ */
export const PART_HUB_CAPABILITY_ROWS = [
  {
    item: 'Process',
    spec: CAPABILITIES.processes.join(', '),
    boundary:
      'Complex 5-axis geometry is reviewed at enquiry and routed to a multi-axis partner when the drawing justifies it',
  },
  {
    item: 'Materials',
    spec: CAPABILITIES.materialStandards.join(', '),
    boundary:
      'Grade and stock form are confirmed against the drawing during engineering review',
  },
  {
    item: 'Tolerance',
    spec: CAPABILITIES.tolerance,
    boundary:
      'The features that carry the tightest callouts are identified per drawing, not from a blanket figure',
  },
  {
    item: 'Batch sizes',
    spec: CAPABILITIES.batchRange,
    boundary:
      'The quantity that makes an order sensible is confirmed per order against the capacity available at that time',
  },
  {
    item: 'Finishing',
    spec: CAPABILITIES.finishing.join(', '),
    boundary:
      'Anodizing is proposed only where the grade supports it and a qualified partner carries it out',
  },
  {
    item: 'Inspection documents',
    spec: CAPABILITIES.inspection.join(', '),
    boundary:
      'The document set is agreed before quotation, so you know what ships with the parts',
  },
  {
    item: 'Typical machining envelope',
    spec: CAPABILITIES.maxPartSize.millingValue,
    boundary: CAPABILITIES.maxPartSize.note,
  },
  {
    item: 'Manufacturing time',
    spec: 'Confirmed per order after drawing review',
    boundary:
      'Production time sits with the manufacturing partner that runs the order, and is quoted as a line on the order',
  },
] as const;


/* ------------------------------------------------------------------ *
 * 行业场景 —— 场景需求 + 零件族映射 + （可得的）失效模式与优先牌号
 * ------------------------------------------------------------------ */

/** 场景源数据：场景需求与典型零件族。 */
const SCENARIO_SOURCE = [
  {
    name: 'Bicycle frame building',
    profileSlug: 'bicycle-frame-building',
    need: 'Brake tabs, caliper adapters and dropouts that bolt square and hold their interface in service.',
    families: ['brake-frame-parts', 'mounting-structural-components'],
  },
  {
    name: 'Chemical processing',
    profileSlug: 'chemical-processing',
    need: 'Wetted connection hardware, housings and manifold parts that survive aggressive media.',
    families: ['flanges-plates-interfaces', 'blocks-housings-manifolds', 'custom-mechanical-components'],
  },
  {
    name: 'Electroplating equipment',
    profileSlug: 'electroplating',
    need: 'Immersed racks, carriers and wear parts that tolerate bath chemistry.',
    families: ['mounting-structural-components', 'custom-mechanical-components', 'blocks-housings-manifolds'],
  },
  {
    name: 'Industrial equipment',
    profileSlug: 'industrial-automation',
    need: 'Corrosion-exposed mounting, support and replacement components for machines in service.',
    families: ['mounting-structural-components', 'custom-mechanical-components', 'tooling-fixtures-end-effectors'],
  },
  {
    name: 'OEM equipment builders',
    profileSlug: undefined,
    need: 'Revision-controlled components supplied against the OEM drawing and inspection record.',
    families: ['custom-mechanical-components', 'flanges-plates-interfaces', 'mounting-structural-components'],
  },
  {
    name: 'Maintenance and spares',
    profileSlug: undefined,
    need: 'Obsolete or worn parts reproduced from an archived drawing or a physical sample.',
    families: ['custom-mechanical-components', 'flanges-plates-interfaces', 'blocks-housings-manifolds'],
  },
] as const;

/** 行业场景图资产 id（见 src/lib/media.ts）。 */
const SCENARIO_MEDIA: Record<string, string> = {
  'bicycle-frame-building': 'industry-bicycle-frame-building',
  'chemical-processing': 'industry-chemical-processing',
  electroplating: 'industry-electroplating',
  'industrial-automation': 'industry-industrial-automation',
};

export const PART_HUB_SCENARIOS = SCENARIO_SOURCE.map((scenario) => {
  const profile = scenario.profileSlug
    ? INDUSTRY_PROFILES.find((item) => item.slug === scenario.profileSlug)
    : undefined;

  const priorityGrades = profile
    ? profile.priorityGradeSlugs
        .map((slug) => TITANIUM_GRADES.find((grade) => grade.slug === slug)?.name)
        .filter((name): name is string => Boolean(name))
    : [];

  return {
    name: scenario.name,
    need: scenario.need,
    /** 场景对应的典型零件族（族名 + 族页链接）。 */
    families: scenario.families.map((slug) => ({
      slug,
      name: PART_FAMILIES.find((family) => family.slug === slug)?.name ?? slug,
    })),
    /** 场景图（无对应资产时为 undefined，卡片降级为无图形态）。 */
    media: scenario.profileSlug ? SCENARIO_MEDIA[scenario.profileSlug] : undefined,
    /** 行业详情页（仅已建行业页的场景有链接）。 */
    href: profile ? `/industries/${profile.slug}/` : undefined,
    /** 首要失效模式 —— 决定牌号与几何的那一条。 */
    primaryFailure: profile?.failureModes[0],
    /** 优先牌号链。 */
    priorityGrades,
  };
});

/* ------------------------------------------------------------------ *
 * 从零件族到图纸 —— 每族 1 行：族名 + 图纸要素 + 检验关注点
 * ------------------------------------------------------------------ */
export const PART_HUB_FAMILY_ROWS = PART_FAMILIES.map((family) => ({
  slug: family.slug,
  name: family.name,
  features: family.typicalFeatures.slice(0, 2),
  inspection: family.inspectionFocus[0],
}));
