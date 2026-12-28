import type { Metadata } from 'next'
import { alternates } from '@/lib/i18n'
import { H2, P, LI } from '@/components/PrivacyText'
import PolicyPage, { A, UL } from '@/components/PolicyPage'

export const metadata: Metadata = {
  alternates: alternates('en', '/cookies'),
  title: 'Cookies Policy',
  description:
    'This website sets no cookies of its own: no analytics, no advertising, no tracking. What that means, and what happens when you follow a link elsewhere.',
}

// This page is only true while the site sets no cookies and uses no analytics
// or embeds. Change it before adding any of those.

export default function Cookies() {
  return (
    <PolicyPage label="Cookies Policy" title="We set no cookies." date="December 27, 2026">
      <H2>What a cookie is</H2>
      <P>
        A cookie is a small text file a website leaves in your browser so it can recognize you later.
        Some keep you signed in. Others follow you from one site to the next and report back.
      </P>

      <H2>What this website uses</H2>
      <P>
        None of them. There are no accounts here to sign in to, no analytics counting you, no
        advertising, and no social media buttons that watch from the page. We do not keep anything in
        your browser’s local storage either. That is why no cookie banner met you at the door: there is
        nothing to accept.
      </P>
      <P>
        If you talk with Ella Rae, the conversation lives only in the open page and is gone when you
        close or reload it. The <A href="/privacy#ella-rae">privacy policy</A> explains where your
        messages go while you are talking.
      </P>

      <H2>The one exception</H2>
      <P>
        Vercel, the company that hosts this website, protects it from attacks. If its systems suspect
        that a visitor is a bot, they may show a brief security check and set a short-lived cookie to
        remember that the check was passed. It is there for security. We do not see it or use it.
      </P>
      <P>
        Like every web host, Vercel also receives your IP address and basic browser details in order to
        send you the page. That happens with or without cookies.
      </P>

      <H2>When you follow a link</H2>
      <P>
        Booksellers, app stores, Substack, Facebook and Instagram set cookies of their own once you
        arrive. Their policies apply there, and ours stops at the link.
      </P>

      <H2>Your browser</H2>
      <P>
        You can block or delete cookies in your browser’s settings at any time. Every page here will
        still work.
      </P>

      <H2>If this changes</H2>
      <P>
        If we ever add a cookie, this page will name it and say what it does before it is used, and we
        will ask you first wherever the law requires it.
      </P>

      <H2>Contact</H2>
      <P>
        Questions about cookies or privacy: write through the{' '}
        <A href="/find-a-fallen?subject=privacy">Find a Fallen</A> form.
      </P>
    </PolicyPage>
  )
}
