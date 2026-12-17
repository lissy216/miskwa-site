import type { Metadata } from 'next'
import Link from 'next/link'
import { alternates } from '@/lib/i18n'
import { P } from '@/components/PrivacyText'
import { CURRENT_DATE, PRIVACY_ARCHIVE } from '@/content/privacy-archive'

export const metadata: Metadata = {
  alternates: alternates('en', '/privacy/archive'),
  title: 'Earlier Privacy Policies',
  description: 'Every earlier version of the privacy policy, so you can see what was promised and when.',
  robots: { index: false, follow: true },
}

export default function PrivacyArchive() {
  return (
    <section className="bg-parchment py-section-sm md:py-section">
      <div className="section-narrow">
        <p className="font-display text-xs tracking-[0.25em] uppercase text-ember mb-6">Privacy Policy</p>
        <h1 className="font-serif text-display-sm md:text-display text-night mb-6">Earlier versions</h1>
        <P>
          Every earlier version is kept here, so you can see what was promised and when. The policy in
          effect today is dated {CURRENT_DATE}.{' '}
          <Link href="/privacy" className="text-ember underline">
            Read the current policy
          </Link>
        </P>
        <P>
          Until December 16, 2026, this website used two Vercel tools that counted visits and measured
          page speed. Earlier versions did not name them. They have been removed.
        </P>
        <div className="divider-cool my-8" />
        <ul className="space-y-8">
          {PRIVACY_ARCHIVE.map((v) => (
            <li key={v.slug}>
              <h2 className="font-serif text-subheading">
                <Link href={`/privacy/archive/${v.slug}`} className="inline-block py-1 text-ember underline">
                  {v.date}
                </Link>
              </h2>
              <P>{v.change}</P>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
