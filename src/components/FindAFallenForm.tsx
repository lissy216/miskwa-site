'use client'

import { useEffect, useState } from 'react'

// The Find a Fallen form. Name, email and message only. It posts to
// /api/contact, which sends the message on to miskwa@miskwakimiwan.com.
// /find-a-fallen?subject=circles arrives from Circles and Ceremony and sends
// the message with the subject "The Circles". ?subject=speaking arrives from The
// One Who Fell First and sends it as "An Invitation to Speak". ?subject=wholesale
// arrives from Wholesale with the order details ready to fill in, and
// ?subject=permissions, privacy, copyright, refunds and security arrive from the
// footer and the policy pages.
// The address itself is never shown on the site.

const WHOLESALE_TEMPLATE = `I would like to inquire about wholesale ordering. Please quote me for the following.

Business or organisation:
Phone (optional):

Books and quantities:
    The Re-Membering:
    The Signal:
    Red Rain:
    The Book of Questions:

Shipping address:

Timing (when needed):

Notes:`

const field =
  'w-full bg-charcoal border border-bone/50 text-bone font-body text-body px-4 py-3 rounded-sm focus:outline-none focus:border-glow/70'
const label = 'block font-display text-xs tracking-[0.2em] uppercase text-bone/70 mb-2'

export default function FindAFallenForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [subject, setSubject] = useState('')
  const [website, setWebsite] = useState('') // honeypot
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')

  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get('subject')
    if (asked === 'circles') setSubject('The Circles')
    if (asked === 'speaking') setSubject('An Invitation to Speak')
    if (asked === 'permissions') setSubject('Permissions')
    if (asked === 'privacy') setSubject('Privacy')
    if (asked === 'copyright') setSubject('Copyright')
    if (asked === 'refunds') setSubject('Orders and Refunds')
    if (asked === 'security') setSubject('Website Security')
    if (asked === 'wholesale') {
      setSubject('Wholesale Inquiry')
      setMessage(WHOLESALE_TEMPLATE)
    }
  }, [])

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    setError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message, subject: subject || 'Find a Fallen', website }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        setError(data.error ?? 'Your message could not be sent.')
        setStatus('error')
        return
      }
      setStatus('sent')
    } catch {
      setError('Your message could not be sent. Please check your connection.')
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="border border-glow/30 rounded-sm p-8 bg-charcoal/60">
        <p className="font-serif text-subheading text-bone mb-2">Your message has arrived.</p>
        <p className="font-body text-body text-bone/75">Someone who knows the dark will read it, and will write back.</p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      {subject && (
        <p className="font-display text-xs tracking-[0.2em] uppercase text-glow/85">About: {subject}</p>
      )}
      <div>
        <label htmlFor="ff-name" className={label}>Your name</label>
        <input id="ff-name" required value={name} onChange={(e) => setName(e.target.value)} className={field} autoComplete="name" />
      </div>
      <div>
        <label htmlFor="ff-email" className={label}>Your email</label>
        <input id="ff-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={field} autoComplete="email" />
      </div>
      <div>
        <label htmlFor="ff-message" className={label}>What you want to say</label>
        <textarea id="ff-message" required rows={6} value={message} onChange={(e) => setMessage(e.target.value)} className={field} />
      </div>
      {/* Hidden from people; bots fill it in. */}
      <div className="hidden" aria-hidden>
        <label htmlFor="ff-website">Website</label>
        <input id="ff-website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>
      {status === 'error' && <p className="font-body text-caption text-[#f59a6b]" role="alert">{error}</p>}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="font-display text-sm tracking-[0.25em] uppercase border border-glow text-glow px-8 py-3 hover:bg-glow/10 transition-colors disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending' : 'Send'}
      </button>
    </form>
  )
}
