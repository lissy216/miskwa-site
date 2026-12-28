import type { Metadata } from 'next'
import { alternates } from '@/lib/i18n'
import { H2, P, LI } from '@/components/PrivacyText'
import PolicyPage, { A, UL } from '@/components/PolicyPage'

export const metadata: Metadata = {
  alternates: alternates('en', '/refunds'),
  title: 'Refund Policy',
  description:
    'Who to ask for a refund on a Miskwa Kimiwan book, audiobook, app purchase, wholesale order, circle, ceremony, session or program.',
}

export default function Refunds() {
  return (
    <PolicyPage label="Refund Policy" title="Go back to where you bought it." date="December 27, 2026">
      <H2>The short version</H2>
      <P>
        No payment is taken on this website. Books, audiobooks and the app are sold by other companies.
        They hold your payment, so they are the ones who can return it. Wholesale orders, circles,
        ceremonies, sessions and programs are arranged with us directly, and those are covered further
        down.
      </P>

      <H2>Books, ebooks and audiobooks</H2>
      <P>
        Ask the shop that sold it to you: Amazon, Audible, Chapters Indigo, Apple, Kobo, Barnes and
        Noble, BookSpace, Singing Pebble Books, or your local bookseller. Each has its own return
        policy, and ebooks and audiobooks often have a shorter window than print. We cannot see your
        order or refund it for them.
      </P>
      <P>
        If a printed copy arrives with missing pages or a printing fault, return it to the seller, and
        please <A href="/find-a-fallen?subject=refunds">tell us</A> as well so that we can look into the
        printing.
      </P>

      <H2>The Book of Questions app</H2>
      <P>
        Season One is free, so you can live with the app before you pay for anything. Purchases of the
        full year are handled entirely by Apple or Google, under their refund rules.
      </P>
      <UL>
        <LI>
          On iPhone, ask Apple at{' '}
          <A href="https://reportaproblem.apple.com/">reportaproblem.apple.com</A>.
        </LI>
        <LI>
          On Android, follow{' '}
          <A href="https://support.google.com/googleplay/answer/2479637">Google Play’s refund steps</A>.
        </LI>
      </UL>
      <P>
        Deleting the app does not cancel a yearly subscription. Cancel it in your Apple Account settings
        or in Google Play before it renews.
      </P>

      <H2>Wholesale orders</H2>
      <P>
        Wholesale copies are ordered for you after you accept a quote and pay for it. Check the titles,
        quantities and address before you do. If you need to change or cancel an order, write
        to us right away, since we may not be able to stop it once it has gone to the printer.
      </P>
      <P>
        If books arrive damaged, misprinted, or different from what you ordered,{' '}
        <A href="/find-a-fallen?subject=refunds">write to us</A> with the details and we will put it
        right. Copies that simply do not sell are not returnable unless we agreed to that in writing
        before you paid.
      </P>

      <H2>Circles, ceremonies, sessions and programs</H2>
      <P>
        There are no refunds for circles, ceremonies, sessions or programs. Please be sure before you
        pay, and <A href="/find-a-fallen?subject=circles">ask us anything</A> you need to know first.
      </P>

      <H2>Your rights</H2>
      <P>
        Nothing here takes away a right you have under consumer protection law where you live, including
        Ontario’s Consumer Protection Act.
      </P>

      <H2>Changes and questions</H2>
      <P>
        Any change will be posted here with a new effective date. It will not change the terms of
        something you have already paid for. For anything else, write through the{' '}
        <A href="/find-a-fallen?subject=refunds">Find a Fallen</A> form.
      </P>
    </PolicyPage>
  )
}
