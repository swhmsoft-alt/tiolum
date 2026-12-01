/**
 * about-hub.ts — /about/ 页装配数据层
 *
 * 职责：把 about 页的版面决策从页面里搬到数据层，页面只负责装配。
 * 所有事实仍取自 src/lib/entities.ts（ABOUT_COPY / ENTITY_FACTS / ENTITY_ROLE /
 * EVIDENCE_CHAIN）与 src/lib/capabilities.ts，本文件不新增未经验证的事实，
 * 只做「拆解 + 归位」：
 * - 原 ABOUT_COPY.body 的 7 段长文已拆成本文件的结构化单元（钛材行为对照 /
 *   评审四阶段 / 两条入口路线 / 文件随货 / 保密），不再以整段散文渲染。
 *   原文句的事实已全部迁移到下列常量中，entities.ts 不再保留散文副本。
 *
 * 写作纪律沿用 entities.ts：不写形容词、不做自我评价、不出现自证式表述；
 * 数字一律引用 CAPABILITIES / BRAND，不在本文件硬编码。
 */
import { BRAND } from './brand';
import { CAPABILITIES } from './capabilities';
import { ABOUT_COPY, ENTITY_FACTS, ENTITY_ROLE, EVIDENCE_CHAIN } from './entities';

/** Hero 指标带 —— 4 格，全部由 CAPABILITIES / BRAND 派生。 */
export const ABOUT_METRICS = [
  {
    label: 'Scope',
    value: CAPABILITIES.processes.join(' and '),
    hint: 'Production sits with manufacturing partners in Baoji.',
  },
  {
    label: 'Materials',
    value: CAPABILITIES.materials.join(' · '),
    hint: 'Grade selected against your service environment during review.',
  },
  {
    label: 'Response',
    value: CAPABILITIES.responseTimes[0].time,
    hint: `Engineering review ${CAPABILITIES.responseTimes[1].time}.`,
  },
  {
    label: 'Review',
    value: 'Written outcome before quotation',
    hint: 'What we accepted, what we queried, and how each open point is handled.',
  },
] as const;

/**
 * 结论前置 —— 取自原 ABOUT_COPY.body 首句的工程判断，
 * 放在 H1 之后、正文之前。
 */
export const ABOUT_TAKEAWAY =
  'A titanium part is rarely decided by the machine. It is decided by how the process steps were arranged before anyone cut metal.';

/**
 * 钛材行为对照 —— 把 body 第二段（钛的热学 / 力学行为）拆成
 * 「材料行为 → 工艺后果」两组两两对照，取代整段散文。
 */
export const ABOUT_TITANIUM_BEHAVIOUR = [
  {
    behaviour: 'Low thermal conductivity',
    consequence:
      'Heat concentrates near the cutting zone, raising the thermal load on the cutting edge. Carbide tooling is generally preferred, and tool geometry and cutting conditions are selected for the material and the feature.',
  },
  {
    behaviour: 'Low elastic modulus',
    consequence:
      'A workpiece without adequate rigidity can change shape under clamping. Datum positions and the holding method are part of the process plan, not a bench decision at the machine.',
  },
  {
    behaviour: 'Stock allowance and datums',
    consequence:
      'How much stock to leave and where to establish the datums are decided before machining begins — both change what the finished feature can hold.',
  },
  {
    behaviour: 'Roughing and finishing order',
    consequence:
      'Sequencing roughing and finishing manages distortion before it appears, rather than correcting it after the finishing pass.',
  },
] as const;

/**
 * 评审四阶段 —— 把 body 第三段（初步可行性评估 → 正式工程评审 → 书面结论）
 * 拆成阶段流，取代一整段 190 词散文。
 */
export const ABOUT_REVIEW_STAGES = [
  {
    step: 'Preliminary feasibility assessment',
    when: 'Every enquiry, against your drawing and production requirements',
    points: [
      'Whether the geometry fits 3-axis and 4-axis milling',
      'Whether the specified grade is available',
      'Which features need clarification before detailed work begins',
    ],
  },
  {
    step: 'Formal engineering review',
    when: 'Follows for every part that is workable',
    points: [
      'Which dimensions need the process order changed to keep their stock',
      'Which features fall where the part is too thin to hold stiffness and need a different tool path',
      'How the route is sequenced so distortion is managed before finishing rather than after',
    ],
  },
  {
    step: 'Written outcome',
    when: 'Issued with the engineering review note',
    points: [
      'What we accepted and what we queried',
      'How each open point is handled',
      'Which features may require clarification or adjustment before production',
      'The route for any part that sits outside the milling envelope',
    ],
  },
  {
    step: 'Agreed scope',
    when: 'Settled at enquiry stage, before any commercial discussion',
    points: [
      'The scope of the review itself',
      'Any engineering work chargeable beyond that scope',
    ],
  },
] as const;

/**
 * 两条入口路线 —— 把 body 第四段（标准件 / 图纸件）拆成对照结构，
 * 取代一段混排牌号、批量与交期的散文。
 */
export const ABOUT_ROUTES = [
  {
    label: 'Route A',
    title: 'Standard parts',
    detail:
      'Machined to the dimensions or the part number you name, in the grades listed below. The dimensions are yours; the grade and the machining character are ours to settle.',
    points: [
      'Grade selected against the service environment, not by default',
      'Stock form and finishing route settled during engineering review',
      'Same review and same inspection standard as a drawing part',
    ],
  },
  {
    label: 'Route B',
    title: 'Drawing-based parts',
    detail:
      'Machined to the geometry and the tolerances you supply. The drawing is the specification: the review reads it feature by feature and the inspection report is issued against the revision that was quoted.',
    points: [
      'Feature-by-feature manufacturability review before quotation',
      'Dimensional report against the quoted drawing revision',
      'Material certificate matched to the grade supplied',
    ],
  },
] as const;

/** 两条路线共用的收口事实 —— 由 CAPABILITIES 派生。 */
export const ABOUT_ROUTE_FACTS = [
  { label: 'Grades machined', value: CAPABILITIES.materials.join(' · ') },
  { label: 'Batch', value: 'Prototype, small batch and production batch quantities' },
  {
    label: 'Quantity',
    value: 'Confirmed per enquiry against your drawing and the capacity available for that order',
  },
  {
    label: 'Service environments',
    value:
      'Corrosion-resistant parts for chemical and electroplating lines, structural components for automation cells, brake interfaces for custom frame builders, replacement parts reproduced from an old drawing in a plant',
  },
] as const;

/**
 * 实体识别条目 —— 直接取 entities.ts，不改写事实。
 */
export const ABOUT_FACTS = ENTITY_FACTS;

/** 我们负责什么 —— 直接取 entities.ts。 */
export const ABOUT_CONTROLS = ENTITY_ROLE.controls;

/** 承诺边界 —— 直接取 entities.ts（此前 about 页从未渲染这三）。 */
export const ABOUT_COMMITMENTS = ENTITY_ROLE.boundaries;

/**
 * 证据链 —— 主体与承诺类证据（entities.ts 中 scope='entity' 的行）。
 *
 * 检验类证据（尺寸报告 / 材料证书 / CMM）唯一归属 /quality/，
 * 本页不重复渲染，只用下方指针条给出指引。
 */
export const ABOUT_EVIDENCE = EVIDENCE_CHAIN.filter((row) => row.scope === 'entity');

/**
 * 指向型窄条 —— 把检验类证据的出口交给 /quality/，
 * 同时保留本页的证据链三要素（证据文件 / 交付时机 / 核验方式）。
 */
export const ABOUT_EVIDENCE_POINTER = {
  label: 'Where the inspection evidence sits',
  body:
    'Dimensions, material grade and three-dimensional form-and-position tolerances are proved by inspection documents: the dimensional inspection report and the first article inspection (FAI) are shipped with the order, and the material certificate 3.1 (EN 10204) is issued with the batch. The complete document list and the inspection method are on the quality page.',
  href: '/quality/',
  hrefLabel: 'Quality & inspection',
} as const;

/** 页首导语 —— 取 ABOUT_COPY.intro 的身份定位句，供 Hero 使用。 */
export const ABOUT_LEAD = ABOUT_COPY.intro;

/** 标题层级用词。 */
export const ABOUT_HEADINGS = {
  facts: 'What Identifies Us',
  factsIntro:
    'Six fields a buyer checks against our operating scope. Each one is drawn from the scope we actually run, not from a positioning line.',
  behaviour: 'Why Titanium Decides The Process',
  review: 'How A Drawing Is Reviewed Before We Quote',
  reviewIntro:
    'Every enquiry passes through the same sequence. The output is a written note that names what was accepted, what was queried and how each open point is handled.',
  controls: 'What We Run',
  controlsIntro: 'The four responsibilities that stay with Titolum on every order.',
  routes: 'Two Ways In',
  routesIntro:
    'Standard parts and drawing-based parts enter the same engineering review and the same inspection standard. What differs is where the specification comes from.',
  commitments: 'What We Commit To',
  commitmentsIntro: 'Three limits on what we publish and what we take on.',
} as const;

export { BRAND };
