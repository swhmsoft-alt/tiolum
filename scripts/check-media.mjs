/**
 * check-media.mjs — 影像资产与内容模块的绑定校验
 *
 * 校验三件事：
 * 1. src/lib/media.ts 登记的每个资产在 public/img/ 下有 .jpg 与 .webp；
 * 2. public/img/ 下的每张图都在清单中登记（不出现未登记的孤儿图）；
 * 3. 每个资产都绑定了至少一个内容模块（零件族 / 材料牌号 / 行业 / 流程环节）。
 *
 * 用法：npm run check:media
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const IMG_DIR = path.join(ROOT, 'public', 'img');
const MEDIA_TS = path.join(ROOT, 'src', 'lib', 'media.ts');

const src = fs.readFileSync(MEDIA_TS, 'utf8');

/** 从 media.ts 中抽取资产条目（结构化程度足够，不引入 TS 编译链）。 */
function parseAssets() {
  // 资产块以「换行 + 两空格 + {」分隔；兼容 CRLF 与 LF 两种行尾。
  const blocks = src.split(/\r?\n  \{\r?\n/).slice(1);
  const assets = [];
  for (const block of blocks) {
    const id = block.match(/\n?\s*id: '([^']+)'/)?.[1];
    const file = block.match(/file: '([^']+)'/)?.[1];
    if (!id || !file) continue;
    const modules = [...block.matchAll(/kind: '([a-z]+)'/g)].map((m) => m[1]);
    assets.push({ id, file, modules });
  }
  return assets;
}

const assets = parseAssets();
const issues = [];

if (!assets.length) issues.push('media.ts 未解析到任何资产');

for (const asset of assets) {
  for (const ext of ['.jpg', '.webp']) {
    const p = path.join(IMG_DIR, asset.file.replace(/\.jpg$/, ext));
    if (!fs.existsSync(p)) issues.push(`缺少文件：public/img/${asset.file.replace(/\.jpg$/, ext)}（${asset.id}）`);
  }
  if (!asset.modules.length) issues.push(`资产未绑定任何内容模块：${asset.id}`);
  const size = path.join(IMG_DIR, asset.file);
  if (fs.existsSync(size)) {
    const kb = fs.statSync(size).size / 1024;
    if (kb > 200) issues.push(`单张超过 200 KB：${asset.file}（${kb.toFixed(0)} KB）`);
  }
}

// 登记集合必须同时包含 .jpg 与同名 .webp 变体，否则 WebP 会被误判为孤儿图。
const registered = new Set(
  assets.flatMap((a) => [a.file, a.file.replace(/\.jpg$/, '.webp')]),
);
if (fs.existsSync(IMG_DIR)) {
  for (const name of fs.readdirSync(IMG_DIR)) {
    if (!/\.(jpg|webp)$/.test(name)) continue;
    if (!registered.has(name)) issues.push(`未登记的孤儿图：public/img/${name}`);
  }
}

console.log(`assets=${assets.length} issues=${issues.length}`);
for (const i of issues) console.log(`- ${i}`);
if (issues.length) process.exit(1);
