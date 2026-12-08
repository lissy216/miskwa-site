import { storyMetadata, StoryRoute } from '@/lib/storyPage'

export const metadata = storyMetadata('/in-the-dark')

export default function Page() {
  return <StoryRoute slug="/in-the-dark" />
}
