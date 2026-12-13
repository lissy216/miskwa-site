import { preload } from 'react-dom'
import { storyMetadata, StoryRoute } from '@/lib/storyPage'

export const metadata = storyMetadata('/becoming-human')

export default function Page() {
  // The header artwork is a CSS background, which the browser finds late.
  // Asking for it up front lets the golden opening paint sooner on phones.
  preload('/images/all-healed.avif', { as: 'image', type: 'image/avif', fetchPriority: 'high' })
  return <StoryRoute slug="/becoming-human" />
}
