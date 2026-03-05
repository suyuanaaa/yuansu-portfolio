import type { Metadata } from 'next'
import { siteCopy } from '@/src/content/site'
import type { Lang } from '@/src/content/site'
import Hero from '@/src/components/sections/Hero'
import MindGarden from '@/src/components/sections/MindGarden'
import SelectedWork from '@/src/components/sections/SelectedWork'
import Playground from '@/src/components/sections/Playground'
import Footer from '@/src/components/sections/Footer'

type Props = { searchParams: Promise<{ lang?: string }> }

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { lang } = await searchParams
  const activeLang: Lang = lang === 'cn' ? 'cn' : 'en'
  const { title, description } = siteCopy[activeLang].seo
  return { title, description }
}

export default async function Home({ searchParams }: Props) {
  const { lang } = await searchParams
  const activeLang: Lang = lang === 'cn' ? 'cn' : 'en'

  return (
    <main>
      <Hero lang={activeLang} />
      <MindGarden lang={activeLang} />
      <SelectedWork lang={activeLang} />
      <Playground lang={activeLang} />
      <Footer lang={activeLang} />
    </main>
  )
}
