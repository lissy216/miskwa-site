import Image from 'next/image'
import Link from 'next/link'
import LandScene from '@/components/LandScene'

// The opening of the home page. Every line is the author's own: parts I to III
// of the home story, and the description the site already uses. If those parts
// change in content/storybook.ts, change them here too.

function Line({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="land-line">
      <div className="land-pool">{children}</div>
    </section>
  )
}

export function HomeOpening() {
  return (
    <LandScene>
      <header className="land-first">
        <p className="font-serif italic">Miskwa Kimiwan means Red Rain.</p>
        <h1 className="story-h1 font-display uppercase">You Fell</h1>
        <p className="land-say font-body">Books that walk through darkness with dignity.</p>
        <p className="land-doors">
          <a href="#begin" className="land-begin font-display uppercase">Begin the story</a>
          <a href="#books" className="land-books font-display uppercase">See the books</a>
        </p>
      </header>
      <Line id="begin">
        <p className="land-big font-serif">It is said that everyone falls from Grace at some point.</p>
      </Line>
      <Line>
        <p className="land-big font-serif">But some of us were never born into Grace.</p>
      </Line>
      <Line>
        <p className="land-big font-serif">We were born falling.</p>
      </Line>
      <Line>
        <div className="land-read font-body">
          <p>Maybe you know exactly when it happened.</p>
          <p>
            The moment something broke that could not be put back together. The day you looked at your own life and did
            not recognize the person living it.
          </p>
          <p>
            Or maybe there was no single day. Maybe you have been falling for so long that falling feels like standing
            still.
          </p>
        </div>
      </Line>
      <Line>
        <p className="land-big font-serif">Either way, you are here.</p>
      </Line>
      <Line>
        <p className="land-big font-serif">Take a breath.</p>
        <p className="land-after font-body">You do not have to do anything with this page.</p>
      </Line>
    </LandScene>
  )
}

// Published titles only, in the order of the story. Words from The Books page.
const BOOKS = [
  { slug: '/red-rain', title: 'Red Rain: A Soul Shattered', place: 'For the Fall.', cover: 'red-rain-front.jpg' },
  { slug: '/book-of-questions', title: 'The Book of Questions', place: 'For the Dark.', cover: 'book-of-questions-front-cover.jpg' },
  { slug: '/the-signal', title: 'The Signal', place: 'For what we find there.', cover: 'the-signal-cover.jpg' },
  { slug: '/the-re-membering', title: 'The Re\u2011Membering', place: 'For what we find there.', cover: 'the-re-membering-cover.jpg' },
]

export function HomeBooks() {
  return (
    <section id="books" className="home-books relative z-10">
      <h2 className="story-title font-serif italic normal-case tracking-normal">The Books</h2>
      <p className="home-books-say font-body">They were written to keep you company in a particular place.</p>
      <ul>
        {BOOKS.map((b) => (
          <li key={b.slug}>
            <Link href={b.slug}>
              <Image src={`/images/${b.cover}`} alt="" width={400} height={620} sizes="(max-width: 767px) 44vw, 230px" />
              <span className="font-serif">{b.title}</span>
              <em className="font-body">{b.place}</em>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
