// The storybook: every story page of miskwakimiwan.com, in the author's words.
// Source of record: the "Miskwa Kimiwan Storybook: Site Copy" document.
//
// How the text is written here (read by components/Story.tsx):
//   ### I.                 a new part (its own screen). "### V. The Red Rain" adds a title.
//   blank line             a new paragraph
//   *words*                italic        **words**  bold
//   -> [Label](/path)      a door: a quiet button to another page
//   !! words               a small note set apart (used for safety lines)
//   [words](tel:988)       inside a line: a number to tap, to call (tel:) or text (sms:)
//
// Voice rules hold everywhere: no em dashes, no contractions in prose,
// Canadian spelling, and examples kept general so every reader can find
// themselves in them.

export type StoryPage = {
  slug: string
  title: string
  kicker?: string
  description: string
  body: string
}

const home: StoryPage = {
  slug: '/',
  title: 'You Fell',
  description:
    'A story of the human condition: the fall, the dark, what we find there, and becoming human again, or for the first time.',
  body: `
### I.

It is said that everyone falls from Grace at some point.

But some of us were never born into Grace.

We were born falling.

### II.

Maybe you know exactly when it happened.

The moment something broke that could not be put back together. The day you looked at your own life and did not recognize the person living it.

Or maybe there was no single day. Maybe you have been falling for so long that falling feels like standing still.

Either way, you are here.

### III.

Take a breath.

You do not have to do anything with this page.

### IV.

You may have hurt someone. You may have been hurt in ways you have never said out loud. Most of us carry both, and most of us were taught that the first makes us unworthy and the second makes us weak.

Neither is true.

You are not the worst thing you did.

You are not the worst thing that was done to you.

You are a person who fell. So am I.

### V. The Red Rain

Miskwa Kimiwan means Red Rain.

Rain that has been through something. Tears with blood in them, running down a face that no one wiped. Rain for the children and the languages and the ways of life that were taken. Rain for every part of a person that someone decided to throw away.

Red rain does not pretend to be pure. It comes as it is. It touches everything.

And the ground it falls on is never quite the same.

### VI. What You Will Find Here

You will not find a cure here. You will not find anyone who wants to fix you.

You will find a story. Yours, and mine, and the story of everyone who ever sat alone in the dark and believed they were the only one.

It moves the way falling moves. Down first. Into the place we land, or the feeling that we never will. Into the dark, and what is waiting there.

And then, slowly, back toward being human.

Or, for some of us, toward being human for the first time.

### VII. Who Is Speaking

My name was Pete, and I am one of the Fallen.

I am not a master. I am not a guru. I am someone who fell, and stayed in the dark long enough to know where the walls are. Everything here was written from inside that place, for the one who is in it now.

### VIII. If Tonight Is Too Heavy

If you have no one tonight, you are not as alone as it feels.

-> [Find a Fallen](/find-a-fallen)

!! If you are in danger right now, please call your local emergency number. If you are thinking about ending your life, and you are in Canada or the United States, you can [call 988](tel:988) or [text 988](sms:988), at any hour.

### IX. Turn the Page

This is not how we end.

It is how we begin.

-> [Turn the page](/the-fall)

*If you would rather begin with yourself, The First Reading is a quiet place to start: a few questions about what still matters to you when everything else has fallen away.*

-> [The First Reading](/the-first-reading)
`,
}

const theFall: StoryPage = {
  slug: '/the-fall',
  title: 'The Fall',
  kicker: 'Chapter One',
  description: 'No one plans to fall. Some of us fell because of what we did, some because of what was done to us, and some were born falling.',
  body: `
### I.

No one plans to fall.

Sometimes it happens in a single moment, one you will remember for the rest of your life.

Sometimes it happens so slowly, over so many years, that you only notice when you look down and the ground is gone.

### II. The Ones Who Did Harm

Some of us fell because of what we did.

We broke trust. We walked away when we should have stayed, or stayed when we should have walked away. We hurt the people we loved most, and watched it land on them.

You may be carrying something like that right now. Something you have never told anyone in full.

I will not tell you it was fine. It was not fine.

And I will not tell you it is the whole of who you are. It is not.

### III. The Ones Who Were Harmed

Some of us fell because of what was done to us.

Sometimes by the very people who were supposed to keep us safe. Sometimes by strangers, or by a world that did not care. By words and hands and silences that told us, over and over, until it became our own voice, that we were too much and not enough at the same time.

If this is yours, I want you to hear something plainly.

It was not your fault. Even the parts you still think were.

### IV. The Ones Born Falling

And some of us never had ground to fall from.

We were born into families whose backs were already broken by what came before them. Wounds handed down like heirlooms. Silence passed from one generation to the next, heavier every time.

We tried to be the peacemakers. We made people laugh so the room would not explode. We carried what was not ours to carry, and asked the questions no one wanted asked.

We were called the black sheep.

In time, some of us learned to take it as a compliment.

### V.

Most of us are all three.

The one who was hurt. The one who hurt. The one who was born into hurt and never had a choice about it.

There is no shame in that. There is only the truth of being human in a world that asks more of us than any human should have to bear.

### VI. For the Road

*Red Rain: A Soul Shattered* was written from the bottom of a fall like this. If you want company while you find out where yours began, it was written for you.

-> [Red Rain: A Soul Shattered](/red-rain)

### VII. Turn the Page

Falling has a strange quiet in it.

You keep waiting to land.

-> [Turn the page](/still-falling)
`,
}

const stillFalling: StoryPage = {
  slug: '/still-falling',
  title: 'Still Falling',
  kicker: 'Chapter Two',
  description: 'For the bottom that never comes, the life you blew up, and the nights that are worse than others.',
  body: `
### I.

They tell you that you have to hit bottom before you can rise.

No one tells you what to do when the bottom never comes.

### II.

Maybe you thought you had landed. Surely, you told yourself, this is the floor.

And then the floor gave way too.

Now every morning you wake already braced. You do not relax, because the last time you relaxed something else broke. You live with your shoulders up around your ears and your stomach in a knot, waiting for the next thing.

That is not weakness. That is a body that has learned to survive a long fall.

### III. The Life You Blew Up

Some of us did not fall. We jumped, or we pushed.

We set fire to the life we had, and now we stand in what is left, looking at everything we broke. The people who are gone. The life that is not ours anymore. The face in the mirror we cannot look at for long.

There is a grief for what was taken from us.

There is a second grief, heavier and lonelier, for what we destroyed ourselves.

No one brings food to that kind of grief. No one sends cards.

I am sending you this one.

### IV. The Night

And some nights are worse than others.

The nights when the house is too quiet and your thoughts are too loud. When you are tired in a way sleep does not reach. When a thought arrives that it might be easier not to be here at all.

If you are in that night right now, I will not look away from it, and I am asking you not to sit in it alone.

!! If you are thinking about ending your life, or you are in danger, please call your local emergency number or a crisis line where you live, right now. You deserve a living voice on the other end tonight. In Canada or the United States, [call 988](tel:988) or [text 988](sms:988), at any hour.

### V.

You are still falling. I know.

But you are reading this, which means some part of you is still reaching.

That part is not a small thing. Stay with it.

### VI. For the Road

If you have no one tonight, there are people who have been exactly where you are and who will not flinch at it.

-> [Find a Fallen](/find-a-fallen)

### VII. Turn the Page

Sooner or later, the falling stops.

Not always where we hoped.

-> [Turn the page](/in-the-dark)
`,
}

const inTheDark: StoryPage = {
  slug: '/in-the-dark',
  title: 'In the Dark',
  kicker: 'Chapter Three',
  description: 'The place no one speaks of, spoken of plainly. The voice that says you are too far gone, and why it is wrong.',
  body: `
### I.

And then you land.

Not somewhere soft. Not in the arms of someone who finally understands.

You land in the dark. Alone.

### II.

The dark has a temperature. You know this if you have been there.

It feels like walking into a cave. The air changes. The cold settles on your skin. You stand still and wait for your eyes to adjust, and after a while, they do.

That is the strangest part. You get used to it.

You learn which corners hold you up and which ones fall away. You learn to move without a light. And without ever deciding to, you start living there.

### III. Too Far Gone

In the dark, a voice starts telling you things.

That you are too far gone. That what you did, or what was done to you, has put you somewhere no one can reach. That other people get second chances, but not you. Not after this.

That voice is very convincing. It has had years of practice.

It is also wrong.

### IV. The Distance We Keep

So we keep people at arm’s length.

We tell ourselves it is to protect them from our dark. Sometimes it is. Mostly it is because being seen there is more frightening than being alone there.

And so the dark gets lonelier. Not because it has to be. Because no one ever told us that other people were down here too.

### V. Spiritually Nocturnal

Here is something I have come to believe.

Some of us are spiritually nocturnal. Our eyes were made for the dark. We feel our way through it better than most people walk through daylight.

I used to think that made me broken.

Now I wonder if it means we were meant to be here. Not to stay lost in it, but to learn its walls by heart, so that one day we could find the others who are still feeling their way along them.

### VI. For the Road

In the dark, answers rarely help. Questions do. The right question, carried long enough, becomes a small light you can hold in your hand.

The Book of Questions was made for nights like these.

-> [The Book of Questions](/book-of-questions)

### VII. Turn the Page

If you stay still long enough in the dark, you begin to hear something.

Breathing.

You are not the only one down here.

-> [Turn the page](/what-we-find-there)
`,
}

const whatWeFind: StoryPage = {
  slug: '/what-we-find-there',
  title: 'What We Find There',
  kicker: 'Chapter Four',
  description: 'Others who fell. The parts of you that were thrown away. The part that never forgot. Nothing in you is beyond mending.',
  body: `
### I.

The first thing you find in the dark is that you were never alone in it.

The second thing is harder to believe.

You were never only the worst of you.

### II. The Others

They are everywhere, once your eyes adjust.

The ones who hurt and the ones who were hurt. The ones who left and the ones who were left behind. People who did the thing they swore they never would, and people who had that thing done to them, sitting a few feet apart in the same darkness.

We, the Fallen, do not belong to anyone. Some of us got lost. Some of us were put here by someone else, to hide us.

But we found each other.

And when you find yourself with no one and nothing left, find a Fallen. We are the wounded who still care, and who still believe.

### III. The Parts You Threw Away

The next thing you find is stranger.

You find yourself. Not the self you showed the world. The others.

The parts you were told to hide. The parts that were laughed at, or shamed, or never allowed to speak. The part that did the thing you cannot forgive. You locked them out a long time ago, and here they are, in the dark, waiting.

They were never the problem. They were the ones who kept you alive.

No part of you is garbage. Not one.

### IV. The Part That Never Forgot

And somewhere under all of it, there is a part of you that remembers.

Not the wound. Something older. A knowing you had before anyone told you who to be. You feel it sometimes, like a word on the tip of your tongue. A life that runs well and still feels slightly far away.

That part never left. It has been waiting for you to come back.

### V. The Pattern

And once you can see in the dark, you begin to see the shape of things.

Why the same kind of person keeps finding you. Why the same kind of night keeps coming back. Why life seems to keep happening to you instead of with you.

It is not a curse. It is a signal. And a signal can be read.

### VI. Nothing Beyond Mending

Here is what the dark finally teaches, if you stay long enough to hear it.

You are not beyond mending.

Not because what happened was small. Because you are larger than what happened.

### VII. For the Road

If you want to sit with the part of you that never forgot, *The Re-Membering* was written for it.

-> [The Re-Membering](/the-re-membering)

If you want to understand why life and people keep happening to you, *The Signal* reads the pattern with you.

-> [The Signal](/the-signal)

If you would rather begin with a few gentle questions, The First Reading is waiting.

-> [The First Reading](/the-first-reading)

### VIII. Turn the Page

Finding each other is not the end of the story.

It is where becoming human begins.

-> [Turn the page](/becoming-human)
`,
}

const becomingHuman: StoryPage = {
  slug: '/becoming-human',
  title: 'Becoming Human',
  kicker: 'Chapter Five',
  description: 'Mending, the many deaths, being claimed by life, and learning to sit beside someone else in the dark.',
  body: `
### I.

No one climbs out of the dark in a single night.

You come back the way water wears down stone. Slowly. Then all at once you notice the shape has changed.

### II. Mending

It begins with mending.

Not pretending it did not happen. Not waiting for an apology that may never come. Mending is quieter than that.

It is telling the truth about what you did, to the person it was done to, without asking them for anything in return.

It is setting down what someone did to you, not because they earned it, but because you are tired of carrying their weight in your own arms.

Some things cannot be undone. They can still be mended. A mended thing is not the thing it was before. Sometimes it is stronger at the seam.

### III. The Many Deaths

Then come the deaths.

I do not mean the end of your life. I mean the end of the lives you have been living that were never really yours.

The death of the fear that kept you small. The death of the anger that kept you safe and kept everyone else away. The death of the old story about who you are.

Each one is a funeral. Each one is grieved.

And each one leaves a little more room for you.

### IV. Claimed

Somewhere past enough of those deaths, something turns.

You stop surviving your life and start living it. You feel things again. Not only the numbness and the hurt and the fear, but the others too. The ones you forgot you had. Joy that does not feel dangerous. Rest that does not feel like waiting for the next disaster.

I used to say I did not want to die before I had lived.

Living feels like this. Life reaches for you, and this time, you let it.

### V. Holding Another

And then, for some of us, one more thing happens.

We look up and see someone else in the dark. Someone just landing. Someone still falling.

And we do not try to fix them. We do not hand them a lesson. We sit down beside them, in the cold, and we stay.

When you fall, I will be there.

That is what a human being is, in the end. Someone who stays.

### VI. Human Again, or for the First Time

Some of us are becoming human again.

Some of us are becoming human for the very first time, because no one ever showed us how.

Both are sacred. Both take courage. Neither is ever too late.

### VII. For the Road

Miskwa Kimiwan is a lineage for the Fallen, for anyone who wants to walk this way with others who know the dark. There are circles, ceremonies and one-on-one sessions, and four places along the way where a person can rest as long as they need.

-> [The Lineage](/the-lineage)

-> [Circles and Ceremony](/circles-and-ceremony)

### VIII. The Last Page, Which Is the First

This is not how we end.

It is how we begin.

*Love and only love.*

*We are Miskwa Kimiwan, Red Rain.*
`,
}

const lineage: StoryPage = {
  slug: '/the-lineage',
  title: 'The Lineage',
  description: 'Miskwa Kimiwan is a lineage for the Fallen. Rainkin, the four places to rest, and what we hold to.',
  body: `
### I.

Miskwa Kimiwan began in shamanism, and it grew into something of its own.

A lineage for the Fallen. For anyone who has made mistakes, been hurt, or lost their way, and who wants to be met with redemption, compassion and forgiveness instead of judgment.

No one is born into it. No one is assigned to it.

You choose it. And you can keep choosing it, one day at a time.

### II. Rainkin

Those who choose this lineage are called Rainkin.

Kin, because we have all stood in the same rain. Not the same storm, but the same rain. We know what it is to fall, and we know what it is to be caught.

When you stand among Rainkin, you do not have to explain yourself. You only have to be here.

### III. Four Places to Rest

The lineage moves through four places. Think of them less as steps on a ladder and more as rooms in a house. You can rest in any of them for as long as you need.

**The Fallen.** Where everyone begins. Here you are met as you are, you tell the truth of what happened, and you choose to stay.

**The Mender.** Where repair begins. Here you set down what you have been carrying, and take up what is yours to make right.

**The Claimed.** Where life begins again. Here the old stories die, and life reaches for you, and you let it.

**The Night Holder.** Where you turn and offer your hand. Here you learn to sit beside someone else in the dark, and stay.

The Claimed are whole. Some choose to go on and become Night Holders. Both are honoured.

### IV. How You Know Where You Stand

No teacher decides where you are. No one tests you.

You know when you have crossed from one place to the next, the way you know when the rain has stopped. If you wish, the crossing is marked in ceremony, among Rainkin, and you receive a name for where you now stand.

### V. What We Hold To

We honour every part of every person, including the ones others threw away.

We do not judge. We do not fix. We stay.

We hold both truths of every wound: the one who was hurt and the one who did the hurting are in the same darkness, though not in the same place in it.

We honour where this lineage came from, and we speak for no tradition but our own.

### VI. For the Road

-> [Circles and Ceremony](/circles-and-ceremony)

-> [The Name](/the-name)
`,
}

const theName: StoryPage = {
  slug: '/the-name',
  title: 'The Name',
  description: 'Miskwa Kimiwan means Red Rain. What the rain carries, who gave the name, and why every part is honoured.',
  body: `
### I.

Miskwa Kimiwan means Red Rain.

It was not given to me at a traditional naming ceremony. It was given by someone who saw my pain and did not look away from it. In *Red Rain*, I call her Vicky.

Some names are chosen. Some are earned. This one was recognized.

### II. What the Rain Carries

Red rain is the tears of blood shed for what was lost. The children. The languages. The ways of life. Everyone who died in the colonization of this world and of our own lives.

It is also smaller and closer than that. It is the blood and tears that ran down one face, and no one wiped them away.

The name holds both. The grief of a people, and the grief of a person. You cannot really separate them.

### III. Every Part

Above all, the name honours the parts of us.

All of them.

The parts that were praised and the parts that were hidden. The parts that held everything together and the parts that fell apart. Especially the parts that someone else decided were not worth keeping, and threw away.

Nothing that falls in the red rain is thrown away. It all goes into the ground, and the ground does something with it.

### IV. We

So when I say Miskwa Kimiwan, I am not only speaking of myself.

I am speaking of a “we.” All the parts of one life, standing together like trees in a forest. And all the Fallen who carry this name with me now.

*Love and only love.*

*We are Miskwa Kimiwan, Red Rain.*

### V. For the Road

-> [The One Who Fell First](/the-one-who-fell-first)

-> [Red Rain: A Soul Shattered](/red-rain)
`,
}

const fellFirst: StoryPage = {
  slug: '/the-one-who-fell-first',
  title: 'The One Who Fell First',
  description: 'My name was Pete, and I am one of the Fallen. Who is speaking, and why.',
  body: `
### I.

My name was Pete, and I am one of the Fallen.

I was born into a family carrying more than it could hold. Wounds handed down. Silence handed down. I learned early to make people laugh, to keep the peace, to carry what was not mine to carry.

I was the black sheep. For a long time I thought that meant something was wrong with me.

### II.

There are parts of my life I do not remember. Whole stretches of time, gone. Something in me closed those doors to keep me alive, and I am grateful for it, even when the gaps make it hard to explain who I am.

I have hurt people. I have been hurt. I have lived in the dark long enough that my eyes learned to see in it.

I am not telling you this so you will feel sorry for me. I am telling you so you know who is speaking.

### III. Not a Master

I am not enlightened. I am not a guru. I have no wish to stand above you.

What I have is this. I fell, and I stayed alive, and somewhere in the dark I learned that what was done to me and what I did did not have to be the end of my story.

I took responsibility for my own healing. It frightened me, because I was on my own. But I knew there were others who had fallen through the cracks and needed someone who understood.

If I can heal, anyone can.

### IV. Who I Am Now

I am no longer who I was when I began.

I do not fully know what I am now. Only that it is something new, and that I am not the only one becoming it.

This work grew out of that becoming. Everything here, every book, every circle, every ceremony, was made from the inside of the dark, for whoever is in it now.

### V. Some of This Work Needs a Room

A book is usually read alone. Some of what these books carry lands differently when it is spoken aloud, in a room full of people who came to hear it.

I accept invitations to speak and to read, in person and online.

Do not expect a stage with answers handed down from it. It is closer to sitting at a fire with people you have just met. A story. A silence that is allowed to last. And the question underneath every one of the books: what does it take to become more than what happened to you?

People tend to leave still holding it.

**Talks.** Conferences, gatherings and professional days. Trauma and what the body keeps, the memory carried through families, presence, and the slow work of coming back to yourself.

**Readings.** From any of the books, with time afterward for questions. Bookstores, libraries, festivals and launches.

**Conversations.** Book clubs, classrooms, panels, podcasts and interviews. Groups reading one of the books together are especially welcome.

To invite me, write with the date, the place, who will be in the room, and how much time there is. Every invitation is read.

-> [Send an Invitation](/find-a-fallen?subject=speaking)

### VI. For the Road

The whole story is in *Red Rain: A Soul Shattered*.

-> [Red Rain: A Soul Shattered](/red-rain)

-> [The Lineage](/the-lineage)
`,
}

const theBooks: StoryPage = {
  slug: '/the-books',
  title: 'The Books',
  description: 'Each book keeps you company in one chapter of the story: Red Rain, The Book of Questions, The Signal and The Re-Membering.',
  body: `
### I.

These books were not written to teach you anything.

They were written to keep you company in a particular place. Each one belongs to a chapter of the story. Find the chapter you are standing in, and you will find the book that was written for it.

### II. Red Rain: A Soul Shattered

*For the Fall.*

A life told from the bottom of the fall, without polish and without pretending. Not a tale of easy redemption. A field guide for walking through darkness with dignity.

If you have ever wondered where pain goes when no one will hold it, this book holds some of yours.

-> [Red Rain: A Soul Shattered](/red-rain)

### III. The Book of Questions

*For the Dark.*

In the dark, answers rarely help. The right question, carried long enough, becomes a small light you can hold in your hand.

This book does not tell you what to think. It sits beside you and asks.

-> [The Book of Questions](/book-of-questions)

### IV. The Signal

*For what we find there.*

Why life and people keep happening to you.

The same kind of person. The same kind of night. The same ending, again. This book helps you read the pattern, so that what has been happening to you can begin to happen with you instead.

-> [The Signal](/the-signal)

### V. The Re-Membering

*For what we find there.*

Six turns back to the part of you that never forgot.

Written for the part of you that suspects it used to know something, and cannot find it now. A life that runs well and still feels slightly far away. Not a system. Not steps or practices. A way home to what was always yours.

You can drink the water without owing me the well.

-> [The Re-Membering](/the-re-membering)

### VI. Forgiveness as Freedom

*For the mending. Arriving December 21, 2026.*

For anyone carrying what someone did to them, or what they did to someone else, and tired of the weight.

-> [Forgiveness as Freedom](/forgiveness-as-freedom)

### VII.

More books are being written for the other chapters of the story, for the nights, the mending, and the many deaths. They will take their place here when they are ready.

-> [Where to buy the books](/bookstore)

-> [Return to the story](/)
`,
}

const circles: StoryPage = {
  slug: '/circles-and-ceremony',
  title: 'Circles and Ceremony',
  description: 'What happens in the circle, what never happens there, the ceremonies of the night, and one-to-one sessions.',
  body: `
### I.

You can read about the dark for a long time.

At some point, it helps to sit in a room with other people who have been there, and to be seen.

### II. What Happens in the Room

We sit in a circle. No one at the head, no one at the foot.

A single light is lit, not to chase the dark away, but so we can see each other in it. A bowl of water passes from hand to hand. Each person touches it, and says their name, or says nothing at all.

Then we tell the truth. Not all of it at once. Only what you are able to say tonight.

And the circle answers: you are seen. You are not alone.

### III. What Will Never Happen

No one will fix you.

No one will tell you what you should have done, or what you should feel.

No one will ask you to say more than you are able to say.

You can step out of any moment, at any time, without explaining why. A light is always within reach. And nothing spoken in the circle ever leaves it.

### IV. The Ceremonies

Many of our ceremonies begin at dusk and end at first light. Ours is a lineage of the night, and the dawn has a way of arriving on its own.

There are ceremonies for setting down what you have carried too long. For meeting the parts of yourself you were taught to hide. For grieving the old self, and burying it with honour. For walking out to meet the sunrise as someone new.

You will not find them described in full here. Some things are better met than read about.

### V. The Way Through

The teaching moves through the four places of the lineage, The Fallen, The Mender, The Claimed and The Night Holder, over eight gatherings, held across weekends.

You can begin wherever you stand. You can rest wherever you need.

### VI. One to One

Some things are too tender for a circle.

Alongside the circles, there are private sessions and ceremonies, held one to one, for the parts of your story that need a single witness. Grief. Harm done. Harm received. The parts of you that have been waiting a long time to be welcomed home.

### VII. For the Road

If something in you wants to sit in the circle, reach out. We will tell you when the next one gathers, and answer whatever you want to ask.

-> [Ask about the circles](/find-a-fallen?subject=circles)

-> [The Lineage](/the-lineage)
`,
}

const firstReading: StoryPage = {
  slug: '/the-first-reading',
  title: 'The First Reading',
  description: 'A free reading you print and do yourself, about what your life has truly been feeding. Nothing is collected.',
  body: `
### I.

When everything else has fallen away, something is still left.

It may be very small. A love you never stopped feeling. A thing you would still walk through fire for. A quiet sense of what matters, underneath all the noise about what should.

That is where you begin.

### II. What It Is

The First Reading is a short set of questions. It asks about what you actually value, not what you were told to value, and not what you think you ought to.

It is free. It asks nothing of you but a little honesty and a little quiet.

There are no right answers, and no wrong ones. Nothing you say will be judged.

### III. What You Receive

You print the reading and do it yourself, in a quiet hour, with a pen in your hand. When you finish, you will be looking at the few things your life has truly been feeding, whatever you believed it was feeding. No one scores it. No one sees it but you. We collect nothing: no form, no sign-up, no information about you at all.

And if you want to go further, *The Signal* is waiting, for whenever you want to understand why life and people keep happening to you.

### IV.

Take your time. Find a quiet moment. Begin when it feels right.

-> [Download and print The First Reading](/the-first-reading.pdf)
`,
}

const findAFallen: StoryPage = {
  slug: '/find-a-fallen',
  title: 'Find a Fallen',
  description: 'When you find yourself with no one and nothing left, find a Fallen. Write to us.',
  body: `
### I.

When you find yourself with no one and nothing left, find a Fallen.

We are everywhere. The wounded who still care, and who still believe. We know the dark, and we will not be frightened by yours.

### II. Write to Us

Tell us as much or as little as you want. A sentence is enough. So is a single word.

You do not need a reason, a plan, or the right words. You do not need to know what you are asking for.

Someone who has been in the dark will read what you send, and will write back.

!! If you are in danger tonight, please do not wait for our reply. In Canada or the United States, [call 988](tel:988) or [text 988](sms:988), at any hour. Anywhere else, call your local emergency number.

[[form]]

### III. If You Are in Danger Tonight

A message here cannot reach you as fast as you may need tonight.

If you are thinking about ending your life, or you are in danger right now, please call your local emergency number or a crisis line where you live. You deserve a living voice on the other end, right now.

!! In Canada or the United States, [call 988](tel:988) or [text 988](sms:988), at any hour.

And when you are through the night, we will still be here.

### IV.

You reached out. That counts for more than you know.

-> [Return to the story](/)
`,
}

export const STORY_PAGES: Record<string, StoryPage> = Object.fromEntries(
  [home, theFall, stillFalling, inTheDark, whatWeFind, becomingHuman, lineage, theName,
    fellFirst, theBooks, circles, firstReading, findAFallen].map((p) => [p.slug, p]),
)

// The story, in reading order, for the contents panel.
export const CHAPTERS = [
  { path: '/', label: 'You Fell', kicker: 'Prologue' },
  { path: '/the-fall', label: 'The Fall', kicker: 'Chapter One' },
  { path: '/still-falling', label: 'Still Falling', kicker: 'Chapter Two' },
  { path: '/in-the-dark', label: 'In the Dark', kicker: 'Chapter Three' },
  { path: '/what-we-find-there', label: 'What We Find There', kicker: 'Chapter Four' },
  { path: '/becoming-human', label: 'Becoming Human', kicker: 'Chapter Five' },
]

export const DOORS = [
  { path: '/the-lineage', label: 'The Lineage' },
  { path: '/the-name', label: 'The Name' },
  { path: '/the-one-who-fell-first', label: 'The One Who Fell First' },
  { path: '/the-books', label: 'The Books' },
  { path: '/circles-and-ceremony', label: 'Circles and Ceremony' },
  { path: '/the-first-reading', label: 'The First Reading' },
  { path: '/find-a-fallen', label: 'Find a Fallen' },
]
