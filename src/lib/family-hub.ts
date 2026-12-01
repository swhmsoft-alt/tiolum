/**
 * /parts/[family]/ 族页装配数据层。
 *
 * 规则（沿用项目数据层约定）：
 * - 能力数字（公差 / 工艺范围 / 批量 / 交期 / 检验文件）一律从 CAPABILITIES 引用，
 *   本文件不复制数字，避免与 /capabilities/、/parts/ 口径漂移；
 * - 族级文案（族名 / 中文名 / 描述 / 参考结构 / 检验重点）来自 src/lib/parts.ts 与
 *   src/lib/part-products.ts，本文件只做装配；
 * - 不出现价格、库存、SKU 编号、现货交期、拒绝式表述。
 */

import { CAPABILITIES } from './capabilities';
import { TITANIUM_GRADES } from './materials';
import { INDUSTRY_PROFILES } from './industries';
import { PART_FAMILIES } from './parts';
import {
  PART_PRODUCT_FAMILIES,
  getProductsByFamily,
  isProductPage,
} from './part-products';

/** 族类型标签 —— mixed 表示族内既有标准接口件也有按图定制件。 */
const TYPE_LABELS: Record<string, string> = {
  mixed: 'Standard interfaces and custom geometry',
  custom: 'Custom geometry, machined to your drawing',
};

/**
 * 族 Hero 主图资产 id（见 src/lib/media.ts）。
 *
 * - brake-frame-parts 使用本页族专属图；
 * - 其余族暂用本族代表性产品的实拍图作为视觉锚点，
 *   下一批次补齐 fam-* 族专属图后逐族替换。
 */
const FAMILY_MEDIA: Record<string, string> = {
  'brake-frame-parts': 'fam-brake-parts',
  'mounting-structural-components': 'fam-mounting-structural',
  'blocks-housings-manifolds': 'fam-blocks-housings',
  'flanges-plates-interfaces': 'fam-flanges-interfaces',
  'tooling-fixtures-end-effectors': 'fam-tooling-fixtures',
  'custom-mechanical-components': 'fam-custom-components',
};

/**
 * 公差简写 —— 从 CAPABILITIES.tolerance 派生，不另行写死数字。
 * 例：'±0.05 mm (evaluated by feature and drawing)' → '±0.05 mm'。
 */
function toleranceShort(): string {
  return CAPABILITIES.tolerance.match(/±[\d.]+\s*mm/)?.[0] ?? CAPABILITIES.tolerance;
}

/**
 * 加工范围简写 —— 从 CAPABILITIES.processes 派生轴数，不另行写死。
 * 例：['3-axis CNC milling', '4-axis CNC milling'] → '3-axis / 4-axis CNC milling'。
 */
function scopeShort(): string {
  return axesShort().length > 0
    ? `${axesShort()} CNC milling`
    : CAPABILITIES.processes.join(' / ');
}

/** 轴数简写 —— '3-axis / 4-axis'（用于 meta description 等紧凑场景）。 */
function axesShort(): string {
  const axes = CAPABILITIES.processes
    .map((process) => process.match(/(\d-axis)/)?.[1])
    .filter((axis): axis is string => Boolean(axis));
  return axes.join(' / ');
}

/** 牌号简写 —— 'Grade 5 (Ti-6Al-4V)' → 'Grade 5'；多牌号以 ' / ' 连接。 */
function gradesShort(names: string[]): string {
  if (names.length === 0) return 'Confirmed against the drawing';
  const numbers = names.map(
    (name) => name.match(/Grade\s*(\d+)/)?.[1] ?? name.replace(/^Grade\s+/, '')
  );
  return `Grade ${numbers.join(' / ')}`;
}

export interface FamilyHeroData {
  /** 族类型 eyebrow。 */
  eyebrow: string;
  /** H1（族专属，不与其他族共用句式）。 */
  title: string;
  /** 中文族名。 */
  nameZh: string;
  /** 族定位导语。 */
  lead: string;
  /** 左竖线说明：几何描述的边界。 */
  note: string;
  /** 右侧纵向规格行。 */
  specRows: { label: string; value: string }[];
  /** Hero 主图资产 id。 */
  media: string;
}

/** 取族 Hero 装配数据（按族 slug）。 */
export function getFamilyHero(slug: string): FamilyHeroData {
  const family = PART_FAMILIES.find((item) => item.slug === slug);
  const productFamily = PART_PRODUCT_FAMILIES.find((item) => item.slug === slug);

  if (!family || !productFamily) {
    throw new Error(`未知的零件族：${slug}`);
  }

  /** 本族常见牌号。 */
  const grades = TITANIUM_GRADES.filter((grade) =>
    grade.relatedFamilySlugs.includes(slug)
  );

  /** 本族在册产品类型（排除已明确排除的条目）。 */
  const productTypes = getProductsByFamily(slug).filter(
    (item) => item.reviewStatus !== 'excluded'
  );

  return {
    eyebrow: `Part family · ${TYPE_LABELS[productFamily.type] ?? productFamily.type}`,
    title: `${family.title} Machined to Your Drawing`,
    nameZh: productFamily.nameZh,
    lead: family.shortDescription,
    note: `${family.referenceStructure.length} reference structures describe the typical geometry in this family — they describe the shape, not a stocked part. Dimensions, tolerances and quantities follow your drawing.`,
    specRows: [
      { label: 'Machining scope', value: scopeShort() },
      { label: 'Tolerance', value: toleranceShort() },
      {
        label: 'Grades normally specified',
        value: gradesShort(grades.map((grade) => grade.name)),
      },
      {
        label: 'Product types in this family',
        value: `${productTypes.length} types, each machined to your drawing`,
      },
    ],
    media: FAMILY_MEDIA[slug],
  };
}

/**
 * 族页 meta description（≤155 字符的硬阈值由 GEO 审计把关）。
 * 逐族生成，不与其他族共用句式。
 */
export function getFamilyDescription(slug: string): string {
  const family = PART_FAMILIES.find((item) => item.slug === slug);
  if (!family) return '';

  const grades = TITANIUM_GRADES.filter((grade) =>
    grade.relatedFamilySlugs.includes(slug)
  ).map((grade) => grade.name);

  // 牌号最多列 3 个，避免 description 超出 155 字符硬阈值。
  const listed = grades.slice(0, 3).map((name) => name.match(/Grade\s*(\d+)/)?.[1] ?? name);
  const gradeText =
    listed.length > 0
      ? `Grade ${listed.join(' / ')}${grades.length > listed.length ? ' and others' : ''}`
      : 'the grades you specify';

  return `${family.title} machined to drawing in ${axesShort()} milling at ${toleranceShort()}, ${gradeText}, with FAI inspection.`;
}

/* ------------------------------------------------------------------ *
 * 族定位块 —— 所有族共用同一骨架，聚焦族额外带出英雄单品
 * ------------------------------------------------------------------ */

export interface FamilyPositionData {
  /** 族定位导语。 */
  lead: string;
  /** 典型几何特征（编号条目）。 */
  features: string[];
  /** 参考结构（对齐条目行）。 */
  structures: string[];
  /** 本族公差口径。 */
  toleranceNote: string;
  /** 本族后处理口径。 */
  finishingNote: string;
}

export function getFamilyPosition(slug: string): FamilyPositionData {
  const family = PART_FAMILIES.find((item) => item.slug === slug);
  if (!family) {
    throw new Error(`未知的零件族：${slug}`);
  }

  return {
    lead: family.shortDescription,
    features: family.typicalFeatures,
    structures: family.referenceStructure,
    toleranceNote: family.toleranceNote,
    finishingNote: family.finishingNote,
  };
}

/* ------------------------------------------------------------------ *
 * 材料与牌号 —— 族专属牌号条目行 + 行业条目行（取代药丸标签墙）
 * ------------------------------------------------------------------ */

export interface FamilyGradeRow {
  name: string;
  href: string;
  /** 该牌号在本族场景下的定位。 */
  profile: string;
  /** 该牌号的加工性格。 */
  character: string;
}

export interface FamilyIndustryRow {
  name: string;
  href: string;
  /** 该行业在本族上的首要失效模式。 */
  failure: string;
}

export function getFamilyGrades(slug: string): FamilyGradeRow[] {
  return TITANIUM_GRADES.filter((grade) => grade.relatedFamilySlugs.includes(slug)).map(
    (grade) => ({
      name: grade.name,
      href: `/materials/${grade.slug}/`,
      profile: grade.selection.corrosionProfile,
      character: grade.selection.machiningCharacter,
    })
  );
}

export function getFamilyIndustries(slug: string): FamilyIndustryRow[] {
  return INDUSTRY_PROFILES.filter((industry) =>
    industry.relatedFamilySlugs.includes(slug)
  ).map((industry) => ({
    name: industry.name,
    href: `/industries/${industry.slug}/`,
    failure: industry.failureModes[0],
  }));
}

/* ------------------------------------------------------------------ *
 * 族内产品 —— 已建页产品与未建页产品合并为一张条目表
 * ------------------------------------------------------------------ */

export interface FamilyProductRow {
  nameEn: string;
  nameZh: string;
  /** 几何首条。 */
  geometry: string;
  /** 典型买家。 */
  buyers: string;
  /** 采购路径。 */
  purchasePath: string;
  /** 已建页产品的详情页链接。 */
  href?: string;
  /** 评审状态。 */
  status: 'review_required' | 'qualified';
}

const PURCHASE_PATH_LABEL: Record<string, string> = {
  'new-development': 'New development',
  'oem-repeat': 'OEM repeat order',
  'maintenance-replacement': 'Maintenance replacement',
};

export function getFamilyProducts(slug: string): FamilyProductRow[] {
  return getProductsByFamily(slug)
    .filter((item) => item.reviewStatus !== 'excluded')
    .map((item) => ({
      nameEn: item.nameEn,
      nameZh: item.nameZh,
      geometry: item.geometryFeatures[0],
      buyers: item.buyers.join(' · '),
      purchasePath: PURCHASE_PATH_LABEL[item.purchasePath] ?? item.purchasePath,
      href: isProductPage(item) ? `/parts/${item.familySlug}/${item.slug}/` : undefined,
      status: item.reviewStatus,
    }));
}

/* ------------------------------------------------------------------ *
 * 场景与复购 —— 行业场景行 + 复购场景行
 * ------------------------------------------------------------------ */

export function getFamilyScenarios(slug: string) {
  const family = PART_FAMILIES.find((item) => item.slug === slug);
  if (!family) {
    throw new Error(`未知的零件族：${slug}`);
  }
  return {
    scenarios: family.industryScenarios,
    repeats: family.repeatScenarios,
    inspectionFocus: family.inspectionFocus,
  };
}

/* ------------------------------------------------------------------ *
 * 其它零件族 —— 紧凑链接列表（取代 3 列同质卡网格）
 * ------------------------------------------------------------------ */

export function getFamilySiblings(slug: string) {
  return PART_FAMILIES.filter((item) => item.slug !== slug).map((family) => ({
    name: family.name,
    href: `/parts/${family.slug}/`,
    description: family.shortDescription,
    /** 该族在册产品类型数。 */
    count: getProductsByFamily(family.slug).filter(
      (item) => item.reviewStatus !== 'excluded'
    ).length,
  }));
}
