import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { alternates } from '@/lib/i18n'
import { PRIVACY_ARCHIVE } from '@/content/privacy-archive'

type Props = { params: Promise<{ version: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return PRIVACY_ARCHIVE.map((v) => ({ version: v.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { version } = await params
  const v = PRIVACY_ARCHIVE.find((x) => x.slug === version)
  if (!v) return {}
  return {
    alternates: alternates('en', `/privacy/archive/${v.slug}`),
    title: `Privacy Policy of ${v.date}`,
    description: `The earlier privacy policy that took effect ${v.date}. It is no longer in effect.`,
    robots: { index: false, follow: true },
  }
}

export default async function PrivacyVersion({ params }: Props) {
  const { version } = await params
  const v = PRIVACY_ARCHIVE.find((x) => x.slug === version)
  if (!v) notFound()
  const { Body } = v
  return (
    <section className="bg-parchment py-section-sm md:py-section">
      <div className="section-narrow">
        <div className="border-l-2 border-ember pl-5 mb-10 max-w-[50ch] font-body text-body text-night/80 leading-relaxed">
          <p className="mb-3">
            This is an earlier version, kept as a record. It was replaced on {v.replaced}.{' '}
            <Link href="/privacy" className="text-ember underline">Read the current policy</Link> or{' '}
            <Link href="/privacy/archive" className="text-ember underline">see every earlier version</Link>.
          </p>
          <p>
            The wording is as it was published. Only dashes have been changed to other punctuation, and
            our email address has been taken out. To reach us, write through{' '}
            <Link href="/find-a-fallen?subject=privacy" className="text-ember underline">Find a Fallen</Link>.
          </p>
        </div>
        <p className="font-display text-xs tracking-[0.25em] uppercase text-ember mb-6">Privacy Policy</p>
        <h1 className="font-serif text-display-sm md:text-display text-night mb-4">Your journal is yours.</h1>
        <p className="font-body text-body text-night/70 mb-2">Effective date: {v.date}</p>
        <p className="font-body text-body text-night/70">{v.covers}</p>
        <div className="divider-cool my-8" />
        <Body />
      </div>
    </section>
  )
}
