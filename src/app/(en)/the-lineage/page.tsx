import { storyMetadata, StoryRoute } from '@/lib/storyPage'

export const metadata = storyMetadata('/the-lineage')

export default function Page() {
  return <StoryRoute slug="/the-lineage" />
}
