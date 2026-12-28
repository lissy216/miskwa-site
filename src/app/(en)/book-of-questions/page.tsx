import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import MoreBooks from '@/components/MoreBooks'
import NewsletterSignup from '@/components/NewsletterSignup'
import { alternates } from '@/lib/i18n'

export const metadata: Metadata = {
  alternates: alternates('en', '/book-of-questions'),
  title: 'The Book of Questions: The Socratic Year of the Soul',
  description: '372 questions. Twelve months of territory. One full year of learning to trust what is already alive in you. In paperback, ebook, and as an app for iPhone and Android, with Season One free.',
  openGraph: {
    type: 'book',
    url: 'https://www.miskwakimiwan.com/book-of-questions',
    siteName: 'Miskwa Kimiwan',
    title: 'The Book of Questions: The Socratic Year of the Soul',
    description:
      '372 questions. Twelve months of territory. One full year of learning to trust what is already alive in you.',
    images: [
      {
        url: '/images/book-of-questions-front-cover.jpg',
        width: 1600,
        height: 2100,
        alt: 'The Book of Questions: The Socratic Year of the Soul, Front Cover',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Book of Questions: The Socratic Year of the Soul',
    description:
      '372 questions. Twelve months of territory. One full year of learning to trust what is already alive in you.',
    images: ['/images/book-of-questions-front-cover.jpg'],
  },
}

export default function BookOfQuestions() {
  const months = [
    { number: 'One', title: 'Awakening and Self-Knowledge' },
    { number: 'Two', title: 'Purpose and Destiny' },
    { number: 'Three', title: 'Love and Relationship' },
    { number: 'Four', title: 'Creativity and Expression' },
    { number: 'Five', title: 'Truth and Integrity' },
    { number: 'Six', title: 'Mortality and Impermanence' },
    { number: 'Seven', title: 'Nature and Belonging' },
    { number: 'Eight', title: 'Compassion and Service' },
    { number: 'Nine', title: 'Suffering and Transformation' },
    { number: 'Ten', title: 'Wisdom and Silence' },
    { number: 'Eleven', title: 'Forgiveness and Freedom' },
    { number: 'Twelve', title: 'Gratitude and Renewal' },
  ]

  return (
    <>
      {/* ============================================
          HERO - Light mood
          ============================================ */}
      <section className="bg-parchment py-section-sm md:py-section">
        <div className="section-container grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <p className="font-display text-xs tracking-[0.25em] uppercase text-ember mb-6">
              For the Dark
            </p>
            <h1 className="font-serif text-display-sm md:text-display text-night mb-2">
              The Book of Questions
            </h1>
            <p className="font-serif italic text-subheading text-night/75 mb-2">
              The Socratic Year of the Soul
            </p>
            <p className="font-serif italic text-body-lg text-night/70 mb-8">
              A Year of Being Asked
            </p>
            <div className="divider-cool mb-8" />
            <p className="font-body text-body-lg text-night/75 leading-relaxed mb-6">
              In the dark, answers rarely help. The right question, carried long enough, becomes a small light you can hold in your hand.
            </p>
            <p className="font-body text-body-lg text-night/75 leading-relaxed mb-6">
              Most books hand you answers. This one hands you back to yourself.
            </p>
            <p className="font-body text-body text-night/70 leading-relaxed mb-10">
              372 questions. Twelve months of territory. One full year of learning to trust what is already alive in you. Not a program. Not a curriculum. A conversation between you and the part of you that has been waiting to be asked.
            </p>

            <div className="flex flex-col gap-3">
              <a
                href="https://apps.apple.com/app/the-book-of-questions/id6799315120"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-light inline-flex items-center gap-3 w-fit"
              >
                The App for iPhone and Apple Watch, Season One Free
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=com.miskwakimiwan.bookofquestions"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-light inline-flex items-center gap-3 w-fit"
              >
                The App for Android, Season One Free
              </a>
              <a
                href="https://a.co/d/04ofbHp4"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-light inline-flex items-center gap-3 w-fit"
              >
                Kindle Edition, on Amazon
              </a>
              <a
                href="https://www.amazon.ca/dp/1777747821"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-light inline-flex items-center gap-3 w-fit"
              >
                Paperback, on Amazon
              </a>
              <a
                href="https://www.indigo.ca/products/the-book-of-questions-the-socratic-year-of-the-soul-1?variant=46804502675666"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-light inline-flex items-center gap-3 w-fit"
              >
                Paperback, at Chapters Indigo
              </a>
              <a
                href="https://books2read.com/u/mBWDNA"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-light inline-flex items-center gap-3 w-fit"
              >
                Ebook at Apple, Kobo, B&amp;N &amp; More
              </a>
              <p className="font-serif italic text-caption text-night/70 mt-3 max-w-md">
                Not on your local bookstore&rsquo;s shelf? Ask them to order it. They can source it through IngramSpark.
              </p>
              <a
                href="/wholesale"
                className="font-display text-xs tracking-[0.2em] uppercase text-ember hover:text-night transition-colors mt-2 inline-block py-2"
              >
                Wholesale for 5+ copies &rarr;
              </a>
            </div>
          </div>

          {/* Book Cover */}
          <div className="flex justify-center">
            <div className="relative w-72 md:w-80 lg:w-96 aspect-[16/21] rounded-sm overflow-hidden shadow-xl">
              <Image
                src="/images/book-of-questions-front-cover.jpg"
                alt="The Book of Questions: The Socratic Year of the Soul - Front Cover"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 288px, (max-width: 1024px) 320px, 384px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          THE APP
          ============================================ */}
      <section className="mood-shadow py-section-sm md:py-section">
        <div className="section-narrow">
          <p className="font-display text-xs tracking-[0.25em] uppercase text-glow/80 mb-4">
            Now on iPhone and Android
          </p>
          <h2 className="font-serif text-heading text-bone mb-10">
            The Year, In Your Pocket
          </h2>
          <div className="space-y-6 font-body text-body-lg text-bone/70 leading-relaxed">
            <p>
              The full year now lives as an app. Each dawn, the day&rsquo;s question is waiting: in your morning reminder, on your home screen and lock screen on iPhone, on your wrist if you wear an Apple Watch, before you open anything else. Read it in the morning. Let it walk with you. In the evening, write. Even one honest sentence counts, and it saves by itself.
            </p>
            <p>
              When a season closes, the Mirror reflects your own words back to you. No AI reads your journal. No summary is written by a machine. Everything you write lives on your phone and in your own backup. There is no server of ours for it to go to. No accounts, no analytics, no ads.
            </p>
            <p>
              Season One, thirty-one days and your first Mirror, is free. No card, no clock. The paperback and the app are two doors into the same year.
            </p>
          </div>
          <div className="mt-10">
            <div className="flex flex-wrap gap-4">
              <a
                href="https://apps.apple.com/app/the-book-of-questions/id6799315120"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Download on the App Store
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=com.miskwakimiwan.bookofquestions"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Get it on Google Play
              </a>
            </div>
            <p className="font-serif italic text-caption text-bone/60 mt-4">
              Free to begin &middot; For iPhone, Apple Watch and Android
            </p>
          </div>
        </div>
      </section>

      {/* ============================================
          THE BEGINNING
          ============================================ */}
      <section className="bg-night py-section-sm md:py-section">
        <div className="section-narrow">
          <h2 className="font-serif text-heading text-bone mb-10">
            The Beginning
          </h2>
          <div className="space-y-6 font-body text-body-lg text-bone/70 leading-relaxed">
            <p>
              You have been looking for the right answers. What if you have been asking the wrong questions?
            </p>
            <p>
              There is something in you that already knows the way through. Not past. <em>Through.</em> The problem is not that you lack answers. The problem is that the questions most people ask, the ones offered by well-meaning books, teachers, programs, put the destination outside of you. They make you a student of someone else&rsquo;s knowing.
            </p>
            <p>
              Socrates never told anyone what to think. He asked until the truth already living in the person had no choice but to surface. He called it midwifery. He was not delivering information. He was delivering a person to themselves.
            </p>
            <p>
              <em>The Book of Questions</em> follows that tradition. One question per day, for one full year, organized across twelve months of soul territory. A conversation between you and the part of you that has been waiting to be asked.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================
          PULL QUOTE
          ============================================ */}
      <section className="bg-parchment py-16">
        <div className="section-narrow text-center">
          <div className="divider-cool mx-auto mb-10" />
          <p className="pull-quote text-night max-w-2xl mx-auto">
            &ldquo;The question that frightens you is almost always the one that is trying to set something free.&rdquo;
          </p>
        </div>
      </section>

      {/* ============================================
          INSIDE THE BOOK
          ============================================ */}
      <section className="bg-night py-section-sm md:py-section">
        <div className="section-narrow">
          <h2 className="font-serif text-heading text-bone mb-10">
            Inside the Book
          </h2>
          <div className="space-y-6 font-body text-body-lg text-bone/70 leading-relaxed">
            <p>
              A year is not a long time. Unless you spend it honestly.
            </p>
            <p>
              Each month carries its own theme. Its own territory. The twelve months are not arranged to follow the calendar but to follow the soul, moving through awakening, purpose, love, truth, mortality, belonging, forgiveness, and gratitude.
            </p>
            <p>
              Each day, one question. Sometimes it will feel simple. You will write a few words and set it down. On another day, that same style of question will open something you have carried for twenty years and did not know still had weight.
            </p>
            <p>
              There is no right way to use this book. There is no grade. There is no arriving. There is only the practice of sitting down and allowing yourself to be asked.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================
          THE TWELVE MONTHS
          ============================================ */}
      <section className="mood-shadow py-section-sm md:py-section">
        <div className="section-container">
          <div className="text-center mb-16">
            <p className="font-display text-xs tracking-[0.25em] uppercase text-glow/80 mb-4">
              The Territory of a Year
            </p>
            <h2 className="font-serif text-heading text-bone">
              The Twelve Months
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {months.map((month) => (
              <div key={month.number} className="border border-bridge/50 rounded-sm p-6 hover:border-glow/30 transition-colors">
                <p className="font-display text-xs tracking-[0.2em] uppercase text-glow/85 mb-2">
                  Month {month.number}
                </p>
                <p className="font-serif text-body-lg text-bone">
                  {month.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          WHO THIS IS FOR
          ============================================ */}
      <section className="bg-parchment py-section-sm md:py-section">
        <div className="section-narrow">
          <h2 className="font-serif text-heading text-night mb-4">
            Who This Is For
          </h2>
          <p className="font-serif italic text-body-lg text-night/75 mb-10">
            You do not have to be broken to need this. You only have to be honest.
          </p>
          <div className="space-y-5 max-w-[50ch] font-body text-body text-night/75 leading-relaxed">
            <p>
              This book was written for people who have grown tired of being told what their healing is supposed to look like.
            </p>
            <p>
              For the person who has read every self-help book and still feels like something essential remains untouched. For the healer, the therapist, the guide who needs a practice that belongs entirely to them, not their work.
            </p>
            <p>
              For anyone sitting with grief that does not fit neatly into a stage or a timeline. For the one who is doing well on the outside and exhausted somewhere much deeper.
            </p>
            <p>
              For the person who knows the answers they are supposed to give, and suspects there are truer ones they have never said aloud. For anyone who has survived something and is still figuring out what that survival is asking of them.
            </p>
            <p>
              For the seeker who is tired of seeking and ready, finally, to simply listen.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================
          ORDER
          ============================================ */}
      <section className="bg-night py-section-sm md:py-section">
        <div className="section-narrow text-center">
          <div className="divider-warm mx-auto mb-10" />
          <h2 className="font-serif text-heading text-bone mb-6">
            Begin
          </h2>
          <p className="font-body text-body-lg text-bone/70 mb-10">
            The year is waiting for you.
          </p>
          <div className="flex flex-col items-center gap-4">
            <a
              href="https://a.co/d/04ofbHp4"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Kindle Edition, on Amazon
            </a>
            <a
              href="https://www.amazon.ca/dp/1777747821"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary border-bone/30 hover:border-bone hover:bg-bone hover:text-night"
            >
              Paperback, on Amazon
            </a>
            <a
              href="https://www.indigo.ca/products/the-book-of-questions-the-socratic-year-of-the-soul-1?variant=46804502675666"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary border-bone/30 hover:border-bone hover:bg-bone hover:text-night"
            >
              Paperback, at Chapters Indigo
            </a>
            <a
              href="https://books2read.com/u/mBWDNA"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary border-bone/30 hover:border-bone hover:bg-bone hover:text-night"
            >
              Ebook at Apple, Kobo, B&amp;N &amp; More
            </a>
            <p className="font-serif italic text-caption text-bone/70 mt-4 max-w-md">
              Not on your local bookstore&rsquo;s shelf? Ask them to order it. They can source it through IngramSpark.
            </p>
            <a
              href="/in-the-dark"
              className="font-display text-xs tracking-[0.2em] uppercase text-glow/85 hover:text-glow transition-colors mt-6 inline-block"
            >
              In the Dark, the chapter this book keeps company &rarr;
            </a>
          </div>
        </div>
      </section>
      {/* ============================================
          READER REFLECTIONS
          Excerpts from reader reviews on Amazon.ca, quoted word for word.
          An ellipsis marks where a review was shortened.
          ============================================ */}
      <section className="bg-parchment py-section-sm md:py-section">
        <div className="section-container">
          <h2 className="font-serif text-heading text-night mb-12 text-center">
            Readers&rsquo; Reflections
          </h2>

          <div className="space-y-8 max-w-3xl mx-auto">
            <blockquote className="bg-white/40 p-8 rounded-sm">
              <p className="font-serif italic text-body-lg text-night leading-relaxed mb-4">
                &ldquo;I have not experienced this kind of opening before with a book, ever. And I&rsquo;m only arriving at the first question. This book invites you to feel the words with the body rather than interact with it through the thinking mind, and it&rsquo;s written in such a way to allow that to happen.&rdquo;
              </p>
              <footer className="font-display text-caption text-night/75 tracking-wide">
                J.S.
              </footer>
            </blockquote>

            <blockquote className="bg-white/40 p-8 rounded-sm">
              <p className="font-serif italic text-body-lg text-night leading-relaxed mb-4">
                &ldquo;&hellip; this book is a valuable tool to keep track of your progress. Helps give you accountability to continue driving yourself to get on the track you want.&rdquo;
              </p>
              <footer className="font-display text-caption text-night/75 tracking-wide">
                Amazon reader
              </footer>
            </blockquote>
          </div>

          <p className="text-center mt-12">
            <a
              href="https://a.co/d/04ofbHp4"
              target="_blank"
              rel="noopener noreferrer"
              className="font-display text-xs tracking-[0.2em] uppercase text-ember hover:text-heartfire transition-colors"
            >
              Read every review on Amazon &rarr;
            </a>
          </p>
        </div>
      </section>

      <MoreBooks current="/book-of-questions" />
      <NewsletterSignup />
    </>
  )
}
