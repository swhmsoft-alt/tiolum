/**
 * generate-photos.mjs — 生成 P1–P8 写实影像（public/img/）
 *
 * 用途：按 docs/影像资产清单.md 第二节的 P1–P8 规格生成写实工厂/车间场景图。
 * 产出为 AI 生成的写实图像，**不是工厂实拍**，页面文案不得表述为自有产线、
 * 客户零件或供应商现场；页面以图注说明「计算机生成图像」。
 *
 * 依赖：环境变量 MINIMAX_API_KEY；未设置时自动从 Cline MCP 配置读取。
 * 用法：node scripts/generate-photos.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(ROOT, 'public', 'img');
const HOST = process.env.MINIMAX_API_HOST || 'https://api.minimax.cn';

function readKey() {
  if (process.env.MINIMAX_API_KEY) return process.env.MINIMAX_API_KEY;
  const cfg = 'C:\\Users\\User\\.cline\\data\\settings\\cline_mcp_settings.json';
  try {
    const raw = fs.readFileSync(cfg, 'utf8');
    const m = raw.match(/"MINIMAX_API_KEY"\s*:\s*"([^"]+)"/);
    return m ? m[1] : null;
  } catch {
    return null;
  }
}

const KEY = readKey();

const COMMON =
  'photorealistic documentary industrial photography, natural workshop lighting, sharp focus, ' +
  'neutral colour grade, no text, no lettering, no logos, no brand marks, no visible faces, ' +
  'no screens showing readable numbers, no customer parts';

const ASSETS = [
  {
    file: 'machining-floor.jpg',
    aspect_ratio: '16:9',
    prompt:
      'Wide view of a clean CNC machining hall in a metal parts supplier workshop: three enclosed ' +
      'vertical machining centres in a row, an open aluminium stock rack, tidy benches, grey epoxy ' +
      'floor, ' + COMMON + '.',
  },
  {
    file: 'clamped-workpiece.jpg',
    aspect_ratio: '4:3',
    prompt:
      'A titanium rectangular flange blank clamped in a machine vice on a milling machine table, ' +
      'soft three-point lighting, machined edges catching the light, ' + COMMON + '.',
  },
  {
    file: 'cmm-inspection.jpg',
    aspect_ratio: '4:3',
    prompt:
      'Close view of a coordinate measuring machine bridge with a touch probe contacting a machined ' +
      'titanium block, granite table, calibration sphere on the side, ' + COMMON + '.',
  },
  {
    file: 'surface-finish.jpg',
    aspect_ratio: '4:3',
    prompt:
      'Three finished titanium components on a cleaning bench after passivation, one bead-blasted matte, ' +
      'one polished mirror-like, one bright mill finish, stainless steel tray, ' + COMMON + '.',
  },
  {
    file: 'packing-and-shipping.jpg',
    aspect_ratio: '4:3',
    prompt:
      'Titanium machined parts nested in foam inside an open wooden shipping crate on a pallet in a ' +
      'packing area, anti-static bags, packing straps, ' + COMMON + '.',
  },
  {
    file: 'material-certificate.jpg',
    aspect_ratio: '4:3',
    prompt:
      'Close-up of a stack of mill test documents with blank generic printed forms, a titanium round ' +
      'bar beside them on a metal bench, the forms blank with no legible characters, ' + COMMON + '.',
  },
  {
    file: 'grade-samples.jpg',
    aspect_ratio: '4:3',
    prompt:
      'Four round titanium sample discs of increasing diameter arranged in a row on a neutral grey ' +
      'surface, different surface finishes from bright mill finish to dark matte, ' + COMMON + '.',
  },
  {
    file: 'dual-source-review.jpg',
    aspect_ratio: '4:3',
    prompt:
      'A desk review scene with two anonymised printed quotation sheets side by side, both sheets ' +
      'completely blank with no readable characters, a pen and a laptop with an unreadable dark ' +
      'screen in the background, ' + COMMON + '.',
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
  if (!res.ok) throw new Error(`${asset.file}: HTTP ${res.status} ${(await res.text()).slice(0, 200)}`);
  const data = await res.json();
  const url = data?.data?.image_urls?.[0];
  if (!url) throw new Error(`${asset.file}: 无图片 URL`);
  const bin = await fetch(url);
  if (!bin.ok) throw new Error(`${asset.file}: 下载失败 HTTP ${bin.status}`);
  const buf = Buffer.from(await bin.arrayBuffer());
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, asset.file), buf);
  return { file: asset.file, bytes: buf.length };
}

if (!KEY) {
  console.error('缺少 MINIMAX_API_KEY');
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
