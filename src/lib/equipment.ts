/**
 * Equipment chain — 供应链设备链与检测/焊接边界（数据层）。
 *
 * 依据：website_docs/钛合金CNC加工设备清单_Titanium-CNC-Equipment-List.docx
 *
 * 规则（与 capabilities.ts 一致，能力表述的唯一事实来源）：
 * - 只写设备"类型"与"用途"，不写台数、行程、精度、Ra、最小特征、冷却方式、
 *   产能与认证 —— 设备清单中这些参数全部为"待确认"，站点不得编造。
 * - 不写具体设备型号、厂商或供应商工厂名称。
 * - 车削设备属供应链既有配置，但对外口径维持现状：只公开 3/4 轴铣削能力，
 *   主工序为车削的回转体件转介；车削仅作为外购配套件（如桶形螺母）的来源。
 * - 检测边界必须写清：二维尺寸/轮廓/螺纹中径与硬度站内可检；
 *   三维形位公差（平面度、垂直度、同轴度等）需三坐标外协，询盘阶段即说明。
 * - 焊接边界必须写清：焊接篮具/装配件不承接；焊后成型的单件或小组件
 *   在供应商书面确认后承接，并注明焊后复检。
 *
 * 本文件不 import capabilities.ts，避免相互引用。
 */

export interface EquipmentItem {
  /** 设备类别（类型，不含型号）。 */
  type: string;
  /** 在钛材加工中的用途。 */
  application: string;
  /** 与对外能力口径的关系说明。 */
  scopeNote: string;
}

export interface ProcessChainStage {
  /** 工序名称。 */
  stage: string;
  /** 该工序在图纸加工中的作用。 */
  purpose: string;
  /** 该工序使用的设备类别。 */
  equipment: EquipmentItem[];
}

/** 工艺链 —— 按下料 → 铣削 → 焊接 → 检测的顺序编排。 */
export const PROCESS_CHAIN: ProcessChainStage[] = [
  {
    stage: 'Preparation — cutting and stress-relief preparation',
    purpose:
      'Plate, bar and section stock is cut to the drawing envelope and prepared for machining. Stress-relief preparation is agreed per grade and geometry.',
    equipment: [
      {
        type: 'Cutting and stock preparation',
        application:
          'Plate and bar cut to the drawing size, with edge and datum preparation ready for fixturing.',
        scopeNote: 'Stock preparation is included in the machining route.',
      },
    ],
  },
  {
    stage: 'Milling — 3-axis and 4-axis',
    purpose:
      'The main machining operation for this site: plate, block and prismatic parts with hole patterns, steps and machined faces.',
    equipment: [
      {
        type: 'Vertical machining centre (VMC)',
        application:
          'Milling, drilling and tapping of plate, block and prismatic parts. High spindle rigidity and adequate coolant are required for titanium to avoid edge break and work hardening.',
        scopeNote: 'This is the primary equipment type behind our 3-axis milling scope.',
      },
      {
        type: 'High-speed engraving and milling machine',
        application:
          'Finish milling of small parts, contouring, chamfering and surface detail with small cutters; suited to fine contours and thin sections.',
        scopeNote:
          'Supports small-part and thin-wall work inside the milling scope, subject to distortion review.',
      },
      {
        type: '4-station cam indexing table',
        application:
          'Multi-face and multi-station parts machined in one clamping, reducing repeat positioning and improving positional accuracy.',
        scopeNote: 'This is the equipment type behind our 4-axis milling scope.',
      },
    ],
  },
  {
    stage: 'Welding — optional, confirmed per order',
    purpose:
      'Pulse TIG welding under inert gas protection for titanium, used only where the drawing defines a welded construction.',
    equipment: [
      {
        type: 'Inverter DC pulse TIG welding machine',
        application:
          'Titanium welding with inert gas shielding; pulse control manages heat input for thin sections and small assemblies.',
        scopeNote:
          'Welding is not a catalogue service. Welded baskets and welded rack assemblies are not accepted; post-weld formed single parts and small sub-assemblies are considered only after written confirmation from the supplier.',
      },
    ],
  },
  {
    stage: 'Inspection and release',
    purpose:
      'Measurement and release before shipment: dimensional, contour, thread and material state, reported with the batch.',
    equipment: [
      {
        type: 'Automatic 2D optical video measuring system',
        application:
          'Two-dimensional dimensions, contours and thread pitch diameters; fast measurement for small-part batch sampling and first-article confirmation.',
        scopeNote:
          'Two-dimensional dimensional, contour and thread checks are carried out within the machining route.',
      },
      {
        type: 'Motorized digital Rockwell hardness tester',
        application:
          'Hardness confirmation on incoming material and after heat treatment, verifying material state and batch consistency.',
        scopeNote: 'Hardness is confirmed as part of material traceability.',
      },
      {
        type: 'Automatic thread inspection machine',
        application:
          'Automatic go / no-go thread inspection, allowing 100% checking on threaded parts for assembly interchangeability.',
        scopeNote: 'Threaded features are inspected against the drawing callout.',
      },
    ],
  },
];

/**
 * 检测能力边界 —— 站内可检 vs 需外协。
 * 三维形位公差必须写明外协，并在询盘阶段说明。
 */
export const INSPECTION_BOUNDARY = {
  inHouse: [
    'Two-dimensional dimensions and centre distances',
    'Contours, radii and profiles that a 2D optical measuring system can evaluate',
    'Thread pitch diameter and thread condition',
    'Material state by hardness check',
  ],
  outsourced: [
    'Flatness, perpendicularity, coaxiality and other three-dimensional form and position tolerances',
    'Complex profile and form measurements that require a coordinate measuring machine',
  ],
  note:
    'If your drawing calls for three-dimensional geometric tolerances, say so at enquiry stage so that coordinate measuring in the measurement laboratory can be arranged before quotation.',
} as const;

/**
 * 焊接能力边界 —— 明确承接与明确不承接。
 */
export const WELDING_BOUNDARY = {
  notAccepted: [
    'Welded baskets and welded rack assemblies — welding and assembly work rather than machined parts',
    'Any welded structure where the weld procedure, distortion control or post-weld responsibility cannot be confirmed in writing',
  ],
  conditionallyAccepted: [
    'Post-weld formed single parts and small sub-assemblies, such as brake tabs and dropouts, where the supplier confirms the welding route in writing before production',
  ],
  obligations: [
    'The welding route is confirmed in writing before quotation, not assumed',
    'Post-weld dimensional re-inspection of the welded features is part of the inspection plan',
    'Distortion caused by welding and the corrective machining route are agreed with you before production',
  ],
} as const;

/**
 * 参数确认状态 —— 设备清单中这些参数均为"待确认"，
 * 站点不得给出数字，只能说明确认方式。
 */
export const PENDING_PARAMETERS = [
  'Machine counts in the supplier network',
  'Milling travel and worktable size',
  'Achievable positional and repeatability accuracy',
  'Achievable surface roughness',
  'Minimum hole, slot and thread sizes',
  'Cooling method and pressure',
  'Monthly capacity and routine lead time',
  'Certification status of the suppliers used for each order',
] as const;

export const PENDING_PARAMETER_NOTE =
  'These parameters are confirmed per order against the machine data of the supplier actually running the job. We do not publish figures that have not been verified.';

