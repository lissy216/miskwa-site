import { storyMetadata, StoryRoute } from '@/lib/storyPage'

export const metadata = storyMetadata('/becoming-human')

export default function Page() {
  return <StoryRoute slug="/becoming-human" />
}
