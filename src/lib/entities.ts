import { BRAND } from './brand';
import { CAPABILITIES } from './capabilities';

/**
 * Entity data — who Titolum is, stated as a checkable record.
 *
 * Rules (same discipline as capabilities.ts):
 * - Every number is imported from capabilities.ts. Never hardcode one here.
 * - Never state a legal entity name, a plant address, a certificate number
 *   or a founding year: none of them is verified. `BRAND.legalName` stays empty.
 * - Every claim must be traceable to a document that actually ships with an
 *   order (see EVIDENCE_CHAIN). A claim we cannot document does not belong here.
 */

/** Entity identification card — the six fields a buyer uses to identify us. */
export const ENTITY_FACTS = [
  {
    label: 'Entity type',
    value: 'Titanium CNC machining supply and engineering coordination',
    note: 'We coordinate the process between your drawing and the delivered part; we do not own machining equipment.',
  },
  {
    label: 'Base',
    value: BRAND.location,
    note: 'Our suppliers and the inspection chain sit in the same titanium machining cluster.',
  },
  {
    label: 'Working language',
    value: 'English',
    note: 'Engineering review, quotation and inspection documents are exchanged in English.',
  },
  {
    label: 'Scope',
    value: `${CAPABILITIES.processes.join(' and ')} · ${CAPABILITIES.materials.join(', ')}`,
    note: `Tolerance ${CAPABILITIES.tolerance}. Batch ${CAPABILITIES.batchRange}.`,
  },
  {
    label: 'Response commitment',
    value: CAPABILITIES.responseTimes[0].time,
    note: `Engineering review ${CAPABILITIES.responseTimes[1].time}; quotation ${CAPABILITIES.responseTimes[2].time}.`,
  },
  {
    label: 'Contact',
    value: BRAND.email,
    note: 'Send a 2D PDF or 3D STEP drawing and we confirm manufacturability before any commercial terms.',
  },
] as const;

/**
 * What we control and what we do not — the single source for the /about/
 * positioning blocks. Stated as scope, not as marketing.
 */
export const ENTITY_ROLE = {
  controls: [
    {
      title: 'Demand intake',
      detail: 'We screen incoming drawings for real fit, not volume.',
    },
    {
      title: 'Technical review',
      detail: 'We read the drawing and confirm scope before quoting.',
    },
    {
      title: 'Supply chain coordination',
      detail: 'At least two qualified suppliers per quotation.',
    },
    {
      title: 'Customer and transaction ownership',
      detail:
        'Drawing records, inspection documents and repeat orders stay with us, not with the factory.',
    },
  ],
  notControls: [
    'We are not a factory.',
    'We are not a catalog of standard titanium parts.',
    'We are not a broker who forwards drawings and disappears.',
    'We do not quote parts outside 3-axis / 4-axis scope.',
  ],
} as const;

/**
 * Evidence chain — claim → document → when it arrives → how you verify it.
 *
 * The fourth column is the point: a claim without a verification route is
 * not evidence, it is marketing. Documents named here are the same ones
 * listed in CAPABILITIES.inspection.
 */
export const EVIDENCE_CHAIN = [
  {
    claim: `Machined to ${CAPABILITIES.tolerance}`,
    evidence: 'Dimensional inspection report and first article inspection (FAI)',
    when: 'Shipped with the order, against the drawing revision that was quoted',
    verify:
      'Compare each reported dimension with your drawing; a feature outside tolerance is a rework or credit case, not an argument.',
  },
  {
    claim: 'The material is the grade you ordered',
    evidence: 'Material certificate 3.1 (EN 10204)',
    when: 'Shipped with the order',
    verify:
      'Check the grade designation and the standard on the certificate against the grade you specified (ASTM B348, AMS 4928 where applicable).',
  },
  {
    claim: 'The quotation comes from more than one supplier',
    evidence: 'Dual-source quotation record per enquiry',
    when: 'Issued with the quotation, before you commit',
    verify:
      'Ask for the quotation to be re-confirmed from a second qualified supplier in the network.',
  },
  {
    claim: 'The part is manufacturable as drawn',
    evidence:
      'Engineering review note — scope, tolerance feasibility and finishing route',
    when: 'Issued before the quotation, with the manufacturability decision',
    verify:
      'The note states what we accepted, what we queried and what we declined; anything we could not confirm is named rather than assumed.',
  },
  {
    claim: 'Supplier identities stay confidential',
    evidence: 'Mutual NDA, signed before supplier contact',
    when: 'Before any drawing reaches the supplier network',
    verify: 'Ask for the NDA in advance; it is signed before the drawing leaves our side.',
  },
  {
    claim: 'Three-dimensional form-and-position tolerances are measured, not estimated',
    evidence: 'Separate CMM report from the external measurement partner',
    when: 'Issued as a separate document when such tolerances are on the drawing',
    verify:
      'The report is a separate document with the measurement partner named — it is not folded into the in-house dimensional report.',
  },
  {
    claim: 'Batch size and delivery date are real',
    evidence: 'Order acknowledgement naming the batch and the confirmed lead time',
    when: 'On order placement, matching the quotation',
    verify:
      'The lead time quoted at order stage is the supplier manufacturing time; our own review and quotation time is stated separately.',
  },
  {
    claim: 'We decline work we cannot control',
    evidence: 'Written scope decision — refusal or referral, with the reason',
    when: 'At enquiry stage, before any commercial discussion',
    verify:
      'Items outside 3/4-axis milling, welding, coating and powder-metallurgy processes are named in writing with the reason.',
  },
] as const;

/**
 * Topic clusters — the five questions the site answers, each with an entry
 * point. Used by the /about/ cluster block and by llms.txt, so the AI-facing
 * semantic index and the on-page navigation cannot drift apart.
 */
export const TOPIC_CLUSTERS = [
  {
    id: 'services',
    question: 'What do you actually machine, and how does the order move?',
    summary: `Scope, tolerance, finishing, batch sizes and lead times for ${CAPABILITIES.processes.join(' and ')}.`,
    links: [
      { label: 'Titanium CNC Machining Services', href: '/titanium-cnc-machining-services/' },
      { label: 'Machining Capabilities', href: '/capabilities/' },
      { label: 'How We Work', href: '/how-it-works/' },
      { label: 'Request a Quotation', href: '/rfq/' },
    ],
  },
  {
    id: 'parts',
    question: 'Which parts do you build, and what is the drawing-driven flow?',
    summary:
      'Part families and product types, each reviewed against your drawing. Nothing is stocked.',
    links: [
      { label: 'All Part Families', href: '/parts/' },
      { label: 'Brake & Frame Parts (focus)', href: '/parts/brake-frame-parts/' },
      { label: 'Blocks, Housings & Manifolds', href: '/parts/blocks-housings-manifolds/' },
      { label: 'Case Studies', href: '/case-studies/' },
    ],
  },
  {
    id: 'materials',
    question: 'Which titanium grade answers this service environment?',
    summary:
      'Grade 2, Grade 5, Grade 7 and Grade 9 compared by strength, corrosion profile and machining character.',
    links: [
      { label: 'All Titanium Grades', href: '/materials/' },
      { label: 'Grade 5 / Ti-6Al-4V', href: '/materials/grade-5-ti-6al-4v/' },
      { label: 'Grade 7', href: '/materials/grade-7/' },
      { label: 'Grade 9 / Ti-3Al-2.5V', href: '/materials/grade-9/' },
    ],
  },
  {
    id: 'industries',
    question: 'Which failure mode does my service environment produce?',
    summary:
      'Chemical processing, electroplating and industrial automation — what corrodes or wears, and which grade and part family answer it.',
    links: [
      { label: 'All Industries', href: '/industries/' },
      { label: 'Chemical Processing', href: '/industries/chemical-processing/' },
      { label: 'Electroplating Equipment', href: '/industries/electroplating/' },
      { label: 'Industrial Automation & Robotics', href: '/industries/industrial-automation/' },
    ],
  },
  {
    id: 'evidence',
    question: 'How do I verify a claim before I place the order?',
    summary:
      'Inspection method, the documents that ship with an order, and how each document is checked.',
    links: [
      { label: 'Quality & Inspection', href: '/quality/' },
      { label: 'How We Work', href: '/how-it-works/' },
      { label: 'Contact', href: '/contact/' },
    ],
  },
] as const;
