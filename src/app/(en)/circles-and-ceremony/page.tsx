import { storyMetadata, StoryRoute } from '@/lib/storyPage'

export const metadata = storyMetadata('/circles-and-ceremony')

export default function Page() {
  return <StoryRoute slug="/circles-and-ceremony" />
}
