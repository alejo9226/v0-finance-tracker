// Shape of a legal page (privacy policy, terms). Text lives in one file per
// language next to this one; LegalPage renders it.
export type LegalSection = {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
}

export type LegalDocument = {
  title: string
  lastUpdatedLabel: string
  lastUpdated: string
  intro: string[]
  sections: LegalSection[]
}

// Pages are written in English and Spanish. Other locales (pt) get English.
export function pickLegalDocument(locale: string, docs: { en: LegalDocument; es: LegalDocument }) {
  return locale === 'es' ? docs.es : docs.en
}

// CHECK: there is no support mailbox yet. Create this address (or change it)
// before merging, because both pages tell users to write here.
export const LEGAL_CONTACT_EMAIL = 'privacy@spendro.io'

// CHECK: operator name as it should appear publicly.
export const LEGAL_OPERATOR_NAME = 'Alejandro Alfaro Mariño'
