import type { Metadata } from 'next'
import { alternates } from '@/lib/i18n'
import { H2, P, LI } from '@/components/PrivacyText'
import PolicyPage, { A, UL } from '@/components/PolicyPage'

export const metadata: Metadata = {
  alternates: alternates('en', '/disclaimer'),
  title: 'Disclaimer',
  description:
    'The books, circles and writing of Miskwa Kimiwan are not medical, psychological or legal advice. What they are, what they are not, and where to find help now.',
}

export default function Disclaimer() {
  return (
    <PolicyPage label="Disclaimer" title="What these words are, and what they are not." date="December 27, 2026">
      <H2>If you are in danger tonight</H2>
      <P>
        Nobody watches this website for emergencies. In Canada or the United States, call or text{' '}
        <A href="tel:988">988</A> at any hour. First Nations, Inuit and Métis people in Canada can call
        the Hope for Wellness Help Line at <A href="tel:+18552423310">1-855-242-3310</A>. If you are in
        immediate danger, call 911 or your local emergency number.
      </P>

      <H2>Not a substitute for care</H2>
      <P>
        The books, the writing on this website, The First Reading, the circles, ceremonies and private
        sessions, and The Book of Questions app are spiritual and reflective work. They are not medical,
        psychological, legal or financial advice. They do not diagnose or treat any condition, and they
        do not replace a doctor, a therapist, or medicine prescribed for you. Do not stop or delay care
        because of something you read here.
      </P>
      <P>
        Some of this work touches trauma, grief, illness and loss. Go at your own pace. Put it down when
        you need to, and bring in someone qualified if it opens more than you want to hold alone.
      </P>

      <H2>No promised results</H2>
      <P>
        What helped one person may not help another. We make no promise about what you will feel, change
        or find. What you do with this work is your choice, and so is the responsibility for it.
      </P>

      <H2>Whose views these are</H2>
      <P>
        The writing comes from the life, memory and understanding of Miskwa Kimiwan. It does not speak
        for any nation, community or organization. Where the work draws on science, it does so as a
        writer in conversation with research, and other people read that research differently.
      </P>

      <H2>Ella Rae</H2>
      <P>
        Ella Rae is an AI chatbot. AI makes mistakes, and it can state them with confidence. Its replies
        are not advice, and they are not the words of Miskwa Kimiwan. Check anything that matters, such
        as a price or a release date, on the page itself.
      </P>

      <H2>Reader reviews</H2>
      <P>
        The reviews quoted on the book pages come from readers on Amazon and Chapters Indigo. They are
        excerpts, word for word, and an ellipsis marks where one was shortened. We chose which ones to
        show. They are those readers’ own opinions, and your experience may be different.
      </P>

      <H2>Links and money</H2>
      <P>
        We link to booksellers, app stores and other sites because the books and the app are there. We
        do not control those sites, and they set their own prices and terms. The author and
        publisher earn money when the books and the app are sold, as you would expect. We are not paid a
        referral fee for sending you to a bookseller.
      </P>

      <H2>Accuracy</H2>
      <P>
        We try to keep every page correct, and we fix mistakes when we find them. Prices, dates and
        availability can change without notice. The website is provided as it is, without warranties of
        any kind, to the extent the law allows.
      </P>

      <H2>Legal limits</H2>
      <P>
        To the extent the law allows, The 8th Fire, Inc. and Miskwa Kimiwan are not responsible for loss
        or harm that results from using this website or relying on what is written here. Some places do
        not allow that kind of limit. Where that is so, you keep every right the law gives you.
      </P>

      <H2>Changes and questions</H2>
      <P>
        Any change will be posted here with a new effective date. If something on this page is unclear,
        write through the <A href="/find-a-fallen">Find a Fallen</A> form.
      </P>
    </PolicyPage>
  )
}
