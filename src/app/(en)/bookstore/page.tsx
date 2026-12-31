import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Fragment } from 'react'
import NewsletterSignup from '@/components/NewsletterSignup'
import { alternates } from '@/lib/i18n'
import { SHARE } from '@/lib/share'

export const metadata: Metadata = {
  alternates: alternates('en', '/bookstore'),
  title: 'Bookstore',
  description:
    'Every book by Miskwa Kimiwan and where to buy it: Amazon, Chapters Indigo, Apple, Kobo, Barnes and Noble, and Singing Pebble Books in Ottawa.',
  openGraph: {
    url: 'https://www.miskwakimiwan.com/bookstore',
    siteName: 'Miskwa Kimiwan',
    title: 'Bookstore | Miskwa Kimiwan',
    description:
      'Every book by Miskwa Kimiwan and where to buy it.',
    images: [SHARE.site],
  },
}

type Retailer = { label: string; href: string; primary?: boolean }

type Book = {
  slug: string
  title: string
  subtitle: string
  cover: string
  chapter: string
  blurb: string
  retailers: Retailer[]
  comingSoon?: boolean
  // Shown in place of the buying links until the book is out.
  release?: string
}

// Every link here is carried over from the individual book pages. If a retailer
// changes, change it there and here together. The books are listed in the order
// of the story, from the Fall to the Mending.
const books: Book[] = [
  {
    slug: '/red-rain',
    title: 'Red Rain',
    subtitle: 'A Soul Shattered',
    cover: '/images/red-rain-front.jpg',
    chapter: 'For the Fall',
    blurb:
      'A life told from the bottom of the fall, without polish and without pretending. Not a tale of easy redemption. A field guide for walking through darkness with dignity.',
    retailers: [
      { label: 'Amazon', href: 'https://a.co/d/6qsyT4d', primary: true },
      {
        label: 'Chapters Indigo',
        href: 'https://www.indigo.ca/products/red-rain-a-soul-shattered?variant=46701839024338',
      },
      {
        label: 'Singing Pebble Books, Ottawa',
        href: 'https://www.singingpebblebooks.ca/item/IqkeFrEQxd9jYdLHR2ZMUA',
      },
      { label: 'Apple, Kobo, Barnes and Noble', href: 'https://books2read.com/u/b5AEQG' },
    ],
  },
  {
    slug: '/book-of-questions',
    title: 'The Book of Questions',
    subtitle: 'The Socratic Year of the Soul',
    cover: '/images/book-of-questions-front-cover.jpg',
    chapter: 'For the Dark',
    blurb:
      'In the dark, answers rarely help. 372 questions, one a day for a year, across twelve months of soul territory. Most books hand you answers. This one hands you back to yourself.',
    retailers: [
      { label: 'Amazon, Kindle edition', href: 'https://a.co/d/04ofbHp4', primary: true },
      { label: 'Amazon, paperback', href: 'https://www.amazon.ca/dp/1777747821' },
      {
        label: 'Chapters Indigo, paperback',
        href: 'https://www.indigo.ca/products/the-book-of-questions-the-socratic-year-of-the-soul-1?variant=46804502675666',
      },
      { label: 'Apple, Kobo, Barnes and Noble', href: 'https://books2read.com/u/mBWDNA' },
    ],
  },
  {
    slug: '/the-signal',
    title: 'The Signal',
    subtitle: 'Why Life and People Keep Happening to You',
    cover: '/images/the-signal-cover.jpg',
    chapter: 'For What We Find There',
    blurb:
      'The same kind of person. The same kind of night. The same ending, again. You are broadcasting something right now, and it has been quietly assembling your life around you.',
    retailers: [
      { label: 'Amazon, paperback and ebook', href: 'https://a.co/d/020dzwrJ', primary: true },
      { label: 'BookSpace', href: 'https://bookspace.com/miskwa-kimiwan/the-signal' },
      { label: 'Apple, Kobo, Barnes and Noble', href: 'https://books2read.com/u/4NMJaz' },
    ],
  },
  {
    slug: '/the-re-membering',
    title: 'The Re-Membering',
    subtitle: 'Six Turns Back to the Part of You That Never Forgot',
    cover: '/images/the-re-membering-cover.jpg',
    chapter: 'For What We Find There',
    blurb:
      'You have not been broken. You have been living. For the part of you that suspects it used to know something, and cannot find it now. Six turns through the places where the Forgetting lives.',
    retailers: [
      { label: 'Amazon, paperback and ebook', href: 'https://www.amazon.ca/dp/1777747872', primary: true },
      { label: 'Audible, audiobook', href: 'https://www.audible.ca/pd/B0HNC297KK' },
    ],
  },
  {
    slug: '/forgiveness-as-freedom',
    title: 'Forgiveness as Freedom',
    subtitle: 'A Self Process for Release, Boundary, and Return',
    cover: '/images/forgiveness-as-freedom-cover.jpg',
    chapter: 'For the Mending',
    blurb:
      'Telling the truth about what happened. Drawing the line. Setting down the rope. Coming back to your own life. None of it needs them.',
    retailers: [],
    comingSoon: true,
    release: 'Coming Soon',
  },
]

// A hyphen in a title is deliberate (The Re-Membering). Never let the browser
// break a line on it: hold each hyphenated word together and let the spaces wrap.
function BookTitle({ text }: { text: string }) {
  return (
    <>
      {text.split(' ').map((word, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          {word.includes('-') ? <span className="whitespace-nowrap">{word}</span> : word}
        </Fragment>
      ))}
    </>
  )
}

export default function Bookstore() {
  return (
    <>
      {/* ============================================
          HERO
          ============================================ */}
      <section className="mood-shadow py-section-sm md:py-section">
        <div className="section-narrow">
          <p className="text-label mb-4">Where the Books Live</p>
          <h1 className="font-serif text-[2.25rem] sm:text-display-sm md:text-display text-bone mb-6">
            Bookstore
          </h1>
          <div className="divider-warm mb-8" />
          <p className="font-body text-body-lg text-bone/70 leading-relaxed">
            Each book keeps you company in one chapter of the story. Here is every one of
            them, in the order the story walks, and every place it can be found. Nothing is
            sold on this site. Each link takes you to a bookseller who handles the order.
          </p>
        </div>
      </section>

      {/* ============================================
          THE BOOKS
          ============================================ */}
      <section className="bg-night py-section-sm md:py-section">
        <div className="section-container flex flex-col gap-20 md:gap-24 max-w-5xl mx-auto">
          {books.map((book) => (
            <article
              key={book.slug}
              className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-8 md:gap-12 items-start"
            >
              {/* Cover */}
              <Link href={book.slug} className="group block mx-auto md:mx-0 w-48 md:w-full">
                <div className="relative aspect-2/3 rounded-sm overflow-hidden shadow-2xl transition-transform duration-500 group-hover:-translate-y-1">
                  <Image
                    src={book.cover}
                    alt={`${book.title} - Front Cover`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 192px, 220px"
                  />
                </div>
              </Link>

              {/* Details */}
              <div className="text-center md:text-left">
                <p className="font-serif italic text-body text-glow/75 mb-3">{book.chapter}</p>
                {book.comingSoon && (
                  <p className="font-display text-xs tracking-[0.2em] uppercase text-glow/85 mb-3">
                    {book.release
                      ? book.release.split(' · ').map((part, i) => (
                          <Fragment key={i}>
                            {i > 0 && ' · '}
                            <span className="whitespace-nowrap">{part}</span>
                          </Fragment>
                        ))
                      : 'Coming Soon'}
                  </p>
                )}
                <h2 className="font-serif text-[1.875rem] md:text-heading text-bone mb-2">
                  <Link href={book.slug} className="hover:text-glow transition-colors">
                    <BookTitle text={book.title} />
                  </Link>
                </h2>
                <p className="font-serif italic text-body-lg text-bone/60 mb-5">
                  {book.subtitle}
                </p>
                <p className="font-body text-body text-bone/60 leading-relaxed mb-8 max-w-xl mx-auto md:mx-0">
                  {book.blurb}
                </p>

                {book.comingSoon ? (
                  <p className="font-serif italic text-caption text-bone/70">
                    Not yet released. The buying links will appear here the day it is
                    available.
                  </p>
                ) : (
                  <div className="flex flex-col gap-3 items-center md:items-start">
                    {book.retailers.map((r) => (
                      <a
                        key={r.href}
                        href={r.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          r.primary
                            ? 'btn-primary inline-flex items-center gap-3 w-fit'
                            : 'btn-primary border-bone/30 hover:border-bone hover:bg-bone hover:text-night inline-flex items-center gap-3 w-fit'
                        }
                      >
                        {r.label}
                      </a>
                    ))}
                  </div>
                )}

                <p className="mt-6">
                  <Link
                    href={book.slug}
                    className="inline-block py-2 font-display text-xs tracking-[0.2em] uppercase text-bridge hover:text-glow transition-colors"
                  >
                    About this book &rarr;
                  </Link>
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ============================================
          OTHER WAYS TO GET THE BOOKS
          ============================================ */}
      <section className="bg-parchment py-section-sm md:py-section">
        <div className="section-narrow">
          <h2 className="font-serif text-heading text-night mb-10">Other ways to get them</h2>

          <h3 className="font-serif text-subheading text-night/90 mb-3">
            Ask your local bookseller
          </h3>
          <p className="font-body text-body text-night/70 leading-relaxed mb-10">
            If a book is not on the shelf, ask. Independent shops can order any of these
            titles through IngramSpark, and ordering through them keeps the money closer to
            home than ordering online.
          </p>

          <h3 className="font-serif text-subheading text-night/90 mb-3">
            Five copies or more
          </h3>
          <p className="font-body text-body text-night/70 leading-relaxed mb-6">
            For book clubs, practitioners, retreats, and shops buying to resell, there is a
            wholesale rate.
          </p>
          <Link href="/wholesale" className="btn-light inline-flex items-center gap-3 w-fit">
            Wholesale ordering
          </Link>
        </div>
      </section>
      <NewsletterSignup />
    </>
  )
}
