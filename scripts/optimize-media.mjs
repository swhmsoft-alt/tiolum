/**
 * optimize-media.mjs — 压缩 public/img/ 下的影像资源
 *
 * 用途：对 MiniMax image-01 生成的原图做尺寸与体积约束：
 *   1. 最长边限制到 1600 px（车间全景 1920，其余 1600）；
 *   2. 输出 JPEG（质量自适应，目标 ≤ 200 KB）与 WebP（体积更小，页面优先加载）。
 *
 * 依赖：devDependency sharp。
 * 用法：node scripts/optimize-media.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(ROOT, 'public', 'img');
const TARGET_KB = 200;

const MAX_WIDTH = {
  'machining-floor.jpg': 1920,
  'clamped-workpiece.jpg': 1600,
  'cmm-inspection.jpg': 1600,
  'surface-finish.jpg': 1600,
  'packing-and-shipping.jpg': 1600,
  'material-certificate.jpg': 1600,
  'grade-samples.jpg': 1600,
  'dual-source-review.jpg': 1600,
  'brake-tab-hero.jpg': 1600,
  'parts-family-assortment.jpg': 1600,
  'svc-hero-mill-floor.jpg': 1920,
  'svc-drawing-review-desk.jpg': 1600,
  'svc-dual-source-review.jpg': 1600,
  'svc-inspection-report.jpg': 1600,
  'svc-dfm-feature-check.jpg': 1600,
  'svc-batch-tray-run.jpg': 1600,
  'svc-finishing-blast-cabinet.jpg': 1600,
  'svc-inspection-gauge.jpg': 1600,
  'svc-export-crate-seal.jpg': 1600,
  'svc-schedule-board.jpg': 1920,
  'industry-bicycle-frame-building.jpg': 1600,
  'industry-chemical-processing.jpg': 1600,
  'industry-electroplating.jpg': 1600,
  'industry-industrial-automation.jpg': 1600,
  'parts-hub-hero.jpg': 1920,
  'parts-hub-inspection.jpg': 1600,
  'parts-hub-drawing.jpg': 1600,
  'cap-hero-mill-floor.jpg': 1920,
  'cap-welding-tig.jpg': 1600,
  'cap-inspection-bench.jpg': 1600,
  'cap-supply-quote.jpg': 1600,
  'cap-schedule-board.jpg': 1920,
  'wf-hero-loop.jpg': 1920,
  'wf-confidentiality.jpg': 1600,
  'wf-repeat-order.jpg': 1600,
  'wf-cta-drawing.jpg': 1600,
  'cs-hero-examples.jpg': 1920,
  'cs-cta-drawing.jpg': 1600,
  'cs-detail-flange.jpg': 1600,
  'cs-detail-bracket.jpg': 1600,
  'cs-detail-housing.jpg': 1600,
  'cs-detail-shaft.jpg': 1600,
  'cs-detail-sample.jpg': 1600,
  'cs-detail-oem.jpg': 1600,
  'ind-hero-environments.jpg': 1920,
  'ind-cta-selection.jpg': 1600,
  'qual-hero-inspection.jpg': 1920,
  'qual-document-review.jpg': 1600,
  'qual-weld-recheck.jpg': 1600,
  'qual-dual-review.jpg': 1600,
  'qual-cta-report.jpg': 1600,
  'mat-hero-grade-stock.jpg': 1920,
  'mat-focus-corrosion-part.jpg': 1600,
  'mat-cta-drawing-review.jpg': 1600,
  'prod-mounting-brackets.jpg': 1600,
  'prod-adapter-plates.jpg': 1600,
  'prod-sensor-housings.jpg': 1600,
  'prod-manifold-blocks.jpg': 1600,
  'prod-interface-plates.jpg': 1600,
  'prod-fixture-locating-blocks.jpg': 1600,
  'prod-connector-housings.jpg': 1600,
  'prod-blind-flanges.jpg': 1600,
  'prod-mounting-flanges.jpg': 1600,
  'prod-adapter-flanges.jpg': 1600,
  'prod-robot-mounting-bases.jpg': 1600,
  'prod-post-mount-160-brake-tab.jpg': 1600,
  'prod-cta-drawing.jpg': 1600,
  'fam-brake-parts.jpg': 1600,
  'fam-mounting-structural.jpg': 1600,
  'fam-blocks-housings.jpg': 1600,
  'fam-flanges-interfaces.jpg': 1600,
  'fam-tooling-fixtures.jpg': 1600,
  'fam-custom-components.jpg': 1600,
  'ab-hero-review-floor.jpg': 1920,
  'ab-cta-parts.jpg': 1600,
};

// 只处理指定文件（--only a.jpg,b.jpg），避免重压已优化的历史素材。
const onlyArg = process.argv.find((a) => a.startsWith('--only='));
const only = onlyArg ? onlyArg.slice('--only='.length).split(',').map((s) => s.trim()) : null;

const files = fs
  .readdirSync(OUT_DIR)
  .filter((f) => f.endsWith('.jpg'))
  .filter((f) => !only || only.includes(f));

/** 写回采用「临时文件 + rename」，避免 Windows 下直接覆盖源文件时的句柄占用错误。 */
function writeAtomic(target, buf) {
  const tmp = `${target}.tmp`;
  fs.writeFileSync(tmp, buf);
  fs.renameSync(tmp, target);
}

for (const file of files) {
  const src = path.join(OUT_DIR, file);
  const maxWidth = MAX_WIDTH[file] ?? 1600;
  const original = fs.readFileSync(src);
  const base = sharp(original).rotate();
  const meta = await base.metadata();
  const w = Math.min(meta.width ?? maxWidth, maxWidth);

  let quality = 82;
  let buf = await base.clone().resize({ width: w, withoutEnlargement: true }).jpeg({ quality, mozjpeg: true }).toBuffer();
  while (buf.length > TARGET_KB * 1024 && quality > 45) {
    quality -= 6;
    buf = await base
      .clone()
      .resize({ width: w, withoutEnlargement: true })
      .jpeg({ quality, mozjpeg: true })
      .toBuffer();
  }
  writeAtomic(src, buf);

  const webp = await base
    .clone()
    .resize({ width: w, withoutEnlargement: true })
    .webp({ quality: 72 })
    .toBuffer();
  writeAtomic(path.join(OUT_DIR, file.replace(/\.jpg$/, '.webp')), webp);

  console.log(
    `${file} ${meta.width}x${meta.height} -> ${w}px jpg=${(buf.length / 1024).toFixed(1)}KB q=${quality} webp=${(webp.length / 1024).toFixed(1)}KB`,
  );
}
