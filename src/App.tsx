import Nav from './components/Nav'
import Hero from './components/Hero'
import Proof from './components/Proof'
import Services from './components/Services'
import Partnership from './components/Partnership'
import Process from './components/Process'
import ClientPlatform from './components/ClientPlatform'
import Industries from './components/Industries'
import WhyUs from './components/WhyUs'
import TechStack from './components/TechStack'
import Blueprint from './components/Blueprint'
import Showcase from './components/Showcase'
import Faq from './components/Faq'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Marquee from './components/Marquee'
import { useReveal } from './hooks/useReveal'

export default function App() {
  useReveal()
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <Proof />
        <Services />
        <Partnership />
        <Process />
        <ClientPlatform />
        <Industries />
        <WhyUs />
        <TechStack />
        <Blueprint />
        <Showcase />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
