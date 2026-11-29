/**
 * audit-geo.mjs — 工业 B2B 商业页面「AI 搜索选源资格」自动检查器
 *
 * 依据：website_docs/工业 B2B 商业页面 AI 搜索选源资格检查标准.md
 * 用法：npm run audit:geo   （需先 npm run build）
 *
 * 规则：
 * - 零依赖，只读 dist/，不修改任何文件。
 * - 硬门槛（三项，必须全过）：① 索引资格、③ 事实与证据、⑦ 实体一致性。
 * - 红线：页面出现价格/成本类金额即判事实与证据硬门槛不通过。
 * - 事实判据按页面角色分别要求，避免用同一把尺子量所有页。
 * - ⑤ 来源可信度 15 分为可扣分项：实体一致性、证据链完整性、FAQ 一致性均在此体现。
 * - 规则与阈值集中在 geo-audit.config.mjs，便于跨站点复用。
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { SITE, TITLE_MAX, TITLE_OK_MAX, DESC_MAX, DESC_OK_MAX, KW_COVERAGE, FACT_LABEL } from './geo-audit.config.mjs';

import {
  findForbidden,
  roleOf,
  ruleOf,
  targetWords,
  parseJsonLd,
  checkFaqConsistency,
  checkEntityConsistency,
  checkEvidenceChain,
  matchFacts,
  decodeEntities,
  stripTags,
} from './geo-audit.rules.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const OUT_MD = path.join(ROOT, 'website_docs', 'AI搜索选源资格检查报告.md');
const OUT_JSON = path.join(ROOT, 'website_docs', 'AI搜索选源资格检查报告.json');
/* ---------- 工具 ---------- */

const read = (f) => fs.readFileSync(f, 'utf8');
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

  const facts = matchFacts(text);

  const role = roleOf(url);
  const rule = ruleOf(url);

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
  const hitKw = (w) => titleTokens.some((t) => t.startsWith(w.slice(0, 4)));
  /**
   * 目标词覆盖（加权口径，替代全命中 every）：
   * - 核心词（列表首项）必须命中；
   * - 其余词命中比例 ≥ minRatio（默认 50%）。
   * 避免「标题没同时出现全部同义词」被误判为未覆盖。
   */
  let kwOk = true;
  if (kwList.length) {
    const coreHit = hitKw(kwList[0]);
    const rest = kwList.slice(1);
    const restHit = rest.filter(hitKw).length;
    const ratioOk = rest.length === 0 ? true : restHit / rest.length >= KW_COVERAGE.minRatio;
    kwOk = (!KW_COVERAGE.coreRequired || coreHit) && ratioOk;
  }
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

  /* ⑤ 来源可信度 15（可扣分：实体一致性 / 证据链 / FAQ 一致性均在此体现） */
  if (valid === 0) issues.push('无有效 JSON-LD');
  const hasBreadcrumb = types.includes('BreadcrumbList');
  if (!hasBreadcrumb) issues.push('JSON-LD 缺 BreadcrumbList');
  /**
   * og:image 三分支容错：
   * - 站外绝对 URL：只校验 URL 合法（图片不在 dist/ 内，不判「文件不存在」）；
   * - 站内绝对/相对路径：映射到 dist/ 校验文件存在；
   * - 空值：判缺失。
   */
  let ogOk = false;
  if (ogImage) {
    if (/^https?:\/\//i.test(ogImage)) {
      try {
        ogOk = !!new URL(ogImage).hostname;
      } catch {
        ogOk = false;
      }
    } else {
      const rel = ogImage.split('?')[0].split('#')[0].replace(/^\//, '');
      ogOk = !!rel && fs.existsSync(path.join(DIST, rel));
    }
  }
  if (!ogOk) issues.push(ogImage ? 'og:image 文件不存在或 URL 无效' : '缺 og:image');
  if (!facts.manufacturingCluster)
    issues.push('未表述生产资源口径（生产由制造合作伙伴承担，Titolum 负责评审与交付）');

  /* ⑥ 商业转化 10 */
  const hasCta = /Upload Drawing|Request Quote|Request a Quote/i.test(text);
  if (!hasCta) issues.push('缺 RFQ 行动号召文案');
  if (rfqLinks === 0) issues.push('缺 RFQ 链接');
  if (!/href="\/capabilities\/"/.test(html)) issues.push('未链接 /capabilities/');

  const s6 = (rfqLinks > 0 ? 4 : 0) + (hasCta ? 3 : 0) + (/href="\/capabilities\/"/.test(html) ? 3 : 0);

  /* ⑦ 实体一致性 —— 硬门槛（与事实冲突同级），同时在 ⑤ 内体现 3 分 */
  const entityIssues = checkEntityConsistency(text);
  for (const msg of entityIssues) issues.push(msg);
  if (entityIssues.length) hard.push('实体一致性');

  /* 证据链完整性 —— 关键页三要素，计入 ⑤ */
  const chainIssues = checkEvidenceChain(text, url);
  for (const msg of chainIssues) issues.push(msg);

  /* FAQ 结构化数据与可见内容一致性 —— 计入 ⑤ */
  const faqIssues = checkFaqConsistency(html, text, items);
  for (const msg of faqIssues) issues.push(msg);

  /**
   * ⑤ 来源可信度 15 分（可扣分，口径与 issues 一致）：
   *   有效 JSON-LD 3 + BreadcrumbList 3 + og:image 2 + 生产资源口径 2
   *   + 实体一致性无冲突 3 + FAQ 一致性 1 + 证据链完整 1
   */
  const s5 =
    (valid > 0 ? 3 : 0) +
    (hasBreadcrumb ? 3 : 0) +
    (ogOk ? 2 : 0) +
    (facts.manufacturingCluster ? 2 : 0) +
    (entityIssues.length === 0 ? 3 : 0) +
    (faqIssues.length === 0 ? 1 : 0) +
    (chainIssues.length === 0 ? 1 : 0);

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

/* ---------- 报告聚合（问题分类 / 最低分 / 硬门槛分类） ---------- */

/** 把具体问题归一化为可聚合的问题类型（去掉数字与引号内容）。 */
function issueType(msg) {
  return msg
    .replace(/\d+/g, '#')
    .replace(/(\w+)\s+#\s+字符，超出\s+#/g, '$1 字符数超出上限')
    .replace(/：.*$/, '')
    .replace(/「.*?」/g, '')
    .trim();
}

const issueCounts = new Map();
for (const p of real) {
  for (const msg of p.issues) {
    const t = issueType(msg);
    issueCounts.set(t, (issueCounts.get(t) ?? 0) + 1);
  }
}
const issueTypeCounts = [...issueCounts.entries()]
  .map(([type, count]) => ({ type, count }))
  .sort((a, b) => b.count - a.count || a.type.localeCompare(b.type));

const lowestScoringPages = [...real]
  .sort((a, b) => a.score - b.score || a.url.localeCompare(b.url))
  .slice(0, 10)
  .map((p) => ({ url: p.url, role: p.role, score: p.score, issues: p.issues.length }));

const hardFailByGate = {};
for (const p of hardFail) {
  for (const gate of p.hardFailures) {
    hardFailByGate[gate] = (hardFailByGate[gate] ?? 0) + 1;
  }
}

/** 非索引页分组：404 页单列，避免与常规 noindex 混淆。 */
const notFoundPages = nonIndex.filter((p) => p.url === '/404.html').map((p) => p.url);
const thankyouPages = nonIndex.filter((p) => p.url === '/thank-you/').map((p) => p.url);
const otherNoindexPages = nonIndex
  .filter((p) => p.url !== '/404.html' && p.url !== '/thank-you/')
  .map((p) => p.url);

const summary = {
  generatedAt: new Date().toISOString(),
  site: SITE,
  pagesChecked: real.length,
  nonIndexPages: nonIndex.map((p) => p.url),
  notFoundPages,
  thankyouPages,
  otherNoindexPages,
  redirectStubs: redirects.length,
  hardGateFailing: hardFail.length,
  hardFailByGate,
  dimensionAverages: avg,
  issueTypeCounts,
  lowestScoringPages,
  pages: real,
};

fs.writeFileSync(OUT_JSON, JSON.stringify(summary, null, 2), 'utf8');

const lines = [];
lines.push('# AI 搜索选源资格检查报告');
lines.push('');
lines.push(`- 生成时间：${summary.generatedAt}`);
lines.push(`- 检查范围：dist/ 共 ${real.length} 个可索引页面`);
lines.push(`- 404 页（noindex，不计分）：${notFoundPages.join('、') || '无'}`);
lines.push(`- 提交成功页（noindex，不计分）：${thankyouPages.join('、') || '无'}`);
lines.push(`- 其他 noindex 页（不计分）：${otherNoindexPages.join('、') || '无'}`);
lines.push(`- 跳转占位页：${redirects.length} 个`);
lines.push('- 依据：website_docs/工业 B2B 商业页面 AI 搜索选源资格检查标准.md');
lines.push('');
lines.push('## 总览');
lines.push('');
lines.push(
  `- 硬门槛不通过页面：**${hardFail.length}**（三项硬门槛：① 索引资格 / ③ 事实与证据 / ⑦ 实体一致性，任一不过即算不通过）`,
);
if (hardFail.length) {
  lines.push('');
  lines.push('| 硬门槛 | 不通过页数 |');
  lines.push('|---|---:|');
  for (const [gate, count] of Object.entries(hardFailByGate)) lines.push(`| ${gate} | ${count} |`);
}
lines.push('');
lines.push('| 维度 | 满分 | 全站均分 |');
lines.push('|---|---:|---:|');
for (const d of DIMS) lines.push(`| ${DIM_LABEL[d]} | ${DIM_MAX[d]} | ${avg[d]} |`);
lines.push('');
lines.push('## 高频问题 Top 10');
lines.push('');
if (issueTypeCounts.length) {
  lines.push('| 排名 | 问题类型 | 出现页数 |');
  lines.push('|---:|---|---:|');
  issueTypeCounts.slice(0, 10).forEach((x, i) => lines.push(`| ${i + 1} | ${x.type} | ${x.count} |`));
} else {
  lines.push('- 无');
}
lines.push('');
lines.push('## 最低分页面 Top 10');
lines.push('');
if (lowestScoringPages.length) {
  lines.push('| 页面 URL | 角色 | 总分 | 问题数 |');
  lines.push('|---|---|---:|---:|');
  for (const p of lowestScoringPages) {
    lines.push(`| ${p.url} | ${p.role} | ${p.score} | ${p.issues} |`);
  }
} else {
  lines.push('- 无');
}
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