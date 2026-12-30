import { JellyGlass, type JellyItem } from '@/components/ui/jelly-glass'
import { ShaderBackground } from '@/components/ui/mesh-drift-shader'
import './home.css'

const galleryItems: JellyItem[] = [
  {
    src: '/images/jelly-glass/live-artist.png',
    alt: 'Singer performing beneath blue and amber stage lights.',
    label: 'Live Session',
  },
  {
    src: '/images/jelly-glass/vinyl-night.png',
    alt: 'Vinyl record spinning on a turntable in a warmly lit room.',
    label: 'Vinyl at Midnight',
  },
  {
    src: '/images/jelly-glass/studio-session.png',
    alt: 'Hands adjusting faders on a recording studio mixing console.',
    label: 'Studio Hours',
  },
  {
    src: '/images/jelly-glass/guitar-rehearsal.png',
    alt: 'Guitarist rehearsing in a dim studio under a warm spotlight.',
    label: 'Rehearsal',
  },
  {
    src: '/images/jelly-glass/crowd-encore.png',
    alt: 'Concert audience reaching toward a stage glowing magenta and gold.',
    label: 'Encore',
  },
  {
    src: '/images/jelly-glass/headphones-desk.png',
    alt: 'Studio headphones and a cassette on a sunlit wooden desk.',
    label: 'Late Listening',
  },
]

export default function HomePage() {
  return (
    <main className="roast-app">
      <ShaderBackground className="roast-background" />
      <JellyGlass items={galleryItems} rows={3} className="roast-gallery" />
    </main>
  )
}
