/**
 * geo-audit.config.mjs — GEO 审计规则集中配置
 *
 * 与 audit-geo.mjs 分离，便于跨站点复用或调整标准。
 * 零外部依赖：纯数据 ESM 模块，不含运行时逻辑。
 *
 * 口径（批次 8 确立）：
 * - 硬门槛三项：① 索引资格 ③ 事实与证据 ⑦ 实体一致性。
 * - ⑤ 来源可信度 15 分为可扣分项，实体/证据链/FAQ 一致性问题在此体现。
 */

export const SITE = 'https://titaniumcncmachining.com';

export const TITLE_MAX = 60;
export const TITLE_OK_MAX = 70;
export const DESC_MAX = 155;
export const DESC_OK_MAX = 170;

/** 目标词覆盖策略：核心词必中 + 其余命中比例下限。 */
export const KW_COVERAGE = { coreRequired: true, minRatio: 0.5 };

/* ---------- 红线：价格/成本金额 ---------- */

/**
 * 硬红线：出现金额数值即不通过。
 * 覆盖写法：符号在前（$100）、币种前缀（US$100 / HK$500）、
 * 代码在前（USD 100）、数字在前（1,200 USD / 500 euros）、
 * 金额与价格/成本同现（quoted at $100）。
 */
export const FORBIDDEN_HARD = [
  [/(?:^|[^A-Za-z])(?:US|HK|AU|A|CA|SG|NZ)?[$€£¥]\s?\d/i, '出现货币金额'],
  [/\b(USD|EUR|RMB|CNY|GBP|JPY)\s?\d/i, '出现货币金额'],
  [/\b\d[\d,.]*\s?(?:USD|EUR|RMB|CNY|GBP|JPY|dollars?|euros?|pounds?|yen)\b/i, '出现货币金额'],
  [/\b(price|cost|quote|quotation|budget)s?\s*(of|at|from|is|:)?\s*[$€£¥]\s?\d/i, '价格/成本与金额同现'],
  [/\bdiscount(s|ed|ing)?\b/i, '出现 discount'],
  [/\bmarkup\b/i, '出现 markup'],
  [/\bcheap(est)?\b/i, '出现 cheap'],
];

/** 软提示：仅描述报价结构，未出现金额，需人工确认。 */
export const FORBIDDEN_SOFT = [
  [/\bper[- ]piece price\b/i, '提及单件价格'],
  [/\bunit price\b/i, '提及单价字段'],
  [/\bprice list\b/i, '提及价目表'],
  [/\bprice range\b/i, '提及价格区间'],
  // 拒接清单式标题：站点口径是"这类件我们怎么走"，不是"我们不做 X"。
  [/\bwhat we do not (machine|make|do)\b/i, '出现拒接清单式标题'],
  [/\bwe do not machine\b/i, '出现拒接清单式表述'],
];

/** 否定语境（no prices / not price alone）与非金额语境需排除。 */
export const NEGATION = /\b(no|not|never|without|non|zero|cannot|don't|doesn't|before any)\b[^.]{0,26}$/i;

/* ---------- 事实块 ---------- */

/**
 * 事实判据按页面角色分层要求，避免用同一把尺子量所有页。
 * 正则设计原则：必须表达「事实答案」而非「词面出现」。
 */
export const FACTS = {
  /** 公差数值：任意 ±0.0x mm 公差值，不再锁死单一数值。 */
  toleranceNum: /±\s?0\.\d+\s?mm/,
  materialName: /\btitanium\b/i,
  materialGrade: /Grade\s?[2579]|Ti-6Al-4V|ASTM\s?B348|AMS\s?4928/i,
  /**
   * 批量：需带上下文或数量（batch size/range、N pcs/pieces、prototype/small/production batch），
   * 避免「we do not ship in bulk batches」这类否定句被误判为已回答批量。
   */
  batch:
    /\bbatch(?:es)?\s+(?:size|range|bands?)\b|\b(?:prototype|small|medium|large|production|repeat)(?:\s+to)?(?:\s+(?:prototype|small|medium|large|production|repeat))*\s+batch(?:es)?\b|\b\d+\s*(?:pcs|pieces|units?)\b|\bpcs\b|\bpieces\b/i,
  leadTime: /working days|lead time|manufacturing time/i,
  inspection: /first article inspection|\bFAI\b|dimensional (inspection )?report|material certificate/i,
  responseTime: /within (one|1) business day|engineering review|quotation/i,
  /** 生产资源表述：必须说明生产由制造合作伙伴承担（供应商身份）。 */
  manufacturingCluster:
    /manufacturing\s+partners?|production\s+partners?|supplier\s+network|manufacturing\s+cluster|plant\s+cluster|qualified\s+[\w\s]{0,30}?(plants?|cluster)/i,
  /** 尺寸边界：必须是加工包络语境（最大尺寸 / max envelope / OD 上限），而非任意 mm 数值。 */
  sizeLimit:
    /\bup to\s+(?:Ø\s*)?\d+(?:\s*[×x]\s*\d+)*\s*mm\b|\b(?:max(?:imum)?|largest|biggest)\s+[^.]{0,40}?\b(?:size|envelope|dimension|length|diameter|od|width|height)\b|\bmachining envelope\b/i,
  scopeBoundary: /do not machine|outside (our|the) scope|decline|refer(red)? out/i,
};

export const FACT_LABEL = {
  toleranceNum: '公差数值',
  materialName: '材料名称',
  materialGrade: '材料牌号',
  batch: '批量',
  leadTime: '交期',
  inspection: '检验文件',
  responseTime: '报价响应时效',
  manufacturingCluster: '生产资源表述',
  sizeLimit: '尺寸边界',
  scopeBoundary: '能力边界',
};

/** 各角色必须回答的采购事实。 */
export const ROLE_RULES = {
  home: { required: ['toleranceNum', 'materialName', 'batch', 'inspection'], minWords: 300 },
  product: {
    required: ['toleranceNum', 'materialGrade', 'batch', 'leadTime', 'inspection', 'responseTime'],
    minWords: 600,
  },
  family: {
    required: ['toleranceNum', 'materialGrade', 'batch', 'leadTime', 'inspection', 'responseTime'],
    minWords: 600,
  },
  'parts-hub': { required: ['toleranceNum', 'materialGrade', 'batch', 'inspection'], minWords: 500 },
  'materials-hub': { required: ['toleranceNum', 'materialGrade', 'batch', 'inspection'], minWords: 500 },
  material: { required: ['toleranceNum', 'materialGrade', 'batch', 'inspection'], minWords: 500 },
  'industries-hub': { required: ['toleranceNum', 'materialGrade', 'batch', 'inspection'], minWords: 500 },
  industry: { required: ['toleranceNum', 'materialGrade', 'batch', 'inspection'], minWords: 500 },
  service: { required: ['toleranceNum', 'materialName', 'leadTime', 'inspection'], minWords: 300 },
  rfq: { required: ['responseTime', 'materialName'], minWords: 200 },
  case: { required: ['toleranceNum', 'materialName', 'batch', 'leadTime', 'inspection'], minWords: 400 },
  'case-hub': { required: ['inspection'], minWords: 300 },
  trust: { required: [], minWords: 120 },
};

/* ---------- ⑦ 实体一致性 ---------- */

/** 禁止：把生产资产说成自有。 */
export const SELF_OWNED_CLAIMS = [
  [/\bwe\s+(own|operate|run)\s+(our\s+own\s+)?(titanium\s+)?(plants?|factories|machining\s+cent(?:er|re)s?|workshops?)\b/i, '声称自有生产设施'],
  [/\bour\s+own\s+(titanium\s+)?(plants?|factories|machining\s+cent(?:er|re)s?|workshops?)\b/i, '声称自有生产设施'],
  [/\bwe\s+(own|operate)\s+(our\s+own\s+)?(machining\s+)?(equipment|machines|machine\s+tools)\b/i, '声称自有加工设备'],
  [/\bour\s+own\s+(machining\s+)?(equipment|machines)\b/i, '声称自有加工设备'],
  [/\bwe\s+are\s+a\s+(titanium\s+)?(machining\s+)?(manufacturer|factory|machining\s+shop|producer)\b/i, '自称制造商/工厂（本站为供应商身份）'],
  [/\bwe\s+hold\s+and\s+operate\b/i, '声称控股并运营生产设施'],
  [/\bwe\s+maintain\s+our\s+own\s+(plant|factory|machine)/i, '声称自有生产设施'],
  [/\bour\s+(titanium\s+)?(plants|factories)\b/i, '声称自有生产设施'],
  [/\bTitanium\s+CNC\s+Machining\s+(Co\.|Ltd|Limited|Inc|Inc\.|Corporation)\b/i, '出现与本站品牌不同的实体名'],
];

/** 认证名 —— 出现本身不违规，判定主体后才决定。 */
export const CERTIFICATION_NAMES =
  /\bISO\s?9001\b|\bISO\s?13485\b|\bAS\s?9100[0-9A-Z]*\b|\bNADCAP\b|\bIATF\s?16949\b/i;

/**
 * 描述合作伙伴/供应商的归属词 —— 说明主体不是 Titolum。
 * 不含 plant：单独出现 plant 时主体可能仍是本方（"our plant"）。
 */
export const PARTNER_ATTRIBUTION =
  /\b(partners?|suppliers?|shops?|subcontract(?:ors?|ing)?|manufacturing\s+partner|contract\s+manufacturer)\b/i;

/** 描述 Titolum 自身的归属词 —— 说明主体是本站。 */
export const SELF_ATTRIBUTION =
  /\b(we|our|us|titolum|this\s+company|the\s+company)\b/i;

/* ---------- 证据链完整性 ---------- */

/** 证据链三要素：证据文件 / 交付时机 / 核验方式。 */
export const EVIDENCE_ELEMENTS = {
  evidence: {
    label: '证据文件',
    re: /material certificate|dimensional (inspection )?report|first article inspection|\bFAI\b|order acknowledgement|\bNDA\b|engineering review note|inspection plan/i,
  },
  timing: {
    label: '交付时机',
    re: /shipped with|before quotation|before any quotation|with the order|at enquiry|before production|issued with|before the drawing|on order placement/i,
  },
  verification: {
    label: '核验方式',
    re: /verif(y|ication)|how to check|check (the|each|it)|compare (it|each|the)|ask for/i,
  },
};

/** 需要满足证据链三要素的关键页。 */
export const EVIDENCE_CRITICAL_PAGES = new Set([
  '/about/',
  '/capabilities/',
  '/quality/',
  '/how-it-works/',
  '/titanium-cnc-machining-services/',
]);

/* ---------- 目标查询词 ---------- */

/** 各页面的目标查询词（人工映射，缩写/别名页不适用 slug 推导）。 */
export const TARGET_KEYWORDS = {
  '/rfq/': ['quotation', 'quote', 'rfq', 'drawing'],
  '/capabilities/': ['capabilit'],
  '/quality/': ['quality', 'inspection'],
  '/how-it-works/': ['process', 'workflow', 'how'],
  '/contact/': ['contact'],
  '/about/': ['about', 'titanium', 'supplier'],
  '/parts/': ['part', 'titanium', 'machin'],
  '/case-studies/': ['case', 'stud'],
  '/': ['titanium', 'cnc', 'machin'],
  // 通用按图加工入口：slug 推导的关键词与该页的实际定位不符，改用人工映射。
  '/titanium-cnc-machining-services/': ['titanium', 'machin', 'services', 'axis', 'milling'],
};
