import { Fragment } from 'react'
import Link from 'next/link'
import type { StoryPage } from '@/content/storybook'
import FindAFallenForm from '@/components/FindAFallenForm'
import RedRain from '@/components/RedRain'

// Renders one storybook page. Each "### " part is its own screen: a numeral,
// an optional title, and short paragraphs with room to breathe. The format of
// the text is described at the top of content/storybook.ts.

type Block =
  | { kind: 'p'; text: string }
  | { kind: 'door'; label: string; href: string }
  | { kind: 'note'; text: string }
  | { kind: 'form' }

type Part = { numeral: string; title?: string; blocks: Block[] }

function parse(body: string): Part[] {
  const parts: Part[] = []
  let current: Part | null = null
  for (const raw of body.trim().split(/\n\s*\n/)) {
    const chunk = raw.trim()
    if (!chunk) continue
    if (chunk.startsWith('### ')) {
      const head = chunk.slice(4).trim()
      const m = head.match(/^([IVXLC]+)\.\s*(.*)$/)
      current = { numeral: m ? m[1] : '', title: m && m[2] ? m[2] : m ? undefined : head, blocks: [] }
      parts.push(current)
      continue
    }
    if (!current) {
      current = { numeral: '', blocks: [] }
      parts.push(current)
    }
    const door = chunk.match(/^->\s*\[(.+?)\]\((.+?)\)$/)
    if (door) current.blocks.push({ kind: 'door', label: door[1], href: door[2] })
    else if (chunk.startsWith('!! ')) current.blocks.push({ kind: 'note', text: chunk.slice(3) })
    else if (chunk === '[[form]]') current.blocks.push({ kind: 'form' })
    else current.blocks.push({ kind: 'p', text: chunk })
  }
  return parts
}

// *italic*, **bold**, and [words](tel:...) or [words](sms:...) to call or text.
function inline(text: string) {
  const out: React.ReactNode[] = []
  const re = /(\*\*(.+?)\*\*|\*(.+?)\*|\[([^\]]+)\]\(((?:tel|sms):\d+)\))/g
  let last = 0
  let m: RegExpExecArray | null
  let i = 0
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    if (m[2]) out.push(<strong key={i++} className="font-semibold text-bone">{m[2]}</strong>)
    else if (m[5])
      out.push(
        <a
          key={i++}
          href={m[5]}
          className="inline-block py-0.5 whitespace-nowrap font-semibold text-glow underline underline-offset-4 hover:text-bone"
        >
          {m[4]}
        </a>,
      )
    else out.push(<em key={i++}>{m[3]}</em>)
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

// The first plain paragraph of a part opens with a raised initial on the
// illuminated pages.
function firstProse(part: Part): number {
  return part.blocks.findIndex((b) => b.kind === 'p')
}

function Door({ label, href }: { label: string; href: string }) {
  const cls =
    'story-door inline-flex items-center gap-3 font-display text-sm tracking-[0.25em] uppercase border-b pb-1 transition-colors'
  const content = (
    <>
      {label}
      <span aria-hidden>&rarr;</span>
    </>
  )
  // The PDF and anything off-site are plain links; story pages use Link.
  if (href.endsWith('.pdf')) {
    return (
      <a href={href} download className={cls}>
        {content}
      </a>
    )
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  )
}

// Each page wears the light of where it sits in the story (styles in
// globals.css, under STORY THEMES). The chapters move from night to dawn: the
// fall is crimson, the dark is cold, what we find there is ember, and becoming
// human opens on gold. The lineage and contact pages carry a steady ember glow.
// The reading pages are illuminated, with parchment leaves between dark ones.
const THEMES: Record<string, string> = {
  '/': 'fall',
  '/the-fall': 'fall',
  '/still-falling': 'falling',
  '/in-the-dark': 'dark',
  '/what-we-find-there': 'ember',
  '/becoming-human': 'dawn',
  '/the-lineage': 'hearth',
  '/the-name': 'hearth',
  '/the-one-who-fell-first': 'hearth',
  '/circles-and-ceremony': 'hearth',
  '/find-a-fallen': 'hearth',
  '/the-books': 'illuminated',
  '/the-first-reading': 'illuminated',
}

// The home page passes its own `opening`, which already speaks the first
// `skip` parts, and `beforeLast`, which is set just ahead of the final part.
// With an opening the parts carry no numerals, since the first ones are not
// shown as parts, and the page takes the opening's look (.story-home).
type Props = { page: StoryPage; opening?: React.ReactNode; skip?: number; beforeLast?: React.ReactNode }

export default function Story({ page, opening, skip = 0, beforeLast }: Props) {
  const parts = parse(page.body).slice(skip)
  const theme = THEMES[page.slug] ?? 'hearth'
  return (
    <article data-story={theme} className={`story relative isolate bg-night text-bone${opening ? ' story-home' : ''}`}>
      {opening ?? (
      <>
      <RedRain />
      <header className="story-head story-screen relative z-10 flex flex-col items-center justify-center text-center px-6 pt-14 pb-10 md:pt-20 md:pb-14 border-b border-ash/30">
        {page.kicker && (
          <p className="story-kicker font-display text-xs tracking-[0.4em] uppercase mb-6">{page.kicker}</p>
        )}
        <h1 className="story-h1 font-display text-display-sm md:text-display uppercase">{page.title}</h1>
        <div className="story-rule mt-8" aria-hidden />
      </header>
      </>
      )}

      {parts.map((part, idx) => (
        <Fragment key={idx}>
        {idx === parts.length - 1 && beforeLast}
        <section
          className={`story-part story-screen relative z-10 flex items-center ${idx === 0 ? 'pt-10 md:pt-14' : 'pt-16 md:pt-24'} pb-16 md:pb-24 ${
            idx % 2 === 1 ? 'story-alt' : ''
          }`}
        >
          <div className="section-narrow w-full">
            {((part.numeral && !opening) || part.title) && (
              <div className="mb-8 text-center">
                {part.numeral && !opening && (
                  <p className="story-numeral font-display tracking-[0.06em]">{part.numeral}</p>
                )}
                {part.title && (
                  <h2 className="story-title font-serif italic normal-case tracking-normal mt-3">{part.title}</h2>
                )}
              </div>
            )}
            <div className="space-y-7">
              {part.blocks.map((b, j) => {
                if (b.kind === 'door')
                  return (
                    <p key={j} className="pt-2">
                      <Door label={b.label} href={b.href} />
                    </p>
                  )
                if (b.kind === 'note')
                  return (
                    <p key={j} className="story-note font-body text-body pl-5">
                      {inline(b.text)}
                    </p>
                  )
                if (b.kind === 'form') return <FindAFallenForm key={j} />
                return (
                  <p key={j} className={`story-p font-body text-body-lg${j === firstProse(part) ? ' story-lead' : ''}`}>
                    {inline(b.text)}
                  </p>
                )
              })}
            </div>
          </div>
        </section>
        </Fragment>
      ))}
    </article>
  )
}
