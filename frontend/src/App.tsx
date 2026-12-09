import { About, Footer } from './components/About'
import BackToTop from './components/BackToTop'
import Bases from './components/Bases'
import BoxSection from './components/BoxSection'
import Feedback from './components/Feedback'
import Flavors from './components/Flavors'
import Header from './components/Header'
import Hero from './components/Hero'
import Match from './components/Match'
import PairingDemo from './components/PairingDemo'
import Plans from './components/Plans'
import WhyOatNote from './components/WhyOatNote'

// 整頁由各區塊元件組成，順序就是頁面由上到下的順序
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhyOatNote />
        <Match />
        <Bases />
        <Flavors />
        <PairingDemo />
        <Feedback />
        <BoxSection />
        <Plans />
        <About />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
