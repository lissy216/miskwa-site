'use client'

import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport } from 'ai'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

import type { Locale } from '@/lib/i18n'

// Everything the window shows, in each language. The model never sees the
// greeting, so the instructions file stays on the server and out of the browser.
const COPY = {
  en: {
    greeting:
      "Hello. I'm Ella Rae, an AI chatbot and the reading guide for this site. I can help you find the book that fits what you're carrying, tell you where to get it, or offer a question to sit with. I'm not a person, and I'm not Miskwa Kimiwan.",
    starters: [
      'Which book should I start with?',
      'Offer me a question to sit with',
      'When does Forgiveness as Freedom come out?',
    ],
    role: 'AI reading guide',
    disclose: 'An AI chatbot, not a person. It can make mistakes.',
    newChat: 'New',
    close: 'Close Ella Rae',
    writing: 'Ella Rae is writing',
    error: 'Something went wrong reaching Ella Rae. Please try again in a moment.',
    inputLabel: 'Message Ella Rae',
    placeholder: 'Ask about the books',
    send: 'Send',
    footnote: 'Not for crisis support. In Canada or the US, call or text 988. Chats are not saved here.',
    privacy: 'Privacy',
    privacyHref: '/privacy#ella-rae',
    alertLabel: 'Your email, for one note when Forgiveness as Freedom is released',
    alertConsent: 'Yes, Miskwa Kimiwan may email me once about this release. My address is not added to any list. See the',
    alertPolicy: 'privacy policy',
    alertSend: 'Tell me',
    alertSending: 'Sending',
    alertDone: 'Thank you. One email will come to you when Forgiveness as Freedom is released on December 21.',
    alertFail: 'That did not go through.',
  },
  es: {
    greeting:
      'Hola. Soy Ella Rae, un chatbot de IA y la guía de lectura de este sitio. Puedo ayudarte a encontrar el libro que corresponde a lo que cargas, decirte dónde conseguirlo u ofrecerte una pregunta para acompañarte. No soy una persona, y no soy Miskwa Kimiwan. Los libros están en inglés.',
    starters: [
      '¿Con qué libro debería empezar?',
      'Ofréceme una pregunta para acompañarme',
      '¿Cuándo sale Forgiveness as Freedom?',
    ],
    role: 'Guía de lectura con IA',
    disclose: 'Un chatbot de IA, no una persona. Puede equivocarse.',
    newChat: 'Nuevo',
    close: 'Cerrar Ella Rae',
    writing: 'Ella Rae está escribiendo',
    error: 'Algo salió mal al conectar con Ella Rae. Inténtalo de nuevo en un momento.',
    inputLabel: 'Escribe a Ella Rae',
    placeholder: 'Pregunta sobre los libros',
    send: 'Enviar',
    footnote: 'No es un servicio de crisis. En Canadá o EE. UU., llama o escribe al 988. Las conversaciones no se guardan aquí.',
    privacy: 'Privacidad',
    privacyHref: '/es/privacy#ella-rae',
    alertLabel: 'Tu correo, para un solo aviso cuando salga Forgiveness as Freedom',
    alertConsent: 'Sí, Miskwa Kimiwan puede escribirme una vez sobre este lanzamiento. Mi dirección no se agrega a ninguna lista. Consulta la',
    alertPolicy: 'política de privacidad',
    alertSend: 'Avísame',
    alertSending: 'Enviando',
    alertDone: 'Gracias. Recibirás un correo cuando salga Forgiveness as Freedom, el 21 de diciembre.',
    alertFail: 'No se pudo enviar.',
  },
  fr: {
    greeting:
      'Bonjour. Je suis Ella Rae, un agent conversationnel d’IA et le guide de lecture de ce site. Je peux vous aider à trouver le livre qui répond à ce que vous portez, vous dire où vous le procurer ou vous offrir une question à méditer. Je ne suis pas une personne, et je ne suis pas Miskwa Kimiwan. Les livres sont en anglais.',
    starters: [
      'Par quel livre commencer ?',
      'Offrez-moi une question à méditer',
      'Quand paraît Forgiveness as Freedom ?',
    ],
    role: 'Guide de lecture IA',
    disclose: 'Un agent conversationnel d’IA, pas une personne. Il peut se tromper.',
    newChat: 'Nouveau',
    close: 'Fermer Ella Rae',
    writing: 'Ella Rae écrit',
    error: 'Impossible de joindre Ella Rae pour le moment. Veuillez réessayer dans un instant.',
    inputLabel: 'Écrire à Ella Rae',
    placeholder: 'Une question sur les livres',
    send: 'Envoyer',
    footnote: 'Pas un service d’aide en situation de crise. Au Canada ou aux États-Unis, appelez ou textez le 988. Les conversations ne sont pas conservées ici.',
    privacy: 'Confidentialité',
    privacyHref: '/fr/privacy#ella-rae',
    alertLabel: 'Votre courriel, pour un seul message à la parution de Forgiveness as Freedom',
    alertConsent: 'Oui, Miskwa Kimiwan peut m’écrire une fois au sujet de cette parution. Mon adresse n’est ajoutée à aucune liste. Voir la',
    alertPolicy: 'politique de confidentialité',
    alertSend: 'Prévenez-moi',
    alertSending: 'Envoi',
    alertDone: 'Merci. Vous recevrez un seul courriel à la parution de Forgiveness as Freedom, le 21 décembre.',
    alertFail: 'L’envoi n’a pas abouti.',
  },
  de: {
    greeting:
      'Guten Tag. Ich bin Ella Rae, ein KI-Chatbot und die Leseführung dieser Website. Ich kann Ihnen helfen, das Buch zu finden, das zu dem passt, was Sie tragen, Ihnen sagen, wo es erhältlich ist, oder Ihnen eine Frage zum Nachdenken mitgeben. Ich bin kein Mensch, und ich bin nicht Miskwa Kimiwan. Die Bücher sind auf Englisch.',
    starters: [
      'Mit welchem Buch soll ich anfangen?',
      'Geben Sie mir eine Frage zum Nachdenken',
      'Wann erscheint Forgiveness as Freedom?',
    ],
    role: 'KI-Leseführung',
    disclose: 'Ein KI-Chatbot, kein Mensch. Fehler sind möglich.',
    newChat: 'Neu',
    close: 'Ella Rae schließen',
    writing: 'Ella Rae schreibt',
    error: 'Ella Rae ist gerade nicht erreichbar. Bitte versuchen Sie es gleich noch einmal.',
    inputLabel: 'Nachricht an Ella Rae',
    placeholder: 'Fragen zu den Büchern',
    send: 'Senden',
    footnote: 'Keine Krisenhilfe. In Deutschland: TelefonSeelsorge 0800 111 0 111. In Kanada oder den USA: 988. Unterhaltungen werden hier nicht gespeichert.',
    privacy: 'Datenschutz',
    privacyHref: '/de/privacy#ella-rae',
    alertLabel: 'Ihre E-Mail-Adresse, für eine einzige Nachricht, wenn Forgiveness as Freedom erscheint',
    alertConsent: 'Ja, Miskwa Kimiwan darf mir einmal zu dieser Veröffentlichung schreiben. Meine Adresse kommt auf keine Liste. Siehe',
    alertPolicy: 'Datenschutzerklärung',
    alertSend: 'Benachrichtigen',
    alertSending: 'Wird gesendet',
    alertDone: 'Danke. Sie erhalten eine einzige E-Mail, wenn Forgiveness as Freedom am 21. Dezember erscheint.',
    alertFail: 'Das hat nicht geklappt.',
  },
}

// Turns bare site paths (/red-rain) and full URLs into links.
const LINK = /(https?:\/\/[^\s)]+[^\s).,;:!?'"]|(?<![\w/])\/[a-z][a-z0-9-]*(?:\/[a-z0-9-]+)*)/g

function linkify(text: string): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  for (const m of text.matchAll(LINK)) {
    const i = m.index ?? 0
    if (i > last) out.push(text.slice(last, i))
    const href = m[0]
    const external = href.startsWith('http')
    out.push(
      <a
        key={i}
        href={href}
        className="underline decoration-glow/50 underline-offset-2 text-glow hover:text-sun break-words"
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {external ? href.replace(/^https?:\/\/(www\.)?/, '') : href}
      </a>
    )
    last = i + href.length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

function ReleaseAlertForm({ t }: { t: (typeof COPY)[Locale] }) {
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [website, setWebsite] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [error, setError] = useState('')

  async function submit(e: FormEvent) {
    e.preventDefault()
    setState('sending')
    setError('')
    try {
      const res = await fetch('/api/ella/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, consent, website }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(t.alertFail)
      setState('done')
    } catch (err) {
      setError(err instanceof Error ? err.message : t.alertFail)
      setState('error')
    }
  }

  if (state === 'done') {
    return (
      <p className="mt-3 border border-glow/30 px-4 py-3 text-caption text-bone/80">
        {t.alertDone}
      </p>
    )
  }

  return (
    <form onSubmit={submit} className="mt-3 border border-glow/30 px-4 py-4 space-y-3">
      <label className="block text-caption text-bone/80" htmlFor="ella-email">
        {t.alertLabel}
      </label>
      <input
        id="ella-email"
        type="email"
        required
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full bg-night border border-bone/50 px-3 py-2 text-bone font-body text-base focus:outline-none focus:border-glow"
      />
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        className="hidden"
      />
      <label className="flex gap-3 items-start text-caption text-bone/70">
        <input
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1.5 accent-glow"
        />
        <span>
          {t.alertConsent}{' '}<a href={t.privacyHref.split('#')[0]} className="underline text-glow">{t.alertPolicy}</a>.
        </span>
      </label>
      {error && <p className="text-caption text-[#f59a6b]">{error}</p>}
      <button
        type="submit"
        disabled={state === 'sending'}
        className="font-display text-xs tracking-[0.2em] uppercase border border-glow text-glow px-5 py-2 hover:bg-glow/10 disabled:opacity-50"
      >
        {state === 'sending' ? t.alertSending : t.alertSend}
      </button>
    </form>
  )
}

export default function EllaRae({ locale = 'en' }: { locale?: Locale }) {
  const t = COPY[locale]
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const { messages, sendMessage, status, error, setMessages } = useChat({
    transport: new DefaultChatTransport({ api: '/api/ella', body: { locale } }),
  })
  const scroller = useRef<HTMLDivElement>(null)
  const field = useRef<HTMLTextAreaElement>(null)
  const launcher = useRef<HTMLButtonElement>(null)
  const busy = status === 'submitted' || status === 'streaming'

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight })
  }, [messages, status])

  useEffect(() => {
    if (!open) return
    field.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        launcher.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  function send(text: string) {
    const msg = text.trim()
    if (!msg || busy) return
    sendMessage({ text: msg })
    setInput('')
  }

  return (
    <>
      {!open && (
        <button
          ref={launcher}
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-label={`Ella Rae, ${t.role}`}
          className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 flex items-center justify-center gap-3 bg-charcoal/95 border border-glow/60 w-12 h-12 lg:w-auto lg:h-auto lg:px-4 lg:py-3 text-left shadow-lg shadow-black/50 hover:border-glow transition-colors"
        >
          <span aria-hidden className="text-glow text-lg leading-none">&#10022;</span>
          {/* Phones and tablets show the star alone, so the button does not cover the story. */}
          <span className="hidden lg:flex flex-col">
            <span className="font-display text-sm tracking-[0.18em] uppercase text-bone">Ella Rae</span>
            <span className="font-body text-xs text-bone/60">{t.role}</span>
          </span>
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="ella-title"
          className="fixed z-50 inset-x-2 bottom-2 top-20 sm:inset-auto sm:bottom-6 sm:right-6 sm:w-[24rem] sm:h-[min(36rem,calc(100vh-7rem))] flex flex-col bg-charcoal border border-glow/40 shadow-2xl shadow-black/70 text-bone"
        >
          <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-ash">
            <div>
              <p id="ella-title" className="font-display text-base tracking-[0.18em] uppercase text-bone">
                Ella Rae
              </p>
              <p className="font-body text-xs text-bone/60">
                {t.disclose}
              </p>
            </div>
            <div className="flex items-center gap-1">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => setMessages([])}
                  className="font-display text-xs tracking-[0.2em] uppercase text-bone/70 hover:text-glow px-2 py-2"
                >
                  {t.newChat}
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  setTimeout(() => launcher.current?.focus(), 0)
                }}
                aria-label={t.close}
                className="text-bone/60 hover:text-glow text-2xl leading-none px-2"
              >
                &times;
              </button>
            </div>
          </div>

          <div ref={scroller} className="flex-1 overflow-y-auto px-5 py-4 space-y-4 font-body text-base leading-relaxed" aria-live="polite">
            <p className="text-bone/85">{t.greeting}</p>

            {messages.length === 0 && (
              <div className="flex flex-col gap-2 pt-1">
                {t.starters.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="text-left border border-ash hover:border-glow/60 px-3 py-2 text-caption text-bone/75 hover:text-bone transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {messages.map((m) => (
              <div key={m.id} className={m.role === 'user' ? 'flex justify-end' : ''}>
                <div
                  className={
                    m.role === 'user'
                      ? 'max-w-[85%] bg-ash/70 px-4 py-2 text-bone whitespace-pre-wrap break-words'
                      : 'text-bone/90 whitespace-pre-wrap break-words'
                  }
                >
                  {m.role === 'assistant' && <span className="sr-only">Ella Rae: </span>}
                  {m.parts.map((p, i) => {
                    if (p.type === 'text') {
                      return <span key={i}>{m.role === 'assistant' ? linkify(p.text) : p.text}</span>
                    }
                    if (p.type === 'tool-offerReleaseAlert' && 'state' in p && p.state === 'output-available') {
                      return <ReleaseAlertForm key={i} t={t} />
                    }
                    return null
                  })}
                </div>
              </div>
            ))}

            {status === 'submitted' && <p className="text-bone/50 italic">{t.writing}&hellip;</p>}
            {error && (
              <p className="text-caption text-[#f59a6b]">
                {t.error}
              </p>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              send(input)
            }}
            className="border-t border-ash px-3 py-3 flex gap-2 items-end"
          >
            <label htmlFor="ella-input" className="sr-only">
              {t.inputLabel}
            </label>
            <textarea
              id="ella-input"
              ref={field}
              rows={1}
              maxLength={1500}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  send(input)
                }
              }}
              placeholder={t.placeholder}
              className="flex-1 resize-none bg-night border border-bone/50 px-3 py-2 text-bone font-body text-base placeholder:text-bone/50 focus:outline-none focus:border-glow max-h-32"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              className="font-display text-xs tracking-[0.2em] uppercase border border-glow text-glow px-4 py-2.5 hover:bg-glow/10 disabled:opacity-40"
            >
              {t.send}
            </button>
          </form>
          <p className="px-5 pb-3 font-body text-xs text-bone/70">
            {t.footnote}{' '}<a href={t.privacyHref} className="underline">{t.privacy}</a>
          </p>
        </div>
      )}
    </>
  )
}
