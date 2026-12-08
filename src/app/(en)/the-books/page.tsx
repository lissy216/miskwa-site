import { storyMetadata, StoryRoute } from '@/lib/storyPage'

export const metadata = storyMetadata('/the-books')

export default function Page() {
  return <StoryRoute slug="/the-books" />
}
