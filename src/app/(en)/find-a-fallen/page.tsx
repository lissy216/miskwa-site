import { storyMetadata, StoryRoute } from '@/lib/storyPage'

export const metadata = storyMetadata('/find-a-fallen')

export default function Page() {
  return <StoryRoute slug="/find-a-fallen" />
}
