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
  /** 模块类型：零件族 / 材料牌号 / 行业 / 流程环节 / 能力板块 / 案例 / 关于页。 */
  kind: 'part' | 'material' | 'industry' | 'step' | 'capability' | 'case' | 'about';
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
    id: 'wf-hero-loop',
    file: 'wf-hero-loop.jpg',
    aspect: '16:9',
    subject: '订单闭环主视觉',
    alt: 'A titanium machined bracket on a workbench between an engineering drawing sheet and a shipping document folder, with a caliper and a pen.',
    caption:
      'The loop closes on the record: the drawing, the material certificate and the inspection report become the input of the next order.',
    modules: [
      { id: 'workflow-hero', kind: 'capability', use: '流程页 Hero 主视觉' },
    ],
  },
  {
    id: 'wf-confidentiality',
    file: 'wf-confidentiality.jpg',
    aspect: '4:3',
    subject: '图纸保密工位',
    alt: 'A locked document folder with a drawing sheet inside on a metal desk, next to a sealed envelope and an ID badge.',
    caption:
      'The drawing is reviewed internally first; no partner sees the file before a mutual NDA is in place.',
    modules: [
      { id: 'workflow-confidentiality', kind: 'capability', use: '流程页保密段影像' },
    ],
  },
  {
    id: 'wf-repeat-order',
    file: 'wf-repeat-order.jpg',
    aspect: '4:3',
    subject: '复购归档检索',
    alt: 'An archive shelf of labelled metal document boxes on a workshop wall, with one open box holding a drawing folder and a material certificate.',
    caption:
      'The drawing revision, the material certificate and the inspection plan are archived, so a repeat order starts from a known-good specification.',
    modules: [
      { id: 'workflow-repeat', kind: 'capability', use: '流程页复购段影像' },
    ],
  },
  {
    id: 'wf-cta-drawing',
    file: 'wf-cta-drawing.jpg',
    aspect: '4:3',
    subject: '图纸提交工位',
    alt: 'An engineering bench with a tablet showing a blank drawing upload screen, a rolled drawing sheet, a machined titanium part and a caliper.',
    caption:
      'Send the drawing: feasibility and scope are confirmed before any quotation is issued.',
    modules: [
      { id: 'workflow-cta', kind: 'capability', use: '流程页 CTA 视觉锚点' },
    ],
  },
  {
    id: 'cs-hero-examples',
    file: 'cs-hero-examples.jpg',
    aspect: '16:9',
    subject: '六个匿名案例代表零件',
    alt: 'Six different machined titanium components laid out in two rows on steel trays on a workshop bench: a flange, an L-bracket, a housing, a stepped shaft, a sleeve and a cover plate.',
    caption:
      'Six anonymised examples, one per machined part family: a flange, a bracket, a housing, a shaft, a replacement part and an OEM component.',
    modules: [
      { id: 'case-studies-hero', kind: 'capability', use: '案例页 Hero 主视觉' },
    ],
  },
  {
    id: 'cs-cta-drawing',
    file: 'cs-cta-drawing.jpg',
    aspect: '4:3',
    subject: '案例对照工位',
    alt: 'An open document folder of blank printed sheets beside a machined titanium flange with a bolt circle, a vernier caliper and a pen.',
    caption:
      'Send a drawing similar to one of these: we confirm the family it belongs to, the features that drive tolerance, and the documents that ship with the order.',
    modules: [
      { id: 'case-studies-cta', kind: 'capability', use: '案例页 CTA 视觉锚点' },
    ],
  },
  {
    id: 'ind-hero-environments',
    file: 'ind-hero-environments.jpg',
    aspect: '16:9',
    subject: '四类服役环境代表零件',
    alt: 'Four different machined titanium components on separate steel trays on a workshop bench: a brake tab, a flanged ring, a milled shaft and a block housing.',
    caption:
      'The same machining route serves all four environments. What differs is the failure each part has to prevent — and that is what sets the grade, the geometry and the inspection plan.',
    modules: [
      { id: 'industries-hero', kind: 'industry', use: '行业页 Hero 主视觉' },
    ],
  },
  {
    id: 'ind-cta-selection',
    file: 'ind-cta-selection.jpg',
    aspect: '4:3',
    subject: '选型评审工位',
    alt: 'Four titanium sample discs of different sizes beside a blank selection sheet with ruled lines and a steel caliper on a workbench.',
    caption:
      'Send the drawing together with the medium and the failure you are preventing: grade and geometry are confirmed against both before the quotation.',
    modules: [
      { id: 'industries-cta', kind: 'industry', use: '行业页 CTA 视觉锚点' },
    ],
  },
  {
    id: 'cs-detail-flange',
    file: 'cs-detail-flange.jpg',
    aspect: '4:3',
    subject: '化工法兰案例零件',
    alt: 'A machined titanium raised-face flange with a bolt circle, a concentric stepped bore and a bright sealing land on a dark bench.',
    caption:
      'Sealing-face flanges and stepped fittings: the bolt-circle position and the face flatness decide whether the wetted joint holds.',
    modules: [{ id: 'case-flanges', kind: 'case', use: '化工法兰案例主图' }],
  },
  {
    id: 'cs-detail-bracket',
    file: 'cs-detail-bracket.jpg',
    aspect: '4:3',
    subject: '电镀支架案例零件',
    alt: 'A machined titanium L-shaped support bracket with a relieved inside corner, a slotted adjustment row and a countersunk hole.',
    caption:
      'Rack and carrier support brackets: hole-pattern position and mounting-face flatness are measured against the drawing datums.',
    modules: [{ id: 'case-brackets', kind: 'case', use: '电镀支架案例主图' }],
  },
  {
    id: 'cs-detail-housing',
    file: 'cs-detail-housing.jpg',
    aspect: '4:3',
    subject: '化工壳体案例零件',
    alt: 'A machined titanium open-face sensor housing with a milled rectangular cavity and port bosses, beside its flat cover plate.',
    caption:
      'An open-face housing and its cover: the machined cavity, the port bosses and the sealing lands are the features that matter.',
    modules: [{ id: 'case-housings', kind: 'case', use: '化工壳体案例主图' }],
  },
  {
    id: 'cs-detail-shaft',
    file: 'cs-detail-shaft.jpg',
    aspect: '4:3',
    subject: '电镀轴类案例零件',
    alt: 'A machined titanium stepped shaft with turned journals lying beside a separate wear sleeve bush.',
    caption:
      'Stepped shafts and wear sleeve bushes: diameter, roundness and runout are reported at the callout stations.',
    modules: [{ id: 'case-shafts', kind: 'case', use: '电镀轴类案例主图' }],
  },
  {
    id: 'cs-detail-sample',
    file: 'cs-detail-sample.jpg',
    aspect: '4:3',
    subject: '备件复刻案例零件',
    alt: 'A worn titanium component with a scuffed face lying next to a newly machined replacement part of the same shape.',
    caption:
      'An obsolete wetted component reproduced from a physical sample, with the reconstructed features and the deviations listed against the worn original.',
    modules: [{ id: 'case-replacement', kind: 'case', use: '备件复刻案例主图' }],
  },
  {
    id: 'cs-detail-oem',
    file: 'cs-detail-oem.jpg',
    aspect: '4:3',
    subject: 'OEM 组件案例零件',
    alt: 'A machined titanium interface set of two matching plates with a shared bolt pattern next to a blank revision sheet.',
    caption:
      'A revision-controlled OEM component and a two-part interface set, supplied against the released drawing revision the report is linked to.',
    modules: [{ id: 'case-oem', kind: 'case', use: 'OEM 组件案例主图' }],
  },
  {
    id: 'prod-mounting-brackets',
    file: 'prod-mounting-brackets.jpg',
    aspect: '4:3',
    subject: '安装支架',
    alt: 'A machined titanium L-shaped mounting bracket with a relieved inside corner, a row of adjustment slots and two countersunk bolt holes.',
    caption:
      'L-shaped mounting brackets: the slot positions and the flatness of the machined mounting face decide whether the part can be assembled without shimming.',
    modules: [{ id: 'titanium-mounting-brackets', kind: 'part', use: '安装支架产品页主图' }],
  },
  {
    id: 'prod-adapter-plates',
    file: 'prod-adapter-plates.jpg',
    aspect: '4:3',
    subject: '转接板',
    alt: 'A flat machined titanium adapter plate with two separate hole patterns at different spacings and a relieved edge.',
    caption:
      'Adapter plates carry two hole groups at different spacings. Both groups are measured against the drawing datums, not against each other.',
    modules: [{ id: 'titanium-adapter-plates', kind: 'part', use: '转接板产品页主图' }],
  },
  {
    id: 'prod-sensor-housings',
    file: 'prod-sensor-housings.jpg',
    aspect: '4:3',
    subject: '传感器壳体',
    alt: 'A machined titanium sensor housing with a threaded port boss and a machined spigot face, standing beside its flat cover plate.',
    caption:
      'Sensor housings are judged on the spigot face and the port thread: those two features are what the instrument actually seals against.',
    modules: [{ id: 'titanium-sensor-housings', kind: 'part', use: '传感器壳体产品页主图' }],
  },
  {
    id: 'prod-manifold-blocks',
    file: 'prod-manifold-blocks.jpg',
    aspect: '4:3',
    subject: '歧管块',
    alt: 'A machined titanium manifold block with cross-drilled intersecting ports on two faces and a milled mounting slot.',
    caption:
      'Manifold blocks: cross-drilled intersecting ports mean the drilling sequence and the chip clearance are decided before the first cut.',
    modules: [{ id: 'titanium-manifold-blocks', kind: 'part', use: '歧管块产品页主图' }],
  },
  {
    id: 'prod-interface-plates',
    file: 'prod-interface-plates.jpg',
    aspect: '4:3',
    subject: '接口板',
    alt: 'A flat machined titanium interface plate with countersunk holes on a stepped grid and a ground sealing edge.',
    caption:
      'Interface plates: the countersunk hole position and the ground sealing edge are what make the joint repeatable.',
    modules: [{ id: 'titanium-interface-plates', kind: 'part', use: '接口板产品页主图' }],
  },
  {
    id: 'prod-fixture-locating-blocks',
    file: 'prod-fixture-locating-blocks.jpg',
    aspect: '4:3',
    subject: '夹具定位块',
    alt: 'A stepped machined titanium fixture locating block with a central bore and a relieved shoulder.',
    caption:
      'Locating blocks repeat work: the bore and the relieved shoulder are the two features that decide whether a fixture can be swapped without re-setting.',
    modules: [{ id: 'titanium-fixture-locating-blocks', kind: 'part', use: '夹具定位块产品页主图' }],
  },
  {
    id: 'prod-connector-housings',
    file: 'prod-connector-housings.jpg',
    aspect: '4:3',
    subject: '连接器壳体',
    alt: 'A machined titanium connector housing with a milled rectangular cavity, locking features and a mounting flange.',
    caption:
      'Connector housings: the cavity dimensions and the locking features are machined, not moulded, so they are quoted from the drawing.',
    modules: [{ id: 'titanium-connector-housings', kind: 'part', use: '连接器壳体产品页主图' }],
  },
  {
    id: 'prod-blind-flanges',
    file: 'prod-blind-flanges.jpg',
    aspect: '4:3',
    subject: '盲板法兰',
    alt: 'A solid machined titanium blind flange disc with a raised sealing face and a bolt circle.',
    caption:
      'Blind flanges: the raised sealing face is the surface that carries the load and the seal, and it is machined as one piece.',
    modules: [{ id: 'titanium-blind-flanges', kind: 'part', use: '盲板法兰产品页主图' }],
  },
  {
    id: 'prod-mounting-flanges',
    file: 'prod-mounting-flanges.jpg',
    aspect: '4:3',
    subject: '安装法兰',
    alt: 'A machined titanium mounting flange with a counterbored bolt circle and a chamfered outer rim.',
    caption:
      'Mounting flanges: counterbore depth and bolt-circle position are the two callouts that come back on every inspection report.',
    modules: [{ id: 'titanium-mounting-flanges', kind: 'part', use: '安装法兰产品页主图' }],
  },
  {
    id: 'prod-adapter-flanges',
    file: 'prod-adapter-flanges.jpg',
    aspect: '4:3',
    subject: '转接法兰',
    alt: 'A machined titanium adapter flange with a stepped concentric bore and a machined sealing land.',
    caption:
      'Adapter flanges pair two bore sizes on one face; the concentricity between them is reported as a separate measurement.',
    modules: [{ id: 'titanium-adapter-flanges', kind: 'part', use: '转接法兰产品页主图' }],
  },
  {
    id: 'prod-robot-mounting-bases',
    file: 'prod-robot-mounting-bases.jpg',
    aspect: '4:3',
    subject: '机械臂安装座',
    alt: 'A thick machined titanium robot mounting base plate with a recessed pocket and a heavy bolt pattern.',
    caption:
      'Robot mounting bases: the flatness of the machined interface face and the depth of the pocket are what keep the arm repeatable between setups.',
    modules: [{ id: 'titanium-robot-mounting-bases', kind: 'part', use: '机械臂安装座产品页主图' }],
  },
  {
    id: 'prod-post-mount-160-brake-tab',
    file: 'prod-post-mount-160-brake-tab.jpg',
    aspect: '4:3',
    subject: 'Post Mount 160 刹车安装片',
    alt: 'A machined titanium post mount 160 brake tab with a raised cylindrical post, an angled machined caliper face and two mounting holes.',
    caption:
      'The Post Mount 160 brake tab: the post axis, the angled caliper face and the mounting hole spacing are the features the caliper depends on.',
    modules: [{ id: 'titanium-post-mount-160-brake-tab', kind: 'part', use: '英雄单品刹车安装片产品页主图' }],
  },
  {
    id: 'prod-cta-drawing',
    file: 'prod-cta-drawing.jpg',
    aspect: '4:3',
    subject: '图纸评审台',
    alt: 'An engineering review bench with a rolled metal drawing sheet showing only blank ruled lines, a machined titanium bracket, a steel caliper and a vernier gauge.',
    caption:
      'Every enquiry starts at the drawing: the features that drive tolerance and the batch size that fits your schedule are confirmed here.',
    modules: [{ id: 'product-detail-cta', kind: 'part', use: '产品页 CTA 视觉锚点' }],
  },
  {
    id: 'ct-hero-enquiry',
    file: 'ct-hero-enquiry.jpg',
    aspect: '16:9',
    subject: '询盘工程台',
    alt: 'An engineering desk with an open laptop showing a blank screen, a rolled drawing sheet and a machined titanium bracket.',
    caption:
      'Every enquiry starts here: the drawing is opened, read and answered by an engineer before anything is quoted.',
    modules: [{ id: 'contact-page', kind: 'about', use: '联系页首屏视觉锚点' }],
  },
  {
    id: 'ct-detail-export',
    file: 'ct-detail-export.jpg',
    aspect: '4:3',
    subject: '出口包装台',
    alt: 'An open wooden shipping crate with machined titanium parts nested in foam on a packing bench.',
    caption:
      'Production is carried out by manufacturing partners in Baoji; export packaging, documentation and delivery are handled as one order.',
    modules: [{ id: 'contact-page', kind: 'about', use: '联系页交付与服务范围说明配图' }],
  },
  {
    id: 'fam-brake-parts',
    file: 'fam-brake-parts.jpg',
    aspect: '4:3',
    subject: '刹车与车架零件族成品',
    alt: 'Three machined titanium bicycle frame components on a bench: a brake tab with a raised post, a caliper adapter plate with two hole groups, and a dropout plate with an adjustment slot.',
    caption:
      'Brake tabs, caliper adapters and dropouts: plate and prismatic geometry where the hole pattern and the mating face decide the part.',
    modules: [{ id: 'brake-frame-parts', kind: 'part', use: '刹车与车架零件族主图' }],
  },
  {
    id: 'fam-mounting-structural',
    file: 'fam-mounting-structural.jpg',
    aspect: '4:3',
    subject: '安装与结构件族成品',
    alt: 'Four machined titanium mounting components on a bench: an L-bracket with a relieved corner, a slotted mounting plate, a two-hole-group adapter plate and a stepped standoff.',
    caption:
      'Brackets, plates, adapter plates and mounting blocks: flat and prismatic structures where the hole pattern and the machined mounting face decide the part.',
    modules: [{ id: 'mounting-structural-components', kind: 'part', use: '安装与结构件族主图' }],
  },
  {
    id: 'fam-blocks-housings',
    file: 'fam-blocks-housings.jpg',
    aspect: '4:3',
    subject: '块体与壳体族成品',
    alt: 'Three machined titanium block and housing components on a bench: a cross-drilled manifold block, an open-face enclosure with a milled cavity, and a sensor housing with a port boss.',
    caption:
      'Manifold blocks, sensor housings and instrument enclosures: prismatic bodies where the port position, the cavity depth and the sealing land decide the part.',
    modules: [{ id: 'blocks-housings-manifolds', kind: 'part', use: '块体与壳体族主图' }],
  },
  {
    id: 'fam-flanges-interfaces',
    file: 'fam-flanges-interfaces.jpg',
    aspect: '4:3',
    subject: '法兰与接口族成品',
    alt: 'Three machined titanium flange and interface components on a bench: a raised-face flange with a bolt circle, a flat sealing disc and a countersunk interface plate.',
    caption:
      'Blind flanges, mounting flanges and interface plates: discs and plates where the bolt circle, the sealing face and the customer hole pattern decide the part.',
    modules: [{ id: 'flanges-plates-interfaces', kind: 'part', use: '法兰与接口族主图' }],
  },
  {
    id: 'fam-tooling-fixtures',
    file: 'fam-tooling-fixtures.jpg',
    aspect: '4:3',
    subject: '工装与末端执行器族成品',
    alt: 'Three machined titanium tooling components on a bench: an elongated gripper finger, a locating block with a milled pocket and a robot mounting base plate.',
    caption:
      'Gripper fingers, locating blocks and robot mounting bases: geometrically simple blocks and plates designed around a single repeatable interface.',
    modules: [{ id: 'tooling-fixtures-end-effectors', kind: 'part', use: '工装与夹具族主图' }],
  },
  {
    id: 'fam-custom-components',
    file: 'fam-custom-components.jpg',
    aspect: '4:3',
    subject: '定制机械零件族成品',
    alt: 'Three machined titanium custom components on a bench: a connector housing with a milled cavity, a block with mounting lugs and a pin hole, and a pair of matching interface plates.',
    caption:
      'Connector housings, mechanical adapters and linkage components: blocks, lugs and pin features defined entirely by the customer drawing.',
    modules: [{ id: 'custom-mechanical-components', kind: 'part', use: '定制机械零件族主图' }],
  },
  {
    id: 'qual-hero-inspection',
    file: 'qual-hero-inspection.jpg',
    aspect: '16:9',
    subject: '检测工位主视觉',
    alt: 'A machined titanium bracket on a granite surface plate with a coordinate measuring machine bridge above it and a printed inspection sheet beside the plate.',
    caption:
      'Inspection starts before the batch runs: the drawing, the measured features and the report you will receive are fixed in the same plan.',
    modules: [
      { id: 'quality-hero', kind: 'capability', use: '质量页 Hero 主视觉' },
    ],
  },
  {
    id: 'qual-document-review',
    file: 'qual-document-review.jpg',
    aspect: '4:3',
    subject: '检验报告与图纸对照',
    alt: 'An engineering desk with an open inspection report folder, a drawing sheet showing only blank ruled lines, and a machined titanium part with a caliper.',
    caption:
      'Each document is issued against the drawing revision that was quoted, so the recorded values can be compared against your own drawing line by line.',
    modules: [
      { id: 'quality-documents', kind: 'capability', use: '质量页交付文件段影像' },
    ],
  },
  {
    id: 'qual-weld-recheck',
    file: 'qual-weld-recheck.jpg',
    aspect: '4:3',
    subject: '焊后复检工位',
    alt: 'A small welded titanium bracket clamped on a bench with a dial indicator against the welded seam and a caliper beside it.',
    caption:
      'Welded features are re-inspected dimensionally after the weld, and the distortion and corrective-machining route are agreed before production.',
    modules: [
      { id: 'quality-welding', kind: 'capability', use: '质量页焊接复检段影像' },
    ],
  },
  {
    id: 'qual-dual-review',
    file: 'qual-dual-review.jpg',
    aspect: '4:3',
    subject: '双源检验能力比对',
    alt: 'Two separate inspection benches side by side, each with a titanium sample part, a dial indicator and a blank inspection checklist.',
    caption:
      'The same drawing revision is quoted by two qualified suppliers independently, and the comparison covers inspection capability, not only commercial terms.',
    modules: [
      { id: 'quality-dual-source', kind: 'capability', use: '质量页双源检验保护段影像' },
    ],
  },
  {
    id: 'qual-cta-report',
    file: 'qual-cta-report.jpg',
    aspect: '4:3',
    subject: '随货检验文件打包',
    alt: 'A document folder holding an inspection report and a material certificate on a steel bench beside a packed titanium part in foam.',
    caption:
      'Send the drawing: the inspection plan, and the documents it commits to, are written down before the quotation is issued.',
    modules: [
      { id: 'quality-cta', kind: 'capability', use: '质量页 CTA 视觉锚点' },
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
  {
    id: 'ab-hero-review-floor',
    file: 'ab-hero-review-floor.jpg',
    aspect: '16:9',
    subject: '工程评审工位',
    alt: 'An engineering review desk with rolled drawing sheets, a machined titanium flange, a caliper and a vernier gauge.',
    caption:
      'The review happens at the desk, not at the machine: drawing, feature and route are settled before production is scheduled.',
    modules: [
      { id: 'about', kind: 'about', use: '关于页 Hero 主视觉' },
    ],
  },
  {
    id: 'ab-cta-parts',
    file: 'ab-cta-parts.jpg',
    aspect: '4:3',
    subject: '钛件成品',
    alt: 'Three machined titanium components on a dark metal bench: an adapter plate, a sensor housing and a flange ring.',
    caption:
      'Standard and drawing-based parts reach the same inspection standard and the same document set.',
    modules: [
      { id: 'about', kind: 'about', use: '关于页 CTA 视觉锚点' },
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
