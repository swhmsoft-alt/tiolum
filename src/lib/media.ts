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
