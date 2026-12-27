// Shape of a plain text page (privacy policy, terms, support). Text lives in one file per
// language next to this one; LegalPage renders it.
export type LegalSection = {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
}

export type LegalDocument = {
  title: string
  // Left out on the support page, which has no legal date.
  lastUpdatedLabel?: string
  lastUpdated?: string
  intro: string[]
  sections: LegalSection[]
}

// Pages are written in English and Spanish. Other locales (pt) get English.
export function pickLegalDocument(locale: string, docs: { en: LegalDocument; es: LegalDocument }) {
  return locale === 'es' ? docs.es : docs.en
}

// Forwarded to Alejandro's inbox by Cloudflare Email Routing (root domain).
// Mailgun keeps inbound.spendro.io for invoice forwarding.
export const LEGAL_CONTACT_EMAIL = 'privacy@spendro.io'

// Name and first surname only (Alejandro's choice, 2026-12-11). Swap for the
// company name if Spendro moves to a company (e.g. an SAS).
export const LEGAL_OPERATOR_NAME = 'Alejandro Alfaro'
