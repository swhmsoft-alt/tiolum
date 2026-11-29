/**
 * strip-dup.mjs — 一次性整理工具：把 audit-geo.mjs 中已迁移到
 * geo-audit.rules.mjs 的重复实现删除，避免两份逻辑漂移。
 *
 * 用法：node scratch/strip-dup.mjs
 */
import fs from 'node:fs';

const FILE = 'scripts/audit-geo.mjs';

const FUNCS = [
  'findForbidden',
  'roleOf',
  'attributeSubject',
  'splitSentences',
  'checkCertificationAttribution',
  'checkEntityConsistency',
  'checkEvidenceChain',
  'parseJsonLd',
  'normalizeForMatch',
  'checkFaqConsistency',
  'slugTokens',
  'targetWords',
];

const CONSTS = ['ABBREVIATIONS', 'decodeEntities', 'stripTags'];

let lines = fs.readFileSync(FILE, 'utf8').split('\n');

/** 删除函数定义及其上方的 JSDoc 注释块。 */
function removeFunc(name) {
  const start = lines.findIndex((l) => l.startsWith(`function ${name}(`));
  if (start < 0) return false;
  let s = start;
  // 往上吃掉紧邻的注释块
  while (s > 0 && (lines[s - 1].trim().startsWith('*') || lines[s - 1].trim().startsWith('/**') || lines[s - 1].trim().startsWith('//') || lines[s - 1].trim() === '')) {
    if (lines[s - 1].trim() === '' && s - 1 === 0) break;
    s -= 1;
    if (lines[s].trim() === '' || lines[s].trim().startsWith('/**')) continue;
    if (lines[s].trim().startsWith('*')) continue;
    break;
  }
  // 往上继续吃注释行直到遇到非注释非空行
  while (s > 0) {
    const t = lines[s - 1].trim();
    if (t === '' || t.startsWith('*') || t.startsWith('/*') || t.startsWith('//')) s -= 1;
    else break;
  }
  const end = lines.findIndex((l, i) => i >= start && l === '}');
  if (end < 0) throw new Error(`no end for ${name}`);
  lines.splice(s, end - s + 1);
  // 清掉紧随其后的空行
  while (lines[s] !== undefined && lines[s].trim() === '') lines.splice(s, 1);
  return true;
}

/** 删除 const 声明（含多行）。 */
function removeConst(name) {
  const start = lines.findIndex((l) => l.startsWith(`const ${name} =`) || l.startsWith(`const ${name} = (`));
  if (start < 0) return false;
  let s = start;
  while (s > 0) {
    const t = lines[s - 1].trim();
    if (t === '' || t.startsWith('*') || t.startsWith('/*') || t.startsWith('//')) s -= 1;
    else break;
  }
  // 从 start 找到行尾以 ';' 结束（多行表达式）
  let end = start;
  while (end < lines.length && !lines[end].trimEnd().endsWith(';')) end += 1;
  lines.splice(s, end - s + 1);
  while (lines[s] !== undefined && lines[s].trim() === '') lines.splice(s, 1);
  return true;
}

for (const f of FUNCS) {
  if (!removeFunc(f)) console.log('MISS func', f);
}
for (const c of CONSTS) {
  if (!removeConst(c)) console.log('MISS const', c);
}

fs.writeFileSync(FILE, lines.join('\n'), 'utf8');
console.log('done, lines =', lines.length);
