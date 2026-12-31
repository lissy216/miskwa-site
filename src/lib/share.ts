// The picture shown when a page is shared on Facebook and elsewhere: 1200 x 630.
// A page that sets its own `openGraph` replaces the layout's whole block, image
// included, so every such page must name one of these.
const share = (name: string, alt: string) => ({
  url: `/images/share/${name}.jpg`,
  width: 1200,
  height: 630,
  alt,
})

export const SHARE = {
  site: share('home', 'You Fell. Books that walk through darkness with dignity. Miskwa Kimiwan / Red Rain, over a lake under a crimson sky.'),
  bookOfQuestions: share('book-of-questions', 'The Book of Questions, front cover. 372 questions. One full year.'),
  redRain: share('red-rain', 'Red Rain: A Soul Shattered, front cover. A life told from the bottom of the fall.'),
  theSignal: share('the-signal', 'The Signal, front cover. You are broadcasting something right now.'),
  theReMembering: share('the-re-membering', 'The Re-Membering, front cover. You have not been broken. You have been living.'),
}
