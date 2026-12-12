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
import DeviceShowcase from './components/DeviceShowcase'

// RWD 展示裡的 iframe 會用 ?embed=1 載入首頁，那時不再顯示展示列（不然會無限套娃）
const embedded = new URLSearchParams(window.location.search).has('embed')

// 整頁由各區塊元件組成，順序就是頁面由上到下的順序
export default function App() {
  return (
    <BoxProvider>
      <Header />
      <main>
        {!embedded && <DeviceShowcase />}
        <Hero first={embedded} />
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
      {!embedded && <BackToTop />}
    </BoxProvider>
  )
}
