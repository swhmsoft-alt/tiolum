/**
 * /case-studies/ 装配数据层。
 *
 * 规则（沿用项目数据层约定）：
 * - 案例原始内容来自 src/lib/caseStudies.ts，本文件只做「按行业分组 /
 *   字段展开 / 焦点案例选取」的装配，不改写案例文字；
 * - 能力数字（公差等）一律引用 CAPABILITIES，本文件不复制；
 * - 不出现客户名、工厂名、价格、库存、SKU。
 */

import { CAPABILITIES } from './capabilities';
import { CASE_STUDIES, getPartFamilyName } from './caseStudies';
import { PART_FAMILIES } from './parts';

/* ------------------------------------------------------------------ *
 * Hero 指标带 —— 4 格
 * ------------------------------------------------------------------ */
export const CASE_METRICS = [
  {
    label: 'Examples published',
    value: `${CASE_STUDIES.length} anonymised`,
    hint: 'One per machined part family, plus the ones we could not reduce to a family',
  },
  {
    label: 'Tolerance basis',
    value: CAPABILITIES.tolerance,
    hint: 'Every example follows the published capability, not a special promise',
  },
  {
    label: 'Identity',
    value: 'Never disclosed',
    hint: 'No client names, no manufacturing partner names, no commercial terms',
  },
  {
    label: 'What each example carries',
    value: 'Context · drawing · decision · inspection · repeat',
    hint: 'The same five headings on every case page',
  },
] as const;

/* ------------------------------------------------------------------ *
 * 案例档案行 —— 按行业分组，组内为条目行
 * ------------------------------------------------------------------ */
export interface CaseArchiveRow {
  slug: string;
  title: string;
  summary: string;
  familyName: string;
  familySlug: string;
  material: string;
  batch: string;
  finishing: string;
  inspection: string;
  leadTime: string;
}

export const CASE_ARCHIVE: {
  industry: string;
  rows: CaseArchiveRow[];
}[] = (() => {
  const groups = new Map<string, CaseArchiveRow[]>();

  for (const study of CASE_STUDIES) {
    const row: CaseArchiveRow = {
      slug: study.slug,
      title: study.title,
      summary: study.summary,
      familyName: getPartFamilyName(study.partFamily),
      familySlug: study.partFamily,
      material: study.material,
      batch: study.batch,
      finishing: study.finishing,
      inspection: study.inspection,
      leadTime: study.leadTime,
    };
    const bucket = groups.get(study.industry) ?? [];
    bucket.push(row);
    groups.set(study.industry, bucket);
  }

  return Array.from(groups.entries()).map(([industry, rows]) => ({ industry, rows }));
})();

/* ------------------------------------------------------------------ *
 * 对照矩阵 —— 行=案例，列=关键要素
 * ------------------------------------------------------------------ */
export const CASE_MATRIX_ROWS = CASE_STUDIES.map((study) => ({
  slug: study.slug,
  title: study.title,
  industry: study.industry,
  familyName: getPartFamilyName(study.partFamily),
  familySlug: study.partFamily,
  inspection: study.inspection,
  leadTime: study.leadTime,
  repeatScenario: study.repeatScenario,
}));

/* ------------------------------------------------------------------ *
 * 焦点案例 —— 化工场景：失效最具体、检验链条最长
 * ------------------------------------------------------------------ */
export const CASE_FOCUS = (() => {
  const study = CASE_STUDIES.find((item) => item.slug === 'titanium-flanges-chemical-processing')!;
  return {
    slug: study.slug,
    title: study.title,
    industry: study.industry,
    summary: study.summary,
    familyName: getPartFamilyName(study.partFamily),
    familySlug: study.partFamily,
    steps: [
      { heading: 'The service context', body: study.sections.industryContext },
      { heading: 'The part and the drawing', body: study.sections.partAndDrawing },
      { heading: 'The manufacturing decision', body: study.sections.manufacturingDecision },
      { heading: 'Inspection and delivery', body: study.sections.inspectionAndDelivery },
      { heading: 'Where the repeat order comes from', body: study.sections.repeatOrder },
    ],
    media: 'industry-chemical-processing',
  };
})();

/* ------------------------------------------------------------------ *
 * 阅读须知 —— 三条，避免同款 ✓ 卡
 * ------------------------------------------------------------------ */
export const CASE_READING_NOTES = [
  {
    point: 'No names, no commercial terms',
    detail:
      'The anonymised part is the point of an example, not the reference list. Client identities, manufacturing partner identities and prices never appear.',
  },
  {
    point: 'A typical scenario, not a confirmed transaction',
    detail:
      'Every example is marked "Anonymised example" and describes the drawing situation we are set up to review, not work already performed for a named client.',
  },
  {
    point: 'Numbers come from the published capability',
    detail:
      `Tolerance, batch grading and inspection documents follow the published capability table — ${CAPABILITIES.tolerance}, evaluated feature by feature against the drawing.`,
  },
] as const;

/* ------------------------------------------------------------------ *
 * 案例详情页装配 —— 每个案例一张专属主图 + 五段叙事 + 元信息行
 * ------------------------------------------------------------------ */
const CASE_DETAIL_MEDIA: Record<string, string> = {
  'titanium-flanges-chemical-processing': 'cs-detail-flange',
  'titanium-brackets-electroplating': 'cs-detail-bracket',
  'titanium-housings-chemical-processing': 'cs-detail-housing',
  'titanium-shafts-bushings-electroplating': 'cs-detail-shaft',
  'titanium-replacement-parts-plant-maintenance': 'cs-detail-sample',
  'titanium-oem-components-equipment-builder': 'cs-detail-oem',
};

export function getCaseDetail(slug: string) {
  const study = CASE_STUDIES.find((item) => item.slug === slug);
  if (!study) return null;

  return {
    slug: study.slug,
    title: study.title,
    industry: study.industry,
    summary: study.summary,
    familyName: getPartFamilyName(study.partFamily),
    familySlug: study.partFamily,
    media: CASE_DETAIL_MEDIA[slug] ?? 'cs-hero-examples',
    metaRows: [
      { label: 'Part family', value: getPartFamilyName(study.partFamily), href: `/parts/${study.partFamily}/` },
      { label: 'Material', value: study.material },
      { label: 'Tolerance', value: CAPABILITIES.tolerance },
      { label: 'Batch', value: study.batch },
      { label: 'Finishing', value: study.finishing },
      { label: 'Inspection', value: study.inspection },
      { label: 'Lead time', value: study.leadTime },
      { label: 'Repeat scenario', value: study.repeatScenario },
    ],
    narrative: [
      { heading: 'Industry context', body: study.sections.industryContext },
      { heading: 'Part and drawing characteristics', body: study.sections.partAndDrawing },
      { heading: 'Manufacturing decision', body: study.sections.manufacturingDecision },
      { heading: 'Inspection and delivery', body: study.sections.inspectionAndDelivery },
      { heading: 'Repeat order scenario', body: study.sections.repeatOrder },
    ],
  };
}

/* ------------------------------------------------------------------ *
 * 关联零件族 —— 案例覆盖到的族
 * ------------------------------------------------------------------ */
export const CASE_FAMILIES = PART_FAMILIES.filter((family) =>
  CASE_STUDIES.some((study) => study.partFamily === family.slug)
).map((family) => ({
  slug: family.slug,
  name: family.name,
  description: family.shortDescription,
  caseCount: CASE_STUDIES.filter((study) => study.partFamily === family.slug).length,
}));
