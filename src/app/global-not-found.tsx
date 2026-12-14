import type { Metadata } from 'next'
import Link from 'next/link'
import SiteFrame from '@/components/SiteFrame'

// Shown for any address that does not match a page. It uses the same frame as
// every other page (menu with the Bookstore, footer with the copyright).

export const metadata: Metadata = {
  title: 'Page Not Found | Miskwa Kimiwan',
  description: 'This page is not here. The story is.',
  robots: { index: false, follow: true },
}

export default function GlobalNotFound() {
  return (
    <SiteFrame locale="en">
      <section className="section-narrow py-32 text-center">
        <p className="font-display text-xs tracking-[0.3em] uppercase text-glow/85 mb-6">Page Not Found</p>
        <h1 className="font-display text-3xl md:text-4xl tracking-[0.08em] uppercase text-bone mb-8">
          This Page Is Not Here
        </h1>
        <p className="font-body text-body-lg text-bone/85 leading-relaxed mb-12">
          The path you followed does not lead anywhere on this site. The story is still here.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link href="/" className="btn-primary">Begin the Story</Link>
          <Link href="/bookstore" className="btn-secondary">Visit the Bookstore</Link>
        </div>
      </section>
    </SiteFrame>
  )
}
