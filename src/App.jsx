import { useEffect } from 'react'
import { ScrollTrigger, IMAGES, img } from './lib'
import Header from './components/Header'
import VerticalScrollProgress from './components/VerticalScrollProgress'
import HeroSection from './sections/HeroSection'
import HeritageSection, { FlonaSection } from './sections/HeritageSection'
import TransformationSection from './sections/TransformationSection'
import ChapterBreak from './components/ChapterBreak'
import ArmasBrancasSection from './sections/ArmasBrancasSection'
import MultiusoSection from './sections/MultiusoSection'
import ClosingSection from './sections/ClosingSection'

export default function App() {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)

    // Após o carregamento, pré-carrega as demais imagens (evita "piscar" nas cenas sticky)
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1200))
    const onLoad = () => idle(() => IMAGES.forEach((n) => { new Image().src = img(n) }))
    if (document.readyState === 'complete') onLoad()
    else window.addEventListener('load', onLoad)

    return () => {
      window.removeEventListener('load', refresh)
      window.removeEventListener('load', onLoad)
    }
  }, [])

  return (
    <>
      <Header />
      <VerticalScrollProgress />
      <main>
        <HeroSection />
        <FlonaSection />
        <ChapterBreak id="casa-da-guarda" n="01" name="Casa da Guarda" tagline="História, território e patrimônio" dir="up" />
        <HeritageSection />
        <TransformationSection />
        <ChapterBreak id="armas-brancas" n="02" name="Casa de Armas Brancas" tagline="Cultura, arte e novas experiências" dir="left" />
        <ArmasBrancasSection />
        <ChapterBreak id="espaco-multiuso" n="03" name="Espaço Multiuso" tagline="Natureza, meio ambiente e sustentabilidade" dir="right" />
        <MultiusoSection />
        <ClosingSection />
      </main>
    </>
  )
}
