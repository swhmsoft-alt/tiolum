// scratch/cert-cases.mjs — 认证主体判定规则的正/反向用例验证。
// 用法：node scratch/cert-cases.mjs
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

const CASES = [
  ['应放行：认证修饰合作伙伴（句中含 Our）',
   'Our manufacturing partners operate ISO 9001-certified facilities.'],
  ['应放行：认证修饰供应商',
   'All titanium suppliers in our network hold ISO 9001 certification.'],
  ['应拦截：本方认证',
   'We are ISO 9001 certified for titanium machining.'],
  ['应拦截：本方认证（Our 开头）',
   'Our quality system is AS 9100 approved.'],
  ['应拦截：主体不明',
   'ISO 13485 certification is available on request.'],
  ['应拦截：自称自有工厂',
   'We operate our own titanium plants with ISO 9001 systems.'],
];

for (const [label, sentence] of CASES) {
  execFileSync('node', ['scratch/inject.mjs', sentence], { stdio: 'ignore' });
  execFileSync('node', ['scratch/run-cmd.mjs', 'scratch/case', 'npm run audit:geo'], { stdio: 'ignore' });
  const rep = JSON.parse(fs.readFileSync('website_docs/AI搜索选源资格检查报告.json', 'utf8'));
  const p = rep.pages.find((x) => x.url === '/about/');
  const conflicts = p?.entityConflicts ?? [];
  const hard = p?.hardFailures ?? [];
  console.log(`\n[${label}]\n  句子: ${sentence}\n  entityConflicts: ${conflicts.length ? conflicts.join(' / ') : '(无)'}\n  hardFailures: ${hard.length ? hard.join(' / ') : '(无)'}`);
}
fs.writeFileSync('scratch/cert-cases.done', 'ok');
