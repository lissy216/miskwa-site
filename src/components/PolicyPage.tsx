import Link from 'next/link'

// The frame shared by the short policies: cookies, copyright, acceptable use,
// disclaimer and refunds. The privacy policy has its own page and archive.
// When a policy changes, change the date on its own page.

export const POLICIES = [
  { path: '/privacy', label: 'Privacy Policy' },
  { path: '/dmca', label: 'DMCA Policy' },
  { path: '/acceptable-use', label: 'Acceptable Use Policy' },
  { path: '/disclaimer', label: 'Disclaimer' },
  { path: '/refunds', label: 'Refund Policy' },
  { path: '/cookies', label: 'Cookies Policy' },
] as const

const linkClass = 'text-ember underline'

export function A({ href, children }: { href: string; children: React.ReactNode }) {
  if (/^(tel|sms):/.test(href)) return <a href={href} className={linkClass}>{children}</a>
  if (href.startsWith('http')) {
    return (
      <a href={href} className={linkClass} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    )
  }
  return <Link href={href} className={linkClass}>{children}</Link>
}

export function UL({ children }: { children: React.ReactNode }) {
  return <ul className="list-disc pl-6 mb-4">{children}</ul>
}

export default function PolicyPage({
  label,
  title,
  date,
  children,
}: {
  label: string
  title: string
  date: string
  children: React.ReactNode
}) {
  return (
    <section className="bg-parchment py-section-sm md:py-section">
      <div className="section-narrow">
        <p className="font-display text-xs tracking-[0.25em] uppercase text-ember mb-6">{label}</p>
        <h1 className="font-serif text-display-sm md:text-display text-night mb-4">{title}</h1>
        <p className="font-body text-body text-night/70 mb-2">Effective date: {date}</p>
        <p className="font-body text-body text-night/70">
          Covers: this website, miskwakimiwan.com. Published by The 8th Fire, Inc., an Ontario, Canada
          corporation. Written by Miskwa Kimiwan.
        </p>
        <div className="divider-cool my-8" />
        {children}
      </div>
    </section>
  )
}
