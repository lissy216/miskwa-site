'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { CHAPTERS, DOORS } from '@/content/storybook'
import AppStrip from '@/components/AppStrip'

// The storybook's header: the name on the left, and on the right Find a Fallen,
// the Bookstore, and a Contents button. On phones the two links sit in their own
// row under the name, so Find a Fallen is always in sight. Contents opens the whole book: the five chapters in
// reading order, the doors that open from the story, and the practical pages.

const PRACTICAL = [
  { path: '/bookstore', label: 'Where to Buy the Books' },
  { path: '/wholesale', label: 'Wholesale for Retailers' },
  { path: '/privacy', label: 'Privacy' },
]

export default function Navigation() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname() ?? '/'
  const panel = useRef<HTMLDivElement>(null)
  const opener = useRef<HTMLButtonElement>(null)

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const button = opener.current
    const stops = () => Array.from(panel.current?.querySelectorAll<HTMLElement>('a[href], button') ?? [])
    stops()[0]?.focus()
    // Tab stays inside the open contents; Escape closes it.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return setOpen(false)
      if (e.key !== 'Tab') return
      const all = stops()
      const first = all[0]
      const last = all[all.length - 1]
      const here = document.activeElement
      const outside = !panel.current?.contains(here)
      if (e.shiftKey && (here === first || outside)) {
        e.preventDefault()
        last?.focus()
      } else if (!e.shiftKey && (here === last || outside)) {
        e.preventDefault()
        first?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      button?.focus({ preventScroll: true })
    }
  }, [open])

  const item = (path: string, label: string, kicker?: string) => (
    <li key={path}>
      <Link
        href={path}
        aria-current={pathname === path ? 'page' : undefined}
        className={`group block py-2 ${pathname === path ? 'text-glow' : 'text-bone/80 hover:text-bone'}`}
      >
        {kicker && (
          <span className="block font-display text-xs tracking-[0.3em] uppercase text-[#f59a6b]">{kicker}</span>
        )}
        <span className="font-serif text-xl">{label}</span>
      </Link>
    </li>
  )

  return (
    <>
    <nav className="fixed top-0 left-0 right-0 z-50 bg-night/70 backdrop-blur-md border-b border-ash/30">
      <AppStrip />
      <div className="section-container flex items-center justify-between h-12 md:h-20">
        <Link href="/" className="font-display text-xs min-[360px]:text-sm sm:text-base lg:text-lg tracking-[0.12em] min-[360px]:tracking-[0.18em] lg:tracking-[0.25em] uppercase text-bone whitespace-nowrap">
          Miskwa Kimiwan
        </Link>
        <div className="flex items-center gap-4 sm:gap-6 lg:gap-10">
          <Link
            href="/find-a-fallen"
            className="hidden md:inline-block whitespace-nowrap py-2 font-display text-xs lg:text-sm tracking-[0.15em] lg:tracking-[0.25em] uppercase text-bone/70 hover:text-bone"
          >
            Find a Fallen
          </Link>
          <Link
            href="/bookstore"
            aria-current={pathname === '/bookstore' ? 'page' : undefined}
            className={`hidden md:inline-block whitespace-nowrap py-2 font-display text-xs lg:text-sm tracking-[0.15em] lg:tracking-[0.25em] uppercase ${pathname === '/bookstore' ? 'text-glow' : 'text-bone/70 hover:text-bone'}`}
          >
            Bookstore
          </Link>
          <button
            ref={opener}
            type="button"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={open}
            className="font-display text-xs lg:text-sm tracking-[0.15em] lg:tracking-[0.25em] uppercase text-glow border border-glow/50 px-2.5 sm:px-3 py-1.5 hover:bg-glow/10"
          >
            Contents
          </button>
        </div>
      </div>
      <div className="section-container md:hidden flex items-stretch justify-between h-10 border-t border-ash/30">
        {[
          { path: '/find-a-fallen', label: 'Find a Fallen' },
          { path: '/bookstore', label: 'Bookstore' },
        ].map((l) => (
          <Link
            key={l.path}
            href={l.path}
            aria-current={pathname === l.path ? 'page' : undefined}
            className={`flex items-center font-display text-xs tracking-[0.15em] sm:tracking-[0.25em] uppercase ${pathname === l.path ? 'text-glow' : 'text-bone/85 hover:text-bone'}`}
          >
            {l.label}
          </Link>
        ))}
      </div>
    </nav>

      {/* Outside the nav: its backdrop blur would trap a fixed overlay inside it. */}
      {open && (
        <div ref={panel} role="dialog" aria-modal="true" aria-label="Contents" className="fixed inset-0 z-[60] bg-night overflow-y-auto">
          <div className="section-container flex items-center justify-between h-16 md:h-20">
            <span className="font-display text-base md:text-lg tracking-[0.25em] uppercase text-bone">Contents</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="font-display text-xs md:text-sm tracking-[0.25em] uppercase text-glow border border-glow/50 px-3 py-1.5 hover:bg-glow/10"
            >
              Close
            </button>
          </div>
          <div className="section-container grid gap-12 md:grid-cols-3 py-12">
            <div>
              <p className="font-display text-xs tracking-[0.3em] uppercase text-glow/85 mb-4">The Story</p>
              <ul>{CHAPTERS.map((c) => item(c.path, c.label, c.kicker))}</ul>
            </div>
            <div>
              <p className="font-display text-xs tracking-[0.3em] uppercase text-glow/85 mb-4">Doors from the Story</p>
              <ul>{DOORS.map((d) => item(d.path, d.label))}</ul>
            </div>
            <div>
              <p className="font-display text-xs tracking-[0.3em] uppercase text-glow/85 mb-4">The Practical Pages</p>
              <ul>{PRACTICAL.map((d) => item(d.path, d.label))}</ul>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
