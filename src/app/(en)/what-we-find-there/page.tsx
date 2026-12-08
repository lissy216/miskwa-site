import { storyMetadata, StoryRoute } from '@/lib/storyPage'

export const metadata = storyMetadata('/what-we-find-there')

export default function Page() {
  return <StoryRoute slug="/what-we-find-there" />
}
