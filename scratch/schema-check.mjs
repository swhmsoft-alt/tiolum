// scratch/schema-check.mjs — 读取 dist 首页的 JSON-LD，输出 Organization 实体描述，验证是否残留旧制造商身份。
import fs from 'node:fs';

const h = fs.readFileSync('dist/index.html', 'utf8');
const out = [];
const re = /<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g;
let m;
while ((m = re.exec(h)) !== null) {
  let j;
  try {
    j = JSON.parse(m[1]);
  } catch {
    continue;
  }
  const list = Array.isArray(j) ? j : [j];
  for (const e of list) {
    const t = Array.isArray(e['@type']) ? e['@type'].join(',') : e['@type'];
    if (String(t).includes('Organization')) {
      out.push(
        `types=${t}\ndesc=${e.description}\nslogan=${e.slogan}\nhasOfferCatalog=${!!e.hasOfferCatalog}\nlegalName=${e.legalName ?? '(none)'}\nknowsAbout=${(e.knowsAbout ?? []).length} 项`,
      );
    }
  }
}
fs.writeFileSync('scratch/schema-check.txt', out.join('\n---\n') || 'NO_ORG', 'utf8');
console.log(out.join('\n---\n') || 'NO_ORG');
