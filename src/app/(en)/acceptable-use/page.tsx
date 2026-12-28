import type { Metadata } from 'next'
import { alternates } from '@/lib/i18n'
import { H2, P, LI } from '@/components/PrivacyText'
import PolicyPage, { A, UL } from '@/components/PolicyPage'

export const metadata: Metadata = {
  alternates: alternates('en', '/acceptable-use'),
  title: 'Acceptable Use Policy',
  description:
    'What you may do with miskwakimiwan.com, and what we ask you not to do: the words, the contact form, Ella Rae, and the site itself.',
}

export default function AcceptableUse() {
  return (
    <PolicyPage label="Acceptable Use Policy" title="Walk softly here." date="December 27, 2026">
      <H2>The agreement</H2>
      <P>
        By using this website you agree to follow this policy. If you cannot agree to it, please do not
        use the site.
      </P>

      <H2>What you are welcome to do</H2>
      <UL>
        <LI>Read everything, as often as you like, and link to any page.</LI>
        <LI>Print The First Reading and do it yourself.</LI>
        <LI>
          Use the writing in educational or spiritual study that honours the spirit of the work, with
          credit to Miskwa Kimiwan and no charge for the words themselves.
        </LI>
        <LI>Quote a short passage in a review, with the title and the name.</LI>
      </UL>
      <P>
        For anything beyond that, including reprinting, recording, translating or selling,{' '}
        <A href="/find-a-fallen?subject=permissions">ask first</A>.
      </P>

      <H2>What is not allowed</H2>
      <UL>
        <LI>Breaking the law through this website, or using it to help someone else break it.</LI>
        <LI>Threatening, harassing or demeaning anyone.</LI>
        <LI>Pretending to be another person, or to speak for Miskwa Kimiwan.</LI>
        <LI>Sharing someone else’s private information without their consent.</LI>
        <LI>Copying the writing, artwork or books and passing them off or selling them as your own.</LI>
      </UL>

      <H2>The contact form</H2>
      <P>
        The <A href="/find-a-fallen">Find a Fallen</A> form is for people who want to reach us. Do not
        use it for spam, bulk advertising, or automated messages, and do not enter another person’s
        email address as if it were yours.
      </P>

      <H2>Ella Rae</H2>
      <P>
        Ella Rae is an AI chatbot who helps readers find the right book. Please do not try to trick the
        chatbot into harmful replies, run it with a script, or use it as a free tool for unrelated work.
        Do not present its replies as the words of Miskwa Kimiwan. We limit how many messages can be
        sent, and we may block anyone who abuses it.
      </P>

      <H2>The site itself</H2>
      <P>
        Do not attack this website, flood it with traffic, upload malicious code, or probe it for
        weaknesses without our written permission. Search engines and other well-behaved crawlers are
        welcome, provided they do not slow the site for the people reading it.
      </P>
      <P>
        If you stumble on a security problem, please{' '}
        <A href="/find-a-fallen?subject=security">tell us privately</A> before telling anyone else.
      </P>

      <H2>If this policy is broken</H2>
      <P>
        We may ignore or delete messages, block access, and report serious matters to the police or to
        the company providing the connection. We may also take legal action to recover what the damage
        cost us. If you see something that breaks this policy,{' '}
        <A href="/find-a-fallen">write to us</A>.
      </P>

      <H2>The law that applies</H2>
      <P>
        This policy is governed by the laws of Ontario and the federal laws of Canada that apply there.
        It does not take away any right that the law where you live says you cannot give up.
      </P>

      <H2>Changes to this policy</H2>
      <P>
        Any change will be posted here with a new effective date, and applies from that date forward.
      </P>
    </PolicyPage>
  )
}
