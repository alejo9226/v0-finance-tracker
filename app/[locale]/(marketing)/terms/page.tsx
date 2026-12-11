import type { Metadata } from 'next'

import LegalPage from '@/components/legal/LegalPage'
import termsEn from '@/content/legal/terms.en'
import termsEs from '@/content/legal/terms.es'
import { pickLegalDocument } from '@/content/legal/types'

type Props = Readonly<{ params: Promise<{ locale: string }> }>

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const doc = pickLegalDocument(locale, { en: termsEn, es: termsEs })
  return { title: `${doc.title} | Spendro` }
}

export default async function TermsPage({ params }: Props) {
  const { locale } = await params
  return <LegalPage doc={pickLegalDocument(locale, { en: termsEn, es: termsEs })} />
}
