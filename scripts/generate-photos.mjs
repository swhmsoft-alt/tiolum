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
    file: 'wf-hero-loop.jpg',
    aspect_ratio: '16:9',
    prompt:
      'Wide bench view in a titanium machining workshop: a machined titanium bracket lying between an ' +
      'unfolded engineering drawing sheet showing only blank ruled lines and an open document folder with ' +
      'blank printed forms, a vernier caliper and a pen beside them, cool directional lighting, ' + COMMON + '.',
  },
  {
    file: 'wf-confidentiality.jpg',
    aspect_ratio: '4:3',
    prompt:
      'A metal desk with a closed document folder containing a rolled drawing sheet, a sealed plain envelope ' +
      'and a blank plastic badge card lying next to it, industrial office lighting, cool grey tones, ' + COMMON + '.',
  },
  {
    file: 'wf-repeat-order.jpg',
    aspect_ratio: '4:3',
    prompt:
      'A workshop wall shelf holding labelled plain metal document boxes, one box open with a paper folder ' +
      'of blank printed sheets and a rolled drawing inside, plain unlabelled metal surfaces, industrial ' +
      'lighting, ' + COMMON + '.',
  },
  {
    file: 'wf-cta-drawing.jpg',
    aspect_ratio: '4:3',
    prompt:
      'An engineering bench with a tablet lying flat showing a blank upload screen with no readable text, a ' +
      'rolled drawing sheet showing only blank ruled lines, a machined titanium bracket and a steel caliper, ' +
      'warm bench lighting, ' + COMMON + '.',
  },
  {
    file: 'ind-hero-environments.jpg',
    aspect_ratio: '16:9',
    prompt:
      'Wide interior view of a titanium machining workshop bench holding four different machined titanium components arranged in a row: a flat brake tab with a machined boss, a round flange with a bolt circle, a long shaft with milled flats, and a block housing with ports, each on a separate steel tray with a blank routing card, cool neutral industrial lighting, ' +
      COMMON +
      '.',
  },
  {
    file: 'ind-cta-selection.jpg',
    aspect_ratio: '4:3',
    prompt:
      'An engineering bench with four small titanium sample discs of different grades arranged beside a blank printed selection sheet showing only ruled lines and a steel caliper, warm bench lighting, ' +
      COMMON +
      '.',
  },
  {
    file: 'cs-hero-examples.jpg',
    aspect_ratio: '16:9',
    prompt:
      'Wide bench view in a titanium machining workshop with six different machined titanium components laid out in ' +
      'two rows on steel trays: a round flange with a bolt circle, an L-shaped bracket, a block housing with a ' +
      'machined cavity, a stepped shaft, a small wear sleeve and a thin cover plate, each with a blank routing ' +
      'card, cool directional industrial lighting, ' +
      COMMON +
      '.',
  },
  {
    file: 'cs-cta-drawing.jpg',
    aspect_ratio: '4:3',
    prompt:
      'An engineering desk with an open document folder of blank printed sheets showing only ruled lines, a machined ' +
      'titanium flange with a bolt circle resting beside it, a vernier caliper and a pen, warm bench lighting, ' +
      COMMON +
      '.',
  },
  {
    file: 'cs-detail-flange.jpg',
    aspect_ratio: '4:3',
    prompt:
      'Close three quarter view of a machined titanium raised-face flange with a defined bolt circle, concentric ' +
      'stepped bore and a bright machined sealing land, resting on a dark grey bench, ' + COMMON + '.',
  },
  {
    file: 'cs-detail-bracket.jpg',
    aspect_ratio: '4:3',
    prompt:
      'Close three quarter view of a machined titanium L-shaped support bracket with a relieved inside corner, a ' +
      'slotted adjustment row and a countersunk mounting hole, on a dark grey bench, ' + COMMON + '.',
  },
  {
    file: 'cs-detail-housing.jpg',
    aspect_ratio: '4:3',
    prompt:
      'Close three quarter view of a machined titanium open-face sensor housing with a milled rectangular cavity, ' +
      'port bosses and a sealing land, beside its flat cover plate, on a dark grey bench, ' + COMMON + '.',
  },
  {
    file: 'cs-detail-shaft.jpg',
    aspect_ratio: '4:3',
    prompt:
      'Close three quarter view of a machined titanium stepped shaft with turned journals and a separate wear sleeve ' +
      'bush lying beside it, bright turned and milled surfaces, on a dark grey bench, ' + COMMON + '.',
  },
  {
    file: 'cs-detail-sample.jpg',
    aspect_ratio: '4:3',
    prompt:
      'A worn titanium component with a scuffed sealing face lying on a bench next to a newly machined replacement ' +
      'part of the same shape and a paper sheet of blank ruled lines, industrial lighting, ' + COMMON + '.',
  },
  {
    file: 'cs-detail-oem.jpg',
    aspect_ratio: '4:3',
    prompt:
      'A machined titanium interface set of two matching plates with a shared bolt pattern lying on a steel bench next ' +
      'to a blank printed revision sheet showing only ruled lines, industrial lighting, ' + COMMON + '.',
  },
  {
    file: 'prod-mounting-brackets.jpg',
    aspect_ratio: '4:3',
    prompt:
      'A machined titanium L-shaped mounting bracket with a relieved inside corner, a row of adjustment slots ' +
      'and two countersunk bolt holes, standing on a dark grey bench, ' + COMMON + '.',
  },
  {
    file: 'prod-adapter-plates.jpg',
    aspect_ratio: '4:3',
    prompt:
      'A flat machined titanium adapter plate with two separate hole patterns at different spacings and a relieved ' +
      'edge, lying on a dark grey bench, ' + COMMON + '.',
  },
  {
    file: 'prod-sensor-housings.jpg',
    aspect_ratio: '4:3',
    prompt:
      'A machined titanium sensor housing with a threaded port boss and a machined spigot face, standing beside its ' +
      'flat cover plate on a dark grey bench, ' + COMMON + '.',
  },
  {
    file: 'prod-manifold-blocks.jpg',
    aspect_ratio: '4:3',
    prompt:
      'A machined titanium manifold block with cross-drilled intersecting ports on two faces and a milled mounting ' +
      'slot, on a dark grey bench, ' + COMMON + '.',
  },
  {
    file: 'prod-interface-plates.jpg',
    aspect_ratio: '4:3',
    prompt:
      'A flat machined titanium interface plate with countersunk holes on a stepped grid and a ground sealing edge, ' +
      'on a dark grey bench, ' + COMMON + '.',
  },
  {
    file: 'prod-fixture-locating-blocks.jpg',
    aspect_ratio: '4:3',
    prompt:
      'A stepped machined titanium fixture locating block with a central bore and a relieved shoulder, on a dark ' +
      'grey bench, ' + COMMON + '.',
  },
  {
    file: 'prod-connector-housings.jpg',
    aspect_ratio: '4:3',
    prompt:
      'A machined titanium connector housing with a milled rectangular cavity, locking features and a mounting flange, ' +
      'on a dark grey bench, ' + COMMON + '.',
  },
  {
    file: 'prod-blind-flanges.jpg',
    aspect_ratio: '4:3',
    prompt:
      'A solid machined titanium blind flange disc with a raised sealing face and a bolt circle, on a dark grey ' +
      'bench, ' + COMMON + '.',
  },
  {
    file: 'prod-mounting-flanges.jpg',
    aspect_ratio: '4:3',
    prompt:
      'A machined titanium mounting flange with a counterbored bolt circle and a chamfered outer rim, on a dark grey ' +
      'bench, ' + COMMON + '.',
  },
  {
    file: 'prod-adapter-flanges.jpg',
    aspect_ratio: '4:3',
    prompt:
      'A machined titanium adapter flange with a stepped concentric bore and a machined sealing land, on a dark grey ' +
      'bench, ' + COMMON + '.',
  },
  {
    file: 'prod-robot-mounting-bases.jpg',
    aspect_ratio: '4:3',
    prompt:
      'A thick machined titanium robot mounting base plate with a recessed pocket and a heavy bolt pattern, standing ' +
      'on edge on a dark grey bench, ' + COMMON + '.',
  },
  {
    file: 'prod-post-mount-160-brake-tab.jpg',
    aspect_ratio: '4:3',
    prompt:
      'A machined titanium post mount 160 brake tab with a raised cylindrical post, an angled machined caliper face ' +
      'and two mounting holes, on a dark grey bench, ' + COMMON + '.',
  },
  {
    file: 'prod-cta-drawing.jpg',
    aspect_ratio: '4:3',
    prompt:
      'An engineering review bench with a rolled metal drawing sheet showing only blank ruled lines, a machined ' +
      'titanium bracket, a steel caliper and a vernier gauge, warm bench lighting, ' + COMMON + '.',
  },
  {
    file: 'fam-brake-parts.jpg',
    aspect_ratio: '4:3',
    prompt:
      'Three machined titanium bicycle frame components arranged on a dark grey bench: a brake tab with a ' +
      'raised cylindrical post and an angled machined face, a flat caliper adapter plate with two separate hole ' +
      'groups at different spacings, and a thin dropout plate with a machined axle boss and an elongated ' +
      'adjustment slot, bright turned and milled surfaces, ' + COMMON + '.',
  },
  {
    file: 'fam-mounting-structural.jpg',
    aspect_ratio: '4:3',
    prompt:
      'Four machined titanium mounting and structural components arranged on a dark grey bench: an L-shaped ' +
      'bracket with a relieved inside corner, a slotted mounting plate, an adapter plate carrying two hole ' +
      'groups at different spacings, and a stepped standoff with a counterbored hole, bright turned and milled ' +
      'surfaces, ' + COMMON + '.',
  },
  {
    file: 'fam-blocks-housings.jpg',
    aspect_ratio: '4:3',
    prompt:
      'Three machined titanium block and housing components on a dark grey bench: a manifold block with ' +
      'cross-drilled ports on two faces, an open-face enclosure with a machined internal cavity and a bolt ' +
      'flange rim, and a sensor housing with a threaded port boss beside its flat cover plate, ' + COMMON + '.',
  },
  {
    file: 'fam-flanges-interfaces.jpg',
    aspect_ratio: '4:3',
    prompt:
      'Three machined titanium flange and interface components on a dark grey bench: a raised-face flange disc ' +
      'with a full bolt circle, a flat-face sealing disc for thin-wall vessels, and a flat interface plate with ' +
      'countersunk holes and a ground sealing edge, ' + COMMON + '.',
  },
  {
    file: 'fam-tooling-fixtures.jpg',
    aspect_ratio: '4:3',
    prompt:
      'Three machined titanium tooling components on a dark grey bench: an elongated gripper finger with a ' +
      'stepped gripping face, a locating block with a machined pocket and parallel datum faces, and a thick ' +
      'robot mounting base plate with a recessed pocket and a heavy bolt pattern, ' + COMMON + '.',
  },
  {
    file: 'fam-custom-components.jpg',
    aspect_ratio: '4:3',
    prompt:
      'Three machined titanium custom mechanical components on a dark grey bench: a connector housing with a ' +
      'milled rectangular cavity and locking features, a mechanical adapter with mounting lugs and a pin hole, ' +
      'and a small machined sub-assembly of two matching interface plates with a shared bolt pattern, ' + COMMON + '.',
  },
  {
    file: 'qual-hero-inspection.jpg',
    aspect_ratio: '16:9',
    prompt:
      'Wide interior view of an inspection station in a titanium machining workshop: a granite surface ' +
      'plate with a machined titanium bracket on it, a coordinate measuring machine bridge above, a steel ' +
      'bench with a dial indicator and gauge blocks beside it, a printed sheet showing only blank ruled ' +
      'lines, cool neutral lighting, ' + COMMON + '.',
  },
  {
    file: 'qual-document-review.jpg',
    aspect_ratio: '4:3',
    prompt:
      'An engineering desk with an open document folder holding blank printed forms showing only ruled ' +
      'lines, a rolled drawing sheet with blank ruled lines, a machined titanium bracket, a vernier caliper ' +
      'and a pen, warm bench lighting, ' + COMMON + '.',
  },
  {
    file: 'qual-weld-recheck.jpg',
    aspect_ratio: '4:3',
    prompt:
      'A small welded titanium bracket clamped on a steel bench with a dial indicator contacting the welded ' +
      'seam area, a caliper and a small torch beside it, visible TIG weld bead on brushed titanium, ' +
      'industrial lighting, ' + COMMON + '.',
  },
  {
    file: 'qual-dual-review.jpg',
    aspect_ratio: '4:3',
    prompt:
      'Two separate inspection benches side by side seen from above at an angle, each holding a titanium ' +
      'sample part, a dial indicator and a blank printed checklist sheet on a metal tray, neutral desk ' +
      'lighting, ' + COMMON + '.',
  },
  {
    file: 'qual-cta-report.jpg',
    aspect_ratio: '4:3',
    prompt:
      'A steel bench with an open document folder holding blank printed inspection forms showing only ruled ' +
      'lines, beside a titanium machined part nested in white foam inside a small tray, soft directional ' +
      'lighting, ' + COMMON + '.',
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
  {
    file: 'ab-hero-review-floor.jpg',
    aspect_ratio: '16:9',
    prompt:
      'Wide view of an engineering review corner inside a titanium machining workshop: a long steel desk with ' +
      'rolled drawing sheets showing only blank ruled lines, a machined titanium flange and a titanium ' +
      'mounting bracket placed on the desk, a steel caliper and a vernier gauge, a dark drawing board ' +
      'standing behind, cool overhead light with soft shadows, ' + COMMON + '.',
  },
  {
    file: 'ab-cta-parts.jpg',
    aspect_ratio: '4:3',
    prompt:
      'Three machined titanium components arranged on a dark grey metal bench: a thick adapter plate with a ' +
      'counterbored hole pattern, a small rectangular sensor housing with a milled cavity, and a short ' +
      'flange ring, machined edges catching the light, ' + COMMON + '.',
  },
  {
    file: 'ct-hero-enquiry.jpg',
    aspect_ratio: '16:9',
    prompt:
      'An engineering office desk in a metal parts supplier: an open laptop with a completely blank screen, a ' +
      'rolled engineering drawing sheet showing only blank ruled lines, a machined titanium bracket standing ' +
      'beside it, a steel caliper and a plain ceramic mug, cool daylight from a window, ' + COMMON + '.',
  },
  {
    file: 'ct-detail-export.jpg',
    aspect_ratio: '4:3',
    prompt:
      'An export packing bench in a metal parts workshop: an open wooden shipping crate with machined titanium ' +
      'parts nested in white foam, a closed document folder and a blank clipboard resting on the lid, steel ' +
      'strapping and a sealing strip, clean industrial lighting, ' + COMMON + '.',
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
