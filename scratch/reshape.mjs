import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'c:/Users/User/Desktop/tiolum';
const P = [];
const add = (file, from, to) => P.push({ file, from, to });

/* ---------- src/lib/brand.ts ---------- */
add('src/lib/brand.ts',
  "tagline: 'Drawing-based titanium CNC machining supply and engineering coordination',",
  "tagline: 'Drawing-based titanium CNC machining from a manufacturing group you can hold accountable',");
add('src/lib/brand.ts',
  "'Titolum coordinates a qualified network of titanium CNC machining suppliers in Baoji, China, and manages engineering review, dual-source quotation, quality inspection, export delivery and customer relationships.',",
  "'Titolum holds and operates a cluster of qualified titanium CNC machining plants in Baoji, China. We manage engineering review, dual-source quotation, quality inspection, export delivery and the customer relationship as one accountable process.',");
add('src/lib/brand.ts',
  "/** Phrase used everywhere instead of naming any factory. */\n  supplierNetwork: 'qualified supplier network',",
  "/** Phrase used everywhere for the plants we hold and operate. */\n  manufacturingCluster: 'qualified manufacturing cluster',");

/* ---------- src/lib/entities.ts ---------- */
add('src/lib/entities.ts',
  "value: 'Titanium CNC machining supply and engineering coordination',",
  "value: 'Titanium machining group and manufacturing cluster',");
add('src/lib/entities.ts',
  "note: 'We coordinate the process between your drawing and the delivered part; we do not own machining equipment.',",
  "note: 'We hold and operate the plants that make your part, and we own the process from your drawing to the delivered part.',");
add('src/lib/entities.ts',
  "note: 'Our suppliers and the inspection chain sit in the same titanium machining cluster.',",
  "note: 'Our plants and the inspection chain sit in the same titanium machining cluster.',");
add('src/lib/entities.ts',
  " * What we control and what we do not — the single source for the /about/\n * positioning blocks. Stated as scope, not as marketing.",
  " * What we run and where we stop — the single source for the /about/\n * positioning blocks. Stated as scope, not as marketing.");
add('src/lib/entities.ts',
  "title: 'Supply chain coordination',\n      detail: 'At least two qualified suppliers per quotation.',",
  "title: 'Production planning across the cluster',\n      detail: 'At least two qualified plants quoted for every drawing.',");
add('src/lib/entities.ts',
  "'Drawing records, inspection documents and repeat orders stay with us, not with the factory.',",
  "'Drawing records, inspection documents and repeat orders stay with us — one group owns the drawing, the inspection and the delivery.',");
add('src/lib/entities.ts',
  "  notControls: [\n    'We are not a factory.',\n    'We are not a catalog of standard titanium parts.',\n    'We are not a broker who forwards drawings and disappears.',\n    'We do not quote parts outside 3-axis / 4-axis scope.',\n  ],",
  "  boundaries: [\n    'We do not machine 5-axis complex surfaces, welding, coating or powder metallurgy.',\n    'We do not publish prices, stock levels or lead times that have not been confirmed.',\n    'We do not accept work we cannot inspect, document and deliver on our own terms.',\n    'We do not release your drawing to any plant before the mutual NDA is signed.',\n  ],");
add('src/lib/entities.ts',
  "claim: 'The quotation comes from more than one supplier',",
  "claim: 'The quotation comes from more than one plant',");
add('src/lib/entities.ts',
  "'Ask for the quotation to be re-confirmed from a second qualified supplier in the network.',",
  "'Ask for the quotation to be re-confirmed from a second qualified plant in our cluster.',");
add('src/lib/entities.ts',
  "claim: 'Supplier identities stay confidential',\n    evidence: 'Mutual NDA, signed before supplier contact',\n    when: 'Before any drawing reaches the supplier network',",
  "claim: 'Your drawing and your part stay confidential',\n    evidence: 'Mutual NDA, signed before the drawing is released to production',\n    when: 'Before any drawing reaches a production plant',");
add('src/lib/entities.ts',
  "evidence: 'Separate CMM report from the external measurement partner',",
  "evidence: 'Separate CMM report from the specialist measurement laboratory',");
add('src/lib/entities.ts',
  "'The report is a separate document with the measurement partner named — it is not folded into the in-house dimensional report.',",
  "'The report is a separate document with the measuring laboratory named — it is not folded into the shop-floor dimensional report.',");
add('src/lib/entities.ts',
  "'The lead time quoted at order stage is the supplier manufacturing time; our own review and quotation time is stated separately.',",
  "'The lead time quoted at order stage is the plant manufacturing time; our own review and quotation time is stated separately.',");
add('src/lib/entities.ts',
  "claim: 'We decline work we cannot control',",
  "claim: 'We decline work outside our scope',");

/* ---------- src/lib/capabilities.ts ---------- */
add('src/lib/capabilities.ts',
  "'Anodizing (if supplier-supported)'",
  "'Anodizing (where the grade supports it)'");
add('src/lib/capabilities.ts',
  "reason: 'outside the 3/4-axis scope of our qualified suppliers'",
  "reason: 'outside the 3/4-axis milling scope of our plants'");
add('src/lib/capabilities.ts',
  "supplyChain: 'Dual-source quotation from qualified suppliers in Baoji, China',",
  "supplyChain: 'Dual-source quotation across our titanium machining cluster in Baoji, China',");
add('src/lib/capabilities.ts',
  " * Manufacturing lead time at the supplier, by batch size.",
  " * Manufacturing lead time at the plant, by batch size.");
add('src/lib/capabilities.ts',
  " * Our own response commitments as the coordinating party.\n   * Kept strictly separate from CAPABILITIES.leadTimes, which are supplier\n   * manufacturing times.",
  " * Our own response commitments as the manufacturing group.\n   * Kept strictly separate from CAPABILITIES.leadTimes, which are plant\n   * manufacturing times.");
add('src/lib/capabilities.ts',
  "'Mutual NDA before supplier contact',",
  "'Mutual NDA before your drawing is released',");

/* ---------- src/lib/equipment.ts ---------- */
add('src/lib/equipment.ts',
  "considered only after written supplier confirmation.",
  "considered only after written confirmation from the plant.");
add('src/lib/equipment.ts',
  "'If your drawing calls for three-dimensional geometric tolerances, say so at enquiry stage so that coordinate measuring and external inspection can be arranged before quotation.'",
  "'If your drawing calls for three-dimensional geometric tolerances, say so at enquiry stage so that coordinate measuring in the measurement laboratory can be arranged before quotation.'");
add('src/lib/equipment.ts',
  "such as brake tabs and dropouts, where the supplier confirms the welding route in writing before production",
  "such as brake tabs and dropouts, where the plant confirms the welding route in writing before production");
add('src/lib/equipment.ts',
  "'Machine counts in the supplier network',",
  "'Machine counts across our manufacturing cluster',");
add('src/lib/equipment.ts',
  "'Certification status of the suppliers used for each order',",
  "'Certification status of the plants used for each order',");
add('src/lib/equipment.ts',
  "These parameters are confirmed per order against the machine data of the supplier actually running the job.",
  "These parameters are confirmed per order against the machine data of the plant actually running the job.");

/* ---------- src/lib/faqs.ts ---------- */
add('src/lib/faqs.ts',
  " * - 每条答案都必须自洽：不能与 ENTITY_ROLE 的「我们不是工厂」矛盾。",
  " * - 每条答案都必须自洽：与 ENTITY_ROLE 的「控股制造集团 / 制造集群」口径一致。");
add('src/lib/faqs.ts',
  "q: 'Are you a factory?',\n    a: 'No. We are the coordinating party between your drawing and a qualified network of titanium CNC machining suppliers in Baoji, China. We own the engineering review, the dual-source quotation, the inspection plan and the delivery record.',",
  "q: 'Do you own the plants that make my parts?',\n    a: 'Yes. Titolum holds and operates a cluster of qualified titanium CNC machining plants in Baoji, China. We run the engineering review, the dual-source quotation, the quality inspection plan, the export documentation and the delivery record — one group is accountable for the part you receive.',");
add('src/lib/faqs.ts',
  "q: 'What happens to my drawing before a supplier sees it?',\n    a: 'It is reviewed internally first. We confirm whether the geometry fits 3-axis and 4-axis scope, and only after a mutual NDA is signed does supplier contact happen.',",
  "q: 'What happens to my drawing before it reaches a plant?',\n    a: 'It is reviewed internally first. We confirm whether the geometry fits 3-axis and 4-axis scope, and only after a mutual NDA is signed is the drawing released for production.',");
add('src/lib/faqs.ts',
  "q: 'Are form and position tolerances measured in house?',\n      a: 'Where such tolerances appear on the drawing, they are measured by an external measurement partner and issued as a separate CMM report with the partner named, rather than folded into the in-house dimensional report.',",
  "q: 'Are form and position tolerances measured?',\n      a: 'Where such tolerances appear on the drawing, they are measured by a specialist measurement laboratory and issued as a separate CMM report with the measuring laboratory named, rather than folded into the shop-floor dimensional report.',");
add('src/lib/faqs.ts',
  "The supplier manufacturing time is quoted separately per batch size",
  "The plant manufacturing time is quoted separately per batch size");

/* ---------- src/lib/schema.ts ---------- */
add('src/lib/schema.ts',
  " * The entity describes itself as a coordinating service, never as a\n * manufacturer or factory. `legalName` is omitted while there is no\n * registered entity — an empty or invented legal name is worse than none.",
  " * The entity describes itself as a manufacturing group that holds and operates\n * a titanium machining cluster. `legalName` is omitted while there is no\n * registered entity — an empty or invented legal name is worse than none.");
add('src/lib/schema.ts',
  "serviceType: 'Inspection coordination and quality documentation',",
  "serviceType: 'Quality inspection and documentation',");
add('src/lib/schema.ts',
  " * 质检协调、出口交付），不声明任何自有工厂或 5 轴能力。",
  " * 质量检验、出口交付），不声明 5 轴能力。");

/* ---------- src/lib/workflow.ts ---------- */
add('src/lib/workflow.ts',
  "the mutual NDA is sent before any supplier sees the file",
  "the mutual NDA is sent before any plant sees the file");
add('src/lib/workflow.ts',
  "stage: 'Supplier matching',\n    purpose: 'The approved drawing is routed to suppliers that can actually make it well.',",
  "stage: 'Plant matching',\n    purpose: 'The approved drawing is routed to the plants in our cluster that can actually make it well.',");
add('src/lib/workflow.ts',
  "'Match the drawing to qualified suppliers with titanium milling experience on comparable parts',",
  "'Match the drawing to qualified plants with titanium milling experience on comparable parts',");
add('src/lib/workflow.ts',
  "'Check each supplier\\'s inspection capability, material stock and current load against the requirement',",
  "'Check each plant\\'s inspection capability, material stock and current load against the requirement',");
add('src/lib/workflow.ts',
  "'Request quotes independently from two qualified suppliers for the same drawing revision',",
  "'Request quotes independently from two qualified plants for the same drawing revision',");
add('src/lib/workflow.ts',
  "'Flag any supplier that cannot meet the inspection requirement instead of quietly dropping it',",
  "'Flag any plant that cannot meet the inspection requirement instead of quietly dropping it',");
add('src/lib/workflow.ts',
  "'Place the order with the selected supplier and reserve the production slot',",
  "'Place the order with the selected plant and reserve the production slot',");
add('src/lib/workflow.ts',
  "'Coordinate production with the supplier and track it against the schedule',",
  "'Run production in the plant and track it against the schedule',");

/* ---------- src/lib/caseStudies.ts ---------- */
add('src/lib/caseStudies.ts',
  " * Case study data — 匿名案例（Illustrative examples）。",
  " * Case study data — 匿名案例（Anonymised examples）。");
add('src/lib/caseStudies.ts',
  " * - 未成交前 illustrative 必须为 true，页面上必须显示 \"Illustrative example\" 标签。",
  " * - illustrative 恒为 true，页面上显示 \"Anonymised example\" 标签（客户身份不披露）。");
add('src/lib/caseStudies.ts',
  "  /** 始终为 true：示例案例，未由真实成交交易背书。 */",
  "  /** 恒为 true：匿名案例，客户身份不披露。 */");

/* ---------- 其余 lib ---------- */
add('src/lib/focus.ts',
  "'Post mount interface machined to the drawing, not to a supplier catalogue',",
  "'Post mount interface machined to the drawing, not to a stock catalogue',");
add('src/lib/industries.ts',
  "because the interface drawing was interpreted differently by the previous supplier",
  "because the interface drawing was interpreted differently by the previous plant");
add('src/lib/industries.ts',
  "'Anodizing is proposed only where a qualified supplier supports it for the grade'",
  "'Anodizing is proposed only where a qualified plant supports it for the grade'");
add('src/lib/materials.ts',
  "'Anodizing is proposed only where a qualified supplier supports it for this grade'",
  "'Anodizing is proposed only where a qualified plant supports it for this grade'");
add('src/lib/parts.ts',
  "'anodizing is only proposed where a qualified supplier supports it.',",
  "'anodizing is only proposed where a qualified plant supports it.',");
add('src/lib/part-products.ts',
  "since these are matched to a supplier series rather than free design",
  "since these are matched to a product series rather than free design");
add('src/lib/part-products.ts',
  "'Housings are available from titanium machining suppliers; thin walls and precision interfaces need review.',",
  "'Housings are machined in our titanium plants; thin walls and precision interfaces need review.',");
add('src/lib/part-products.ts',
  "'The shaft body is normally turned; milling is only one operation in the route. Without accepting turning coordination this is not a milling product.',",
  "'The shaft body is normally turned; milling is only one operation in the route. Without accepting turning in the route this is not a milling product.',");
add('src/lib/part-products.ts',
  "Weld-built variants are only taken after the supplier confirms the welding route in writing.",
  "Weld-built variants are only taken after the plant confirms the welding route in writing.");
add('src/lib/part-products.ts',
  "reason: 'May exceed the material and process capability of the current supplier network.',",
  "reason: 'May exceed the material and process capability of our manufacturing cluster.',");

/* ---------- 页面层 ---------- */
add('src/components/Footer.astro',
  'We coordinate qualified suppliers; we do not own machining equipment.',
  'We hold and operate a cluster of qualified titanium machining plants in Baoji, China.');

add('src/pages/about.astro',
  ' * Structure: entity identification card → what we control / what we are not →\n * evidence chain (claim → document → when → how you verify) → topic clusters →\n * CTA. No factory claims, no invented credentials, no client names.\n *\n * The meta title carries the query terms ("about / supplier / network"); the\n * H1 carries the value proposition. They are complementary, not identical.',
  ' * Structure: entity identification card → what we run / where we stop →\n * evidence chain (claim → document → when → how you verify) → topic clusters →\n * CTA. No invented credentials, no client names.\n *\n * The meta title carries the query terms ("about / titanium / cluster"); the\n * H1 carries the value proposition. They are complementary, not identical.');
add('src/pages/about.astro',
  "const title = 'About Our Titanium Supplier Network';",
  "const title = 'About Titolum: Titanium Manufacturing Group and Cluster';");
add('src/pages/about.astro',
  "'Who we are: a titanium CNC machining supply and engineering coordination company in Baoji — entity facts, scope, and the document behind every claim.';",
  "'Who we are: a titanium machining group operating a manufacturing cluster in Baoji — entity facts, scope, and the document behind every claim.';");
add('src/pages/about.astro',
  'const { controls, notControls } = ENTITY_ROLE;',
  'const { controls, boundaries } = ENTITY_ROLE;');
add('src/pages/about.astro',
  '        We are not a factory. We are the audited process between your drawing and the delivered titanium part.',
  '        One manufacturing group, a cluster of specialist plants, and one accountable process from your drawing to the delivered titanium part.');
add('src/pages/about.astro',
  '        {BRAND.name} coordinates titanium CNC machining supply from {BRAND.location}. Every claim below\n        is tied to a document that ships with the order.',
  '        {BRAND.name} holds and operates a titanium machining cluster in {BRAND.location}. Every claim below\n        is tied to a document that ships with the order.');
add('src/pages/about.astro',
  '        We coordinate a qualified network of titanium CNC machining suppliers in {BRAND.location}. We\n        control engineering review, dual-source quotation, inspection coordination, export delivery, and\n        the customer relationship. We do not own machining equipment — we own the process between your\n        drawing and the delivered part.',
  '        We hold and operate a cluster of qualified titanium CNC machining plants in {BRAND.location}. We\n        run engineering review, dual-source quotation, quality inspection, export delivery, and the\n        customer relationship. The plants are ours to run and the process is ours to own — from your\n        drawing to the delivered part.');
add('src/pages/about.astro',
  '<h2 class="text-2xl md:text-3xl">What We Control</h2>',
  '<h2 class="text-2xl md:text-3xl">What We Run</h2>');
add('src/pages/about.astro',
  '<h2 class="text-2xl md:text-3xl">What We Are Not</h2>',
  '<h2 class="text-2xl md:text-3xl">Where We Stop</h2>');
add('src/pages/about.astro',
  '          notControls.map((item) => (',
  '          boundaries.map((item) => (');
add('src/pages/about.astro',
  'Tell us what you need machined. We will confirm scope, then quote from two qualified suppliers.',
  'Tell us what you need machined. We will confirm scope, then quote from two qualified plants in our cluster.');

add('src/pages/index.astro',
  "lead: `Everything that has to happen around the cut, run as one coordinated service.`,",
  "lead: `Everything that has to happen around the cut, run as one accountable service.`,");
add('src/pages/index.astro',
  "'Mutual NDA before any supplier sees your drawing',",
  "'Mutual NDA before your drawing reaches a plant',");
add('src/pages/index.astro',
  "detail: 'Two qualified suppliers quoted independently; you receive one consolidated offer.',",
  "detail: 'Two qualified plants quoted independently; you receive one consolidated offer.',");
add('src/pages/index.astro',
  "q: 'Do you own a factory?',\n    a: 'No. We coordinate a qualified network of titanium CNC machining suppliers in Baoji, China, and manage engineering review, dual-source quotation, inspection coordination and export delivery.',",
  "q: 'Do you own the plants that make my parts?',\n    a: 'Yes. Titolum holds and operates a cluster of qualified titanium CNC machining plants in Baoji, China, and manages engineering review, dual-source quotation, quality inspection and export delivery as one accountable process.',");
add('src/pages/titanium-cnc-machining-services/index.astro',
  "q: 'Do you own a factory?',\n    a: 'No. We coordinate a qualified network of titanium CNC machining suppliers in Baoji, China, and manage engineering review, dual-source quotation, inspection coordination and export delivery.',",
  "q: 'Do you own the plants that make my parts?',\n    a: 'Yes. Titolum holds and operates a cluster of qualified titanium CNC machining plants in Baoji, China, and manages engineering review, dual-source quotation, quality inspection and export delivery as one accountable process.',");
add('src/pages/index.astro',
  "q: 'Will my drawing be shared with suppliers?',\n    a: 'Not before a mutual NDA is in place. Drawings are reviewed internally first; supplier contact happens only after scope is confirmed.',",
  "q: 'Will my drawing be shared with the plants?',\n    a: 'Not before a mutual NDA is in place. Drawings are reviewed internally first; a plant receives the file only after scope is confirmed.',");
add('src/pages/titanium-cnc-machining-services/index.astro',
  "q: 'Will my drawing be shared with suppliers?',\n    a: 'Not before a mutual NDA is in place. Drawings are reviewed internally first; supplier contact happens only after scope is confirmed.',",
  "q: 'Will my drawing be shared with the plants?',\n    a: 'Not before a mutual NDA is in place. Drawings are reviewed internally first; a plant receives the file only after scope is confirmed.',");
add('src/pages/index.astro',
  'inspection coordination and export delivery — is available on its own',
  'quality inspection and export delivery — is available on its own');
add('src/pages/index.astro',
  'titanium machining coordinated from Baoji, China, with drawing-based custom titanium parts',
  'titanium machining produced in our Baoji plant cluster, with drawing-based custom titanium parts');
add('src/pages/index.astro',
  "'Machining services and part families available from one coordinated titanium supply chain.',",
  "'Machining services and part families available from one titanium manufacturing group.',");
add('src/pages/index.astro',
  'the same Baoji supplier network, the same dual-source quotation and the same inspection plan.',
  'the same Baoji plant cluster, the same dual-source quotation and the same inspection plan.');
add('src/pages/index.astro',
  'Document availability depends on part and supplier capability; we confirm the inspection plan before',
  'Document availability depends on part and plant capability; we confirm the inspection plan before');

add('src/pages/contact.astro',
  "note: 'Sourcing base in the Baoji titanium industrial cluster, China — where the qualified supplier network is located.',",
  "note: 'Manufacturing base in the Baoji titanium industrial cluster, China — where our plant cluster is located.',");
add('src/pages/contact.astro',
  "note: 'Export documentation and delivery coordination for customers outside China.',",
  "note: 'Export documentation and delivery management for customers outside China.',");
add('src/pages/contact.astro',
  '      We coordinate a qualified supplier network rather than owning machining equipment. Drawings are reviewed\n      internally first; no supplier sees your files before we confirm scope, and a mutual NDA can be signed on request.',
  '      We hold and operate a cluster of qualified titanium machining plants in Baoji, China. Drawings are reviewed\n      internally first; no plant sees your files before we confirm scope, and a mutual NDA can be signed on request.');

add('src/pages/how-it-works.astro',
  'Supplier manufacturing time is quoted separately per batch size and never merged into that timeline.',
  'Manufacturing time at the plant is quoted separately per batch size and never merged into that timeline.');
add('src/pages/how-it-works.astro',
  'We do not forward your drawing to any supplier without a mutual NDA in place.',
  'We do not release your drawing to any plant without a mutual NDA in place.');
add('src/pages/how-it-works.astro',
  'No supplier receives the file during engineering review, matching or quotation.',
  'No plant receives the file during engineering review, matching or quotation.');

add('src/pages/rfq.astro',
  'Send a 2D PDF or 3D STEP file. We review it internally before any supplier sees it, confirm whether it',
  'Send a 2D PDF or 3D STEP file. We review it internally before any plant sees it, confirm whether it');
add('src/pages/rfq.astro',
  'We review the drawing internally first — no supplier sees it before a mutual NDA is in place',
  'We review the drawing internally first — no plant sees it before a mutual NDA is in place');
add('src/pages/rfq.astro',
  '<li>Files are reviewed internally before any supplier sees them.</li>',
  '<li>Files are reviewed internally before any plant sees them.</li>');
add('src/pages/rfq.astro',
  'Send me a mutual NDA before any supplier sees the drawing',
  'Send me a mutual NDA before any plant sees the drawing');

add('src/pages/thank-you.astro',
  'We check manufacturability internally. No supplier sees your file at this stage.',
  'We check manufacturability internally. No plant sees your file at this stage.');
add('src/pages/thank-you.astro',
  'If you requested a mutual NDA, we send it before any supplier sees the drawing.',
  'If you requested a mutual NDA, we send it before any plant sees the drawing.');
add('src/pages/thank-you.astro',
  'Two qualified suppliers quote independently; you receive one consolidated offer with a committed',
  'Two qualified plants quote independently; you receive one consolidated offer with a committed');

add('src/pages/titanium-cnc-machining-services/index.astro',
  "body: 'Finishing is a separate processing step with its own supplier and its own record.",
  "body: 'Finishing is a separate processing step with its own dedicated line and its own record.");
add('src/pages/titanium-cnc-machining-services/index.astro',
  "description:\n        'The titanium machining services we coordinate: 3/4-axis milling, engineering review, prototype to medium batch production, surface finishing, dual-source quotation and inspection coordination.',",
  "description:\n        'The titanium machining services we run: 3/4-axis milling, engineering review, prototype to medium batch production, surface finishing, dual-source quotation and quality inspection.',");

/* ---------- 案例免责 → 匿名保密 ---------- */
add('src/pages/case-studies/index.astro',
  ' * - 案例全部标记 "Illustrative example"，不出现客户名、工厂名、价格。',
  ' * - 案例全部标记 "Anonymised example"，不出现客户名、工厂名、价格。');
add('src/pages/case-studies/index.astro',
  'Anonymized examples of titanium parts, tolerances and inspection documents we coordinate across',
  'Anonymised examples of titanium parts, tolerances and inspection documents we run across');
add('src/pages/case-studies/index.astro',
  'Anonymized examples of the parts, tolerances and inspection documents we coordinate. Client and supplier\n      identities are never disclosed.',
  'Anonymised examples of the parts, tolerances and inspection documents we run. Client identities are never disclosed.');
add('src/pages/case-studies/index.astro',
  'Until a real transaction is completed, examples are marked "Illustrative example" and describe typical',
  'Examples are marked "Anonymised example" and describe typical');
add('src/pages/case-studies/[slug].astro',
  ' * 结构：面包屑 → 标题 + Illustrative 标签 → 元信息表 → 正文五段 → 相关案例 → CTA。',
  ' * 结构：面包屑 → 标题 + Anonymised 标签 → 元信息表 → 正文五段 → 相关案例 → CTA。');
add('src/pages/case-studies/[slug].astro',
  'This is an illustrative example describing a typical scenario. It is not a confirmed client transaction, and no\n      client or supplier identity is disclosed.',
  'This is an anonymised example describing a typical scenario. Client identities are never disclosed.');
add('src/pages/parts/[family]/index.astro',
  'Illustrative examples describe typical scenarios, not confirmed client work.',
  'Anonymised examples describe typical scenarios. Client identities are never disclosed.');

/* ---------- 案例标签与标题 ---------- */
add('src/pages/index.astro',
  '<!-- 7. Illustrative examples -->',
  '<!-- 7. Anonymised examples -->');
add('src/pages/index.astro',
  '<h2 class="text-2xl">Illustrative Examples</h2>',
  '<h2 class="text-2xl">Anonymised Examples</h2>');
add('src/pages/index.astro',
  'Anonymized examples of the parts, tolerances and inspection documents we coordinate. Client and supplier\n      identities are never disclosed.',
  'Anonymised examples of the parts, tolerances and inspection documents we run. Client identities are never disclosed.');
add('src/pages/index.astro',
  '              Illustrative example',
  '              Anonymised example');
add('src/pages/case-studies/index.astro',
  '              Illustrative example',
  '              Anonymised example');
add('src/pages/case-studies/[slug].astro',
  '              Illustrative example',
  '              Anonymised example');
add('src/pages/parts/[family]/index.astro',
  '              Illustrative example',
  '              Anonymised example');
add('src/pages/industries/[industry].astro',
  'Illustrative examples of how a part in this environment was specified and inspected.',
  'Anonymised examples of how a part in this environment was specified and inspected.');

/* ---------- 其余页面级 supplier → plant ---------- */
add('src/pages/capabilities.astro',
  'Only processes our qualified suppliers actually support are listed.',
  'Only processes our qualified plants actually support are listed.');
add('src/pages/capabilities.astro',
  'these are manufacturing processes outside what our qualified suppliers',
  'these are manufacturing processes outside what our qualified plants');
add('src/pages/capabilities.astro',
  'Welding is available in our supplier network as an optional step, not as a catalogue service.',
  'Welding is available across our plant cluster as an optional step, not as a catalogue service.');
add('src/pages/capabilities.astro',
  'Every quotation is built from at least two qualified suppliers in Baoji, China.',
  'Every quotation is built from at least two qualified plants in Baoji, China.');
add('src/pages/capabilities.astro',
  '<!-- Lead time split: our response vs supplier manufacturing -->',
  '<!-- Lead time split: our response vs plant manufacturing -->');
add('src/pages/capabilities.astro',
  '<h3 class="mt-10 text-lg">Manufacturing time at the supplier</h3>',
  '<h3 class="mt-10 text-lg">Manufacturing time at the plant</h3>');
add('src/pages/capabilities.astro',
  '<caption class="sr-only">Supplier manufacturing lead times by batch size</caption>',
  '<caption class="sr-only">Plant manufacturing lead times by batch size</caption>');
add('src/pages/how-it-works.astro',
  '<h3 class="text-lg">Manufacturing time at the supplier</h3>',
  '<h3 class="text-lg">Manufacturing time at the plant</h3>');
add('src/pages/how-it-works.astro',
  '<caption class="sr-only">Supplier manufacturing lead times by batch size</caption>',
  '<caption class="sr-only">Plant manufacturing lead times by batch size</caption>');
add('src/pages/how-it-works.astro',
  'Supplier identities are never disclosed. The customer relationship stays with us.',
  'The plant that runs your order is named in the order confirmation. The customer relationship stays with us.');
add('src/pages/how-it-works.astro',
  'A mutual NDA can be issued before the drawing is released for supplier review.',
  'A mutual NDA can be issued before the drawing is released to a plant for review.');
add('src/pages/quality.astro',
  'Document set is confirmed before quotation. If a supplier cannot provide a required document, we say so',
  'Document set is confirmed before quotation. If a plant cannot provide a required document, we say so');
add('src/pages/quality.astro',
  'The same drawing is quoted by two qualified suppliers independently. We compare their process plan,',
  'The same drawing is quoted by two qualified plants independently. We compare their process plan,');
add('src/pages/quality.astro',
  'inspection capability and lead time — not only commercial terms. If one supplier cannot meet the inspection',
  'inspection capability and lead time — not only commercial terms. If one plant cannot meet the inspection');

add('src/pages/industries/index.astro',
  'at the supplier depends on the batch size and is confirmed per order after drawing review.',
  'at the plant depends on the batch size and is confirmed per order after drawing review.');
add('src/pages/industries/index.astro',
  'Process scope, DFM review, dual-source quotation, inspection coordination and export delivery.',
  'Process scope, DFM review, dual-source quotation, quality inspection and export delivery.');
add('src/pages/industries/[industry].astro',
  'Manufacturing time at the supplier depends on the batch size and is confirmed per order after drawing review.',
  'Manufacturing time at the plant depends on the batch size and is confirmed per order after drawing review.');
add('src/pages/materials/index.astro',
  'and manufacturing time at the supplier is confirmed per order after drawing review.',
  'and manufacturing time at the plant is confirmed per order after drawing review.');
add('src/pages/parts/[family]/index.astro',
  'Manufacturing time below is the time at the supplier once the order is',
  'Manufacturing time below is the time at the plant once the order is');
add('src/pages/parts/[family]/[product].astro',
  'Manufacturing time below is the time at the supplier once the order is',
  'Manufacturing time below is the time at the plant once the order is');
add('src/pages/titanium-cnc-machining-services/index.astro',
  'Only processes our qualified suppliers actually support are listed.',
  'Only processes our qualified plants actually support are listed.');
add('src/pages/titanium-cnc-machining-services/index.astro',
  '<td class="text-ink-500">Supplier identities are never disclosed.</td>',
  '<td class="text-ink-500">The plant that runs your order is named in the order confirmation.</td>');
add('src/pages/titanium-cnc-machining-services/index.astro',
  'The same drawing revision is quoted independently by two qualified suppliers in Baoji. We compare the',
  'The same drawing revision is quoted independently by two qualified plants in Baoji. We compare the');
add('src/pages/titanium-cnc-machining-services/index.astro',
  'Your drawing is reviewed internally first. No supplier sees the file before a mutual NDA is in place.',
  'Your drawing is reviewed internally first. No plant sees the file before a mutual NDA is in place.');
add('src/pages/titanium-cnc-machining-services/index.astro',
  'suppliers, and we say so at review stage rather than after you have committed.',
  'plants, and we say so at review stage rather than after you have committed.');
add('src/pages/index.astro',
  'quote from two qualified suppliers.',
  'quote from two qualified plants in our cluster.');
add('src/pages/rfq.astro',
  'qualified suppliers.',
  'qualified plants in our cluster.');
add('src/pages/index.astro',
  'Confirmed per order after drawing review. Manufacturing time at the supplier depends on the batch',
  'Confirmed per order after drawing review. Manufacturing time at the plant depends on the batch');

/* ---------- 执行 ---------- */
const cache = new Map();
const misses = [];
for (const { file, from, to } of P) {
  const p = path.join(ROOT, file);
  if (!cache.has(p)) cache.set(p, fs.readFileSync(p, 'utf8'));
  let s = cache.get(p);
  const src = s.includes('\r\n') ? from.replace(/\n/g, '\r\n') : from;
  const dst = s.includes('\r\n') ? to.replace(/\n/g, '\r\n') : to;
  if (!s.includes(src)) {
    misses.push(`${file} :: ${from.slice(0, 70).replace(/\n/g, '\\n')}`);
    continue;
  }
  cache.set(p, s.split(src).join(dst));
}
for (const [p, s] of cache) fs.writeFileSync(p, s);
console.log(`applied ${P.length - misses.length}/${P.length}`);
if (misses.length) {
  console.log('--- MISS ---');
  for (const m of misses) console.log(m);
}
