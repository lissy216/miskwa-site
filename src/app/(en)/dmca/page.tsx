import type { Metadata } from 'next'
import { alternates } from '@/lib/i18n'
import { H2, P, LI } from '@/components/PrivacyText'
import PolicyPage, { A, UL } from '@/components/PolicyPage'

export const metadata: Metadata = {
  alternates: alternates('en', '/dmca'),
  title: 'DMCA Policy',
  description:
    'How to report a copyright concern about miskwakimiwan.com, what to include in a notice, and how to tell us about pirated copies of the books.',
}

export default function Dmca() {
  return (
    <PolicyPage label="DMCA Policy" title="Honour the maker." date="December 27, 2026">
      <H2>What this policy covers</H2>
      <P>
        If you believe something on this website uses your work without permission, tell us and we will
        look at it. This page follows the notice process in the United States Digital Millennium
        Copyright Act (DMCA). We are in Canada, and we take notices under Canada’s Copyright Act just as
        seriously.
      </P>
      <P>
        Visitors cannot post anything here. Everything on these pages was put there by us, so a notice
        about this website is a notice about something we published.
      </P>

      <H2>How to send a notice</H2>
      <P>
        Write through the <A href="/find-a-fallen?subject=copyright">Find a Fallen</A> form and include
        all of the following:
      </P>
      <UL>
        <LI>The work you say has been copied. If there are several, a list will do.</LI>
        <LI>The address of each page where you found it, and what on that page is yours.</LI>
        <LI>Your name, mailing address, telephone number and email address.</LI>
        <LI>
          A statement that you believe in good faith that the use is not authorized by the copyright
          owner, the owner’s agent, or the law.
        </LI>
        <LI>
          A statement that the information in your notice is accurate and, under penalty of perjury, that
          you are the copyright owner or are authorized to act for the owner.
        </LI>
        <LI>Your signature. Typing your full legal name is enough.</LI>
      </UL>

      <H2>Before you send it</H2>
      <P>
        Under section 512(f) of the United States Copyright Act, a person who knowingly misrepresents
        that material is infringing can be held liable for damages, including legal fees. Some uses are
        allowed without permission, such as fair dealing in Canada and fair use in the United States. If
        you are unsure, speak with a lawyer first.
      </P>

      <H2>What happens next</H2>
      <P>
        We read the notice and check that it is complete. If something is missing, we may write back and
        ask for it. Where the concern is well founded, we remove the material, correct the credit, or ask
        you for permission to keep it. If we disagree, we will tell you why.
      </P>
      <P>
        We may share your notice with anyone who supplied the material to us, such as a designer or
        photographer, so that they can answer it.
      </P>

      <H2>If your material was removed</H2>
      <P>
        If you supplied material to this website and it came down because of a notice, you can send a
        counter-notice through the same form. Under the DMCA it needs five things: what was removed and
        where it appeared; your name, address and telephone number; a statement under penalty of perjury
        that you believe in good faith it was removed by mistake or misidentification; your consent to
        the jurisdiction of the United States federal court for your district (or, if you live outside
        the United States, of any district where the service provider may be found) and to accepting
        legal papers from the person who sent the notice; and your signature.
      </P>

      <H2>Our own work</H2>
      <P>
        The books, the writing, the artwork and The Book of Questions app are protected by copyright.
        If you come across a pirated copy, a file being passed around, or the words sold under another
        name, please <A href="/find-a-fallen?subject=copyright">let us know</A> and include the link.
      </P>
      <P>
        If you would like to quote or share something,{' '}
        <A href="/find-a-fallen?subject=permissions">ask for permission</A>. The{' '}
        <A href="/acceptable-use">acceptable use policy</A> says what you may do without asking.
      </P>

      <H2>Changes to this policy</H2>
      <P>Any change will be posted here with a new effective date.</P>
    </PolicyPage>
  )
}
