/**
 * /industries/ 装配数据层。
 *
 * 规则（沿用项目数据层约定）：
 * - 能力数字（公差 / 批量 / 检验）一律从 CAPABILITIES 引用，本文件不复制数字；
 * - 行业内容来自 src/lib/industries.ts，牌号名来自 src/lib/materials.ts，
 *   零件族名来自 src/lib/parts.ts —— 页面层不自行拼写名称；
 * - 不出现价格、库存、SKU 编号、现货交期。
 */

import { CAPABILITIES } from './capabilities';
import { INDUSTRY_PROFILES } from './industries';
import { PART_FAMILIES } from './parts';
import { TITANIUM_GRADES } from './materials';

/* ------------------------------------------------------------------ *
 * Hero 指标带 —— 4 格
 * ------------------------------------------------------------------ */
export const INDUSTRIES_METRICS = [
  {
    label: 'Process scope',
    value: CAPABILITIES.processes.join(' · '),
    hint: 'The same machining route runs in every service environment',
  },
  {
    label: 'Tolerance',
    value: CAPABILITIES.tolerance,
    hint: 'Evaluated per feature against the drawing',
  },
  {
    label: 'Service environments',
    value: `${INDUSTRY_PROFILES.length} documented`,
    hint: 'Each with its own failure mode and inspection focus',
  },
  {
    label: 'Traceability',
    value: 'Material certificate 3.1 (EN 10204)',
    hint: 'Issued with the delivered batch, whichever environment it serves',
  },
] as const;

/* ------------------------------------------------------------------ *
 * 行业场景卡 —— 每行业一张，首条失效模式 + 检验关注点首条 + 牌号链
 * ------------------------------------------------------------------ */
export const INDUSTRY_SCENARIOS = INDUSTRY_PROFILES.map((industry) => ({
  slug: industry.slug,
  name: industry.name,
  shortDescription: industry.shortDescription,
  serviceContext: industry.serviceContext,
  primaryFailure: industry.failureModes[0],
  otherFailures: industry.failureModes.slice(1),
  inspectionFocus: industry.inspectionFocus[0],
  priorityGrades: industry.priorityGradeSlugs.map(
    (slug) => TITANIUM_GRADES.find((grade) => grade.slug === slug)?.name ?? slug,
  ),
  familyNames: industry.relatedFamilySlugs.map(
    (slug) => PART_FAMILIES.find((family) => family.slug === slug)?.name ?? slug,
  ),
  media: `industry-${industry.slug}`,
}));

/* ------------------------------------------------------------------ *
 * 选型矩阵 —— 行业 / 优先牌号 / 适配零件族 / 失效模式数
 * ------------------------------------------------------------------ */
export const INDUSTRY_SELECTION_ROWS = INDUSTRY_PROFILES.map((industry) => ({
  slug: industry.slug,
  name: industry.name,
  priorityGrades: industry.priorityGradeSlugs.map(
    (slug) => TITANIUM_GRADES.find((grade) => grade.slug === slug)?.name ?? slug,
  ),
  familyNames: industry.relatedFamilySlugs.map(
    (slug) => PART_FAMILIES.find((family) => family.slug === slug)?.name ?? slug,
  ),
  failureCount: industry.failureModes.length,
  inspectionCount: industry.inspectionFocus.length,
}));

/* ------------------------------------------------------------------ *
 * 选型推演 —— 三步：环境 → 失效 → 牌号与几何
 * ------------------------------------------------------------------ */
export const INDUSTRY_SELECTION_PATH = [
  {
    step: 'Describe the environment',
    detail:
      'The medium, the temperature and what is actually being prevented from failing — not the part name.',
  },
  {
    step: 'Identify the failure mode',
    detail:
      'Every industry profile above lists the failures that actually occur in it, so the geometry can be designed against the real one.',
  },
  {
    step: 'Confirm grade and geometry at review',
    detail:
      'The priority grades are a starting point. Engineering review checks grade and geometry against your drawing and your stated medium before anything is quoted.',
  },
] as const;
