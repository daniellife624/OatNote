import { About, Footer } from './components/About'
import BackToTop from './components/BackToTop'
import Bases from './components/Bases'
import Engine from './components/Engine'
import Feedback from './components/Feedback'
import Flavors from './components/Flavors'
import Header from './components/Header'
import Hero from './components/Hero'
import Launch from './components/Launch'
import Notebook from './components/Notebook'
import Packaging from './components/Packaging'
import Personas from './components/Personas'
import Plans from './components/Plans'
import StickerMarquee from './components/StickerMarquee'
import WhyOatNote from './components/WhyOatNote'
import BoxProvider from './BoxProvider'

// 整頁由各區塊元件組成，順序就是頁面由上到下的順序
export default function App() {
  return (
    <BoxProvider>
      <Header />
      <main>
        <Hero />
        <StickerMarquee />
        <WhyOatNote />
        <Personas />
        <Bases />
        <Flavors />
        <Notebook />
        <Engine />
        <Feedback />
        <Packaging />
        <Plans />
        <Launch />
        <About />
      </main>
      <Footer />
      <BackToTop />
    </BoxProvider>
  )
}
