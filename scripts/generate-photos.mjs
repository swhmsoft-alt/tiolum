/**
 * generate-photos.mjs — 生成站点影像（public/img/）
 *
 * 用途：按内容需要生成写实工厂/车间/零件场景图。产出即最终素材，
 * 无来源限制、无需来源标注。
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
  {
    file: 'brake-tab-hero.jpg',
    aspect_ratio: '4:3',
    prompt:
      'Three quarter product view of a machined titanium bicycle brake tab: a flat rectangular ' +
      'plate with a machined circular boss, two countersunk bolt holes and chamfered edges, ' +
      'turned and milled finish on the cut faces, resting on a dark grey workbench, ' + COMMON + '.',
  },
  {
    file: 'parts-family-assortment.jpg',
    aspect_ratio: '4:3',
    prompt:
      'A group of five different machined titanium components arranged on a dark grey bench: a round ' +
      'flange with a bolt circle, a machined bracket with a chamfered edge, a rectangular manifold ' +
      'block with ports, a flat mounting plate with countersunk holes and a machined boss, all with ' +
      'turned and milled bright metal surfaces, ' + COMMON + '.',
  },
  {
    file: 'svc-hero-mill-floor.jpg',
    aspect_ratio: '16:9',
    prompt:
      'Wide interior view of two CNC vertical machining centres running at the same time in a metal parts ' +
      'supplier workshop: the second is cutting a titanium workpiece held in a machine vice, curled metal ' +
      'chips and coolant at the spindle, clean grey epoxy floor, overhead task lighting, ' + COMMON + '.',
  },
  {
    file: 'svc-inspection-report.jpg',
    aspect_ratio: '4:3',
    prompt:
      'A quality desk with a coordinate measuring machine report folder open on a steel bench, a blank ' +
      'printed measurement table with no legible characters, a calibration sphere and a titanium test ' +
      'coupon beside it, cool neutral lighting, ' + COMMON + '.',
  },
  {
    file: 'svc-dual-source-review.jpg',
    aspect_ratio: '4:3',
    prompt:
      'An engineering desk comparing two production routes for the same part: two separate stacks of ' +
      'titanium sample parts on two trays, each with a blank process sheet, a caliper and a steel rule ' +
      'between them, overhead neutral lighting, ' + COMMON + '.',
  },
  {
    file: 'svc-drawing-review-desk.jpg',
    aspect_ratio: '4:3',
    prompt:
      'An engineering review desk seen from above at an angle: an unfolded mechanical drawing with blank ' +
      'dimension lines and no readable characters, a machinist caliper laid across it, a machined titanium ' +
      'sample part and an open notebook, ' + COMMON + '.',
  },
  {
    file: 'svc-dfm-feature-check.jpg',
    aspect_ratio: '4:3',
    prompt:
      'Macro view of an end mill cutting a titanium component: a thin curled titanium chip lifting off the ' +
      'cutter, fresh tool marks on the milled face, bright machined surface against the darker raw stock, ' + COMMON + '.',
  },
  {
    file: 'svc-batch-tray-run.jpg',
    aspect_ratio: '4:3',
    prompt:
      'A production bench holding a small batch of identical machined titanium brackets laid out in a steel ' +
      'tray in neat rows, each with a blank paper routing card, industrial shelving behind, ' + COMMON + '.',
  },
  {
    file: 'svc-finishing-blast-cabinet.jpg',
    aspect_ratio: '4:3',
    prompt:
      'A finishing area in a metal parts workshop: titanium components hanging on a rack inside an open bead ' +
      'blasting cabinet, matte blasted surfaces beside one bright polished part, dust extraction hose and ' +
      'safety enclosure, ' + COMMON + '.',
  },
  {
    file: 'svc-inspection-gauge.jpg',
    aspect_ratio: '4:3',
    prompt:
      'An inspection bench: a machinist using an outside micrometer to measure a titanium part, a height ' +
      'gauge and a set of gauge blocks beside it, a closed document folder with blank printed forms, ' + COMMON + '.',
  },
  {
    file: 'svc-export-crate-seal.jpg',
    aspect_ratio: '4:3',
    prompt:
      'A wooden shipping crate on a pallet being sealed for export, aluminium parts packed in foam inside, ' +
      'a clipboard with a blank packing list on top, strapping and a sealing strip across the lid, ' + COMMON + '.',
  },
  {
    file: 'svc-schedule-board.jpg',
    aspect_ratio: '16:9',
    prompt:
      'A workshop production schedule board on a wall: rows of blank job traveller cards clipped to a metal ' +
      'rail, small blank magnetic status tags, a magnetic whiteboard with no legible writing, ' + COMMON + '.',
  },
  {
    file: 'industry-bicycle-frame-building.jpg',
    aspect_ratio: '4:3',
    prompt:
      'Close view of machined titanium bicycle brake tabs and caliper adapters laid out on a ' +
      'frame builder workbench next to a steel bicycle frame end, brushed metal surfaces, ' + COMMON + '.',
  },
  {
    file: 'industry-chemical-processing.jpg',
    aspect_ratio: '4:3',
    prompt:
      'Machined titanium flange and manifold block with sealing faces and threaded ports on a ' +
      'stainless steel bench beside a chemical process skid pipe, clean industrial environment, ' + COMMON + '.',
  },
  {
    file: 'industry-electroplating.jpg',
    aspect_ratio: '4:3',
    prompt:
      'Titanium plating rack and carrier hooks hanging above an industrial plating tank in a ' +
      'process plant, wet metal surfaces, industrial lighting, ' + COMMON + '.',
  },
  {
    file: 'industry-industrial-automation.jpg',
    aspect_ratio: '4:3',
    prompt:
      'Machined titanium robot mounting base and gripper finger positioned at the end of an ' +
      'industrial robot arm in an automation cell, machined bright metal surfaces, ' + COMMON + '.',
  },
  {
    file: 'parts-hub-hero.jpg',
    aspect_ratio: '16:9',
    prompt:
      'Wide view of six different machined titanium components arranged on a dark steel bench in a ' +
      'precision workshop: a flanged disc with a bolt circle, a bracket with two hole groups, a ' +
      'ported manifold block, a thin brake tab, a robot mounting base and a stepped locating block, ' +
      'brushed titanium surfaces, soft directional lighting, ' + COMMON + '.',
  },
  {
    file: 'parts-hub-inspection.jpg',
    aspect_ratio: '4:3',
    prompt:
      'A machined titanium manifold block on a surface plate with a dial indicator touching a port ' +
      'boss, the bores and sealing faces visible, cool metal tones, shallow depth of field, ' + COMMON + '.',
  },
  {
    file: 'parts-hub-drawing.jpg',
    aspect_ratio: '4:3',
    prompt:
      'A mechanical drawing of a titanium bracket on a workbench next to a machined titanium part, ' +
      'a caliper and a pen, the drawing sheet showing only blank ruled lines with no readable text or ' +
      'dimensions, warm bench lighting, ' + COMMON + '.',
  },
  {
    file: 'cap-hero-mill-floor.jpg',
    aspect_ratio: '16:9',
    prompt:
      'Wide interior view of a precision titanium machining workshop: a row of enclosed CNC vertical ' +
      'machining centres, one with the door open showing a titanium workpiece clamped on the table, ' +
      'a steel inspection bench in the foreground with a dial indicator and a machined bracket, grey ' +
      'epoxy floor, cool overhead lighting, ' + COMMON + '.',
  },
  {
    file: 'cap-welding-tig.jpg',
    aspect_ratio: '4:3',
    prompt:
      'A TIG welding station in a metal fabrication workshop: a small titanium bracket clamped on a ' +
      'welding fixture, an inverter welding unit beside it, a torch resting on the bench, faint protective ' +
      'gas shielding, cool industrial lighting, ' + COMMON + '.',
  },
  {
    file: 'cap-inspection-bench.jpg',
    aspect_ratio: '4:3',
    prompt:
      'An optical dimensional inspection bench: a machined titanium bracket on a granite surface plate, ' +
      'a camera-based optical measuring head on a stand above it, a hardness tester and gauge blocks ' +
      'beside the plate, neutral grey laboratory lighting, ' + COMMON + '.',
  },
  {
    file: 'cap-supply-quote.jpg',
    aspect_ratio: '4:3',
    prompt:
      'An engineering desk with two separate stacks of titanium sample parts on two steel trays, each ' +
      'with a blank routing card, a steel rule and a caliper between them, seen from above at an angle, ' +
      'neutral desk lighting, ' + COMMON + '.',
  },
  {
    file: 'cap-schedule-board.jpg',
    aspect_ratio: '16:9',
    prompt:
      'A workshop scheduling board on a wall: rows of blank job traveller cards clipped to a metal rail, ' +
      'small blank magnetic status tags, a whiteboard with no legible writing, a printed production plan ' +
      'sheet with only ruled lines, industrial lighting, ' + COMMON + '.',
  },
  {
    file: 'mat-hero-grade-stock.jpg',
    aspect_ratio: '16:9',
    prompt:
      'Four groups of titanium round bar and plate stock of different surface finishes arranged in a row ' +
      'on a steel inspection bench in a metal supplier workshop: polished bar, matte bar, ground plate ' +
      'and a shorter bright machined section, cool grey metal tones, soft directional lighting, ' + COMMON + '.',
  },
  {
    file: 'mat-focus-corrosion-part.jpg',
    aspect_ratio: '4:3',
    prompt:
      'A machined titanium valve block and a small chemical process skid pipe assembly on a stainless steel ' +
      'bench, sealing faces and threaded ports visible, wet corrosion resistant metal surfaces, ' +
      'clean industrial environment, ' + COMMON + '.',
  },
  {
    file: 'mat-cta-drawing-review.jpg',
    aspect_ratio: '4:3',
    prompt:
      'An engineering review bench with a rolled metal drawing sheet showing only blank ruled lines, a ' +
      'machined titanium bracket, a steel caliper and a vernier gauge, warm bench lighting, ' + COMMON + '.',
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
  const target = path.join(OUT_DIR, asset.file);
  // 已存在则跳过：避免重新生成覆盖已登记素材，导致既有 alt / caption 与画面脱钩。
  if (fs.existsSync(target) && !process.argv.includes('--force')) {
    console.log(`skip ${asset.file} (已存在)`);
    continue;
  }
  try {
    const r = await generate(asset);
    console.log(`ok ${r.file} ${r.bytes} bytes`);
  } catch (err) {
    console.error(`fail ${asset.file}: ${err.message}`);
    process.exitCode = 1;
  }
}
