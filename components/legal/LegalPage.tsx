import Link from 'next/link'

import type { LegalDocument } from '@/content/legal/types'

// Plain, readable layout for long legal text, inside the marketing layout.
export default function LegalPage({ doc }: Readonly<{ doc: LegalDocument }>) {
  return (
    <main className="mx-auto max-w-3xl py-10 text-sm leading-normal sm:py-14">
      <Link href="/" className="text-sm text-landing-text-muted hover:text-landing-text">
        ← Spendro
      </Link>
      <h1 className="mt-6 text-2xl font-bold sm:text-3xl">{doc.title}</h1>
      <p className="mt-1 text-xs text-landing-text-muted">
        {doc.lastUpdatedLabel}: {doc.lastUpdated}
      </p>

      <div className="mt-6 space-y-3">
        {doc.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      {doc.sections.map((section) => (
        <section key={section.heading} className="mt-7">
          <h2 className="text-base font-semibold">{section.heading}</h2>
          <div className="mt-2 space-y-2">
            {section.paragraphs?.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {section.bullets && (
              <ul className="list-disc space-y-1 pl-5">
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
