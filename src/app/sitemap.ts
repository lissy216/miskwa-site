import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/i18n'
import { CHAPTERS, DOORS } from '@/content/storybook'

// The storybook in reading order, then the book and practical pages.
// English only until the translations return.
const BOOK_PAGES = ['/the-re-membering', '/forgiveness-as-freedom', '/the-signal', '/red-rain', '/book-of-questions']
const PRACTICAL = ['/bookstore', '/wholesale', '/privacy']

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const entry = (path: string, priority: number) => ({
    url: `${SITE_URL}${path === '/' ? '' : path}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority,
  })
  return [
    ...CHAPTERS.map((c) => entry(c.path, c.path === '/' ? 1.0 : 0.9)),
    ...DOORS.map((d) => entry(d.path, 0.8)),
    ...BOOK_PAGES.map((p) => entry(p, 0.8)),
    ...PRACTICAL.map((p) => entry(p, 0.4)),
  ]
}
