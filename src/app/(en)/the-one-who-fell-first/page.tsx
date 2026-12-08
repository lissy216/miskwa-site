import { storyMetadata, StoryRoute } from '@/lib/storyPage'

export const metadata = storyMetadata('/the-one-who-fell-first')

export default function Page() {
  return <StoryRoute slug="/the-one-who-fell-first" />
}
