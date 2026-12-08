import { storyMetadata, StoryRoute } from '@/lib/storyPage'

export const metadata = storyMetadata('/the-fall')

export default function Page() {
  return <StoryRoute slug="/the-fall" />
}
