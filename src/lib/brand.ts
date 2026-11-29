/**
 * Brand constants — single source of truth for entity identity.
 *
 * The brand wordmark is "Titolum". The domain carries the keyword layer
 * ("titanium cnc machining") and must never be used as the brand name,
 * otherwise the entity becomes indistinguishable from competitors using the
 * same keyword stem.
 */

export const BRAND = {
  name: 'Titolum',
  legalName: '', // Empty on purpose: no registered entity yet. Never fabricate.
  domain: 'titaniumcncmachining.com',
  url: 'https://titaniumcncmachining.com',
  email: 'sales@titolum.com',
  tagline: 'Titanium components supplied from Baoji — engineering review, quality documentation and delivery managed by one company',
  description:
    'Titolum is a titanium components supplier based in Baoji, China. Production is carried out by manufacturing partners selected for the requirements of each project. Titolum manages engineering review, dual-source quotation, quality documentation, export delivery and the customer relationship as one accountable process.',
  /**
   * Phrase used everywhere production capacity is referred to.
   * Keep every mention of production capacity in this partner wording; the
   * entity is presented as a titanium components supplier.
   */
  manufacturingCluster: 'manufacturing partners selected for each project',
  location: 'Baoji, China',
  serviceArea: 'Worldwide',
} as const;

export const ORG_URLS = {
  main: BRAND.url,
  linkedin: '', // TODO: fill with the real company LinkedIn URL before launch.
} as const;
