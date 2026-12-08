import { storyMetadata, StoryRoute } from '@/lib/storyPage'

export const metadata = storyMetadata('/')

export default function Home() {
  return <StoryRoute slug="/" />
}
