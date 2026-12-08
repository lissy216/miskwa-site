import type { Metadata } from 'next'
import Story from '@/components/Story'
import { STORY_PAGES } from '@/content/storybook'
import { SITE_URL } from '@/lib/i18n'

// Shared metadata and page for every storybook route.
export function storyMetadata(slug: string): Metadata {
  const p = STORY_PAGES[slug]
  return {
    title: slug === '/' ? { absolute: 'Miskwa Kimiwan | Red Rain' } : p.title,
    description: p.description,
    alternates: { canonical: `${SITE_URL}${slug === '/' ? '' : slug}` },
    openGraph: { title: p.title, description: p.description },
  }
}

export function StoryRoute({ slug }: { slug: string }) {
  return <Story page={STORY_PAGES[slug]} />
}
