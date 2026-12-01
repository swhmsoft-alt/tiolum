/**
 * product-catalog.ts —— 产品详情页装配数据层（批次 40）。
 *
 * 职责：把 /parts/[family]/[product]/ 的装配数据从页面模板下沉到此处。
 * - 产品级事实（几何 / 图纸 / 应用 / 公差 / 检验 / 买方 / 采购路径）仍然只来自
 *   part-products.ts，本文件不复制这些文案，只做派生与装配。
 * - 能力数字（牌号 / 公差 / 批量 / 交期 / 响应 / 包络 / 检验文件 / 后处理 /
 *   材料标准）一律引用 CAPABILITIES，本文件不写死任何数字。
 * - 影像资产 id 由产品 slug 派生：media.ts 中每个产品页专属图的 id 形如
 *   `prod-<slug 去掉 titanium- 前缀>`，12 个已建页产品全部命中，无需映射表。
 *
 * 边界：
 * - 本文件不生成任何目录树 / 站点导航数据（左栏是"本件事实"，不是站点地图）。
 * - 页面视觉方案为全浅底：不引入深底 Hero / 深底 CTA。
 */
import { CAPABILITIES } from './capabilities';
import {
  PURCHASE_PATHS,
  getProductPagesByFamily,
  getProductUrl,
  type PartProduct,
} from './part-products';

/** 产品属性 → 页面用语（eyebrow 用）。 */
export const ATTRIBUTE_LABELS: Record<string, string> = {
  'standard-compliant': 'Standard-compliant',
  'standard-interface-custom': 'Standard interface, custom body',
  'custom-to-drawing': 'Custom to drawing',
  'nonstandard-to-standard-features': 'Custom body, standard features',
};

/** 产品属性 → 首屏导语。 */
export const ATTRIBUTE_LEADS: Record<string, string> = {
  'standard-compliant':
    'The interface is defined by the standard you cite, so material form, manufacturing route and inspection scope are confirmed together instead of hole by hole.',
  'standard-interface-custom':
    'The interface and the hole spacing follow the standard or the assembly already on the machine; the body of the part comes from your drawing.',
  'custom-to-drawing':
    'Hole pattern, datum faces and material form are all read from your drawing. The features that carry the tightest callouts are identified before the route is set.',
  'nonstandard-to-standard-features':
    'The body is drawn by you while threads, hole spacing and surface requirements follow the standard, so both are read from the same drawing revision.',
};

/**
 * 采购结论前置（首屏 KeyTakeaway）。
 * 结论先行：读者在首屏就该知道"要给什么、我们先确认什么"。
 */
export const PRODUCT_TAKEAWAY =
  'Send the drawing with the grade and the batch quantity. Tolerance, material form and the inspection scope are confirmed feature by feature during engineering review, before the order is scheduled.';

/** 批量档位短式 —— 三档词口径，与族页 / 枢纽页一致，不含任何数量上限。 */
export const BATCH_BANDS = 'Prototype · Small batch · Production batch';

/** 采购路径短式标签（表格列用）。 */
export const PURCHASE_PATH_LABELS: Record<string, string> = {
  'new-development': 'New development',
  'oem-repeat': 'OEM repeat',
  'maintenance-replacement': 'Maintenance replacement',
};

/** 产品页专属影像资产 id。 */
export function getProductMediaId(product: PartProduct): string {
  return `prod-${product.slug.replace(/^titanium-/, '')}`;
}

/**
 * 左栏事实面板行 —— 只放采购方最先要核对的数字，全部引用 CAPABILITIES。
 * 材料标准 / 后处理 / 检验文件 / 材料形态放在主栏表格，这里不重复。
 */
export function getProductFactRows(): { label: string; value: string }[] {
  return [
    { label: 'Machining scope', value: CAPABILITIES.processes.join(' · ') },
    { label: 'General tolerance', value: CAPABILITIES.tolerance },
    {
      label: 'Manufacturing time',
      value: CAPABILITIES.leadTimes.map((row) => `${row.batch}: ${row.days}`).join(' · '),
    },
    {
      label: 'Our response',
      value: CAPABILITIES.responseTimes.map((row) => `${row.step}: ${row.time}`).join(' · '),
    },
    { label: 'Machining envelope', value: CAPABILITIES.maxPartSize.millingValue },
  ];
}

/** 页内索引（锚点）—— 指向本页自己的小节，不指向站点目录。 */
export function getProductAnchors(): { href: string; label: string }[] {
  return [
    { href: '#geometry', label: 'Typical geometry' },
    { href: '#drawing', label: 'Drawing and application' },
    { href: '#tolerance', label: 'Tolerance and inspection' },
    { href: '#quotation', label: 'Before quotation' },
  ];
}

/**
 * 主栏采购事实表 —— Item / Specification / Boundary 三列。
 * 与左栏互不重复：左栏放"加工范围 / 公差 / 交期 / 响应 / 包络"，
 * 这里放"材料标准 / 后处理 / 材料形态 / 检验文件 / 批量口径"。
 */
export function getProductProcurementRows(product: PartProduct): {
  item: string;
  spec: string;
  boundary: string;
}[] {
  return [
    {
      item: 'Material standards',
      spec: CAPABILITIES.materialStandards.join(' · '),
      boundary:
        'Grade and stock form are confirmed against your drawing during engineering review.',
    },
    {
      item: 'Finishing',
      spec: CAPABILITIES.finishing.join(', '),
      boundary:
        'Anodizing is proposed only where the grade supports it and a qualified partner carries it out.',
    },
    {
      item: 'Material forms',
      spec: (product.materialForms ?? []).join(' · '),
      boundary: 'Stock form is agreed against the drawing before the machining route is set.',
    },
    {
      item: 'Inspection documents',
      spec: CAPABILITIES.inspection.join(' · '),
      boundary:
        'The document set is agreed before quotation, so you know what ships with the parts.',
    },
    {
      item: 'Batch sizes',
      spec: CAPABILITIES.batchRange,
      boundary:
        'The quantity that makes an order sensible is confirmed per order against the capacity available at that time.',
    },
  ];
}

/** 采购路径（描述 + 关键提问）。 */
export function getProductPurchasePath(product: PartProduct): {
  label: string;
  description: string;
  keyQuestions: string;
} | null {
  const entry = PURCHASE_PATHS.find((item) => item.path === product.purchasePath);
  if (!entry) return null;
  return {
    label: PURCHASE_PATH_LABELS[entry.path] ?? entry.path,
    description: entry.description,
    keyQuestions: entry.keyQuestions,
  };
}

/** 同族其它已建页产品 —— 供 <FamilyProductTable> 渲染。 */
export function getProductSiblingRows(product: PartProduct): {
  nameEn: string;
  nameZh: string;
  geometry: string;
  buyers: string;
  purchasePath: string;
  href: string;
  status: 'review_required' | 'qualified';
}[] {
  return getProductPagesByFamily(product.familySlug)
    .filter((item) => item.slug !== product.slug)
    .map((item) => ({
      nameEn: item.nameEn,
      nameZh: item.nameZh,
      geometry: item.geometryFeatures[0],
      buyers: item.buyers.join(' · '),
      purchasePath: PURCHASE_PATH_LABELS[item.purchasePath] ?? item.purchasePath,
      href: getProductUrl(item),
      status: item.reviewStatus === 'qualified' ? 'qualified' : 'review_required',
    }));
}
