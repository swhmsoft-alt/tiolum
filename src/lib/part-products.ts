/**
 * Part product library — 产品库（数据层）。
 *
 * 定位：本文件是"产品 + 产品族 + 工程评审状态 + 询盘筛选规则"的唯一数据源。
 * 页面层（src/lib/parts.ts）单向 import 本文件的产品族定义，
 * 本文件不 import 页面层，避免循环引用。
 *
 * 规则：
 * - 不写死公差、材料牌号、批量、交期等能力数字 —— 唯一来源是 capabilities.ts。
 * - 不出现价格、库存、SKU 编号、现货交期、供应商工厂名称。
 * - "标准件"不等于"适合铣削"：标准属性与工艺可行性分别用
 *   attribute 与 processNote 表达，不得用标准编号替代工艺判断。
 * - 每个产品必须带 reviewStatus：
 *     qualified        —— 已有供应商与工艺路径验证，可公开推广；
 *     review_required  —— 几何与采购需求合理，但需工程评审 / 供应商书面报价；
 *     excluded         —— 明确超出工艺边界，不作为产品入口。
 * - 当前 qualified 集合刻意为空：在取得宝鸡 2–3 家供应商书面报价前，
 *   任何"容易做""利润高"的判断都只能算假设。
 *
 * 数据来源：website_docs/parts_produts.md（产品体系与首批候选验证）。
 */

/** 产品属性 —— 对应文档中的四类"标准件 / 非标件"定义。 */
export type PartAttribute =
  /** 标准件：依据明确的标准尺寸、接口或规范生产。 */
  | 'standard-compliant'
  /** 标准接口定制件：接口、孔距、安装尺寸符合标准，外形由客户图纸确定。 */
  | 'standard-interface-custom'
  /** 非标图纸件：依据客户图纸、3D 模型或工程要求加工。 */
  | 'custom-to-drawing'
  /** 按标准制造的非标件：几何为非标，但部分尺寸、螺纹、孔距、表面要求采用标准。 */
  | 'nonstandard-to-standard-features';

/** 工程评审状态。 */
export type ReviewStatus = 'qualified' | 'review_required' | 'excluded';

/** 建站处理方式。 */
export type SeoAction = 'product-page' | 'family-page' | 'application-page' | 'defer';

/** 首批候选优先级。 */
export type Priority = 'P1' | 'P2' | 'P3';

/** 采购路径 —— 判断订单价值与复购可能性。 */
export type PurchasePath =
  | 'new-development'
  | 'oem-repeat'
  | 'maintenance-replacement';

/** 产品族（一级分类 = 几何结构）。 */
export interface PartProductFamily {
  /** URL slug。 */
  slug: string;
  /** 英文名。 */
  name: string;
  /** 中文名。 */
  nameZh: string;
  /** 一句话说明，描述几何结构而非应用场景。 */
  description: string;
  /** 该族的默认属性倾向，用于产品页默认文案。 */
  defaultAttribute: PartAttribute;
  /** 该族是否混合承接标准件与非标件。 */
  type: 'custom' | 'mixed';
}

/** 产品条目。 */
export interface PartProduct {
  /** URL slug。 */
  slug: string;
  /** 英文产品名。 */
  nameEn: string;
  /** 中文产品名。 */
  nameZh: string;
  /** 所属产品族 slug。 */
  familySlug: string;
  /** 产品属性。 */
  attribute: PartAttribute;
  /** 工程评审状态。 */
  reviewStatus: ReviewStatus;
  /** 首批候选优先级。 */
  priority: Priority;
  /** 建站处理方式。 */
  seoAction: SeoAction;
  /** 典型几何特征。 */
  geometryFeatures: string[];
  /** 典型海外买家。 */
  buyers: string[];
  /** 典型采购路径。 */
  purchasePath: PurchasePath;
  /** 长尾关键词。 */
  longTailKeywords: string[];
  /**
   * 以下 5 个字段为产品级差异化内容，仅 seoAction === 'product-page' 的条目必须填写。
   * 未建页的条目留空即可，族页与产品页模板会在缺省时回落到族级文案。
   */
  /** 典型图纸要素 —— 图纸上会标出的几何信息。 */
  typicalDrawings?: string[];
  /** 典型应用场景 —— 该产品实际被用在什么设备或工序上。 */
  applications?: string[];
  /** 公差关注点 —— 该产品上真正决定难度的特征。 */
  toleranceFocus?: string[];
  /** 检验重点 —— 该产品上需要重点测量的项目。 */
  inspectionFocus?: string[];
  /** 材料形态 —— 该产品适合的坯料形式与供货状态。 */
  materialForms?: string[];
  /** 工艺说明：是否涉及车削、钻孔、攻丝或其他外协工序。 */
  processNote: string;
  /** 风险说明：需要在报价前评审的工程或商业风险。 */
  riskNote: string;
}

/**
 * 五大产品族。
 *
 * 族名来自文档的产品架构：标准件与非标件不是互斥大类，
 * 因此一级分类用几何结构，标准属性与采购场景作为二级筛选条件。
 */
export const PART_PRODUCT_FAMILIES: PartProductFamily[] = [
  {
    slug: 'brake-frame-parts',
    name: 'Brake & Frame Parts',
    nameZh: '刹车与车架零件',
    description:
      'Brake tabs, caliper adapters and dropouts — plate and prismatic frame interfaces where the hole pattern, the mating face and the standard interface decide the part.',
    defaultAttribute: 'standard-interface-custom',
    type: 'mixed',
  },
  {
    slug: 'mounting-structural-components',
    name: 'Mounting & Structural Components',
    nameZh: '安装与结构件',
    description:
      'Brackets, plates, adapter plates and mounting blocks — flat and prismatic structures with hole patterns, steps and machined mounting faces.',
    defaultAttribute: 'custom-to-drawing',
    type: 'custom',
  },
  {
    slug: 'blocks-housings-manifolds',
    name: 'Blocks, Housings & Manifolds',
    nameZh: '块体、壳体与歧管',
    description:
      'Manifold blocks, sensor housings and instrument enclosures — prismatic bodies with cross-drilled ports, shallow cavities and cover interfaces.',
    defaultAttribute: 'custom-to-drawing',
    type: 'custom',
  },
  {
    slug: 'flanges-plates-interfaces',
    name: 'Flanges, Plates & Interfaces',
    nameZh: '法兰、板件与接口',
    description:
      'Blind flanges, mounting and adapter flanges, interface plates — discs and plates with bolt circles, sealing faces and customer-defined hole patterns.',
    defaultAttribute: 'standard-interface-custom',
    type: 'mixed',
  },
  {
    slug: 'tooling-fixtures-end-effectors',
    name: 'Tooling, Fixtures & End Effectors',
    nameZh: '工装、夹具与末端执行器',
    description:
      'Gripper fingers, locating blocks, custom fixtures and robot mounting bases — geometrically simple blocks and plates designed around an interface.',
    defaultAttribute: 'custom-to-drawing',
    type: 'custom',
  },
  {
    slug: 'custom-mechanical-components',
    name: 'Custom Mechanical Components',
    nameZh: '其他定制机械零件',
    description:
      'Connector housings, mechanical adapters and linkage components — blocks, lugs and pin features defined entirely by the customer drawing.',
    defaultAttribute: 'custom-to-drawing',
    type: 'custom',
  },
];

/**
 * 产品条目。
 *
 * 排序 = 首批 15 条候选（文档验证表顺序），随后为文档第 2 节细分清单中
 * 未进入 15 条候选的补充条目。补充条目一律 review_required + defer + P3。
 */
export const PART_PRODUCTS: PartProduct[] = [
  {
    slug: 'titanium-mounting-brackets',
    nameEn: 'Titanium Mounting Brackets',
    nameZh: '钛合金安装支架',
    familySlug: 'mounting-structural-components',
    attribute: 'custom-to-drawing',
    reviewStatus: 'review_required',
    priority: 'P1',
    seoAction: 'product-page',
    geometryFeatures: [
      'L-shaped, U-shaped and cantilever brackets with multi-face hole patterns',
      'Stepped mounting faces and relief at stress-concentration corners',
      'Thin-sheet folded forms with local pockets',
    ],
    buyers: ['Automation equipment integrators', 'OEM machinery manufacturers'],
    purchasePath: 'new-development',
    longTailKeywords: [
      'Grade 5 Titanium Mounting Brackets',
      'Custom Titanium Brackets to Drawing',
      'CNC Milled Titanium Mounting Brackets',
    ],
    typicalDrawings: [
      'Bent or welded bracket blank with a milled mounting face and a multi-face hole pattern',
      'Relief cut-outs at stress-concentration corners and a machined flat reference face',
      'Lug with a machined bore, counterbore or tapped hole rather than a drilled-only hole',
    ],
    applications: [
      'Sensor and instrument mounting on process equipment in chemical and pharmaceutical service',
      'Electroplating line immersion racks and structural supports exposed to bath chemistry',
      'Robot and automation equipment mounting where mass reduction matters',
    ],
    toleranceFocus: [
      'Flatness and parallelism of the mounting face relative to the hole pattern',
      'Position of the hole pattern against the datum face, not against the machine axes',
      'Edge distance and corner relief where a sharp internal corner would otherwise crack',
    ],
    inspectionFocus: [
      'Hole position and diameter across the pattern, reported as a per-feature table',
      'Flatness of the mounting face and its parallelism to the secondary datum',
      'Surface condition at cut edges and corner reliefs',
    ],
    materialForms: [
      'Plate or block blank cut to the finished outline before milling',
      'Sheet or welded fabrication supplied as a near-net blank',
      'Bar stock for small bracket bodies where the outline fits the section',
    ],
    processNote:
      'Flat and prismatic geometry suits 3-axis milling; multi-face patterns are handled by 4-axis indexing or repeat fixturing. Hole tapping and counterboring are part of the machining route at the supplier.',
    riskNote:
      'Geometry and procurement fit are confirmed. Whether the buyer specifies Grade 5 rather than aluminium or steel must be established before investment in a dedicated page.',
  },
  {
    slug: 'titanium-adapter-plates',
    nameEn: 'Titanium Adapter Plates',
    nameZh: '钛合金转接板',
    familySlug: 'mounting-structural-components',
    attribute: 'standard-interface-custom',
    reviewStatus: 'review_required',
    priority: 'P1',
    seoAction: 'product-page',
    geometryFeatures: [
      'Two interface groups with different hole spacing on one plate',
      'Positioning holes, mounting holes and threaded holes',
      'Stepped or relieved underside for flatness control',
    ],
    buyers: ['Equipment retrofit buyers', 'Robot integrators', 'Instrument manufacturers'],
    purchasePath: 'new-development',
    longTailKeywords: [
      'CNC Milled Titanium Adapter Plates',
      'Custom Titanium Adapter Plate to Drawing',
      'Titanium Equipment Retrofit Adapter Plate',
    ],
    typicalDrawings: [
      'Plate carrying two hole groups with different spacing, one from the existing equipment and one from the new build',
      'Locating spigot, dowel or pilot hole that fixes the plate to the machine interface',
      'Stepped or relieved underside providing clearance over the equipment it adapts',
    ],
    applications: [
      'Retrofitting an instrument or drive onto an existing machine frame without redrawing the frame',
      'Mounting a replacement module onto a third-party actuator or rotary unit',
      'Bridging a hole-pattern difference between an OEM base plate and a customer sub-assembly',
    ],
    toleranceFocus: [
      'Position of the new hole group relative to the copied interface group',
      'Flatness of the plate over the span between the two hole groups',
      'Coaxiality or alignment of the locating feature with the machine interface it mates into',
    ],
    inspectionFocus: [
      'Hole-pattern position reported for both groups in one datum frame',
      'Flatness and parallelism of the two machined faces',
      'Fit check against the mating interface, recorded on the inspection report',
    ],
    materialForms: [
      'Plate cut from bar or sheet to the finished outline',
      'Block blank when the adapter needs more thickness than a plate can give',
      'Pre-machined plate with the copied interface already present',
    ],
    processNote:
      'Plate geometry with two hole groups is 3-axis work; 4-axis indexing covers the opposite side where required.',
    riskNote:
      'Interface compatibility must be checked against the existing equipment before quoting; a retrofit plate inherits the accuracy of the interface it adapts.',
  },
  {
    slug: 'titanium-mounting-blocks',
    nameEn: 'Titanium Mounting Blocks',
    nameZh: '钛合金安装块',
    familySlug: 'mounting-structural-components',
    attribute: 'custom-to-drawing',
    reviewStatus: 'review_required',
    priority: 'P1',
    seoAction: 'family-page',
    geometryFeatures: [
      'Block form with stepped faces and locating holes',
      'Threaded holes and dowel or pin features',
      'Parallel machined faces as mounting reference',
    ],
    buyers: ['Equipment manufacturers', 'Fixture builders', 'Maintenance service providers'],
    purchasePath: 'oem-repeat',
    longTailKeywords: [
      'Titanium Mounting Blocks',
      'Custom Titanium Machined Blocks',
      'Grade 5 Titanium Mounting Block to Drawing',
    ],
    processNote:
      'Simple block geometry is a core 3-axis milling case. The geometry is not the difficulty; material-grade demand and repeat ordering are.',
    riskNote:
      'Whether a separate search intent and enough product differentiation exist to justify an independent page is unverified; keep it at family level for now.',
  },
  {
    slug: 'titanium-sensor-housings',
    nameEn: 'Titanium Sensor Housings',
    nameZh: '钛合金传感器壳体',
    familySlug: 'blocks-housings-manifolds',
    attribute: 'custom-to-drawing',
    reviewStatus: 'review_required',
    priority: 'P1',
    seoAction: 'product-page',
    geometryFeatures: [
      'Regular prismatic body with a shallow internal cavity',
      'Cover interface with a bolt pattern and gasket land',
      'Port bosses, threaded entries and stepped bores',
    ],
    buyers: ['Industrial instrument makers', 'Sensor OEMs', 'R&D teams'],
    purchasePath: 'new-development',
    longTailKeywords: [
      'Titanium Sensor Housing',
      'Custom Titanium Sensor Housings to Drawing',
      'Grade 5 Titanium Instrument Housing',
    ],
    typicalDrawings: [
      'Prismatic body with a shallow milled cavity and a cover land around the opening',
      'Cover interface carrying a bolt pattern and a gasket groove or sealing land',
      'Port boss with a stepped bore and a threaded entry, plus a mounting foot with tapped holes',
    ],
    applications: [
      'Instrument enclosures for pressure, temperature and flow sensors in process plants',
      'Laboratory and analytical equipment housings where moisture or chemical exposure matters',
      'Rigid mounting of a sensing element where the housing itself sets the measurement accuracy',
    ],
    toleranceFocus: [
      'Flatness of the cover land and its parallelism to the mounting face',
      'Position of the port boss axis relative to the sensor axis',
      'Cavity depth and cavity-to-cover interference, which controls the sealing and thermal path',
    ],
    inspectionFocus: [
      'Cover-land flatness and seal-groove geometry, measured before assembly',
      'Port thread gauge check and bore diameter at the entry',
      'Cavity depth and the assembled gap between housing and cover',
    ],
    materialForms: [
      'Block blank machined on all faces, cavity milled from one side',
      'Bar or plate for shallow housings where thickness allows a single setup',
      'Near-net casting or forging where the customer already has a blank in the right grade',
    ],
    processNote:
      'Shallow cavities and regular outer faces are within 3/4-axis scope. Deep thin-walled cavities are not the same case.',
    riskNote:
      'Thin walls and cavity distortion must be reviewed against the machining sequence and fixturing before a tolerance commitment is made.',
  },
  {
    slug: 'titanium-manifold-blocks',
    nameEn: 'Titanium Manifold Blocks',
    nameZh: '钛合金歧管块',
    familySlug: 'blocks-housings-manifolds',
    attribute: 'custom-to-drawing',
    reviewStatus: 'review_required',
    priority: 'P1',
    seoAction: 'product-page',
    geometryFeatures: [
      'Block body with multi-direction drilled ports',
      'Cross-drilled channels and threaded ports',
      'Sealing faces and port shoulders',
    ],
    buyers: ['Fluid handling equipment makers', 'Instrument equipment makers', 'OEM machinery manufacturers'],
    purchasePath: 'oem-repeat',
    longTailKeywords: [
      'Custom Titanium Manifold Blocks',
      'CNC Milled Titanium Hydraulic Manifold',
      'Titanium Manifold Block to Drawing',
    ],
    typicalDrawings: [
      'Block with ports drilled from more than two faces, with port axes intersecting inside the body',
      'Sealing face on each port shoulder and a threaded or spot-faced port entry',
      'Mounting feet with through holes and a marked parting line or weld-boss reference',
    ],
    applications: [
      'Hydraulic and pneumatic distribution blocks in equipment exposed to corrosive media',
      'Instrument manifolds consolidating several pressure or fluid connections into one body',
      'Chemical processing skids where wetted parts face aggressive media at low volume',
    ],
    toleranceFocus: [
      'Position and true position of intersecting port axes relative to the sealing faces',
      'Intersection geometry where two drilled passages meet, including burr and chip clearance',
      'Flatness of the port sealing faces and of the mounting face that carries the block',
    ],
    inspectionFocus: [
      'Port-axis position and diameter measured per port, reported against the mounting datum',
      'Sealing-face flatness and surface finish on each port shoulder',
      'Deburring and cleanliness verification of the internal passages before assembly',
    ],
    materialForms: [
      'Solid block blank machined on all six faces',
      'Bar stock where the block section fits the bar profile',
      'Near-net blank supplied by the customer when a weldment is involved',
    ],
    processNote:
      'Regular blocks are machinable, but crossed deep holes and internal sealing surfaces drive the real difficulty. Drilling, tapping and sealing-face finishing are separate operations.',
    riskNote:
      'Hole-position accuracy is not a flow, pressure or leak guarantee. Sealing requirements and blind-hole intersections need an explicit engineering review.',
  },
  {
    slug: 'titanium-interface-plates',
    nameEn: 'Titanium Interface Plates',
    nameZh: '钛合金接口板',
    familySlug: 'flanges-plates-interfaces',
    attribute: 'standard-interface-custom',
    reviewStatus: 'review_required',
    priority: 'P2',
    seoAction: 'product-page',
    geometryFeatures: [
      'Flat plate with positioning and mounting holes',
      'Threaded holes and datum faces',
      'Interface pattern taken from an existing assembly',
    ],
    buyers: ['Automation integrators', 'Instrument equipment makers', 'OEM equipment programmes'],
    purchasePath: 'oem-repeat',
    longTailKeywords: ['Titanium Interface Plates', 'CNC Milled Titanium Interface Plate'],
    typicalDrawings: [
      'Flat plate whose hole pattern is copied from an existing assembly so the replacement drops straight in',
      'One or more threaded holes and a machined datum face used as the locating reference',
      'A second, sparser hole group for the mating half of the interface',
    ],
    applications: [
      'Replacing a worn or damaged interface plate without redrawing the equipment around it',
      'Joining two sub-assemblies in an OEM programme where the interface pattern is fixed across a batch',
      'Mounting a sub-assembly onto a machine frame where only the interface, not the whole frame, is replaceable',
    ],
    toleranceFocus: [
      'Position of the copied hole pattern against the original interface, since fit depends on reproducing it',
      'Flatness of the interface face and its parallelism to the datum',
      'Thread pitch, thread depth and the condition of the tapped hole after machining',
    ],
    inspectionFocus: [
      'Hole-pattern position and diameter measured against the drawing datum',
      'Flatness of the interface face',
      'Thread gauge check on every tapped hole, recorded on the inspection report',
    ],
    materialForms: [
      'Plate cut from bar or sheet to the finished outline',
      'Block blank where the interface face needs more material for stiffness',
      'Customer-supplied blank where the interface face is already partly finished',
    ],
    processNote:
      'Plate geometry with hole systems — straightforward within 3/4-axis scope.',
    riskNote:
      'Procurement intent is clear but overlaps with adapter plates and mounting plates. An independent page risks keyword and product duplication.',
  },
  {
    slug: 'titanium-robotic-gripper-fingers',
    nameEn: 'Titanium Robotic Gripper Fingers',
    nameZh: '钛合金机械臂夹爪',
    familySlug: 'tooling-fixtures-end-effectors',
    attribute: 'custom-to-drawing',
    reviewStatus: 'review_required',
    priority: 'P2',
    seoAction: 'application-page',
    geometryFeatures: [
      'Elongated block with a machined gripping face',
      'Threaded holes and locating holes',
      'Finger geometry matched to a gripper body',
    ],
    buyers: ['Robot integrators', 'Automation equipment builders'],
    purchasePath: 'new-development',
    longTailKeywords: [
      'Titanium Robotic Gripper Fingers',
      'Custom Titanium Gripper Fingers to Drawing',
    ],
    processNote:
      'Long prismatic blocks with hole patterns — fully within 3/4-axis milling.',
    riskNote:
      'Whether buyers genuinely specify Grade 5, and whether the term carries an independent search intent, must be validated before building a dedicated page.',
  },
  {
    slug: 'titanium-fixture-locating-blocks',
    nameEn: 'Titanium Fixture Locating Blocks',
    nameZh: '钛合金夹具定位块',
    familySlug: 'tooling-fixtures-end-effectors',
    attribute: 'custom-to-drawing',
    reviewStatus: 'review_required',
    priority: 'P2',
    seoAction: 'product-page',
    geometryFeatures: [
      'Block with locating holes and datum faces',
      'Parallel machined reference faces',
      'Pocket or slot features for workpiece location',
    ],
    buyers: ['Fixture and jig builders', 'Equipment manufacturers'],
    purchasePath: 'oem-repeat',
    longTailKeywords: ['Titanium Fixture Locating Blocks', 'CNC Milled Titanium Locating Block'],
    typicalDrawings: [
      'Rectangular block with two or more locating holes on a stated pitch, one of them a diamond or tapered hole for orientation',
      'A pair of parallel machined reference faces that define the workpiece datum',
      'Relief slot, pocket or step that locates the workpiece without covering it',
    ],
    applications: [
      'Workholding blocks that locate a part in a machining fixture before a cut',
      'Repeat-positioning blocks on assembly jigs where the same part must sit the same way every time',
      'Indexing blocks on inspection fixtures where a workpiece is referenced from two faces',
    ],
    toleranceFocus: [
      'Position of the locating holes relative to the reference faces — the whole function of the block depends on it',
      'Parallelism and flatness of the two reference faces',
      'Roundness and diameter of the locating holes, because they take the wear over time',
    ],
    inspectionFocus: [
      'Hole position and diameter measured against the reference-face datum',
      'Parallelism and flatness of the reference faces',
      'Position of the relief slot or pocket relative to the locating pattern',
    ],
    materialForms: [
      'Block blank machined on all faces',
      'Bar stock where the block section fits the bar profile',
      'Customer-supplied blank when the locating holes are drilled into an existing fixture plate',
    ],
    processNote:
      'Regular blocks and datum faces are standard 3-axis milling work.',
    riskNote:
      'The fixture market exists, but Grade 5 demand and the economics of titanium in this application are unverified.',
  },
  {
    slug: 'titanium-connector-housings',
    nameEn: 'Titanium Connector Housings',
    nameZh: '钛合金连接器壳体',
    familySlug: 'custom-mechanical-components',
    attribute: 'custom-to-drawing',
    reviewStatus: 'review_required',
    priority: 'P2',
    seoAction: 'product-page',
    geometryFeatures: [
      'Regular block body with a mounting face and hole system',
      'Shallow cavity or cover interface',
      'Interface features matched to a connector series',
    ],
    buyers: ['Connector OEMs', 'Instrument equipment makers', 'Electronic equipment manufacturers'],
    purchasePath: 'oem-repeat',
    longTailKeywords: [
      'Titanium Connector Housings',
      'Custom Titanium Connector Housing to Drawing',
    ],
    typicalDrawings: [
      'Block body with a mounting face carrying a fixed hole pattern for the equipment it bolts to',
      'Shallow milled cavity with a perimeter cover interface, retaining ledge or press-fit step',
      'Connector-specific features: shell cavity, polarising cut-outs, and a shell or knurl mounting band',
    ],
    applications: [
      'Field connector housings on instrumentation exposed to washdown, chemicals or outdoor duty',
      'High-vibration electronic enclosures where the housing also carries the shielding',
      'OEM connector programmes where the housing is a separate line item from the connector insert',
    ],
    toleranceFocus: [
      'Position of the connector cavity relative to the mounting-face hole pattern',
      'Flatness of the cover interface and the retaining ledge that holds the seal',
      'Fit of the connector-specific features, since these are matched to a product series rather than free design',
    ],
    inspectionFocus: [
      'Cavity dimensions and their position against the mounting datum',
      'Cover-interface flatness and perimeter gap',
      'Gauge check of the connector-specific features against the series drawing',
    ],
    materialForms: [
      'Block blank machined on all faces with the cavity milled from one side',
      'Bar stock for small housings where the section allows it',
      'Near-net blank where the housing is a weldment with a machined interface only',
    ],
    processNote:
      'Housings are machined by our manufacturing partners; thin walls and precision interfaces need review.',
    riskNote:
      'The product boundary against sensor housings is not yet defined, so a separate page would blur two product categories.',
  },
  {
    slug: 'titanium-blind-flanges',
    nameEn: 'Titanium Blind Flanges',
    nameZh: '钛合金盲板法兰',
    familySlug: 'flanges-plates-interfaces',
    attribute: 'standard-compliant',
    reviewStatus: 'review_required',
    priority: 'P2',
    seoAction: 'product-page',
    geometryFeatures: [
      'Flat disc with a machined sealing face',
      'Outer diameter and bolt-circle pattern per the referenced standard',
      'Bolted hole system',
    ],
    buyers: ['Pipe equipment suppliers', 'Project procurement', 'Maintenance and repair buyers'],
    purchasePath: 'maintenance-replacement',
    longTailKeywords: [
      'Titanium Blind Flanges',
      'Custom Titanium Flanges to ASME B16.5 Interface',
      'Grade 5 Titanium Blind Flanges',
    ],
    typicalDrawings: [
      'Flat disc with a full-face machined sealing surface and a raised or recessed face detail',
      'Bolt circle with a specified number of holes, referenced to the flange outside diameter',
      'Overall thickness, hub or face height, and the edge radius called out separately',
    ],
    applications: [
      'Closing the end of a pipe or vessel run where a full bore is not required',
      'Blank-off points on process lines during commissioning and maintenance shutdowns',
      'Test and isolation points on equipment handling corrosive or high-purity media',
    ],
    toleranceFocus: [
      'Flatness of the sealing face, which is the surface that actually seals',
      'True position of the bolt circle relative to the sealing face and to the bore axis',
      'Thickness at the face and at the rim, because a flange face that is not flat will not seal',
    ],
    inspectionFocus: [
      'Sealing-face flatness measured across the full face, reported separately from the rest of the part',
      'Bolt-hole position, diameter and concentricity to the bore',
      'Thickness check and edge condition on the sealing face',
    ],
    materialForms: [
      'Disc cut from bar or plate, then faced and drilled',
      'Near-net disc blank where the customer supplies the outline',
      'Forged or cast blank when the referenced interface form requires it',
    ],
    processNote:
      'A disc with a hole system is machinable, but standard compliance also constrains material form, manufacturing route and inspection — not only the drilled features.',
    riskNote:
      'A flange with a standard interface is not a fully standard-compliant flange. Material applicability to the referenced standard, material form and pressure rating must be verified before any compliance wording is used.',
  },
  {
    slug: 'titanium-mounting-flanges',
    nameEn: 'Titanium Mounting Flanges',
    nameZh: '钛合金安装法兰',
    familySlug: 'flanges-plates-interfaces',
    attribute: 'standard-interface-custom',
    reviewStatus: 'review_required',
    priority: 'P2',
    seoAction: 'product-page',
    geometryFeatures: [
      'Circular or square mounting face with a bolt pattern',
      'Locating features and a stepped back face',
      'Interface proportions drawn from an existing assembly',
    ],
    buyers: ['OEM equipment manufacturers', 'Instrument equipment makers'],
    purchasePath: 'oem-repeat',
    longTailKeywords: [
      'Titanium Mounting Flanges',
      'Custom Grade 5 Titanium Mounting Flange',
    ],
    typicalDrawings: [
      'Circular or square face carrying a bolt pattern taken from the assembly it mounts to',
      'Stepped back face with a locating boss or pilot diameter that indexes the flange on the machine',
      'Machined mounting face, with a separate note of which side is the reference face',
    ],
    applications: [
      'Mounting a sub-assembly onto an OEM frame where the bolt pattern is fixed across the programme',
      'Instrument and sensor mounting on process equipment where the flange profile must match the housing',
      'Retrofit work replacing a worn flange on an existing machine without changing the frame',
    ],
    toleranceFocus: [
      'Concentricity of the locating boss to the bolt circle',
      'Flatness and perpendicularity of the mounting face relative to the locating feature',
      'Position of the bolt pattern, which has to reproduce the interface it bolts into',
    ],
    inspectionFocus: [
      'Bolt-circle position and diameter, reported against the locating boss',
      'Runout of the mounting face relative to the locating boss',
      'Flatness of the back face and the machined step',
    ],
    materialForms: [
      'Disc or square blank cut from bar or plate',
      'Forged or cast blank when the flange profile requires a near-net form',
      'Customer-supplied blank where only the face features are machined',
    ],
    processNote:
      'May involve turning steps or concentric features; the turning share must be confirmed per drawing.',
    riskNote:
      'A custom mounting interface is a plausible purchase, but independent search demand is not yet demonstrated, and the boundary against mounting blocks and adapter flanges is undefined.',
  },
  {
    slug: 'titanium-adapter-flanges',
    nameEn: 'Titanium Adapter Flanges',
    nameZh: '钛合金转接法兰',
    familySlug: 'flanges-plates-interfaces',
    attribute: 'custom-to-drawing',
    reviewStatus: 'review_required',
    priority: 'P2',
    seoAction: 'product-page',
    geometryFeatures: [
      'Two different interfaces on one body',
      'Steps between the interfaces and a combined bolt system',
      'Machined sealing faces at both ends',
    ],
    buyers: ['Project buyers', 'Equipment retrofit buyers', 'Maintenance and replacement buyers'],
    purchasePath: 'maintenance-replacement',
    longTailKeywords: [
      'Titanium Adapter Flanges',
      'Custom Titanium Adapter Flange to Drawing',
    ],
    typicalDrawings: [
      'Body carrying two bolt patterns that differ in diameter, hole count or pitch',
      'Step or shoulder between the two interfaces, with a separate note of which face seals',
      'Sealing face at each end, and a bore or passage that has to line up through the step',
    ],
    applications: [
      'Connecting two flanged items that share no common standard, without replacing either line',
      'Retrofits where an existing pipeline has to meet a new equipment flange',
      'Repair and maintenance work where the original adapter has been lost and the drawing has to be reconstructed',
    ],
    toleranceFocus: [
      'Coaxiality of the two interfaces — an adapter that is not coaxial leaks or binds',
      'Flatness of the sealing face at each end, and its perpendicularity to the bore',
      'Position of the second bolt pattern relative to the first, which is the part that makes it an adapter',
    ],
    inspectionFocus: [
      'Coaxiality and runout between the two interfaces, measured as one assembly',
      'Bolt-pattern position and diameter on each end',
      'Sealing-face flatness and bore condition on both ends',
    ],
    materialForms: [
      'Disc or stepped blank cut from bar, machined on both ends',
      'Forged or cast blank where a two-step profile is easier to make near-net',
      'Customer-supplied blank where only the faces and the bolt patterns are machined',
    ],
    processNote:
      'Two interfaces on one body increase the turning share; this has to be checked against the 3/4-axis route before quoting.',
    riskNote:
      'Standard-compliance wording must not be used for a custom geometry, and the demand distinction against adapter plates is unverified.',
  },
  {
    slug: 'titanium-robot-mounting-bases',
    nameEn: 'Titanium Robot Mounting Bases',
    nameZh: '钛合金机械臂安装座',
    familySlug: 'tooling-fixtures-end-effectors',
    attribute: 'custom-to-drawing',
    reviewStatus: 'review_required',
    priority: 'P2',
    seoAction: 'product-page',
    geometryFeatures: [
      'Plate or block form with mounting holes on multiple faces',
      'Locating features and datum reference',
      'Interface matched to a robot base',
    ],
    buyers: ['Automation equipment builders', 'Robot integrators'],
    purchasePath: 'oem-repeat',
    longTailKeywords: [
      'Titanium Robot Mounting Bases',
      'Custom Titanium Robot Base Plate',
    ],
    typicalDrawings: [
      'Plate or block with a mounting hole pattern on the top face matching the robot base interface',
      'Second hole group on the side or underside for bolting the base onto the machine structure',
      'Locating pin hole or dowel boss, plus a marked datum face used to set the robot zero',
    ],
    applications: [
      'Mounting a robot or linear axis onto a machine frame where added mass loads the structure',
      'Building a repeatable end-of-line fixture base where the robot must return to the same position',
      'Automation cells installed in corrosive or washdown areas where the base is in the splash zone',
    ],
    toleranceFocus: [
      'Position of the robot interface hole pattern against the locating feature — this sets repeatability',
      'Flatness and perpendicularity of the robot interface face',
      'Position of the secondary hole group relative to the robot interface, which controls how the base sits on the frame',
    ],
    inspectionFocus: [
      'Robot-interface hole pattern position and diameter, reported against the locating feature',
      'Flatness and perpendicularity of the interface face',
      'Position of the secondary hole group and the condition of the locating pin hole',
    ],
    materialForms: [
      'Plate blank cut from bar or sheet',
      'Block blank when the base has to carry a cantilevered load',
      'Customer-supplied plate where only the interface faces are machined',
    ],
    processNote:
      'Plate and block geometry with a hole system — comfortably within 3/4-axis scope.',
    riskNote:
      'Geometry and purchase scenario are clear, but it is unknown whether the customer actually specifies Grade 5.',
  },
  {
    slug: 'titanium-milled-shafts',
    nameEn: 'Titanium Milled Shafts',
    nameZh: '钛合金带铣削特征轴类',
    familySlug: 'custom-mechanical-components',
    attribute: 'custom-to-drawing',
    reviewStatus: 'excluded',
    priority: 'P3',
    seoAction: 'defer',
    geometryFeatures: [
      'Shaft body with milled flats, keyways or cross holes',
      'End mounting faces and transverse slots',
      'Turned journals and shoulders',
    ],
    buyers: ['Machinery manufacturers', 'Replacement part buyers', 'Special mechanism makers'],
    purchasePath: 'maintenance-replacement',
    longTailKeywords: ['Titanium Milled Shafts', 'Titanium Shafts with Milled Flats or Keyways'],
    processNote:
      'The shaft body is normally turned; milling is only one operation in the route. Without accepting turning in the route this is not a milling product.',
    riskNote:
      'Excluded from the product library. It attracts inquiries beyond the confirmed process scope and would pull in tolerance, coaxiality and runout commitments that are not part of the current route.',
  },
  {
    slug: 'titanium-custom-fixtures',
    nameEn: 'Titanium Custom Fixtures',
    nameZh: '钛合金专用夹具',
    familySlug: 'tooling-fixtures-end-effectors',
    attribute: 'custom-to-drawing',
    reviewStatus: 'review_required',
    priority: 'P3',
    seoAction: 'defer',
    geometryFeatures: [
      'Plate, block and shallow slot structures',
      'Locating and clamping hole systems',
      'Lightweight pockets for weight reduction',
    ],
    buyers: ['Fixture builders', 'Equipment R&D teams', 'Automation integrators'],
    purchasePath: 'new-development',
    longTailKeywords: ['Titanium Custom Fixtures', 'Custom Titanium Jig and Fixture Parts'],
    processNote:
      'Regular blocks and plates are within scope; complex fixture frames require an engineering review.',
    riskNote:
      'The demand is broad and would attract both non-titanium inquiries and complex tooling work that is outside the current process scope.',
  },
  {
    slug: 'titanium-structural-plates',
    nameEn: 'Titanium Structural Plates',
    nameZh: '钛合金结构连接板',
    familySlug: 'mounting-structural-components',
    attribute: 'custom-to-drawing',
    reviewStatus: 'review_required',
    priority: 'P3',
    seoAction: 'defer',
    geometryFeatures: [
      'Flat plate outline with through holes, counterbores and threaded holes',
      'Lightening pockets on structural faces',
      'Edge chamfers and datum reference edges',
    ],
    buyers: ['Equipment structural builders', 'Lightweight equipment makers'],
    purchasePath: 'oem-repeat',
    longTailKeywords: ['Titanium Structural Plates', 'Custom Titanium Structural Connection Plates'],
    processNote:
      'Flat plate geometry with a hole system — 3-axis work with 4-axis indexing for the second face.',
    riskNote:
      'Weight-reduction motivation is only relevant where the customer has confirmed it; aluminium or steel may be more economical without that requirement.',
  },
  {
    slug: 'titanium-sensor-brackets',
    nameEn: 'Titanium Sensor Brackets',
    nameZh: '钛合金传感器支架',
    familySlug: 'mounting-structural-components',
    attribute: 'custom-to-drawing',
    reviewStatus: 'review_required',
    priority: 'P3',
    seoAction: 'defer',
    geometryFeatures: [
      'Thin-sheet folded or bracketed form',
      'Mounting holes and a local pocket for the sensor body',
      'Angled or offset mounting face',
    ],
    buyers: ['Automation and instrumentation builders', 'Sensor OEMs'],
    purchasePath: 'new-development',
    longTailKeywords: ['Titanium Sensor Brackets', 'Custom Titanium Sensor Mounting Bracket'],
    processNote:
      'Thin-sheet forms with a few features; sheet thickness and spring-back behaviour need to be reviewed.',
    riskNote:
      'Closely related to mounting brackets; an independent page risks overlapping with the P1 bracket entry.',
  },
  {
    slug: 'titanium-hinge-mounts',
    nameEn: 'Titanium Hinge Mounts',
    nameZh: '钛合金铰链座',
    familySlug: 'mounting-structural-components',
    attribute: 'custom-to-drawing',
    reviewStatus: 'review_required',
    priority: 'P3',
    seoAction: 'defer',
    geometryFeatures: [
      'Two side lugs with a pin hole',
      'Mounting holes on both lugs',
      'Body thickness and fillet at the pin bore',
    ],
    buyers: ['Machinery makers', 'Special mechanism builders'],
    purchasePath: 'new-development',
    longTailKeywords: ['Titanium Hinge Mounts', 'Titanium Hinge Bracket to Drawing'],
    processNote:
      'Two-lug bodies with a pin bore — within 3/4-axis scope, with the pin bore position as the critical feature.',
    riskNote:
      'Pin-bore fit and hole position relative to the mounting face must be agreed before production.',
  },
  {
    slug: 'titanium-junction-box-housings',
    nameEn: 'Titanium Junction Box Housings',
    nameZh: '钛合金接线盒壳体',
    familySlug: 'blocks-housings-manifolds',
    attribute: 'custom-to-drawing',
    reviewStatus: 'review_required',
    priority: 'P3',
    seoAction: 'defer',
    geometryFeatures: [
      'Box body with a cover interface',
      'Sealing groove and mounting holes',
      'Cable entry and clearance features',
    ],
    buyers: ['Industrial equipment makers', 'Marine and offshore equipment makers'],
    purchasePath: 'oem-repeat',
    longTailKeywords: ['Titanium Junction Box Housings', 'Titanium Junction Enclosure to Drawing'],
    processNote:
      'Box bodies with a cover interface and cable entries stay inside a simple prismatic envelope.',
    riskNote:
      'Sealing-groove geometry and wall thickness around entries need a review before a tolerance commitment.',
  },
  {
    slug: 'titanium-actuator-mounts',
    nameEn: 'Titanium Actuator Mounts',
    nameZh: '钛合金阀门执行器支座',
    familySlug: 'blocks-housings-manifolds',
    attribute: 'custom-to-drawing',
    reviewStatus: 'review_required',
    priority: 'P3',
    seoAction: 'defer',
    geometryFeatures: [
      'Regular block body with a mounting pattern',
      'Interface connection face with a locating feature',
      'Through holes and threaded holes for the actuator',
    ],
    buyers: ['Automation equipment makers', 'Valve system integrators'],
    purchasePath: 'oem-repeat',
    longTailKeywords: ['Titanium Actuator Mounts', 'Titanium Valve Actuator Mounting Block'],
    processNote:
      'Regular block geometry with a hole system — a straightforward milling case.',
    riskNote:
      'Interface compatibility with the actuator must be confirmed against the existing equipment.',
  },
  {
    slug: 'titanium-instrument-enclosures',
    nameEn: 'Titanium Instrument Enclosures',
    nameZh: '钛合金仪器保护壳',
    familySlug: 'blocks-housings-manifolds',
    attribute: 'custom-to-drawing',
    reviewStatus: 'review_required',
    priority: 'P3',
    seoAction: 'defer',
    geometryFeatures: [
      'Regular outer form with a shallow cavity',
      'Mounting faces and interface holes',
      'Cover interface and fastener pattern',
    ],
    buyers: ['Instrument makers', 'R&D prototype teams'],
    purchasePath: 'new-development',
    longTailKeywords: ['Titanium Instrument Enclosures', 'Titanium Instrument Protection Housing'],
    processNote:
      'Shallow-cavity bodies with regular outer faces are within 3/4-axis scope.',
    riskNote:
      'Overlaps with sensor housings; the distinction between the two categories needs to be defined before either gets a dedicated page.',
  },
  {
    slug: 'titanium-mating-flanges',
    nameEn: 'Titanium Mating Flanges',
    nameZh: '钛合金连接法兰',
    familySlug: 'flanges-plates-interfaces',
    attribute: 'standard-interface-custom',
    reviewStatus: 'review_required',
    priority: 'P3',
    seoAction: 'defer',
    geometryFeatures: [
      'Flange face with a machined bolt system',
      'Connection structure and locating features',
      'Sealing face finish to the drawing callout',
    ],
    buyers: ['Equipment makers', 'Replacement part buyers'],
    purchasePath: 'oem-repeat',
    longTailKeywords: ['Titanium Mating Flanges', 'Titanium Mating Flange to Drawing'],
    processNote:
      'Flange faces and hole systems are machinable, but the interface must be confirmed against the mating part.',
    riskNote:
      'Overlaps with mounting and adapter flanges; a dedicated page needs a clearly distinct interface and search intent.',
  },
  {
    slug: 'titanium-pipe-mounting-plates',
    nameEn: 'Titanium Pipe Mounting Plates',
    nameZh: '钛合金管路安装板',
    familySlug: 'flanges-plates-interfaces',
    attribute: 'custom-to-drawing',
    reviewStatus: 'review_required',
    priority: 'P3',
    seoAction: 'defer',
    geometryFeatures: [
      'Flat plate with a pipe clamp hole pattern',
      'Mounting hole system for the skid or support structure',
      'Clearance features around the pipe line',
    ],
    buyers: ['Pipe installation contractors', 'Equipment maintenance teams'],
    purchasePath: 'maintenance-replacement',
    longTailKeywords: ['Titanium Pipe Mounting Plates', 'Titanium Pipe Support Plate to Drawing'],
    processNote:
      'Plate geometry with two hole patterns — within 3/4-axis scope.',
    riskNote:
      'Clamp-hole spacing must match the pipe line it supports; fit is confirmed from the drawing rather than from a standard.',
  },
  {
    slug: 'titanium-gripper-adapter-blocks',
    nameEn: 'Titanium Gripper Adapter Blocks',
    nameZh: '钛合金夹持转接块',
    familySlug: 'tooling-fixtures-end-effectors',
    attribute: 'custom-to-drawing',
    reviewStatus: 'review_required',
    priority: 'P3',
    seoAction: 'defer',
    geometryFeatures: [
      'Regular block with an interface on each side',
      'Mounting hole system on both faces',
      'Locating features for repeatable gripper alignment',
    ],
    buyers: ['Robot and gripper integrators', 'Special equipment makers'],
    purchasePath: 'oem-repeat',
    longTailKeywords: ['Titanium Gripper Adapter Blocks', 'Titanium Gripper Adapter Block to Drawing'],
    processNote:
      'Two-sided block geometry — 3-axis with a second setup, or 4-axis indexing.',
    riskNote:
      'Both interfaces must be verified against the gripper body and the workpiece fixture.',
  },
  {
    slug: 'titanium-lightweight-tooling-components',
    nameEn: 'Titanium Lightweight Tooling Components',
    nameZh: '钛合金轻量化工装部件',
    familySlug: 'tooling-fixtures-end-effectors',
    attribute: 'custom-to-drawing',
    reviewStatus: 'review_required',
    priority: 'P3',
    seoAction: 'defer',
    geometryFeatures: [
      'Plate and regular block forms',
      'Shallow weight-reduction pockets',
      'Machined locating and mounting features retained around the pockets',
    ],
    buyers: ['High-end equipment makers', 'R&D project teams'],
    purchasePath: 'new-development',
    longTailKeywords: [
      'Titanium Lightweight Tooling Components',
      'Lightweight Titanium Fixture Parts',
    ],
    processNote:
      'Shallow pockets in flat or block forms are within 3/4-axis scope.',
    riskNote:
      'Weight reduction only justifies titanium where the customer confirms a mass target; a pocket that weakens a locating face must be reviewed.',
  },
  {
    slug: 'titanium-mechanical-adapters',
    nameEn: 'Titanium Mechanical Adapters',
    nameZh: '钛合金机械转接座',
    familySlug: 'custom-mechanical-components',
    attribute: 'custom-to-drawing',
    reviewStatus: 'review_required',
    priority: 'P3',
    seoAction: 'defer',
    geometryFeatures: [
      'Multi-face mounting structure with steps',
      'Hole systems referencing more than one interface',
      'Datum features for assembly alignment',
    ],
    buyers: ['Equipment retrofit buyers', 'Mechanical system integrators'],
    purchasePath: 'new-development',
    longTailKeywords: ['Titanium Mechanical Adapters', 'Custom Titanium Mechanical Adapter to Drawing'],
    processNote:
      'Multi-face structures are handled by 4-axis indexing or repeat fixturing; complexity is judged per drawing.',
    riskNote:
      'Multi-face geometry with several hole systems requires a per-drawing manufacturability check before a route is committed.',
  },
  {
    slug: 'titanium-milled-linkage-shafts',
    nameEn: 'Titanium Milled-Linkage Shafts',
    nameZh: '钛合金带铣削特征的连接轴',
    familySlug: 'custom-mechanical-components',
    attribute: 'custom-to-drawing',
    reviewStatus: 'excluded',
    priority: 'P3',
    seoAction: 'defer',
    geometryFeatures: [
      'Shaft body with an end mounting face',
      'Transverse holes and milled slots',
      'Turned journal sections',
    ],
    buyers: ['Mechanical mechanism makers', 'Special equipment makers'],
    purchasePath: 'maintenance-replacement',
    longTailKeywords: ['Titanium Milled-Linkage Shafts', 'Titanium Linkage Shaft with Cross Holes'],
    processNote:
      'The shaft body is normally turned; milling is a secondary operation in the route.',
    riskNote:
      'Excluded from the product library for the same reason as titanium-milled-shafts — the turning share puts it outside the confirmed process route.',
  },
  {
    slug: 'titanium-linkage-components',
    nameEn: 'Titanium Linkage Components',
    nameZh: '钛合金机械连接件',
    familySlug: 'custom-mechanical-components',
    attribute: 'custom-to-drawing',
    reviewStatus: 'review_required',
    priority: 'P3',
    seoAction: 'defer',
    geometryFeatures: [
      'Regular block with lugs and pin holes',
      'Mounting holes and locating features',
      'Machined mating faces between connected members',
    ],
    buyers: ['Machinery makers', 'R&D project teams'],
    purchasePath: 'new-development',
    longTailKeywords: ['Titanium Linkage Components', 'Titanium Mechanical Linkage Parts to Drawing'],
    processNote:
      'Blocks, lugs and pin holes are standard milling features.',
    riskNote:
      'Pin-hole position relative to the mating faces governs assembly fit and must be agreed before production.',
  },

  /* ---------- 聚焦类目：Titanium Brake & Frame Parts ----------
   * 全部保持 review_required：在取得供应商书面报价前，
   * 不宣称任何一条已 qualified。 */

  {
    slug: 'titanium-post-mount-160-brake-tab',
    nameEn: 'Titanium Post Mount 160 Brake Tab',
    nameZh: '钛合金 Post Mount 160 刹车安装片',
    familySlug: 'brake-frame-parts',
    attribute: 'standard-interface-custom',
    reviewStatus: 'review_required',
    priority: 'P1',
    seoAction: 'product-page',
    geometryFeatures: [
      'Plate body with a stepped or radiused transition between the frame interface and the caliper interface',
      'Bolt hole pattern drilled and tapped or counterbored exactly as the drawing states',
      'Machined flat mounting face for the caliper, with the parallel face finished in the same setup',
      'Relieved corners and radiused edges where the drawing calls them out to control stress concentration',
    ],
    buyers: [
      'Custom frame builders',
      'Small bicycle brands',
      'Bicycle component brands',
      'Frame repair workshops',
    ],
    purchasePath: 'new-development',
    longTailKeywords: [
      'Custom Titanium Post Mount 160 Brake Tab',
      'Titanium Brake Tab CNC Machined',
      'Grade 5 Titanium Post Mount Brake Tab to Drawing',
    ],
    typicalDrawings: [
      'Two-dimensional outline of the tab with the mounting-hole positions dimensioned from a stated datum',
      'Post mount interface dimensions and the caliper bolt circle taken from the drawing, not from a catalogue',
      'Thickness, flatness callout on the caliper face and a chamfer or radius on every exposed edge',
      'Material grade and surface treatment stated on the drawing, with the tapped hole sizes listed',
    ],
    applications: [
      'Post mount disc brake caliper mounting on a titanium or aluminium frame',
      'Frame development prototypes where the brake interface is still being validated',
      'Interface redesign when the caliper standard or rotor position changes',
      'Replacement tabs for a damaged or worn frame interface',
    ],
    toleranceFocus: [
      'Flatness and parallelism of the caliper mounting face against the frame-side datum',
      'Position of the caliper bolt hole pattern relative to the interface centre',
      'Thickness of the plate in the caliper region, where pad clearance depends on it',
      'Corner radii and edge breaks that the drawing specifies to control stress concentration',
    ],
    inspectionFocus: [
      'Hole position and diameter across the pattern, reported per feature against the drawing datums',
      'Flatness of the caliper face and its parallelism to the frame-side face',
      'Tap condition or thread pitch diameter on the specified threaded holes',
      'Overall thickness and edge condition on the finished profile',
    ],
    materialForms: [
      'Grade 5 (Ti-6Al-4V) plate, cut to the drawing thickness',
      'Bead-blasted or as-machined surface, passivated where the drawing requires it',
    ],
    processNote:
      'Plate geometry with a hole pattern and two machined faces — inside 3-axis / 4-axis milling scope. Where the drawing calls for a welded boss rather than a machined one, the welding route and the post-weld re-inspection are confirmed in writing before production.',
    riskNote:
      'The interface has to match the caliper and the frame exactly, so the drawing and the mating standard are reviewed before quotation. Weld-built variants are only taken after the supplier confirms the welding route in writing.',
  },
  {
    slug: 'titanium-iso-mitered-brake-tab',
    nameEn: 'Titanium ISO Mitered Brake Tab',
    nameZh: '钛合金 ISO 斜接刹车安装片',
    familySlug: 'brake-frame-parts',
    attribute: 'standard-interface-custom',
    reviewStatus: 'review_required',
    priority: 'P1',
    seoAction: 'family-page',
    geometryFeatures: [
      'Mitered plate body with two planes meeting at an angle',
      'ISO brake-mount interface with the standard hole pattern',
      'Machined seat face for the caliper body',
    ],
    buyers: ['Custom frame builders', 'Bicycle component brands'],
    purchasePath: 'new-development',
    longTailKeywords: ['Titanium ISO Mitered Brake Tab', 'ISO Brake Tab Machined to Drawing'],
    processNote:
      'Two planar faces at an angle with a hole pattern — 3-axis milling in two setups, or a single setup on a 4-axis table.',
    riskNote:
      'The miter angle and the flatness of the seat face decide whether the caliper sits square; both are read from the drawing.',
  },
  {
    slug: 'titanium-flat-mount-brake-boss',
    nameEn: 'Titanium Flat-Mount Brake Boss',
    nameZh: '钛合金 Flat-Mount 刹车凸台',
    familySlug: 'brake-frame-parts',
    attribute: 'standard-interface-custom',
    reviewStatus: 'review_required',
    priority: 'P2',
    seoAction: 'family-page',
    geometryFeatures: [
      'Boss body carrying the flat-mount interface hole pattern',
      'Machined seat and register faces for the caliper',
      'Fillet at the boss-to-tube transition',
    ],
    buyers: ['Custom frame builders', 'Frame repair workshops'],
    purchasePath: 'new-development',
    longTailKeywords: ['Titanium Flat-Mount Brake Boss', 'Flat Mount Brake Boss to Drawing'],
    processNote:
      'A boss on a tube interface with a standard hole pattern — prismatic geometry within 3/4-axis milling scope.',
    riskNote:
      'The register face and the fillet at the tube transition decide the fit; both are confirmed against the drawing and the mating tube.',
  },
  {
    slug: 'titanium-brake-caliper-adapters',
    nameEn: 'Titanium Brake Caliper Adapters',
    nameZh: '钛合金刹车卡钳转接件',
    familySlug: 'brake-frame-parts',
    attribute: 'custom-to-drawing',
    reviewStatus: 'review_required',
    priority: 'P1',
    seoAction: 'family-page',
    geometryFeatures: [
      'Adapter plate bridging a frame interface and a caliper interface',
      'Two hole groups with different spacing and different centre heights',
      'Stepped or relieved underside to clear the frame and the rotor',
    ],
    buyers: [
      'Custom frame builders',
      'Bicycle brands with in-house hardware',
      'Frame repair workshops',
    ],
    purchasePath: 'new-development',
    longTailKeywords: ['Titanium Brake Caliper Adapters', 'Custom Titanium Caliper Adapter Plate'],
    processNote:
      'A flat plate with two hole systems — 3-axis milling in two setups, with the underside relief machined before the holes are finished.',
    riskNote:
      'Both interfaces must be verified against the caliper body and the frame, and the rotor clearance confirmed before production.',
  },

  {
    slug: 'titanium-flat-mount-dropout-plate',
    nameEn: 'Titanium Flat-Mount Dropout Plate',
    nameZh: '钛合金 Flat-Mount 尾钩片',
    familySlug: 'brake-frame-parts',
    attribute: 'standard-interface-custom',
    reviewStatus: 'review_required',
    priority: 'P2',
    seoAction: 'family-page',
    geometryFeatures: [
      'Dropout plate with the flat-mount axle interface',
      'Thin section with a machined slot or bore',
      'Chainstay clearance relief around the opening',
    ],
    buyers: ['Custom frame builders', 'Bicycle component brands'],
    purchasePath: 'new-development',
    longTailKeywords: ['Titanium Flat-Mount Dropout Plate', 'Titanium Dropout Plate to Drawing'],
    processNote:
      'Thin plate with a slot and a hole pattern — within milling scope, but distortion during machining has to be reviewed.',
    riskNote:
      'Thin sections in titanium move after material removal; the drawing thickness and the supported area are reviewed before production.',
  },
  {
    slug: 'titanium-sliding-dropout-plate',
    nameEn: 'Titanium Sliding Dropout Plate',
    nameZh: '钛合金滑动尾钩片',
    familySlug: 'brake-frame-parts',
    attribute: 'custom-to-drawing',
    reviewStatus: 'review_required',
    priority: 'P3',
    seoAction: 'family-page',
    geometryFeatures: [
      'Dropout body with a sliding adjustment slot',
      'Adjustment screw interface and a lock-off feature',
      'Thin plate section with a machined opening',
    ],
    buyers: ['Custom frame builders', 'Bicycle component brands'],
    purchasePath: 'new-development',
    longTailKeywords: ['Titanium Sliding Dropout Plate', 'Sliding Dropout Machined to Drawing'],
    processNote:
      'A thin plate with an open slot and a threaded feature — milling scope, with the slot distortion reviewed against the drawing.',
    riskNote:
      'The adjustment slot has to stay within its position tolerance after heat treatment or cleaning; the drawing callout decides whether this part is acceptable for your use.',
  },
];

/**
 * 询盘处理方式。
 * - refer —— 转介给该工艺更擅长的合作方，Titolum 仍持有图纸与交付；
 * - joint-route —— 与合作方联合完成（多轴、粉末冶金、焊接等），
 *   Titolum 负责评审、报价与检验文档；
 * - engineering-review —— 可以做，但必须先做工程评审。
 *
 * 注意：这里不再有 "reject"。逐条写"不做"等于替自己关门；
 * 每一类都有明确的处理方式，由评审阶段与客户确认。
 */
export type ScreeningAction = 'refer' | 'joint-route' | 'engineering-review';

/** 特征级处理规则 —— 询盘评审用，不作为产品条目。 */
export interface ScreeningRule {
  /** 触发规则的产品或特征。 */
  item: string;
  /** 为什么走这条路线。 */
  reason: string;
  /** 处理方式。 */
  action: ScreeningAction;
}

/**
 * 评审时会和你讨论的典型产品 / 特征。
 * 这张表是询盘评审规则，而不只是网站上的免责声明。
 */
export const INQUIRY_SCREENING_RULES: ScreeningRule[] = [
  {
    item: 'Pure cylindrical shafts, stepped shafts and precision bushes',
    reason:
      'The main operation is turning, usually with coaxiality, roundness and fit requirements.',
    action: 'refer',
  },
  {
    item: 'High-precision bearing bores',
    reason:
      'Typically involve precision boring, grinding and strict fit tolerances — quoted with a partner who runs that process.',
    action: 'refer',
  },
  {
    item: 'Complex spatial surfaces and closed impellers',
    reason:
      'Require multi-axis simultaneous tool paths, special fixturing and dedicated inspection — routed to a multi-axis partner and delivered as one order.',
    action: 'joint-route',
  },
  {
    item: 'Deep-cavity thin-wall parts deeper than three times the diameter',
    reason:
      'Stiffness, chip evacuation, tool interference and distortion risk are high — a dedicated engineering review settles the strategy before quoting.',
    action: 'engineering-review',
  },
  {
    item: 'Cold-formed volume bolts',
    reason:
      'The manufacturing process is cold heading and thread rolling — quoted with a forming partner and delivered against the same drawing.',
    action: 'joint-route',
  },
  {
    item: 'Complex flow-channel parts requiring strict sealing',
    reason:
      'Machining accuracy is not a guarantee of leak, flow or sealing performance — the sealing route and the test plan are agreed at review stage.',
    action: 'engineering-review',
  },
  {
    item: 'High-precision thin-wall housings',
    reason:
      'Prone to distortion; dimensional stability depends on machining sequence and fixtures — the sequence is planned and agreed per drawing.',
    action: 'engineering-review',
  },
  {
    item: 'Structural parts requiring special heat treatment or forging certification',
    reason:
      'The certification route is decided with the partner who performs it, and the documentation is issued as part of the order.',
    action: 'joint-route',
  },
];

/**
 * 标准件中的典型陷阱 —— 供页面文案与销售说明调用，
 * 避免把标准制造要求简化为"加工几个孔"。
 */
export const STANDARD_PART_PITFALLS: ScreeningRule[] = [
  {
    item: 'Standard bolts',
    reason:
      'Do not list standard hex-socket bolts as a core milling product. Side holes, special heads or non-standard structures can be taken as custom parts, but thread, heat treatment and strength class requirements must be confirmed.',
    action: 'engineering-review',
  },
  {
    item: 'Standard bushes',
    reason:
      'A standard size does not make a bush a milling product. Most cylindrical bushes are turned; only special structures with milled features may fit.',
    action: 'engineering-review',
  },
  {
    item: 'Standard flanges',
    reason:
      'Confirm the standard scope, material specification, pressure rating, manufacturing route and inspection requirements together. Hole pattern machining is only part of it.',
    action: 'engineering-review',
  },
  {
    item: 'Standard tolerance',
    reason:
      'General machining tolerance is not an unconditional guarantee on every dimension. Sealing faces, mating holes, datum dimensions and key position callouts are reviewed feature by feature.',
    action: 'engineering-review',
  },
];

/** 行业入口 —— 作为应用解决方案与关键词入口，而不是产品目录主干。 */
export interface IndustryEntry {
  /** 行业名称。 */
  industry: string;
  /** 值得切入的零件。 */
  parts: string;
  /** 典型采购场景。 */
  purchaseScenario: string;
  /** 长尾关键词方向。 */
  keywordDirection: string;
  /** 优先级。 */
  priority: 'high' | 'medium-high' | 'medium';
  /** 是否需要严格审查（材料规范、体系、追溯性等）。 */
  strictReview: boolean;
}

/**
 * 行业优先级。
 * 基于材料、零件几何与采购场景的适配度筛选，
 * 不是经过市场规模统计后的需求排名。
 */
export const INDUSTRY_PRIORITY: IndustryEntry[] = [
  {
    industry: 'Industrial automation',
    parts: 'Brackets, mounting bases, gripper fingers, locating blocks',
    purchaseScenario: 'Equipment integration, line retrofit, OEM repeat orders',
    keywordDirection: 'custom titanium automation parts; titanium robotic gripper fingers',
    priority: 'high',
    strictReview: false,
  },
  {
    industry: 'Special equipment and machinery manufacturing',
    parts: 'Mounting plates, adapter blocks, housings, manifolds',
    purchaseScenario: 'New equipment development, spare replacement, repeat production',
    keywordDirection: 'custom titanium machine components; titanium mounting brackets',
    priority: 'high',
    strictReview: false,
  },
  {
    industry: 'Industrial instruments and sensors',
    parts: 'Sensor housings, mounting bases, interface plates',
    purchaseScenario: 'R&D prototypes, small-volume OEM',
    keywordDirection: 'titanium sensor housing; titanium instrument mounting bracket',
    priority: 'high',
    strictReview: false,
  },
  {
    industry: 'Racing and high-performance machinery',
    parts: 'Adapter plates, mounting brackets, fixtures',
    purchaseScenario: 'Modification, prototype development, small repeat batches',
    keywordDirection: 'custom titanium adapter plate; titanium racing brackets',
    priority: 'medium-high',
    strictReview: false,
  },
  {
    industry: 'Marine and ship equipment',
    parts: 'Mounting bases, structural connections, interface plates',
    purchaseScenario: 'Corrosion-exposed equipment, maintenance replacement',
    keywordDirection: 'Grade 5 titanium marine mounting brackets; titanium marine components',
    priority: 'medium',
    strictReview: false,
  },
  {
    industry: 'Aerospace development',
    parts: 'Structural brackets, connection parts, mounting bases',
    purchaseScenario: 'Prototypes, ground testing, non-flight-critical parts',
    keywordDirection: 'Grade 5 titanium aerospace prototype brackets',
    priority: 'medium',
    strictReview: true,
  },
  {
    industry: 'Medical equipment',
    parts: 'Non-implant equipment housings, mounting bases, instrument parts',
    purchaseScenario: 'Equipment development, instrument OEM',
    keywordDirection: 'titanium medical equipment components; titanium instrument housings',
    priority: 'medium',
    strictReview: true,
  },
];

/** 采购路径 —— 判断订单价值与复购可能性。 */
export interface PurchasePathEntry {
  path: PurchasePath;
  /** 路径描述。 */
  description: string;
  /** 适合的候选产品。 */
  suitableProducts: string;
  /** 需要验证的关键问题。 */
  keyQuestions: string;
}

/**
 * 三类采购路径。
 * 轻资产 B2B 模式下，新项目研发与 OEM 配套值得优先验证。
 */
export const PURCHASE_PATHS: PurchasePathEntry[] = [
  {
    path: 'new-development',
    description: 'New project development → first sample → small batch.',
    suitableProducts: 'Brackets, adapter plates, sensor housings, gripper fingers',
    keyQuestions: 'Is there a drawing, a project stage and a follow-up purchasing plan?',
  },
  {
    path: 'oem-repeat',
    description: 'OEM equipment → repeat purchasing against the same drawing.',
    suitableProducts: 'Mounting blocks, manifold blocks, interface plates',
    keyQuestions:
      'Is there annual demand, repeat batches, and any qualification requirement you need us to meet?',
  },
  {
    path: 'maintenance-replacement',
    description: 'Equipment maintenance → replacement of an existing part.',
    suitableProducts: 'Mounting flanges, adapter flanges, interface plates',
    keyQuestions:
      'Is the original drawing available, is the material specified, and is there an urgent delivery requirement?',
  },
];

/** 长尾关键词模板。 */
export interface KeywordTemplate {
  /** 模板名。 */
  pattern: string;
  /** 示例。 */
  example: string;
}

/**
 * 关键词组合模板 —— 不使用覆盖面过宽但采购意图不具体的通用词。
 */
export const KEYWORD_TEMPLATES: KeywordTemplate[] = [
  { pattern: 'Product + material', example: 'Grade 5 Titanium Mounting Brackets' },
  { pattern: 'Product + customisation', example: 'Custom Titanium Manifold Blocks' },
  { pattern: 'Product + process', example: 'CNC Milled Titanium Adapter Plates' },
  { pattern: 'Product + industry', example: 'Titanium Robotic Gripper Fingers' },
  {
    pattern: 'Product + procurement intent',
    example: 'Custom Grade 5 Titanium Parts to Drawing',
  },
  {
    pattern: 'Product + quantity',
    example: 'Low Volume Titanium CNC Machined Components',
  },
  {
    pattern: 'Product + interface',
    example: 'Custom Titanium Flanges to ASME B16.5 Interface',
  },
];

/** 按 slug 取产品。 */
export function getPartProduct(slug: string): PartProduct | undefined {
  return PART_PRODUCTS.find((product) => product.slug === slug);
}

/** 按 slug 取产品族。 */
export function getPartProductFamily(slug: string): PartProductFamily | undefined {
  return PART_PRODUCT_FAMILIES.find((family) => family.slug === slug);
}

/** 取某产品族下的全部产品。 */
export function getProductsByFamily(familySlug: string): PartProduct[] {
  return PART_PRODUCTS.filter((product) => product.familySlug === familySlug);
}

/** 该产品是否拥有独立页面（仅 product-page 建页）。 */
export function isProductPage(product: PartProduct): boolean {
  return product.seoAction === 'product-page';
}

/**
 * 产品页 URL。
 *
 * 结构为 /parts/<产品族>/<产品>/ —— 族关键词与产品关键词同在一条 URL 内，
 * 且与面包屑、站点目录结构三者同构。
 */
export function getProductUrl(product: PartProduct): string {
  return `/parts/${product.familySlug}/${product.slug}/`;
}

/** 取某产品族下已独立建页的产品。 */
export function getProductPagesByFamily(familySlug: string): PartProduct[] {
  return getProductsByFamily(familySlug).filter(isProductPage);
}

/** 按评审状态取产品。 */
export function getProductsByStatus(status: ReviewStatus): PartProduct[] {
  return PART_PRODUCTS.filter((product) => product.reviewStatus === status);
}

/** 取已可公开推广的产品（qualified）。 */
export function getQualifiedProducts(): PartProduct[] {
  return getProductsByStatus('qualified');
}

/**
 * 取值得建立独立页面的候选产品。
 * 仅按建站处理方式筛选，不代表已验证搜索量。
 */
export function getSeoCandidates(): PartProduct[] {
  return PART_PRODUCTS.filter((product) => product.seoAction !== 'defer');
}
