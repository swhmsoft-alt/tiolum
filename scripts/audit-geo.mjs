/**
 * audit-geo.mjs — 工业 B2B 商业页面「AI 搜索选源资格」自动检查器
 *
 * 依据：website_docs/工业 B2B 商业页面 AI 搜索选源资格检查标准.md
 * 用法：npm run audit:geo   （需先 npm run build）
 *
 * 规则：
 * - 零依赖，只读 dist/，不修改任何文件。
 * - 硬门槛（必须双通过）：① 索引资格、③ 事实与证据。
 * - 红线：页面出现价格/成本类金额即判事实与证据硬门槛不通过。
 * - 事实判据按页面角色分别要求，避免用同一把尺子量所有页。
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const OUT_MD = path.join(ROOT, 'website_docs', 'AI搜索选源资格检查报告.md');
const OUT_JSON = path.join(ROOT, 'website_docs', 'AI搜索选源资格检查报告.json');
const SITE = 'https://titaniumcncmachining.com';

const TITLE_MAX = 60;
const TITLE_OK_MAX = 70;
const DESC_MAX = 155;
const DESC_OK_MAX = 170;

/* ---------- 红线：价格/成本金额 ---------- */

/** 硬红线：出现金额数值即不通过。金额必须有货币符号或货币代码佐证，避免把 "Quotation 2–4 business days" 这类时效表误判为价格。 */
const FORBIDDEN_HARD = [
  [/[$€£¥]\s?\d/, '出现货币金额'],
  [/\b(USD|EUR|RMB|CNY)\s?\d/i, '出现货币金额'],
  [/\b(price|cost|quote|quotation|budget)s?\s*(of|at|from|is|:)?\s*[$€£¥]\s?\d/i, '价格/成本与金额同现'],
  [/\bdiscount(s|ed|ing)?\b/i, '出现 discount'],
  [/\bmarkup\b/i, '出现 markup'],
  [/\bcheap(est)?\b/i, '出现 cheap'],
];

/** 软提示：仅描述报价结构，未出现金额，需人工确认。 */
const FORBIDDEN_SOFT = [
  [/\bper[- ]piece price\b/i, '提及单件价格'],
  [/\bunit price\b/i, '提及单价字段'],
  [/\bprice list\b/i, '提及价目表'],
  [/\bprice range\b/i, '提及价格区间'],
];

/** 否定语境（no prices / not price alone）与非金额语境需排除。 */
const NEGATION = /\b(no|not|never|without|non|zero|cannot|don't|doesn't|before any)\b[^.]{0,26}$/i;

/**
 * 返回 { hard, soft }：
 * - hard：金额型红线，命中即事实与证据硬门槛不通过。
 * - soft：仅出现 price/cost 措辞（多为报价流程说明），需人工确认是否含金额，不单独判失败。
 */
function findForbidden(text) {
  const hard = [];
  for (const [re, msg] of FORBIDDEN_HARD) if (re.test(text)) hard.push(msg);
  const soft = [];
  for (const [re, msg] of FORBIDDEN_SOFT) if (re.test(text)) soft.push(msg);
  for (const re of [/\bprices?\b/gi, /\bcosts?\b/gi]) {
    let m;
    while ((m = re.exec(text)) !== null) {
      const before = text.slice(Math.max(0, m.index - 40), m.index);
      if (NEGATION.test(before)) continue;
      const after = text.slice(m.index, m.index + 30);
      if (/s? you in time|in time/i.test(after)) continue;
      soft.push(`出现 ${m[0].toLowerCase()} 措辞（需确认不含金额）`);
      break;
    }
  }
  return { hard: [...new Set(hard)], soft: [...new Set(soft)] };
}

/* ---------- 事实块 ---------- */

const FACTS = {
  toleranceNum: /±\s?0\.05\s?mm/,
  materialName: /\btitanium\b/i,
  materialGrade: /Grade\s?[2579]|Ti-6Al-4V|ASTM\s?B348|AMS\s?4928/i,
  batch: /\bbatch\b|\bpcs\b|\bpieces\b/i,
  leadTime: /working days|lead time|manufacturing time/i,
  inspection: /first article inspection|\bFAI\b|dimensional (inspection )?report|material certificate/i,
  responseTime: /within (one|1) business day|engineering review|quotation/i,
  supplierNetwork: /qualified\s+(supplier|network)/i,
  sizeLimit: /\d+\s*[×x]\s*\d+|Ø\s?\d+|mm\b/i,
  scopeBoundary: /do not machine|outside (our|the) scope|decline|refer(red)? out/i,
};

/** 各角色必须回答的采购事实。 */
const ROLE_RULES = {
  home: { required: ['toleranceNum', 'materialName', 'batch', 'inspection'], minWords: 300 },
  product: {
    required: ['toleranceNum', 'materialGrade', 'batch', 'leadTime', 'inspection', 'responseTime', 'sizeLimit'],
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

function roleOf(url) {
  if (url === '/') return 'home';
  if (/^\/parts\/[^/]+\/[^/]+\/$/.test(url)) return 'product';
  if (/^\/parts\/[^/]+\/$/.test(url)) return 'family';
  if (url === '/parts/') return 'parts-hub';
  if (url === '/materials/') return 'materials-hub';
  if (/^\/materials\/[^/]+\/$/.test(url)) return 'material';
  if (url === '/industries/') return 'industries-hub';
  if (/^\/industries\/[^/]+\/$/.test(url)) return 'industry';
  if (/^\/case-studies\/[^/]+\/$/.test(url)) return 'case';
  if (url === '/case-studies/') return 'case-hub';
  if (
    ['/capabilities/', '/how-it-works/', '/quality/', '/titanium-cnc-machining-services/'].includes(url)
  )
    return 'service';
  if (url === '/rfq/') return 'rfq';
  return 'trust';
}
/* ---------- ⑦ 实体一致性 / 证据链完整性（批次 4） ---------- */

/**
 * 实体一致性 —— 页面表述与站点实体定义（BRAND + ENTITY_ROLE）是否冲突。
 *
 * 核心风险：把「供应商网络协调方」写成「自有工厂」。一旦出现，AI 选源时
 * 得到的实体画像自相矛盾，比缺信息更糟。因此命中即判硬问题。
 */
const ENTITY_CONFLICTS = [
  [/\b(our|we)\s+(own\s+)?(factory|plant|workshop|machining shop)\b/i, '自称拥有自有工厂，与实体定位冲突'],
  [/\bwe\s+are\s+a\s+(factory|manufacturer|machining\s+shop|producer)\b/i, '自称工厂/制造商，与实体定位冲突'],
  [/\bin[- ]house\s+(factory|plant|machining|production)\b/i, '表述为自营生产，与实体定位冲突'],
  [/\bour\s+(own\s+)?machines\b/i, '表述为自有设备，与供应商网络定位冲突'],
  [/\bwe\s+(own\s+)?our\s+machines\b/i, '表述为自有设备，与供应商网络定位冲突'],
  [/\bISO\s?9001\b|\bAS9100\b|\bNADCAP\b|\bIATF\s?16949\b|\bISO\s?13485\b/i, '出现未获验证的认证声明'],
  [/\bTitanium\s+CNC\s+Machining\s+(Co\.|Ltd|Limited|Inc|Inc\.|Corporation)\b/i, '出现与本站品牌不同的实体名'],
];

/**
 * 证据链完整性 —— 关键页必须说清「证据 / 交付时机 / 核验方式」三要素。
 * 只对关键页设门槛，其余页面不检查，避免噪音。
 */
const EVIDENCE_ELEMENTS = {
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
const EVIDENCE_CRITICAL_PAGES = new Set([
  '/about/',
  '/capabilities/',
  '/quality/',
  '/how-it-works/',
  '/titanium-cnc-machining-services/',
]);

function checkEntityConsistency(text) {
  const issues = [];
  for (const [re, msg] of ENTITY_CONFLICTS) if (re.test(text)) issues.push(msg);
  return [...new Set(issues)];
}

function checkEvidenceChain(text, url) {
  if (!EVIDENCE_CRITICAL_PAGES.has(url)) return [];
  const missing = [];
  for (const { label, re } of Object.values(EVIDENCE_ELEMENTS)) {
    if (!re.test(text)) missing.push(label);
  }
  return missing.length ? [`证据链缺要素：${missing.join(' / ')}`] : [];
}

/* ---------- 工具 ---------- */

const read = (f) => fs.readFileSync(f, 'utf8');
const stripTags = (h) =>
  h
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full, out);
    else if (name.endsWith('.html')) out.push(full);
  }
  return out;
}

function urlOf(file) {
  const rel = path.relative(DIST, file).split(path.sep).join('/');
  return '/' + rel.replace(/index\.html$/, '');
}

/** sitemap 中的 loc 为绝对 URL，需转成站内路径再比对。 */
function collectSitemapPaths() {
  const set = new Set();
  if (!fs.existsSync(DIST)) return set;
  for (const name of fs.readdirSync(DIST)) {
    if (!/^sitemap.*\.xml$/.test(name)) continue;
    const xml = read(path.join(DIST, name));
    for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      try {
        const u = new URL(m[1].trim());
        set.add(u.pathname);
      } catch {
        /* 忽略无法解析的 loc */
      }
    }
  }
  return set;
}

function parseJsonLd(html) {
  const types = [];
  const items = [];
  let valid = 0;
  for (const b of html.split('application/ld+json').slice(1)) {
    const raw = b.replace(/^[^>]*>/, '').split('</script>')[0].trim();
    if (!raw) continue;
    try {
      const parsed = JSON.parse(raw);
      for (const item of Array.isArray(parsed) ? parsed : [parsed]) {
        if (item && item['@type']) {
          types.push(...(Array.isArray(item['@type']) ? item['@type'] : [item['@type']]));
          items.push(item);
          valid += 1;
        }
      }
    } catch {
      /* 无效 JSON-LD 由 valid 计数体现 */
    }
  }
  return { types, valid, items };
}

/**
 * FAQ 结构化数据与可见内容一致性。
 *
 * 搜索引擎要求 FAQPage 的问答必须在页面上真实可见，否则属于「结构化数据滥用」，
 * 可能导致富摘要被撤，也会被 AI 选源判为不可信。
 * - 有 FAQPage schema → 每个问题的问句必须在可见正文中出现；
 * - 每个问题必须有非空答案。
 */
function checkFaqConsistency(html, text, items) {
  const faq = items.find((i) => (Array.isArray(i['@type']) ? i['@type'] : [i['@type']]).includes('FAQPage'));
  if (!faq) return [];
  const issues = [];
  const questions = faq.mainEntity ?? [];
  if (!questions.length) {
    issues.push('FAQPage 结构化数据没有任何问题');
    return issues;
  }
  const visible = text.toLowerCase();
  for (const q of questions) {
    if (!q.acceptedAnswer?.text?.trim()) {
      issues.push(`FAQ 问题缺答案：${(q.name ?? '').slice(0, 40)}`);
      continue;
    }
    const name = (q.name ?? '').trim();
    if (name && !visible.includes(name.toLowerCase())) {
      issues.push(`FAQ 问题在页面上不可见：${name.slice(0, 40)}`);
    }
  }
  return issues;
}

function slugTokens(url) {
  const parts = url.replace(/^\/|\/$/g, '').split('/').filter(Boolean);
  const last = parts[parts.length - 1] ?? '';
  return last.replace(/^titanium-/, '').replace(/-/g, ' ').trim();
}

/** 各页面的目标查询词（人工映射，缩写/别名页不适用 slug 推导）。 */
const TARGET_KEYWORDS = {
  '/rfq/': ['quotation', 'quote', 'rfq', 'drawing'],
  '/capabilities/': ['capabilit'],
  '/quality/': ['quality', 'inspection'],
  '/how-it-works/': ['process', 'workflow', 'how'],
  '/contact/': ['contact'],
  '/about/': ['about', 'supplier', 'network'],
  '/parts/': ['part', 'titanium', 'machin'],
  '/case-studies/': ['case', 'stud'],
  '/': ['titanium', 'cnc', 'machin'],
  // 通用按图加工入口：slug 推导的关键词与该页的实际定位不符，改用人工映射。
  '/titanium-cnc-machining-services/': ['custom', 'grade', 'titanium', 'parts', 'drawing'],
};

/**
 * 取回该页目标词：优先人工映射，否则用 slug 推导。
 * 判定用「词元覆盖」而非连续子串 —— slug "blocks-housings-manifolds" 对应
 * title "Titanium Blocks, Housings & Manifolds"，子串匹配会误判为未覆盖。
 */
function targetWords(url) {
  if (TARGET_KEYWORDS[url]) return TARGET_KEYWORDS[url];
  const t = slugTokens(url);
  return t.length > 2 ? t.split(/\s+/) : [];
}

const FACT_LABEL = {
  toleranceNum: '公差数值',
  materialName: '材料名称',
  materialGrade: '材料牌号',
  batch: '批量',
  leadTime: '交期',
  inspection: '检验文件',
  responseTime: '报价响应时效',
  supplierNetwork: '供应商网络表述',
  sizeLimit: '尺寸边界',
  scopeBoundary: '能力边界',
};
/* ---------- 单页检查 ---------- */

function checkPage(file, sitemapPaths) {
  const html = read(file);
  const url = urlOf(file);
  const issues = [];
  const hard = [];

  if (/http-equiv="refresh"/i.test(html) && !/<h1[\s>]/i.test(html)) {
    return { url, redirect: true, issues, hard, facts: {}, score: null };
  }

  const text = stripTags(html);
  const rawTitle = (html.match(/<title>([^<]*)<\/title>/i)?.[1] ?? '').trim();
  const rawDesc =
    html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] ??
    html.match(/<meta\s+content="([^"]*)"\s+name="description"/i)?.[1] ??
    '';
  // HTML 实体需解码后再量长度（&amp; 渲染后为 &）
  const decodeEntities = (s) =>
    s
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&nbsp;/g, ' ');
  const title = decodeEntities(rawTitle);
  const desc = decodeEntities(rawDesc);
  const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i)?.[1] ?? '';
  const ogImage = html.match(/<meta\s+property="og:image"\s+content="([^"]*)"/i)?.[1] ?? '';
  const noindex = /<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html);
  const h1Count = (html.match(/<h1[\s>]/gi) ?? []).length;
  /** 取首个 H1 的纯文本（去掉标签、实体与多余空白）。 */
  const h1Text = decodeEntities(
    stripTags(html.match(/<h1[\s>][\s\S]*?<\/h1>/i)?.[0] ?? ''),
  ).trim();
  const { types, valid, items } = parseJsonLd(html);
  const rfqLinks = (html.match(/href="\/rfq\//g) ?? []).length;
  const words = text ? text.split(/\s+/).length : 0;

  const facts = {};
  for (const [k, re] of Object.entries(FACTS)) facts[k] = re.test(text);

  const role = roleOf(url);
  const rule = ROLE_RULES[role];

  /* 非索引页（404 / thank-you）：不参与六维评分，只校验 noindex 与 sitemap 一致性 */
  if (noindex) {
    const inSitemap = sitemapPaths.has(url);
    if (inSitemap) {
      issues.push('noindex 页面却出现在 sitemap');
      hard.push('索引资格');
    }
    const isThankYou = url === '/thank-you/';
    if (isThankYou && !/href="\/rfq\/|href="\/capabilities\/|href="\/parts\//.test(html)) {
      issues.push('无二次引导出口');
    }
    if (url === '/404.html' && !/href="\/rfq\/|href="\/capabilities\/|href="\/parts\//.test(html)) {
      issues.push('404 页无有效出口');
    }
    return {
      url,
      redirect: false,
      nonIndex: true,
      role,
      title,
      titleLen: title.length,
      descLen: desc.length,
      canonical,
      noindex,
      inSitemap,
      issues,
      hardFailures: [...new Set(hard)],
      score: null,
    };
  }

  /* ① 索引资格 20（硬门槛） */
  const canonicalOk = canonical === SITE + url;
  if (!canonical) {
    issues.push('缺 canonical');
    hard.push('索引资格');
  } else if (!canonicalOk) {
    issues.push(`canonical 未自指：${canonical}`);
    hard.push('索引资格');
  }
  const inSitemap = sitemapPaths.has(url);
  if (!inSitemap) issues.push('未列入 sitemap');
  if (!title) issues.push('缺 title');
  if (!desc) issues.push('缺 meta description');

  const s1 =
    (canonicalOk ? 8 : 0) + (inSitemap ? 6 : 0) + (title ? 3 : 0) + (desc ? 3 : 0);

  /* ② 查询相关性 20 */
  const tLen = title.length;
  const dLen = desc.length;
  const titlePts = tLen === 0 ? 0 : tLen <= TITLE_MAX ? 5 : tLen <= TITLE_OK_MAX ? 3 : 0;
  const descPts = dLen === 0 ? 0 : dLen <= DESC_MAX ? 5 : dLen <= DESC_OK_MAX ? 3 : 0;
  if (tLen > TITLE_OK_MAX) issues.push(`title ${tLen} 字符，超出 ${TITLE_MAX}`);
  if (dLen > DESC_OK_MAX) issues.push(`description ${dLen} 字符，超出 ${DESC_MAX}`);

  const kwList = targetWords(url);
  const titleTokens = title.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  const kwOk =
    kwList.length === 0 || kwList.every((w) => titleTokens.some((t) => t.startsWith(w.slice(0, 4))));
  if (!kwOk) issues.push(`title 未覆盖目标词「${kwList.join(' / ')}」`);
  const h1Ok = h1Count === 1;
  if (!h1Ok) issues.push(`H1 数量 = ${h1Count}（应为 1）`);

  /* 批次 2：H1 与 title 互补而非重复 —— meta title 承担关键词，H1 承担价值主张。
   * H1 只需命中一个站点主题词，不要求覆盖该页 slug 目标词：
   * slug 目标词是给 meta title 的口径，H1 若照抄就退化成重复标题。 */
  const h1Tokens = h1Text.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  const TOPIC_WORDS = [
    'titanium',
    'machin',
    'part',
    'drawing',
    'grade',
    'quality',
    'inspection',
    'process',
    'scope',
    'supplier',
    'quotation',
  ];
  const h1CoverKw = h1Tokens.some((t) => TOPIC_WORDS.some((w) => t.startsWith(w)));
  if (!h1CoverKw) issues.push('H1 未命中任何站点主题词');
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  if (h1Text && norm(h1Text) === norm(title)) issues.push('H1 与 title 完全重复（应互补）');

  const s2 = titlePts + descPts + (kwOk ? 5 : 0) + (h1Ok ? 5 : 0);

  /* ③ 事实与证据 20（硬门槛） */
  const forbidden = findForbidden(text);
  for (const msg of forbidden.hard) issues.push(msg);
  for (const msg of forbidden.soft) issues.push(msg);
  if (forbidden.hard.length) hard.push('事实与证据');
  const missingFacts = rule.required.filter((k) => !facts[k]);
  for (const k of missingFacts) issues.push(`缺${FACT_LABEL[k]}事实`);
  if (missingFacts.length) hard.push('事实与证据');

  const s3 =
    (forbidden.hard.length === 0 ? 8 : 0) +
    (rule.required.length ? (rule.required.length - missingFacts.length) * (12 / rule.required.length) : 12);

  /* ④ 信息完整性 15 */
  if (rfqLinks === 0) issues.push('无 RFQ 入口');
  if (words < rule.minWords) issues.push(`正文 ${words} 词（阈值 ${rule.minWords}）`);
  if (!/href="\/quality\/"/.test(html)) issues.push('未链接 /quality/');

  const s4 =
    (rfqLinks > 0 ? 5 : 0) +
    (words >= rule.minWords ? 5 : 0) +
    (/href="\/quality\/"/.test(html) ? 5 : 0);

  /* ⑤ 来源可信度 15 */
  if (valid === 0) issues.push('无有效 JSON-LD');
  const hasBreadcrumb = types.includes('BreadcrumbList');
  if (!hasBreadcrumb) issues.push('JSON-LD 缺 BreadcrumbList');
  const ogOk = ogImage
    ? fs.existsSync(path.join(DIST, new URL(ogImage).pathname.replace(/^\//, '')))
    : false;
  if (!ogOk) issues.push('og:image 文件不存在');
  if (!facts.supplierNetwork) issues.push('未表述 qualified supplier network');

  const s5 =
    (valid > 0 ? 5 : 0) + (hasBreadcrumb ? 4 : 0) + (ogOk ? 3 : 0) + (facts.supplierNetwork ? 3 : 0);

  /* ⑥ 商业转化 10 */
  const hasCta = /Upload Drawing|Request Quote|Request a Quote/i.test(text);
  if (!hasCta) issues.push('缺 RFQ 行动号召文案');
  if (rfqLinks === 0) issues.push('缺 RFQ 链接');
  if (!/href="\/capabilities\/"/.test(html)) issues.push('未链接 /capabilities/');

  const s6 = (rfqLinks > 0 ? 4 : 0) + (hasCta ? 3 : 0) + (/href="\/capabilities\/"/.test(html) ? 3 : 0);

  /* ⑦ 实体一致性 + 证据链完整性（批次 4）：计入 ⑤ 来源可信度，不新增维度以免改动总分口径 */
  const entityIssues = checkEntityConsistency(text);
  for (const msg of entityIssues) issues.push(msg);
  if (entityIssues.length) hard.push('实体一致性');

  const chainIssues = checkEvidenceChain(text, url);
  for (const msg of chainIssues) issues.push(msg);

  /* ⑧ FAQ 结构化数据与可见内容一致性：结构化数据与可见问答脱节属于滥用，计入 ⑤ 来源可信度 */
  const faqIssues = checkFaqConsistency(html, text, items);
  for (const msg of faqIssues) issues.push(msg);

  const score = Math.round((s1 + s2 + s3 + s4 + s5 + s6) * 10) / 10;

  return {
    url,
    redirect: false,
    nonIndex: false,
    role,
    title,
    titleLen: tLen,
    descLen: dLen,
    canonical,
    canonicalOk,
    inSitemap,
    noindex,
    h1Count,
    jsonLdTypes: types,
    rfqLinks,
    words,
    ogImage,
    ogImageExists: ogOk,
    facts,
    forbiddenHits: forbidden.hard,
    forbiddenSoft: forbidden.soft,
    missingFacts: missingFacts.map((k) => FACT_LABEL[k]),
    entityConflicts: entityIssues,
    evidenceChainGaps: chainIssues,
    hardFailures: [...new Set(hard)],
    scores: { index: s1, relevance: s2, facts: s3, completeness: s4, trust: s5, conversion: s6 },
    score,
    issues,
  };
}
/* ---------- 主流程 ---------- */

if (!fs.existsSync(DIST)) {
  console.error('dist/ not found. Run npm run build first.');
  process.exit(1);
}

const sitemapPaths = collectSitemapPaths();
const pages = walk(DIST).map((f) => checkPage(f, sitemapPaths));
const redirects = pages.filter((p) => p.redirect);
const nonIndex = pages.filter((p) => p.nonIndex);
const real = pages.filter((p) => !p.redirect && !p.nonIndex);

const hardFail = real.filter((p) => p.hardFailures.length > 0);
const DIMS = ['index', 'relevance', 'facts', 'completeness', 'trust', 'conversion'];
const DIM_LABEL = {
  index: '1-indexability',
  relevance: '2-query-relevance',
  facts: '3-facts-evidence',
  completeness: '4-completeness',
  trust: '5-source-trust',
  conversion: '6-conversion',
};
const DIM_MAX = { index: 20, relevance: 20, facts: 20, completeness: 15, trust: 15, conversion: 10 };

const avg = {};
for (const d of DIMS) {
  avg[d] = real.length
    ? Math.round((real.reduce((s, p) => s + p.scores[d], 0) / real.length) * 10) / 10
    : 0;
}

const summary = {
  generatedAt: new Date().toISOString(),
  site: SITE,
  pagesChecked: real.length,
  nonIndexPages: nonIndex.map((p) => p.url),
  redirectStubs: redirects.length,
  hardGateFailing: hardFail.length,
  dimensionAverages: avg,
  pages: real,
};

fs.writeFileSync(OUT_JSON, JSON.stringify(summary, null, 2), 'utf8');

const lines = [];
lines.push('# AI 搜索选源资格检查报告');
lines.push('');
lines.push(`- 生成时间：${summary.generatedAt}`);
lines.push(`- 检查范围：dist/ 共 ${real.length} 个可索引页面`);
lines.push(`- 非索引页（noindex，不计分）：${nonIndex.map((p) => p.url).join('、') || '无'}`);
lines.push(`- 跳转占位页：${redirects.length} 个`);
lines.push('- 依据：website_docs/工业 B2B 商业页面 AI 搜索选源资格检查标准.md');
lines.push('');
lines.push('## 总览');
lines.push('');
lines.push(`- 硬门槛不通过页面：**${hardFail.length}**（索引资格 / 事实与证据 任一不过即算不通过）`);
lines.push('');
lines.push('| 维度 | 满分 | 全站均分 |');
lines.push('|---|---:|---:|');
for (const d of DIMS) lines.push(`| ${DIM_LABEL[d]} | ${DIM_MAX[d]} | ${avg[d]} |`);
lines.push('');
lines.push('## 逐页结果');
lines.push('');
lines.push('| 页面 URL | 角色 | 1 | 2 | 3 | 4 | 5 | 6 | 总分 | 硬门槛 |');
lines.push('|---|---|---:|---:|---:|---:|---:|---:|---:|---|');
for (const p of real) {
  lines.push(
    `| ${p.url} | ${p.role} | ${p.scores.index} | ${p.scores.relevance} | ${p.scores.facts} | ${p.scores.completeness} | ${p.scores.trust} | ${p.scores.conversion} | ${p.score} | ${p.hardFailures.length ? '未通过: ' + p.hardFailures.join('/') : '通过'} |`
  );
}
lines.push('');
lines.push('## 问题明细');
lines.push('');
for (const p of [...hardFail, ...real.filter((x) => !x.hardFailures.length && x.issues.length)]) {
  if (!p.issues.length) continue;
  lines.push(`### ${p.url}（${p.score} 分）`);
  lines.push('');
  for (const i of p.issues) lines.push(`- ${i}`);
  lines.push('');
}
fs.writeFileSync(OUT_MD, lines.join('\n'), 'utf8');

console.log(`checked=${real.length} hardFail=${hardFail.length}`);
for (const p of hardFail) console.log(`  ! ${p.url} ${p.hardFailures.join('/')} :: ${p.issues.join(' | ')}`);