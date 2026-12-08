import { storyMetadata, StoryRoute } from '@/lib/storyPage'

export const metadata = storyMetadata('/the-first-reading')

export default function Page() {
  return <StoryRoute slug="/the-first-reading" />
}
