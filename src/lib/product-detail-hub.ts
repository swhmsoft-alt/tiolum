/**
 * 产品详情页装配数据层 —— /parts/[family]/[product]/
 *
 * 规则（沿用项目数据层约定）：
 * - 产品原始内容来自 src/lib/part-products.ts，本文件只做「媒体映射 /
 *   属性释义 / 规格行 / 相关链」的装配，不改写产品文字；
 * - 能力数字（公差、材料、后处理、批量、交期、检验文件）一律引用
 *   CAPABILITIES，本文件不复制；
 * - 不出现价格、库存、SKU、现货交期。
 */

import { CAPABILITIES } from './capabilities';
import { getPartFamily } from './parts';
import {
  getProductsByFamily,
  getProductUrl,
  isProductPage,
  type PartProduct,
} from './part-products';

/* ------------------------------------------------------------------ *
 * 产品属性释义 —— attribute 是内部枚举，页面上要读成工程师语言
 * ------------------------------------------------------------------ */
export const ATTRIBUTE_LABELS: Record<string, { label: string; note: string }> = {
  'standard-compliant': {
    label: 'Standard compliant',
    note:
      'Made to a stated standard dimension, interface or specification. The standard defines the envelope; the drawing still defines the tolerance callouts.',
  },
  'standard-interface-custom': {
    label: 'Standard interface, custom body',
    note:
      'The interface, hole spacing and mounting dimensions follow a standard, while the body shape is taken from your drawing.',
  },
  'custom-to-drawing': {
    label: 'Custom to drawing',
    note:
      'Geometry, interfaces and tolerance callouts are defined entirely by your drawing or 3D model. Nothing on this page is a stocked item.',
  },
  'nonstandard-to-standard-features': {
    label: 'Non-standard body, standard features',
    note:
      'The geometry is non-standard, while threads, hole sizes or surface requirements follow a standard.',
  },
};

/* ------------------------------------------------------------------ *
 * 专属影像映射 —— 每个已建页产品一张主图
 * ------------------------------------------------------------------ */
const PRODUCT_MEDIA: Record<string, string> = {
  'titanium-mounting-brackets': 'prod-mounting-brackets',
  'titanium-adapter-plates': 'prod-adapter-plates',
  'titanium-sensor-housings': 'prod-sensor-housings',
  'titanium-manifold-blocks': 'prod-manifold-blocks',
  'titanium-interface-plates': 'prod-interface-plates',
  'titanium-fixture-locating-blocks': 'prod-fixture-locating-blocks',
  'titanium-connector-housings': 'prod-connector-housings',
  'titanium-blind-flanges': 'prod-blind-flanges',
  'titanium-mounting-flanges': 'prod-mounting-flanges',
  'titanium-adapter-flanges': 'prod-adapter-flanges',
  'titanium-robot-mounting-bases': 'prod-robot-mounting-bases',
  'titanium-post-mount-160-brake-tab': 'prod-post-mount-160-brake-tab',
};

export function getProductMedia(product: PartProduct): string {
  return PRODUCT_MEDIA[product.slug] ?? 'parts-family-assortment';
}

/* ------------------------------------------------------------------ *
 * 详情页装配
 * ------------------------------------------------------------------ */
export function getProductDetail(product: PartProduct) {
  const family = getPartFamily(product.familySlug);
  const attribute = ATTRIBUTE_LABELS[product.attribute] ?? ATTRIBUTE_LABELS['custom-to-drawing'];

  /** 规格行 —— 右侧竖排 dl，取代原来的两列表格。 */
  const specRows = [
    { label: 'Attribute', value: attribute.label },
    { label: 'Material', value: CAPABILITIES.materials.join(' / ') },
    { label: 'Tolerance', value: CAPABILITIES.tolerance },
    { label: 'Finishing', value: CAPABILITIES.finishing.join(' / ') },
    { label: 'Batch', value: CAPABILITIES.batchRange },
    { label: 'Lead time', value: 'Confirmed per order after engineering review' },
    { label: 'Scope', value: CAPABILITIES.processes.join(' / ') },
  ];

  /** 采购路径释义 —— buyers 标签墙背后的判断依据。 */
  const purchasePathNote: Record<string, string> = {
    'new-development':
      'New development — the drawing is being frozen for the first time, so most tolerance decisions are still open.',
    'oem-repeat':
      'OEM repeat — the same drawing is ordered again, so the archived drawing record carries the tolerance decisions forward.',
    'maintenance-replacement':
      'Maintenance replacement — an obsolete part is reproduced from an archived record or a physical sample.',
  };

  return {
    family,
    familyName: family?.name ?? product.familySlug,
    familySlug: product.familySlug,
    media: getProductMedia(product),
    attribute,
    specRows,
    purchasePathNote: purchasePathNote[product.purchasePath] ?? purchasePathNote['new-development'],
    /** 图纸要素 × 应用场景 对照矩阵的两列。 */
    drawingRows: (product.typicalDrawings ?? []).map((item, index) => ({
      drawing: item,
      application:
        product.applications?.[index % Math.max(product.applications?.length ?? 1, 1)] ?? '',
    })),
    /** 检验重点 —— 合并产品级与族级，两级都列出。 */
    inspectionRows: [
      ...(product.inspectionFocus ?? []).map((item) => ({ scope: 'This part', item })),
      ...(family?.inspectionFocus ?? []).map((item) => ({ scope: 'This family', item })),
    ],
    /** 交期双时钟 —— 合作方生产工期 vs 本方评审与报价响应。 */
    clocks: {
      production: {
        title: 'Manufacturing time at the partner',
        lead: 'The production window starts once the order is confirmed and the drawing revision is released to the partner.',
        rows: CAPABILITIES.leadTimes.map((row) => ({
          label: row.batch,
          value: row.days,
          note: row.note,
        })),
        addOn: `Surface finishing adds ${CAPABILITIES.finishingAddOn}.`,
      },
      response: {
        title: 'Our review and quotation',
        lead: 'These are the supplier-side times, quoted separately from the manufacturing window above.',
        rows: CAPABILITIES.responseTimes.map((row) => ({
          label: row.step,
          value: row.time,
        })),
      },
    },
    /** 同族已建页产品。 */
    siblings: getProductsByFamily(product.familySlug)
      .filter((item) => item.slug !== product.slug && isProductPage(item))
      .map((item) => ({
        name: item.nameEn,
        href: getProductUrl(item),
        geometry: item.geometryFeatures[0] ?? '',
        buyers: item.buyers[0] ?? '',
      })),
  };
}
