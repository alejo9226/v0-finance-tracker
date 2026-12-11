import type { Metadata } from 'next'

import LegalPage from '@/components/legal/LegalPage'
import privacyEn from '@/content/legal/privacy.en'
import privacyEs from '@/content/legal/privacy.es'
import { pickLegalDocument } from '@/content/legal/types'

type Props = Readonly<{ params: Promise<{ locale: string }> }>

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const doc = pickLegalDocument(locale, { en: privacyEn, es: privacyEs })
  return { title: `${doc.title} | Spendro` }
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params
  return <LegalPage doc={pickLegalDocument(locale, { en: privacyEn, es: privacyEs })} />
}
