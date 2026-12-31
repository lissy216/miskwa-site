import Story from '@/components/Story'
import { HomeBooks, HomeOpening } from '@/components/HomeOpening'
import { STORY_PAGES } from '@/content/storybook'
import { storyMetadata } from '@/lib/storyPage'

export const metadata = storyMetadata('/')

export default function Home() {
  return <Story page={STORY_PAGES['/']} opening={<HomeOpening />} skip={3} beforeLast={<HomeBooks />} />
}
