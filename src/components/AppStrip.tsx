'use client'

import { usePathname } from 'next/navigation'

// A quiet line above the header on every page except Find a Fallen, pointing
// to The Book of Questions app. One App Store listing carries both the iPhone
// and the Apple Watch app.
//
// When the Android app is approved, put its Google Play address in
// GOOGLE_PLAY_URL and a "Google Play" link appears beside the App Store one.

export const APP_STORE_URL = 'https://apps.apple.com/app/the-book-of-questions/id6799315120'
export const GOOGLE_PLAY_URL = ''

const HIDDEN_ON = ['/find-a-fallen']

export default function AppStrip() {
  const pathname = usePathname() ?? '/'
  if (HIDDEN_ON.includes(pathname)) return null

  const link =
    'inline-block py-2 font-display text-xs tracking-[0.15em] sm:tracking-[0.22em] uppercase text-glow hover:text-bone underline underline-offset-4 decoration-glow/40 hover:decoration-bone/60'

  return (
    <div className="app-strip border-b border-ash/40 bg-ash/60">
      <div className="section-container flex items-center justify-center gap-x-4 sm:gap-x-6 h-9 text-center">
        <p className="font-body text-caption text-bone/85 leading-none">
          <span className="sm:hidden">The Book of Questions app</span>
          <span className="hidden sm:inline">
            The Book of Questions app for iPhone and Apple Watch
            <span className="hidden md:inline"> &middot; Season One is free</span>
          </span>
        </p>
        <a
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Download The Book of Questions on the App Store (opens in a new tab)"
          className={link}
        >
          App Store
        </a>
        {GOOGLE_PLAY_URL && (
          <a
            href={GOOGLE_PLAY_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Get The Book of Questions on Google Play (opens in a new tab)"
            className={link}
          >
            Google Play
          </a>
        )}
      </div>
    </div>
  )
}
