/**
 * 影像资产清单（数据层）—— 全站影像位与内容模块的绑定源。
 *
 * 规则：
 * - 每张影像只登记一次：文件、比例、alt、图注、绑定模块全部在此文件。
 * - 页面通过 <MediaImage asset="<id>" /> 引用，不得自行书写 alt / caption，
 *   否则图注与清单会漂移。
 * - alt 描述画面内容；图注说明这张图代表什么。
 * - 影像来源不受限制：可用实拍、AI 生成或渲染图，按内容需要自由选型，
 *   页面不需要也不应标注来源。
 * - modules 字段是影像与内容模块的语义绑定：零件族、材料牌号、行业、
 *   流程环节。绑定后同一张图可以在多个模块复用而不必重复生成。
 */

export interface MediaModule {
  /** 绑定到的内容模块标识，与页面路由或数据 slug 对应。 */
  id: string;
  /** 模块类型：零件族 / 材料牌号 / 行业 / 流程环节 / 能力板块。 */
  kind: 'part' | 'material' | 'industry' | 'step' | 'capability';
  /** 该模块下这张图的用途说明（一句话）。 */
  use: string;
}

export interface MediaAsset {
  /** 稳定标识，页面引用用。 */
  id: string;
  /** 资源文件名，位于 public/img/。同名 .webp 由脚本产出并自动优先加载。 */
  file: string;
  /** 画幅比例。 */
  aspect: string;
  /** 画面主体（一句话，内部用）。 */
  subject: string;
  /** 英文 alt，描述画面内容本身。 */
  alt: string;
  /** 图注，说明这张图代表什么。 */
  caption: string;
  /** 与内容模块的语义绑定。 */
  modules: MediaModule[];
}

export const MEDIA_ASSETS: MediaAsset[] = [
  {
    id: 'machining-floor',
    file: 'machining-floor.jpg',
    aspect: '16:9',
    subject: '车间全景',
    alt: 'Machining hall with enclosed CNC machining centres, stock racks and work benches.',
    caption:
      'The machining floor of a partner workshop: enclosed machining centres, stock preparation and bench work in one hall.',
    modules: [
      { id: '3-axis', kind: 'capability', use: '三轴铣削能力的生产场景' },
      { id: '4-axis', kind: 'capability', use: '四轴分度能力的生产场景' },
    ],
  },
  {
    id: 'clamped-workpiece',
    file: 'clamped-workpiece.jpg',
    aspect: '4:3',
    subject: '装夹中的钛件',
    alt: 'A titanium flange blank clamped in a machine vice on a milling machine table.',
    caption:
      'A titanium blank clamped on the machine table: datum scheme and holding method are decided during engineering review, not at the machine.',
    modules: [
      { id: 'flanges-plates-interfaces', kind: 'part', use: '法兰与接口类零件的装夹场景' },
    ],
  },
  {
    id: 'cmm-inspection',
    file: 'cmm-inspection.jpg',
    aspect: '4:3',
    subject: '三坐标检测',
    alt: 'A coordinate measuring machine probe contacting a machined titanium block on a granite table.',
    caption:
      'Form and position tolerances are measured on a coordinate measuring machine and reported as a separate document.',
    modules: [
      { id: 'form-and-position', kind: 'capability', use: '三维形位公差检测场景' },
      { id: 'quality', kind: 'capability', use: '质量检验章节主图' },
    ],
  },
  {
    id: 'material-certificate',
    file: 'material-certificate.jpg',
    aspect: '4:3',
    subject: '材料证书与随货文件',
    alt: 'Stack of mill test documents beside a titanium round bar on a metal bench.',
    caption:
      'Material certificate 3.1 (EN 10204) travels with the batch, so the grade can be checked against what you specified.',
    modules: [
      { id: 'material-certificate', kind: 'capability', use: '材料追溯文件场景' },
    ],
  },
  {
    id: 'grade-samples',
    file: 'grade-samples.jpg',
    aspect: '4:3',
    subject: '四个牌号样块',
    alt: 'Four round titanium sample discs with different surface finishes arranged in a row.',
    caption:
      'Grade 2, Grade 5, Grade 7 and Grade 9 side by side: surface condition and machining character differ, and the grade decides the route.',
    modules: [
      { id: 'grade-2', kind: 'material', use: 'Grade 2 选型对照' },
      { id: 'grade-5-ti-6al-4v', kind: 'material', use: 'Grade 5 选型对照' },
      { id: 'grade-7', kind: 'material', use: 'Grade 7 选型对照' },
      { id: 'grade-9', kind: 'material', use: 'Grade 9 选型对照' },
    ],
  },
  {
    id: 'surface-finish',
    file: 'surface-finish.jpg',
    aspect: '4:3',
    subject: '表面处理后的成品',
    alt: 'Three finished titanium components after passivation: bead-blasted, polished and mill finish.',
    caption:
      'As machined, passivated or bead blasted: the finishing route is a separate line on the quotation and a separate record in the file.',
    modules: [
      { id: 'finishing', kind: 'capability', use: '表面处理工序场景' },
    ],
  },
  {
    id: 'packing-and-shipping',
    file: 'packing-and-shipping.jpg',
    aspect: '4:3',
    subject: '包装与装箱',
    alt: 'Titanium machined parts nested in foam inside an open wooden shipping crate on a pallet.',
    caption:
      'Parts nested, marked and packed for export: the delivery record and the inspection documents travel with the same batch.',
    modules: [
      { id: 'export-delivery', kind: 'step', use: '出口交付环节场景' },
    ],
  },
  {
    id: 'brake-tab-hero',
    file: 'brake-tab-hero.jpg',
    aspect: '4:3',
    subject: '英雄单品 —— 钛合金刹车片',
    alt: 'A machined titanium bicycle brake tab with a circular boss, two countersunk bolt holes and chamfered edges on a dark workbench.',
    caption:
      'The titanium Post Mount 160 brake tab: a flat plate with a machined boss and bolt pattern, produced to your drawing rather than pulled from a catalogue.',
    modules: [
      { id: 'brake-frame-parts', kind: 'part', use: '英雄单品与聚焦零件族的主图' },
      { id: 'titanium-post-mount-160-brake-tab', kind: 'part', use: '英雄单品产品页主图' },
    ],
  },
  {
    id: 'industry-bicycle-frame-building',
    file: 'industry-bicycle-frame-building.jpg',
    aspect: '4:3',
    subject: '自行车架接口件场景',
    alt: 'Machined titanium brake tabs and caliper adapters laid on a frame builder workbench.',
    caption:
      'Frame interface hardware: the hole pattern, the caliper face and the plate thickness decide whether the caliper sits square.',
    modules: [{ id: 'bicycle-frame-building', kind: 'industry', use: '自行车架建造行业主图' }],
  },
  {
    id: 'industry-chemical-processing',
    file: 'industry-chemical-processing.jpg',
    aspect: '4:3',
    subject: '化工流程湿件场景',
    alt: 'Machined titanium flange and manifold block with sealing faces on a stainless steel bench.',
    caption:
      'Wetted hardware: sealing-face flatness and port-bore position are the features that decide whether the joint holds.',
    modules: [{ id: 'chemical-processing', kind: 'industry', use: '化工流程行业主图' }],
  },
  {
    id: 'industry-electroplating',
    file: 'industry-electroplating.jpg',
    aspect: '4:3',
    subject: '电镀挂具场景',
    alt: 'Titanium plating racks and carrier hooks hanging above an industrial plating tank.',
    caption:
      'Plating hardware lives in the bath: edge condition and surface finish decide whether the rack contaminates the work.',
    modules: [{ id: 'electroplating', kind: 'industry', use: '电镀设备行业主图' }],
  },
  {
    id: 'industry-industrial-automation',
    file: 'industry-industrial-automation.jpg',
    aspect: '4:3',
    subject: '工业自动化末端场景',
    alt: 'Machined titanium robot mounting base and gripper finger at the end of an industrial robot arm.',
    caption:
      'Automation hardware is judged on position, moving mass and coolant exposure — the same three checks on every drawing.',
    modules: [{ id: 'industrial-automation', kind: 'industry', use: '工业自动化行业主图' }],
  },
  {
    id: 'parts-family-assortment',
    file: 'parts-family-assortment.jpg',
    aspect: '4:3',
    subject: '多零件族并列成品',
    alt:
      'Five different machined titanium components on a bench: a flanged round plate with a bolt circle, a chamfered bracket, a ported manifold block, a mounting plate with countersunk holes and a machined boss.',
    caption:
      'Mounting and structural parts, blocks and housings, flanges and plates: each family is a different drawing, and each one is machined to yours.',
    modules: [
      { id: 'mounting-structural-components', kind: 'part', use: '安装与结构件族主图' },
      { id: 'blocks-housings-manifolds', kind: 'part', use: '块体与壳体族主图' },
      { id: 'flanges-plates-interfaces', kind: 'part', use: '法兰与接口族主图' },
    ],
  },
  {
    id: 'parts-hub-hero',
    file: 'parts-hub-hero.jpg',
    aspect: '16:9',
    subject: '六大零件族成品并列',
    alt: 'Six different machined titanium components on a dark steel bench: a flanged disc with a bolt circle, a bracket with two hole groups, a ported manifold block, a thin brake tab, a robot mounting base and a stepped locating block.',
    caption:
      'Six families on one bench: a flange, a bracket, a manifold block, a brake tab, a robot base and a locating block — each one a separate drawing.',
    modules: [
      { id: 'parts-hub', kind: 'part', use: '零件族枢纽页主视觉' },
    ],
  },
  {
    id: 'parts-hub-inspection',
    file: 'parts-hub-inspection.jpg',
    aspect: '4:3',
    subject: '钛件在平板上检测',
    alt: 'A machined titanium manifold block resting on a surface plate with a dial indicator touching a port boss, bores and sealing faces visible.',
    caption:
      'A ported block on the surface plate: bore position, sealing-face flatness and thread condition are what the report covers.',
    modules: [
      { id: 'parts-hub', kind: 'part', use: '零件族枢纽页检验场景' },
    ],
  },
  {
    id: 'parts-hub-drawing',
    file: 'parts-hub-drawing.jpg',
    aspect: '4:3',
    subject: '图纸评审工位',
    alt: 'A mechanical drawing of a titanium bracket on a workbench beside a machined titanium part, a caliper and a pen.',
    caption:
      'The drawing is the starting point: hole pattern, mating face and tolerance callouts are read off the sheet before anything is cut.',
    modules: [
      { id: 'parts-hub', kind: 'part', use: '零件族枢纽页图纸评审场景' },
    ],
  },
  {
    id: 'cap-hero-mill-floor',
    file: 'cap-hero-mill-floor.jpg',
    aspect: '16:9',
    subject: '钛合金加工车间主视觉',
    alt: 'A precision titanium machining workshop with enclosed CNC machining centres and an inspection bench in the foreground.',
    caption:
      'The 3/4-axis milling route: setup, datum and tool reach are settled before the first cut, and the same drawing governs every stage.',
    modules: [
      { id: 'capabilities-hero', kind: 'capability', use: '能力页 Hero 主视觉' },
      { id: '3-axis', kind: 'capability', use: '三轴铣削能力的生产场景' },
      { id: '4-axis', kind: 'capability', use: '四轴分度能力的生产场景' },
    ],
  },
  {
    id: 'cap-welding-tig',
    file: 'cap-welding-tig.jpg',
    aspect: '4:3',
    subject: '钛合金 TIG 焊接工位',
    alt: 'A small titanium bracket clamped on a welding fixture beside an inverter TIG welding unit in a metal workshop.',
    caption:
      'Welding is an optional step confirmed in writing per order, quoted together with the machining route.',
    modules: [
      { id: 'welding', kind: 'capability', use: '焊接边界章节场景' },
    ],
  },
  {
    id: 'cap-inspection-bench',
    file: 'cap-inspection-bench.jpg',
    aspect: '4:3',
    subject: '站内尺寸检测工位',
    alt: 'A machined titanium bracket on a granite surface plate under an optical measuring head, with gauge blocks beside it.',
    caption:
      'Two-dimensional dimensions, contours, thread condition and hardness are checked within the machining route.',
    modules: [
      { id: 'inspection-boundary', kind: 'capability', use: '检测边界章节场景' },
    ],
  },
  {
    id: 'cap-supply-quote',
    file: 'cap-supply-quote.jpg',
    aspect: '4:3',
    subject: '双源报价比对工位',
    alt: 'Two separate stacks of titanium sample parts on two steel trays with blank routing cards and a caliper between them.',
    caption:
      'The same drawing revision is quoted independently by two manufacturing partners, and the two quotes are compared before one offer is written.',
    modules: [
      { id: 'supply-organisation', kind: 'capability', use: '供应链组织章节场景' },
    ],
  },
  {
    id: 'cap-schedule-board',
    file: 'cap-schedule-board.jpg',
    aspect: '16:9',
    subject: '生产排产板',
    alt: 'A workshop scheduling board with rows of blank job traveller cards clipped to a metal rail and a ruled production plan sheet.',
    caption:
      'Our response clock and the partner\u2019s production clock are separate: we quote a specific date, and the batch is scheduled against real capacity.',
    modules: [
      { id: 'lead-time', kind: 'capability', use: '交期双时钟章节场景' },
    ],
  },
  {
    id: 'dual-source-review',
    file: 'dual-source-review.jpg',
    aspect: '4:3',
    subject: '双源报价评审',
    alt: 'Two anonymised printed quotation sheets side by side on a desk with a pen and laptop.',
    caption:
      'Every enquiry is quoted independently by two qualified suppliers in our network, then compared on process plan, inspection capability and lead time before one offer reaches you.',
    modules: [
      { id: 'dual-source-quotation', kind: 'step', use: '双源报价环节场景' },
      { id: 'quotation', kind: 'step', use: '报价评审场景' },
    ],
  },
  {
    id: 'mat-hero-grade-stock',
    file: 'mat-hero-grade-stock.jpg',
    aspect: '16:9',
    subject: '四个牌号的钛材毛坯',
    alt: 'Four groups of titanium bar and plate stock with different surface finishes on a steel inspection bench.',
    caption:
      'Grade 2, 5, 7 and 9 stock prepared on the bench: the grade is decided against the service environment before the bar is cut.',
    modules: [
      { id: 'materials-hub-hero', kind: 'material', use: '材料页 Hero 主视觉' },
      { id: 'grade-2', kind: 'material', use: 'Grade 2 选型对照' },
    ],
  },
  {
    id: 'mat-focus-corrosion-part',
    file: 'mat-focus-corrosion-part.jpg',
    aspect: '4:3',
    subject: '腐蚀工况下的钛制阀块',
    alt: 'A machined titanium valve block with sealing faces and threaded ports beside a chemical process pipe.',
    caption:
      'Where reducing acids attack standard Grade 5, Grade 7 is the crevice-corrosion upgrade — the part stays on the same strength class.',
    modules: [
      { id: 'grade-7', kind: 'material', use: '材料页聚焦牌号 Grade 7' },
    ],
  },
  {
    id: 'mat-cta-drawing-review',
    file: 'mat-cta-drawing-review.jpg',
    aspect: '4:3',
    subject: '图纸评审工位',
    alt: 'An engineering bench with a drawing sheet, a machined titanium bracket, a caliper and a vernier gauge.',
    caption:
      'Send the drawing: the grade is confirmed against the service environment during engineering review, before the quotation.',
    modules: [
      { id: 'materials-hub-cta', kind: 'material', use: '材料页 CTA 视觉锚点' },
    ],
  },
  {
    id: 'svc-hero-mill-floor',
    file: 'svc-hero-mill-floor.jpg',
    aspect: '16:9',
    subject: '3/4 轴加工中心作业车间',
    alt: 'Two CNC vertical machining centres running in a metal parts workshop, one cutting a titanium workpiece held in a vice.',
    caption:
      'The 3/4-axis milling route runs on enclosed machining centres: setup, datum and tool reach are settled before the first cut.',
    modules: [
      { id: 'services-hero', kind: 'service', use: '服务页 Hero 主视觉' },
      { id: '3-axis', kind: 'capability', use: '三轴铣削能力的生产场景' },
      { id: '4-axis', kind: 'capability', use: '四轴分度能力的生产场景' },
    ],
  },
  {
    id: 'svc-inspection-report',
    file: 'svc-inspection-report.jpg',
    aspect: '4:3',
    subject: '检测报告与校准件',
    alt: 'An open coordinate measuring machine report folder on a steel bench with a blank measurement table, a calibration sphere and a titanium test coupon.',
    caption:
      'The inspection plan is agreed before quotation, so the reports you receive are known before the order is placed.',
    modules: [
      { id: 'services-inspection', kind: 'service', use: '服务页检验追溯块' },
    ],
  },
  {
    id: 'svc-dual-source-review',
    file: 'svc-dual-source-review.jpg',
    aspect: '4:3',
    subject: '双路线工艺评审',
    alt: 'An engineering desk comparing two production routes: two trays of titanium sample parts with blank process sheets and a caliper between them.',
    caption:
      'The same drawing is quoted by two partners, then compared on process plan, material source, inspection capability and lead time before one offer reaches you.',
    modules: [
      { id: 'services-dual-source', kind: 'service', use: '服务页双源报价主块' },
    ],
  },
  {
    id: 'svc-drawing-review-desk',
    file: 'svc-drawing-review-desk.jpg',
    aspect: '4:3',
    subject: '图纸评审工位',
    alt: 'An engineering review desk with an unfolded mechanical drawing, a machinist caliper and a machined titanium sample part.',
    caption:
      'Every enquiry starts at the drawing: the caliper, the sample part and the drawing are read together before a route is quoted.',
    modules: [
      { id: 'services-focus', kind: 'service', use: '服务页聚焦族图文块' },
    ],
  },
  {
    id: 'svc-dfm-feature-check',
    file: 'svc-dfm-feature-check.jpg',
    aspect: '4:3',
    subject: '钛件铣削特写',
    alt: 'An end mill cutting a titanium component with a curled chip lifting off the cutter.',
    caption:
      'Tool reach and feature access are checked against the drawing before cutting, so the cut surface stays predictable.',
    modules: [
      { id: 'services-machining', kind: 'service', use: '服务页 3/4 轴铣削模块' },
    ],
  },
  {
    id: 'svc-batch-tray-run',
    file: 'svc-batch-tray-run.jpg',
    aspect: '4:3',
    subject: '小批量在制品排布',
    alt: 'A production bench with a small batch of identical machined titanium brackets arranged in a steel tray.',
    caption:
      'Batch size changes the setup and the schedule; it does not change the inspection footing or the document set.',
    modules: [
      { id: 'services-batch', kind: 'service', use: '服务页批量与交期模块' },
    ],
  },
  {
    id: 'svc-finishing-blast-cabinet',
    file: 'svc-finishing-blast-cabinet.jpg',
    aspect: '4:3',
    subject: '表面处理工位',
    alt: 'Titanium components hanging on a rack inside an open bead blasting cabinet with one polished part beside it.',
    caption:
      'Finishing runs as its own step with its own record, and is quoted as a separate line on the order.',
    modules: [
      { id: 'services-finishing', kind: 'service', use: '服务页表面处理模块' },
    ],
  },
  {
    id: 'svc-inspection-gauge',
    file: 'svc-inspection-gauge.jpg',
    aspect: '4:3',
    subject: '尺寸检测工位',
    alt: 'A machinist using an outside micrometer to measure a titanium part, with gauge blocks and a document folder beside it.',
    caption:
      'The inspection plan is agreed before quotation, so the reports you receive are known before the order is placed.',
    modules: [
      { id: 'services-inspection', kind: 'service', use: '服务页检验与追溯模块' },
    ],
  },
  {
    id: 'svc-export-crate-seal',
    file: 'svc-export-crate-seal.jpg',
    aspect: '4:3',
    subject: '出口木箱封箱',
    alt: 'A wooden shipping crate on a pallet being sealed for export, with a blank packing list on top.',
    caption:
      'Parts leave Baoji with export documents and an archived drawing record, so a repeat order starts from a known specification.',
    modules: [
      { id: 'services-delivery', kind: 'service', use: '服务页出口交付模块' },
    ],
  },
  {
    id: 'svc-schedule-board',
    file: 'svc-schedule-board.jpg',
    aspect: '16:9',
    subject: '车间排产板',
    alt: 'A workshop production schedule board with rows of blank job traveller cards clipped to a metal rail.',
    caption:
      'Scheduling runs on the manufacturing partner side; the response times quoted to you are our own commitments.',
    modules: [
      { id: 'services-response', kind: 'service', use: '服务页响应时间流程段' },
    ],
  },
];

/** 按 id 取影像资产；未登记直接抛错，避免页面引用不存在的图。 */
export function getMediaAsset(id: string): MediaAsset {
  const asset = MEDIA_ASSETS.find((item) => item.id === id);
  if (!asset) throw new Error(`未登记的影像资产：${id}`);
  return asset;
}

/** 供脚本核对：id → 文件名。 */
export const MEDIA_FILE_MAP: Record<string, string> = Object.fromEntries(
  MEDIA_ASSETS.map((asset) => [asset.id, asset.file]),
);
