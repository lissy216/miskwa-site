import { storyMetadata, StoryRoute } from '@/lib/storyPage'

export const metadata = storyMetadata('/still-falling')

export default function Page() {
  return <StoryRoute slug="/still-falling" />
}
