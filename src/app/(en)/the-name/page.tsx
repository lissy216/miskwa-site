import { storyMetadata, StoryRoute } from '@/lib/storyPage'

export const metadata = storyMetadata('/the-name')

export default function Page() {
  return <StoryRoute slug="/the-name" />
}
