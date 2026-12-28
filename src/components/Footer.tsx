import Link from 'next/link'
import type { Locale } from '@/lib/i18n'
import { NEWSLETTER_URL } from '@/components/NewsletterSignup'
import { POLICIES } from '@/components/PolicyPage'

// The same footer closes every page: the closing words, the copyright, and
// the quiet doors back into the story.

const linkClass = 'inline-block py-2 font-display text-sm tracking-[0.22em] uppercase text-bone/70 hover:text-bone transition-colors'

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function Footer({ locale = 'en' }: { locale?: Locale }) {
  return (
    <footer className="relative z-10 bg-night text-bone/70 border-t border-ash/30">
      <div className="section-narrow py-section-sm text-center">
        <p className="font-serif italic text-subheading text-bone/85">Love and only love.</p>
        <p className="font-serif italic text-subheading text-bone/85 mt-1">We are Miskwa Kimiwan, Red Rain.</p>

        <div className="mx-auto my-10 h-px w-24 bg-gradient-to-r from-transparent via-heartfire/60 to-transparent" aria-hidden />

        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-8 gap-y-1">
          <Link href="/find-a-fallen" className={linkClass}>Find a Fallen</Link>
          <Link href="/the-books" className={linkClass}>The Books</Link>
          <Link href="/the-first-reading" className={linkClass}>The First Reading</Link>
          <a href={NEWSLETTER_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>The Rainfall Newsletter</a>
        </nav>

        <div className="mt-2 flex flex-wrap justify-center gap-x-6 gap-y-1">
          <Link href="/bookstore" className={linkClass}>Bookstore</Link>
          <Link href="/wholesale" className={linkClass}>Wholesale</Link>
          <a href="https://www.facebook.com/MiskwaKimiwan" target="_blank" rel="noopener noreferrer" className={linkClass}>Facebook</a>
          <a href="https://www.instagram.com/miskwakimiwan" target="_blank" rel="noopener noreferrer" className={linkClass}>Instagram</a>
        </div>

        <nav aria-label="Policies" className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-1">
          {POLICIES.map((p) => (
            <Link
              key={p.path}
              href={p.path}
              className="inline-block py-2 font-body text-caption text-bone/70 underline decoration-bone/30 underline-offset-4 hover:text-bone transition-colors"
            >
              {p.label}
            </Link>
          ))}
        </nav>

        <p className="mt-8 mx-auto max-w-[62ch] font-body text-caption text-bone/70 leading-relaxed">
          &copy; 2026 Miskwa Kimiwan. All rights reserved. No part of this site may be reproduced, shared or sold in
          any form without written permission from the author, except for educational or spiritual studies that
          honour the spirit of the work. For permissions, write through{' '}
          <Link href="/find-a-fallen?subject=permissions" className="underline decoration-bone/30 hover:text-bone">
            Find a Fallen
          </Link>
          .
        </p>
      </div>
    </footer>
  )
}
