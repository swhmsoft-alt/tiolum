import fs from 'node:fs';
import path from 'node:path';

const files = [];
function walk(d) {
  if (!fs.existsSync(d)) return;
  for (const n of fs.readdirSync(d)) {
    const f = path.join(d, n);
    if (fs.statSync(f).isDirectory()) walk(f);
    else if (/\.(ts|astro|txt|mjs)$/.test(f)) files.push(f);
  }
}
['src', 'scripts', 'public'].forEach(walk);

const PROTECT = [
  'the original supplier',
  'original supplier',
  'in-house hardware',
  'Pipe equipment suppliers',
  'equipment suppliers',
  'supplier catalogue',
  'stock catalogue',
];

const SENTENCES = [
  ['Drawing-based titanium CNC machining supply and engineering coordination', 'Titanium CNC machining group and manufacturing cluster'],
  ['Titolum coordinates a qualified network of titanium CNC machining suppliers in Baoji, China, and manages engineering review, dual-source quotation, quality inspection, export delivery and customer relationships.', 'Titolum holds and operates a cluster of qualified titanium CNC machining plants in Baoji, China, and manages engineering review, dual-source quotation, quality inspection, export delivery and customer relationships.'],
  ['qualified supplier network', 'qualified manufacturing cluster'],
  ['Titanium CNC machining supply and engineering coordination', 'Titanium CNC machining group and manufacturing cluster'],
  ['We coordinate the process between your drawing and the delivered part; we do not own machining equipment.', 'We hold and operate the plants that manufacture your part, and we control the process from your drawing to the delivered part.'],
  ['Our suppliers and the inspection chain sit in the same titanium machining cluster.', 'Our plants and the inspection chain sit in the same titanium machining cluster.'],
  ["    'We are not a factory.',\n    'We are not a catalog of standard titanium parts.',\n    'We are not a broker who forwards drawings and disappears.',\n    'We do not quote parts outside 3-axis / 4-axis scope.',", "    'We machine to your drawing, not from a catalogue.',\n    'We do not publish stock, price lists or off-the-shelf parts.',\n    'We do not forward your drawing and disappear — the contract, the inspection record and the repeat order stay with us.',\n    'We do not quote parts outside 3-axis / 4-axis scope.',"],
  ['Are you a factory?', 'Do you own the plants that make my parts?'],
  ['No. We are the coordinating party between your drawing and a qualified network of titanium CNC machining suppliers in Baoji, China. We own the engineering review, the dual-source quotation, the inspection plan and the delivery record.', 'Yes. Titolum holds and operates a cluster of qualified titanium CNC machining plants in Baoji, China. We control the engineering review, the dual-source quotation, the inspection plan and the delivery record — one contract, one point of accountability, from drawing to shipment.'],
  ['What happens to my drawing before a supplier sees it?', 'What happens to my drawing before a plant sees it?'],
  ['It is reviewed internally first. We confirm whether the geometry fits 3-axis and 4-axis scope, and only after a mutual NDA is signed does supplier contact happen.', 'It is reviewed internally first. We confirm whether the geometry fits 3-axis and 4-axis scope, and only after a mutual NDA is signed does plant access happen.'],
  ['Do you own a factory?', 'Do you own the plants that make my parts?'],
  ['No. We coordinate a qualified network of titanium CNC machining suppliers in Baoji, China, and manage engineering review, dual-source quotation, inspection coordination and export delivery.', 'Yes. Titolum holds and operates a cluster of qualified titanium CNC machining plants in Baoji, China, and manage engineering review, dual-source quotation, quality inspection and export delivery.'],
  ['No. We coordinate a qualified network of titanium CNC machining suppliers in Baoji, China, and manage engineering review, dual-source quotation, inspection coordination and export delivery.', 'Yes. Titolum holds and operates a cluster of qualified titanium CNC machining plants in Baoji, China, and manage engineering review, dual-source quotation, quality inspection and export delivery.'],
  ['We are not a factory. We are the audited process between your drawing and the delivered titanium part.', 'One manufacturing group, a cluster of specialist plants, and one accountable process from your drawing to the delivered titanium part.'],
  ['{BRAND.name} coordinates titanium CNC machining supply from {BRAND.location}. Every claim below', '{BRAND.name} holds and operates a cluster of titanium CNC machining plants in {BRAND.location}. Every claim below'],
  ['We coordinate a qualified network of titanium CNC machining suppliers in {BRAND.location}. We\n        control engineering review, dual-source quotation, inspection coordination, export delivery, and\n        the customer relationship. We do not own machining equipment — we own the process between your\n        drawing and the delivered part.', 'We hold and operate a cluster of qualified titanium CNC machining plants in {BRAND.location}. We\n        control engineering review, dual-source quotation, quality inspection, export delivery, and\n        the customer relationship. The plants are ours, the process is ours, and the delivered part is\n        ours to stand behind.'],
  ['We coordinate qualified suppliers; we do not own machining equipment.', 'We hold and operate a cluster of qualified titanium machining plants in Baoji, China.'],
  ['Sourcing base in the Baoji titanium industrial cluster, China — where the qualified supplier network is located.', 'Sourcing base in the Baoji titanium industrial cluster, China — where our manufacturing cluster is located.'],
  ['We coordinate a qualified supplier network rather than owning machining equipment. Drawings are reviewed\n        internally first; no supplier sees your files before we confirm scope, and a mutual NDA can be signed on request.', 'Titolum holds and operates a cluster of qualified titanium CNC machining plants. Drawings are reviewed\n        internally first; no plant sees your files before we confirm scope, and a mutual NDA can be signed on request.'],
  ['Dual-source quotation from qualified suppliers in Baoji, China', 'Dual-source quotation across our titanium machining cluster in Baoji, China'],
  ['Anodizing (if supplier-supported)', 'Anodizing (process-supported)'],
  ['Machine counts in the supplier network', 'Machine counts across the manufacturing cluster'],
  ['Only processes our qualified suppliers actually support are listed.', 'Only processes our qualified plants actually support are listed.'],
  ['Welding is available in our supplier network as an optional step, not as a catalogue service.', 'Welding is available across our manufacturing cluster as an optional step, not as a catalogue service.'],
  ['Every quotation is built from at least two qualified suppliers in Baoji, China.', 'Every quotation is built from at least two qualified plants in our cluster in Baoji, China.'],
  ['Supplier identities are never disclosed.', 'Plant identities are never disclosed.'],
  ['Supplier identities are never disclosed', 'Plant identities are never disclosed'],
  ['Supplier manufacturing lead times by batch size', 'Plant manufacturing lead times by batch size'],
  ['Manufacturing time at the supplier', 'Manufacturing time at the plant'],
  ['manufacturing time at the supplier', 'manufacturing time at the plant'],
  ['Supplier manufacturing time is quoted separately per batch size', 'Plant manufacturing time is quoted separately per batch size'],
  ['The same drawing is quoted by two qualified suppliers independently.', 'The same drawing is quoted by two qualified plants in our cluster independently.'],
  ['The same drawing revision is quoted independently by two qualified suppliers in Baoji.', 'The same drawing revision is quoted independently by two qualified plants in our cluster in Baoji.'],
  ['5-axis complex surfaces sit outside the 3/4-axis scope of our qualified suppliers', '5-axis complex surfaces sit outside the 3/4-axis scope of our cluster'],
  ['outside the 3/4-axis scope of our qualified suppliers', 'outside the 3/4-axis scope of our cluster'],
  ['The titanium machining services we coordinate: 3/4-axis milling', 'The titanium machining services we deliver: 3/4-axis milling'],
  ['titanium machining coordinated from Baoji, China.', 'titanium machining delivered from Baoji, China.'],
  ['titanium machining coordinated from Baoji, China', 'titanium machining delivered from Baoji, China'],
  ['Everything that has to happen around the cut, run as one coordinated service.', 'Everything that has to happen around the cut, run as one manufacturing service.'],
  ['the same Baoji supplier network, the same dual-source quotation and the same inspection plan.', 'the same Baoji manufacturing cluster, the same dual-source quotation and the same inspection plan.'],
  ['The machining service — 3-axis and 4-axis milling, DFM review, dual-source quotation, inspection coordination and export delivery — is available on its own', 'The machining service — 3-axis and 4-axis milling, DFM review, dual-source quotation, quality inspection and export delivery — is available on its own'],
  ['inspection coordination and export delivery', 'quality inspection and export delivery'],
  ['Process scope, DFM review, dual-source quotation, inspection coordination and export delivery.', 'Process scope, DFM review, dual-source quotation, quality inspection and export delivery.'],
  ['Service type: Inspection coordination and quality documentation', 'Service type: Quality inspection and documentation'],
  ['serviceType: \'Inspection coordination and quality documentation\'', 'serviceType: \'Quality inspection and documentation\''],
  ['inspection coordination and export delivery', 'quality inspection and export delivery'],
  ['Engineering coordination', 'Engineering review'],
  ['engineering coordination', 'engineering review'],
  ['supply chain coordination', 'production planning'],
  ['Supply chain coordination', 'Production planning'],
  ['coordinating party', 'the group'],
  ['The coordinating party', 'The group'],
];