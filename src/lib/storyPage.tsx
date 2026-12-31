import type { Metadata } from 'next'
import Story from '@/components/Story'
import { STORY_PAGES } from '@/content/storybook'
import { SITE_URL } from '@/lib/i18n'
import { SHARE } from '@/lib/share'

// Shared metadata and page for every storybook route.
export function storyMetadata(slug: string): Metadata {
  const p = STORY_PAGES[slug]
  // The home picture already says “You Fell”, so its caption gives the name.
  const title = slug === '/' ? 'Miskwa Kimiwan / Red Rain' : p.title
  return {
    title: slug === '/' ? { absolute: 'Miskwa Kimiwan | Red Rain' } : p.title,
    description: p.description,
    alternates: { canonical: `${SITE_URL}${slug === '/' ? '' : slug}` },
    openGraph: {
      type: 'website',
      url: `${SITE_URL}${slug === '/' ? '' : slug}`,
      siteName: 'Miskwa Kimiwan',
      title,
      description: p.description,
      images: [SHARE.site],
    },
    twitter: { card: 'summary_large_image', title, description: p.description, images: [SHARE.site] },
  }
}

export function StoryRoute({ slug }: { slug: string }) {
  return <Story page={STORY_PAGES[slug]} />
}
