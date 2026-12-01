import { CAPABILITIES } from './capabilities';

/**
 * FAQ data — 关键页常见问题。
 *
 * 规则：
 * - 只回答采购决策真正会问的问题，不做关键词填充。
 * - 答案中的数字一律引用 CAPABILITIES，不在此处写死。
 * - 不出现价格、库存、SKU、现货交期。
 * - 每条答案都必须自洽：与 ENTITY_ROLE 的「钛合金零部件供应商 / 制造合作伙伴」口径一致。
 */

export interface FaqItem {
  q: string;
  a: string;
}

/** 通用问题 —— 多个关键页共用。 */
export const COMMON_FAQS: FaqItem[] = [
  {
    q: 'What tolerance do you hold on titanium parts?',
    a: `Typically ${CAPABILITIES.tolerance}. Tolerance is evaluated feature by feature against your drawing during engineering review, not promised as a blanket figure across every feature.`,
  },
  {
    q: 'What happens to my drawing before it reaches a manufacturing partner?',
    a: 'It is reviewed internally first. We confirm whether the geometry fits 3-axis and 4-axis scope, and only after a mutual NDA is signed is the drawing shared with the partner, and only as far as the agreed production scope requires.',
  },
  {
    q: 'What documents ship with the order?',
    a: `${CAPABILITIES.inspection.join(', ')}, plus the finishing record where a surface treatment is applied and packing photos before shipment. Each document is issued against the drawing revision that was quoted.`,
  },
  {
    q: 'What if my part is outside your scope?',
    a: 'It is reviewed at enquiry stage and answered in writing, with the reason. Items outside 3/4-axis milling, welding, coating and powder-metallurgy processes each have a defined route — a referred partner, a joint route quoted and inspected as one order, or a dedicated engineering review.',
  },
  {
    q: 'Do you accept small batches?',
    a: `Yes. ${CAPABILITIES.batchRange}. Small batches run through the same inspection process as larger orders.`,
  },
];

/** 页面级 FAQ —— 只给确实需要澄清的页面。 */
export const PAGE_FAQS: Record<string, FaqItem[]> = {
  '/capabilities/': [
    {
      q: 'Which processes are actually in scope?',
      a: `${CAPABILITIES.processes.join(' and ')}. 5-axis complex surfaces, welding, coating and powder-metallurgy processes each take a defined route — a referred partner, a joint route quoted and inspected as one order, or a dedicated engineering review.`,
    },
    {
      q: 'How large a part can you review?',
      a: `${CAPABILITIES.maxPartSize.milling} in the milling envelope. ${CAPABILITIES.maxPartSize.note}`,
    },
    {
      q: 'Can you hold a tolerance tighter than the standard?',
      a: 'Sometimes, and sometimes not. A tighter tolerance is evaluated per feature during engineering review; if the feature cannot be held reliably in titanium, we say so at review stage instead of quoting it and failing later.',
    },
  ],
  '/quality/': [
    {
      q: 'What is first article inspection?',
      a: 'The first part of a batch is measured against the drawing before the rest of the batch continues. It catches a wrong setup or an unachievable feature while the batch is still small.',
    },
    {
      q: 'What does the dimensional report contain?',
      a: 'The recorded dimensions of the measured features, against the tolerances on the drawing. Compare each reported dimension with your own drawing; a feature outside tolerance is a rework or credit case, not an argument.',
    },
    {
      q: 'Do you issue a material certificate?',
      a: 'Yes — a material certificate 3.1 (EN 10204) with every delivered batch, stating the grade and standard so it can be checked against what you specified.',
    },
    {
      q: 'Are form and position tolerances measured?',
      a: 'Where such tolerances appear on the drawing or the agreed inspection plan, coordinate measuring machine (CMM) inspection can be arranged and is issued as a separate document, rather than folded into the shop-floor dimensional report.',
    },
  ],
  '/how-it-works/': [
    {
      q: 'How long does the whole loop take?',
      a: `Our own steps take ${CAPABILITIES.responseTimes[0].time} to acknowledge, ${CAPABILITIES.responseTimes[1].time} for engineering review and ${CAPABILITIES.responseTimes[2].time} for the quotation. The manufacturing time at the partner is quoted separately per batch size, and the two are never merged into one promise.`,
    },
    {
      q: 'Can I get repeat orders from the same drawing?',
      a: 'Yes. The drawing record, the engineering review outcome and the inspection plan are archived, so a repeat order starts from a confirmed scope instead of a fresh review.',
    },
  ],
  '/industries/': [
    {
      q: 'Does the machining route change between industries?',
      a: `No. All of them run on ${CAPABILITIES.processes.join(' and ')} at ${CAPABILITIES.tolerance}, with a material certificate 3.1 (EN 10204) for the delivered batch. Parts outside the milling route are still reviewed, and we tell you which route each one takes before any quotation.`,
    },
    {
      q: 'Is the grade on this page a prescription?',
      a: 'No. It is a starting point per environment. The engineering review checks grade and geometry against your drawing and your stated medium before anything is quoted, and the grade named on your drawing prevails.',
    },
  ],
  '/materials/': [
    {
      q: 'Which grade should I choose?',
      a: 'Grade 2 for general corrosion resistance, Grade 5 for structural strength, Grade 7 where reducing acids are involved, Grade 9 for pressure and cold-formed applications. The decision depends on your medium and the load case, not on what is easiest to machine.',
    },
    {
      q: 'Are the mechanical properties on this page our promises?',
      a: 'No. They are the ASTM B348 room-temperature minimums for the standard. Our own commitment is limited to what the inspection report records on the delivered batch.',
    },
  ],
  '/rfq/': [
    {
      q: 'What do you need from me to quote?',
      a: 'A 2D PDF or 3D STEP drawing, the material and grade, the quantity, the tolerance and any finishing. If a detail is missing, we ask rather than assume.',
    },
    {
      q: 'How fast will I get an answer?',
      a: `Your drawing is acknowledged ${CAPABILITIES.responseTimes[0].time}. Engineering review typically takes ${CAPABILITIES.responseTimes[1].time}, and the quotation follows ${CAPABILITIES.responseTimes[2].time}.`,
    },
  ],
};
