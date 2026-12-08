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

// *italic* and **bold**, nothing else.
function inline(text: string) {
  const out: React.ReactNode[] = []
  const re = /(\*\*(.+?)\*\*|\*(.+?)\*)/g
  let last = 0
  let m: RegExpExecArray | null
  let i = 0
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    if (m[2]) out.push(<strong key={i++} className="font-semibold text-bone">{m[2]}</strong>)
    else out.push(<em key={i++}>{m[3]}</em>)
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

function Door({ label, href }: { label: string; href: string }) {
  const cls =
    'inline-flex items-center gap-3 font-display text-sm tracking-[0.25em] uppercase text-glow border-b border-glow/40 pb-1 hover:text-sun hover:border-sun transition-colors'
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

export default function Story({ page }: { page: StoryPage }) {
  const parts = parse(page.body)
  return (
    <article className="relative isolate bg-night text-bone">
      <RedRain />
      <header className="story-screen relative z-10 flex flex-col items-center justify-center text-center px-6 pt-14 pb-10 md:pt-20 md:pb-14 border-b border-ash/30">
        {page.kicker && (
          <p className="font-display text-xs tracking-[0.35em] uppercase text-glow/85 mb-6">{page.kicker}</p>
        )}
        <h1 className="font-display text-display-sm md:text-display uppercase text-bone">{page.title}</h1>
        <div className="mt-8 h-px w-24 bg-gradient-to-r from-transparent via-heartfire/70 to-transparent" aria-hidden />
      </header>

      {parts.map((part, idx) => (
        <section
          key={idx}
          className={`story-screen relative z-10 flex items-center ${idx === 0 ? 'pt-10 md:pt-14' : 'pt-16 md:pt-24'} pb-16 md:pb-24 ${
            idx % 2 === 1 ? 'bg-charcoal/45' : 'bg-transparent'
          }`}
        >
          <div className="section-narrow w-full">
            {(part.numeral || part.title) && (
              <div className="mb-8 text-center">
                {part.numeral && (
                  <p className="font-display text-xl tracking-[0.3em] text-glow/80">{part.numeral}</p>
                )}
                {part.title && (
                  <h2 className="font-serif italic normal-case tracking-normal text-subheading text-bone/85 mt-3">{part.title}</h2>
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
                    <p key={j} className="font-body italic text-caption text-bone/70 border-l border-heartfire/50 pl-5">
                      {inline(b.text)}
                    </p>
                  )
                if (b.kind === 'form') return <FindAFallenForm key={j} />
                return (
                  <p key={j} className="font-body text-body-lg text-bone/90">
                    {inline(b.text)}
                  </p>
                )
              })}
            </div>
          </div>
        </section>
      ))}
    </article>
  )
}
