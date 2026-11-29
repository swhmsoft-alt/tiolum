/**
 * audit-rules.test.mjs — GEO 审计规则正反向用例（零依赖）
 * 用法：node scratch/audit-rules.test.mjs
 */
import {
  findForbidden,
  splitSentences,
  checkCertificationAttribution,
  checkEntityConsistency,
  checkEvidenceChain,
  checkFaqConsistency,
  parseJsonLd,
  matchFacts,
  targetWords,
} from '../scripts/geo-audit.rules.mjs';

let pass = 0;
let fail = 0;
const ok = (cond, name) => {
  if (cond) {
    pass += 1;
    console.log(`  PASS  ${name}`);
  } else {
    fail += 1;
    console.log(`  FAIL  ${name}`);
  }
};

/* ---------- 1. 金额红线（B8） ---------- */
console.log('\n[1] 金额红线');
ok(findForbidden('The price is $100 per part').hard.length > 0, '符号在前 $100 命中');
ok(findForbidden('Expect US$ 100 at most').hard.length > 0, '币种前缀 US$ 100 命中');
ok(findForbidden('Expect HK$500').hard.length > 0, '币种前缀 HK$500 命中');
ok(findForbidden('Expect A$200').hard.length > 0, '币种前缀 A$200 命中');
ok(findForbidden('Total is 1,200 USD').hard.length > 0, '数字在前 1,200 USD 命中');
ok(findForbidden('Total is 500 euros').hard.length > 0, '数字在前 500 euros 命中');
ok(findForbidden('Quotation is issued in 2-4 business days').hard.length === 0, '时效表不误判');
ok(findForbidden('Parts are machined to a tolerance of ±0.05 mm').hard.length === 0, '公差数值不误判');
ok(findForbidden('We work with manufacturing partners in Baoji').hard.length === 0, '普通文本不误判');

/* ---------- 2. 事实正则（B5/B6/B7） ---------- */
console.log('\n[2] 事实正则');
ok(matchFacts('General tolerance ±0.05 mm').toleranceNum, '公差 ±0.05 mm 命中');
ok(matchFacts('Tolerance ±0.02 mm as-machined').toleranceNum, '公差 ±0.02 mm 命中（不再锁死 0.05）');
ok(matchFacts('Tolerance ±0.1 mm on long features').toleranceNum, '公差 ±0.1 mm 命中');
ok(matchFacts('Prototype to production batch, subject to geometry').batch, '批量语境命中');
ok(matchFacts('Small production batches run the same inspection').batch, 'production batches 命中');
ok(!matchFacts('We do not ship in bulk batches').batch, '否定语境 batch 不命中');
ok(!matchFacts('Every batch is inspected').batch, '无上下文的 batch 不命中');
ok(matchFacts('Up to 400 × 300 × 250 mm').sizeLimit, '包络 up to 命中');
ok(matchFacts('Up to Ø300 mm').sizeLimit, '包络 Ø 命中');
ok(matchFacts('Our maximum part size is confirmed per drawing').sizeLimit, 'max part size 命中');
ok(!matchFacts('Hole position and diameter reported, tolerance ±0.05 mm').sizeLimit, '任意 mm 不再算尺寸边界');

/* ---------- 3. 句子切分（B9） ---------- */
console.log('\n[3] 句子切分');
ok(
  splitSentences('Our partners hold ISO 9001. We operate our own plants.').length === 2,
  '常规两句正确切分',
);
ok(
  splitSentences('Certifications include e.g. ISO 9001 and AS 9100. We run our own plant.').length === 2,
  'e.g. 不触发切句',
);
ok(
  splitSentences('Issued by Co., Ltd. We operate our own plants.').length === 2,
  'Co., Ltd. 不触发切句',
);
ok(
  splitSentences('See Rev. B for details. We operate our own plants.').length === 2,
  'Rev. B 不触发切句',
);

/* ---------- 4. 认证主体归属 ---------- */
console.log('\n[4] 认证主体归属');
ok(
  checkCertificationAttribution('Our manufacturing partners operate ISO 9001-certified facilities.').length === 0,
  '放行：合作伙伴认证',
);
ok(
  checkCertificationAttribution('All titanium suppliers in our network hold ISO 9001 certification.').length === 0,
  '放行：网络内供应商认证',
);
ok(
  checkCertificationAttribution('We are ISO 9001 certified.').length === 1,
  '拦截：本方认证',
);
ok(
  checkCertificationAttribution('ISO 9001 certification is available.').length === 1,
  '拦截：主体不明',
);
ok(
  checkCertificationAttribution('Suppliers hold ISO 9001, e.g. our partner shop in Baoji.').length === 0,
  '缩写不导致主体不明',
);
ok(checkEntityConsistency('We operate our own titanium plants.').length > 0, '拦截：自有工厂表述');
ok(checkEntityConsistency('We work with manufacturing partners selected for each project.').length === 0, '放行：合作伙伴口径');

/* ---------- 5. JSON-LD @graph + FAQ 一致性（B1/B2） ---------- */
console.log('\n[5] JSON-LD / FAQ');
const graphHtml = `<script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: 'Titolum' },
    {
      '@type': 'FAQPage',
      mainEntity: [{ '@type': 'Question', name: 'Do you accept small batches?', acceptedAnswer: { '@type': 'Answer', text: 'Yes.' } }],
    },
  ],
})}</script>`;
const g = parseJsonLd(graphHtml);
ok(g.valid === 2, '@graph 内嵌节点被展平计数');
ok(g.types.includes('FAQPage'), '@graph 内 FAQPage 被识别');
ok(
  checkFaqConsistency(
    graphHtml,
    'Do  you accept small batches ? Yes, we accept small batches for prototype work.',
    g.items,
  ).length === 0,
  'FAQ 问题可见（多空格/标点差异归一化后仍匹配）',
);
ok(
  checkFaqConsistency(graphHtml, 'Nothing about batches here.', g.items).length === 1,
  'FAQ 问题不可见被判出',
);
const multi = `<script type="application/ld+json">${JSON.stringify({
  '@type': 'FAQPage',
  mainEntity: [{ '@type': 'Question', name: 'Hidden question never on page?', acceptedAnswer: { '@type': 'Answer', text: 'x' } }],
})}</script>`;
const m = parseJsonLd(multi);
ok(checkFaqConsistency(multi, 'visible text', m.items).length === 1, '单个 FAQPage 缺答案/不可见被判出');

/* ---------- 6. 证据链 ---------- */
console.log('\n[6] 证据链');
ok(
  checkEvidenceChain('material certificate with every order', '/about/').length === 1,
  '关键页缺三要素被判出',
);
ok(checkEvidenceChain('anything', '/contact/').length === 0, '非关键页不检查');

/* ---------- 7. 目标词（B4 加权口径） ---------- */
console.log('\n[7] 目标词');
ok(targetWords('/rfq/').length === 4, '/rfq/ 目标词 4 个');
ok(targetWords('/parts/brake-frame-parts/').join(' ') === 'brake frame parts', 'slug 推导目标词');

console.log(`\n结果：PASS=${pass} FAIL=${fail}`);
process.exit(fail ? 1 : 0);
