/**
 * geo-audit.rules.mjs — GEO 审计的纯规则函数（无 IO，可单测）
 *
 * 数据与阈值见 geo-audit.config.mjs。
 * 本文件只放判定逻辑：金额红线、认证主体归属、证据链、FAQ 一致性、事实匹配。
 */

import {
  FORBIDDEN_HARD,
  FORBIDDEN_SOFT,
  NEGATION,
  FACTS,
  ROLE_RULES,
  SELF_OWNED_CLAIMS,
  CERTIFICATION_NAMES,
  PARTNER_ATTRIBUTION,
  SELF_ATTRIBUTION,
  EVIDENCE_ELEMENTS,
  EVIDENCE_CRITICAL_PAGES,
  TARGET_KEYWORDS,
} from './geo-audit.config.mjs';

/* ---------- 红线：价格/成本金额 ---------- */

/**
 * 返回 { hard, soft }：
 * - hard：金额型红线，命中即事实与证据硬门槛不通过。
 * - soft：仅出现 price/cost 措辞（多为报价流程说明），需人工确认是否含金额。
 */
export function findForbidden(text) {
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

/* ---------- 实体一致性 ---------- */

/**
 * 句子切分 —— 保护常见缩写与序数，避免把认证词与归属主语拆到不同片段。
 *
 * 直接按 /(?<=[.!?;])\s+/ 切分会在下列位置误切：
 *   "e.g. ISO 9001" / "i.e. our plants" / "Co., Ltd." / "Rev. B" / "No. 3"
 * 结果是认证词所在片段丢了主语，被判成主体不明（unknown）。
 */
const ABBREVIATIONS = [
  /\be\.g\./gi,
  /\bi\.e\./gi,
  /\betc\./gi,
  /\bvs\./gi,
  /\bcf\./gi,
  /\bapprox\./gi,
  /\bCo\.,/gi,
  /\bInc\./gi,
  /\bCorp\./gi,
  /\bRev\.\s*[A-Z0-9]/g,
  /\bNo\.\s*\d/g,
  /\bDr\.\s/g,
  /\bMr\.\s/g,
  /\bMs\.\s/g,
  /\bISO\s?9001(?=:)/g,
];

export function splitSentences(text) {
  // 1) 用占位符保护缩写内部的句点
  const guards = [];
  let guarded = text;
  for (const re of ABBREVIATIONS) {
    guarded = guarded.replace(re, (m) => {
      const idx = guards.push(m) - 1;
      return `\u0000${idx}\u0000`;
    });
  }
  // 2) 在真正的句末标点后切分
  const parts = guarded.split(/(?<=[.!?;])\s+/);
  // 3) 还原占位符
  return parts.map((p) => p.replace(/\u0000(\d+)\u0000/g, (_, i) => guards[Number(i)] ?? ''));
}

/**
 * 认证声明主体判定 —— 按认证短语「就近归属」判定，而不是看整句里有没有 we/our。
 *
 * - 合作方归属词（partner/supplier/shop…）一律作为主体候选；
 * - 本方归属词分强（句首主语 We/Our/Titolum）与弱（句中的 our network 等
 *   介词短语内的 our）两类，弱归属不参与「谁离认证短语更近」的竞争，
 *   只在没有合作方候选时才生效 —— 否则 "in our network" 会被误当成本方认证；
 * - 有合作方候选时，比「最近的强归属」与「最近的合作方」谁离认证短语更近；
 * - 都找不到归属 → 主体不明，报错（宁可漏放也不误判为已验证）。
 */
export function attributeSubject(sentence, certIndex) {
  const leading = /^\W*(we|our|us|titolum|this\s+company|the\s+company)\b/i.test(sentence);

  const scan = (re) => {
    const r = new RegExp(re.source, 'gi');
    const hits = [];
    let m;
    while ((m = r.exec(sentence)) !== null) hits.push(m.index);
    return hits;
  };

  const partnerHits = scan(PARTNER_ATTRIBUTION);
  const selfHits = scan(SELF_ATTRIBUTION);

  const strongSelf = selfHits.filter((i) => leading && i <= 2);
  const weakSelf = selfHits.filter((i) => !strongSelf.includes(i));

  const nearest = (arr) => (arr.length ? Math.min(...arr.map((i) => Math.abs(i - certIndex))) : Infinity);

  const pDist = nearest(partnerHits);
  const sDist = nearest(strongSelf);

  if (pDist !== Infinity && (sDist === Infinity || pDist <= sDist)) return 'partner';
  if (sDist !== Infinity) return 'self';
  if (partnerHits.length) return 'partner';
  if (weakSelf.length) return 'self';
  return 'unknown';
}

export function checkCertificationAttribution(text) {
  const issues = [];
  const sentences = splitSentences(text);
  for (const sentence of sentences) {
    const re = new RegExp(CERTIFICATION_NAMES.source, 'gi');
    let m;
    while ((m = re.exec(sentence)) !== null) {
      const subject = attributeSubject(sentence, m.index);
      if (subject === 'partner') continue;
      if (subject === 'self') {
        issues.push('认证声明主体为本方（未获验证）');
      } else {
        issues.push('认证声明主体不明确（须写明属于合作伙伴还是 Titolum）');
      }
    }
  }
  return issues;
}

export function checkEntityConsistency(text) {
  const issues = [];
  for (const [re, msg] of SELF_OWNED_CLAIMS) if (re.test(text)) issues.push(msg);
  issues.push(...checkCertificationAttribution(text));
  return [...new Set(issues)];
}

/* ---------- 证据链完整性 ---------- */

/**
 * 证据链完整性 —— 关键页必须说清「证据 / 交付时机 / 核验方式」三要素。
 * 只对关键页设门槛，其余页面不检查，避免噪音。
 */
export function checkEvidenceChain(text, url) {
  if (!EVIDENCE_CRITICAL_PAGES.has(url)) return [];
  const missing = [];
  for (const { label, re } of Object.values(EVIDENCE_ELEMENTS)) {
    if (!re.test(text)) missing.push(label);
  }
  return missing.length ? [`证据链缺要素：${missing.join(' / ')}`] : [];
}

/* ---------- 文本工具 ---------- */

/** HTML 实体需解码后再量长度（&amp; 渲染后为 &）。 */
export const decodeEntities = (s) =>
  String(s)
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ');

export const stripTags = (h) =>
  h
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/**
 * 归一化文本用于可见性比对：
 * 折叠空白、去除标点与 HTML 实体残留、统一小写，
 * 避免长问句因换行/多空格/标点差异被误判为「不可见」。
 */
export function normalizeForMatch(s) {
  return decodeEntities(String(s))
    .toLowerCase()
    .replace(/&[a-z]+;/g, ' ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/* ---------- JSON-LD ---------- */

/**
 * 解析页面内所有 JSON-LD。
 * - 支持一个 script 内是数组；
 * - 支持 @graph 包装（常见于 SEO Schema 架构）——展平后再计数；
 * - 支持多个 script 块。
 */
export function parseJsonLd(html) {
  const types = [];
  const items = [];
  let valid = 0;

  const collect = (node) => {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) {
      node.forEach(collect);
      return;
    }
    if (node['@graph']) collect(node['@graph']);
    if (node['@type']) {
      types.push(...(Array.isArray(node['@type']) ? node['@type'] : [node['@type']]));
      items.push(node);
      valid += 1;
    }
  };

  for (const b of html.split('application/ld+json').slice(1)) {
    const raw = b.replace(/^[^>]*>/, '').split('</script>')[0].trim();
    if (!raw) continue;
    try {
      collect(JSON.parse(raw));
    } catch {
      /* 无效 JSON-LD 由 valid 计数体现 */
    }
  }
  return { types, valid, items };
}

/* ---------- FAQ 一致性 ---------- */

/**
 * FAQ 结构化数据与可见内容一致性。
 *
 * 搜索引擎要求 FAQPage 的问答必须在页面上真实可见，否则属于「结构化数据滥用」，
 * 可能导致富摘要被撤，也会被 AI 选源判为不可信。
 * - 有 FAQPage schema → 每个问题的问句必须在可见正文中出现；
 * - 每个问题必须有非空答案；
 * - 遍历全部 FAQPage 节点（多 script 块 / @graph 内嵌），不再只取第一个。
 */
export function checkFaqConsistency(html, text, items) {
  const issues = [];
  const faqNodes = items.filter((i) =>
    (Array.isArray(i['@type']) ? i['@type'] : [i['@type']]).includes('FAQPage'),
  );
  if (!faqNodes.length) return [];

  const visible = normalizeForMatch(text);
  for (const faq of faqNodes) {
    const questions = Array.isArray(faq.mainEntity) ? faq.mainEntity : [];
    if (!questions.length) {
      issues.push('FAQPage 结构化数据没有任何问题');
      continue;
    }
    for (const q of questions) {
      if (!q.acceptedAnswer?.text?.trim()) {
        issues.push(`FAQ 问题缺答案：${(q.name ?? '').slice(0, 40)}`);
        continue;
      }
      const name = (q.name ?? '').trim();
      if (!name) continue;
      const needle = normalizeForMatch(name);
      if (needle && !visible.includes(needle)) {
        issues.push(`FAQ 问题在页面上不可见：${name.slice(0, 40)}`);
      }
    }
  }
  return [...new Set(issues)];
}

/* ---------- 页面角色与目标词 ---------- */

export function roleOf(url) {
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

export function slugTokens(url) {
  const parts = url.replace(/^\/|\/$/g, '').split('/').filter(Boolean);
  const last = parts[parts.length - 1] ?? '';
  return last.replace(/^titanium-/, '').replace(/-/g, ' ').trim();
}

/**
 * 取回该页目标词：优先人工映射，否则用 slug 推导。
 * 判定用「词元覆盖」而非连续子串 —— slug "blocks-housings-manifolds" 对应
 * title "Titanium Blocks, Housings & Manifolds"，子串匹配会误判为未覆盖。
 */
export function targetWords(url) {
  if (TARGET_KEYWORDS[url]) return TARGET_KEYWORDS[url];
  const t = slugTokens(url);
  return t.length > 2 ? t.split(/\s+/) : [];
}

/** 事实判据匹配：返回 { key: boolean }。 */
export function matchFacts(text) {
  const facts = {};
  for (const [k, re] of Object.entries(FACTS)) facts[k] = re.test(text);
  return facts;
}

/** 角色规则（缺省 trust）。 */
export function ruleOf(url) {
  return ROLE_RULES[roleOf(url)];
}
