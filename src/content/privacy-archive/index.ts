import V20260809, { covers as c20260809 } from './2026-08-09'
import V20260819, { covers as c20260819 } from './2026-08-19'
import V20260925, { covers as c20260925 } from './2026-09-25'
import V20261120, { covers as c20261120 } from './2026-11-20'
import V20261204, { covers as c20261204 } from './2026-12-04'

// Every earlier privacy policy, newest first. The current policy promises that
// earlier versions stay available, so whenever its effective date changes, add
// the outgoing text here first. `change` says what that version changed.

export const CURRENT_DATE = 'December 16, 2026'

export const PRIVACY_ARCHIVE = [
  {
    slug: '2026-12-04',
    date: 'December 4, 2026',
    replaced: CURRENT_DATE,
    change:
      'Added the Android app, Google Play purchases and Google backup. On December 8 the punctuation was tidied and the contact form replaced our email address. This is the text as it last stood.',
    covers: c20261204,
    Body: V20261204,
  },
  {
    slug: '2026-11-20',
    date: 'November 20, 2026',
    replaced: 'December 4, 2026',
    change: 'Added Ella Rae, the website chatbot, and named Vercel, Anthropic and Resend.',
    covers: c20261120,
    Body: V20261120,
  },
  {
    slug: '2026-09-25',
    date: 'September 25, 2026',
    replaced: 'November 20, 2026',
    change: 'The publisher became The 8th Fire, Inc.',
    covers: c20260925,
    Body: V20260925,
  },
  {
    slug: '2026-08-19',
    date: 'August 19, 2026',
    replaced: 'September 25, 2026',
    change: 'Described how purchases work and how they are verified.',
    covers: c20260819,
    Body: V20260819,
  },
  {
    slug: '2026-08-09',
    date: 'August 9, 2026',
    replaced: 'August 19, 2026',
    change: 'The first version.',
    covers: c20260809,
    Body: V20260809,
  },
]
