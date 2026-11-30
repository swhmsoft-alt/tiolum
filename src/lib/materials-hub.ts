/**
 * materials-hub.ts — /materials/ 枢纽页装配数据层
 *
 * 规则：
 * - 能力数字（工艺 / 公差 / 批量 / 检验文件）一律从 CAPABILITIES 引用；
 * - 牌号属性（力学 / 耐蚀 / 加工性格 / 适用场景）一律从 TITANIUM_GRADES 派生；
 * - 零件族一律从 PART_FAMILIES 引用；
 * - 本文件不出现价格、库存、SKU、现货交期，也不写死批量数字上限。
 */

import { CAPABILITIES } from './capabilities';
import { TITANIUM_GRADES } from './materials';
import { PART_FAMILIES } from './parts';

/** Hero 指标带（4 格）—— 全部由 CAPABILITIES / 牌号清单派生。 */
export const MATERIALS_METRICS = [
  {
    label: 'Grades available',
    value: CAPABILITIES.materials.join(', '),
    hint: 'ASTM B348 designations, each batch supplied with a material certificate 3.1 (EN 10204).',
  },
  {
    label: 'Machining route',
    value: CAPABILITIES.processes.join(' and '),
    hint: `General-purpose tolerance ${CAPABILITIES.tolerance}, evaluated per feature and drawing.`,
  },
  {
    label: 'Batch sizes',
    value: 'Prototype to production batch',
    hint: 'Quoted against your drawing and the capacity available for each order.',
  },
  {
    label: 'Grade changes',
    value: 'Never substituted',
    hint: 'The grade on your drawing is the grade that gets ordered.',
  },
] as const;

/**
 * 牌号速览行 —— 每牌号一行，行内横向对照，
 * 取代「四张同质卡片 + 重复圆标列表」。
 */
export const GRADE_ROWS = TITANIUM_GRADES.map((grade) => ({
  slug: grade.slug,
  name: grade.name,
  designation: grade.designation,
  tensile: grade.mechanical.tensile,
  corrosionProfile: grade.selection.corrosionProfile,
  machiningCharacter: grade.selection.machiningCharacter,
  primaryUse: grade.selection.primaryUse,
})) as const;

/** 矩阵表头用的族简称 —— 全名在表内空间不足，只在表头用简称。 */
const FAMILY_SHORT_NAMES: Record<string, string> = {
  'brake-frame-parts': 'Brake & frame',
  'mounting-structural-components': 'Mounting & structural',
  'blocks-housings-manifolds': 'Blocks, housings & manifolds',
  'flanges-plates-interfaces': 'Flanges, plates & interfaces',
  'tooling-fixtures-end-effectors': 'Tooling & fixtures',
  'custom-mechanical-components': 'Custom mechanical',
};

/**
 * 牌号 × 零件族矩阵 —— 行 = 牌号，列 = 零件族。
 * relatedFamilySlugs 的顺序即主用优先：前两位标为 primary，其余为 related。
 */
export const GRADE_FAMILY_MATRIX = {
  families: PART_FAMILIES.map((family) => ({
    slug: family.slug,
    name: family.name,
    short: FAMILY_SHORT_NAMES[family.slug] ?? family.name,
  })),
  rows: TITANIUM_GRADES.map((grade) => ({
    slug: grade.slug,
    name: grade.name,
    cells: PART_FAMILIES.map((family, index) => {
      const position = grade.relatedFamilySlugs.indexOf(family.slug);
      return {
        slug: family.slug,
        mark: position === -1 ? 'none' : position < 2 ? 'primary' : 'related',
      };
    }),
  })),
} as const;

/**
 * 牌号确认流程 —— 三阶段（评审 / 加工 / 交付），
 * 取代「三张同质卡片各装一段散文」。
 */
export const GRADE_CONFIRM_STEPS = [
  {
    step: 'Engineering review',
    time: 'Before quotation',
    output:
      'The grade on the drawing is checked against the stated service environment. If a cheaper grade would not survive the medium, that is raised in writing before the quotation rather than changed quietly.',
  },
  {
    step: 'Machining',
    time: 'During production',
    output: `The grade sets the cutting strategy: ${CAPABILITIES.processes.join(' and ')} at ${CAPABILITIES.tolerance}, with the coolant and tool discipline the alloy needs. Grades are not run the same way.`,
  },
  {
    step: 'Delivery',
    time: 'With the shipment',
    output: `A material certificate 3.1 (EN 10204) accompanies the batch, together with ${CAPABILITIES.inspection.join(', ')}. Finishing is recorded where a surface treatment was applied.`,
  },
] as const;

/**
 * 加工性格分组 —— 每个牌号一组要点（加工 + 表面处理），
 * 启用 materials.ts 中此前全站未展示的 machiningNotes / finishingNotes。
 */
export const MATERIALS_CHARACTER_ROWS = TITANIUM_GRADES.map((grade) => ({
  slug: grade.slug,
  name: grade.name,
  machiningCharacter: grade.selection.machiningCharacter,
  machining: grade.machiningNotes.slice(0, 3),
  finishing: grade.finishingNotes.slice(0, 2),
})) as const;

/** 聚焦牌号 —— Grade 7（Grade 5 → Grade 7 的耐蚀升级是最有说服力的选型故事）。 */
export const MATERIALS_FOCUS = {
  grade: TITANIUM_GRADES.find((item) => item.slug === 'grade-7')!,
  previous: TITANIUM_GRADES.find((item) => item.slug === 'grade-5-ti-6al-4v')!,
  points: [
    'Materially better crevice-corrosion resistance than Grade 5 in reducing acids such as hydrochloric and sulphuric acid',
    'Retains the strength class of Ti-6Al-4V, so an existing design does not have to be re-sized',
    'Machinability stays close to Grade 5 — same cutting discipline, same coolant requirement',
  ],
} as const;
