import type { Metadata } from 'next'

import LegalPage from '@/components/legal/LegalPage'
import supportEn from '@/content/support/support.en'
import supportEs from '@/content/support/support.es'
import { pickLegalDocument } from '@/content/legal/types'

type Props = Readonly<{ params: Promise<{ locale: string }> }>

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const doc = pickLegalDocument(locale, { en: supportEn, es: supportEs })
  return { title: doc.title }
}

export default async function SupportPage({ params }: Props) {
  const { locale } = await params
  return <LegalPage doc={pickLegalDocument(locale, { en: supportEn, es: supportEs })} />
}
