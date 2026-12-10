import Link from 'next/link'

import type { LegalDocument } from '@/content/legal/types'

// Plain, readable layout for long legal text, inside the marketing layout.
export default function LegalPage({ doc }: Readonly<{ doc: LegalDocument }>) {
  return (
    <main className="mx-auto max-w-3xl py-12 sm:py-16">
      <Link href="/" className="text-sm text-landing-text-muted hover:text-landing-text">
        ← Spendro
      </Link>
      <h1 className="mt-6 text-3xl font-bold sm:text-4xl">{doc.title}</h1>
      <p className="mt-2 text-sm text-landing-text-muted">
        {doc.lastUpdatedLabel}: {doc.lastUpdated}
      </p>

      <div className="mt-8 space-y-4 leading-relaxed">
        {doc.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      {doc.sections.map((section) => (
        <section key={section.heading} className="mt-10">
          <h2 className="text-xl font-semibold">{section.heading}</h2>
          <div className="mt-3 space-y-3 leading-relaxed">
            {section.paragraphs?.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {section.bullets && (
              <ul className="list-disc space-y-2 pl-6">
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}
    </main>
  )
}
