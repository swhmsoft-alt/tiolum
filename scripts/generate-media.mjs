/**
 * generate-media.mjs — 生成站点示意影像（public/img/）
 *
 * 用途：为「资产轻」模式补齐多模态素材位。所有产出均为 AI 生成的技术渲染 /
 * 示意图，**不是工厂实拍**，页面上必须以 "Illustrative rendering" 标注，
 * 不得表述为自有产线、客户零件或供应商现场。
 *
 * 依赖：环境变量 MINIMAX_API_KEY（MiniMax 开放平台 key）。
 * 用法：node scripts/generate-media.mjs
 *
 * 真实授权素材到位后，按 docs/影像资产清单.md 的同名规格替换本目录文件，
 * 并同步更新 docs/影像资产清单.md 中的「来源」列。
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(ROOT, 'public', 'img');
const KEY = process.env.MINIMAX_API_KEY;
const HOST = process.env.MINIMAX_API_HOST || 'https://api.minimax.cn';

/** 影像清单：文件规格 + 生成提示词。alt 文案以 docs/影像资产清单.md 为准。 */
const ASSETS = [
  {
    file: 'machining-scope.jpg',
    aspect_ratio: '16:9',
    prompt:
      'Technical 3D render, neutral studio lighting: a precision-machined titanium aerospace bracket ' +
      'with a chamfered flange and four countersunk bolt holes, resting on a dark steel surface, ' +
      'matte grey metal, soft shadows, engineering visualization, no text, no logos.',
  },
  {
    file: 'inspection-report.jpg',
    aspect_ratio: '4:3',
    prompt:
      'Technical 3D render, clean laboratory bench: a digital micrometer measuring a machined titanium ' +
      'plate, caliper and a paper dimensional report sheet beside it, cool neutral lighting, ' +
      'precision metrology visualization, no text on the report, no logos.',
  },
  {
    file: 'material-grades.jpg',
    aspect_ratio: '1:1',
    prompt:
      'Technical 3D render: four circular titanium sample discs of different surface finishes arranged ' +
      'in a row on a neutral grey background, from bright mill finish to dark anodised, ' +
      'macro studio lighting, material comparison visualization, no text, no labels, no logos.',
  },
  {
    file: 'process-loop.jpg',
    aspect_ratio: '16:9',
    prompt:
      'Technical 3D isometric render: a simplified five-node industrial process loop — drawing sheet, ' +
      'machine spindle, inspection probe, packed crate, delivery truck — connected by clean glowing ' +
      'lines on a dark background, abstract engineering diagram aesthetic, no text, no logos.',
  },
];

async function generate(asset) {
  const res = await fetch(`${HOST}/v1/image_generation`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'image-01',
      prompt: asset.prompt,
      aspect_ratio: asset.aspect_ratio,
      n: 1,
      response_format: 'url',
    }),
  });
  if (!res.ok) throw new Error(`${asset.file}: HTTP ${res.status} ${await res.text()}`);
  const data = await res.json();
  const url = data?.data?.image_urls?.[0];
  if (!url) throw new Error(`${asset.file}: 无图片 URL，响应 ${JSON.stringify(data).slice(0, 300)}`);
  const bin = await fetch(url);
  if (!bin.ok) throw new Error(`${asset.file}: 下载失败 HTTP ${bin.status}`);
  const buf = Buffer.from(await bin.arrayBuffer());
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, asset.file), buf);
  return { file: asset.file, bytes: buf.length };
}

if (!KEY) {
  console.error('缺少环境变量 MINIMAX_API_KEY');
  process.exit(1);
}

for (const asset of ASSETS) {
  try {
    const r = await generate(asset);
    console.log(`ok ${r.file} ${r.bytes} bytes`);
  } catch (err) {
    console.error(`fail ${asset.file}: ${err.message}`);
    process.exitCode = 1;
  }
}
