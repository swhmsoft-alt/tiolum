/**
 * Focus strategy — 聚焦策略数据层（1＋1＋1 模型）。
 *
 * 依据：website_docs/聚焦策略与90天执行书.md
 *
 * 规则：
 * - 本文件只描述"网站先服务谁、先做什么"，不描述工艺数字。
 *   公差、材料、批量、交期、检验文件一律从 CAPABILITIES 引用。
 * - 不出现价格、库存、SKU 编号、现货交期。
 * - 聚焦类目与英雄产品的 slug 必须与 src/lib/part-products.ts 完全一致，
 *   否则链接会失效。
 */

/** 聚焦细分类目的零件族 slug。 */
export const FOCUS_FAMILY_SLUG = 'brake-frame-parts';

/** 英雄产品的产品 slug。 */
export const HERO_PRODUCT_SLUG = 'titanium-post-mount-160-brake-tab';

/** 通用按图加工入口 —— 市场雷达，不是无边界接单。 */
export const GENERIC_ENTRY_PATH = '/titanium-cnc-machining-services/';

export const FOCUS = {
  /** 聚焦类目名称。 */
  familyName: 'Titanium Brake & Frame Parts',
  /** 聚焦类目一句话定位。 */
  familyLead:
    'Brake tabs, caliper adapters and dropouts for frame builders — plate and prismatic geometry inside 3-axis / 4-axis milling scope.',
  /** 目标客户。 */
  audience: [
    'Custom frame builders developing a new frame',
    'Small bicycle brands specifying their own hardware',
    'Frame repair and rebuild workshops replacing worn interfaces',
    'Bicycle component brands sourcing small-batch OEM hardware',
  ],
  /** 采购场景。 */
  purchaseScenarios: [
    'New frame development: a prototype run to validate the mounting interface',
    'Interface change: a caliper or rotor standard moves and the tab has to follow',
    'Replacement: a worn or damaged tab is reproduced from the original drawing',
    'Small-batch OEM: the same tab supplied per frame across a model year',
  ],
  /** 为什么是 Grade 5。 */
  gradeRationale:
    'Grade 5 (Ti-6Al-4V) is the default for this family: high specific strength keeps the part stiff and light, and its corrosion behaviour suits a wet, salted, exposed service environment.',
  /** 为什么这类零件适合由按图加工交付。 */
  whyDrawingBased:
    'Every one of these parts is defined by a hole pattern, a mating face and a standard interface, so the drawing — not a catalogue — decides the dimensions, the tolerance and the inspection plan.',
  /** 英雄产品的一句话定位。 */
  heroLead:
    'The interface part that decides whether a caliper bolts to the frame — machined to your drawing, reported feature by feature.',
  /** 英雄产品的关键特征。 */
  heroKeyFeatures: [
    'Post mount interface machined to the drawing, not to a supplier catalogue',
    'Mounting faces machined flat and parallel to the stated datum',
    'Bolt holes positioned against the drawing datums, with tap or clearance holes as specified',
    'Corner relief and edge treatment that the drawing calls out, machined rather than left as cut',
  ],
  /** 其余族内产品 —— 需求雷达区。 */
  radarNote:
    'The remaining parts in this family are real demand from the same buyers. They are covered on the family page and reviewed against your drawing in the same way.',
} as const;

/** 聚焦类目页路径。 */
export const FOCUS_FAMILY_PATH = `/parts/${FOCUS_FAMILY_SLUG}/`;

/** 英雄产品页路径。 */
export const HERO_PRODUCT_PATH = `/parts/${FOCUS_FAMILY_SLUG}/${HERO_PRODUCT_SLUG}/`;
