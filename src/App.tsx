import { useEffect, useRef } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Intro from './components/Intro'
import Services from './components/Services'
import Partnership from './components/Partnership'
import Blueprint from './components/Blueprint'
import ClientPlatform from './components/ClientPlatform'
import Process from './components/Process'
import TechEcosystem from './components/TechEcosystem'
import Industries from './components/Industries'
import Solutions from './components/Solutions'
import Showcase from './components/Showcase'
import WhyUgnexa from './components/WhyUgnexa'
import Tracks from './components/Tracks'
import Founders from './components/Founders'
import MissionVision from './components/MissionVision'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  const progressRef = useRef<HTMLSpanElement>(null)

  // Thin gradient scroll-progress bar along the top edge.
  useEffect(() => {
    let raf = 0
    const update = () => {
      const doc = document.documentElement
      const max = doc.scrollHeight - doc.clientHeight
      const pct = max > 0 ? (window.scrollY / max) * 100 : 0
      if (progressRef.current) progressRef.current.style.width = `${pct}%`
      raf = 0
    }
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [])

  // Reveal section headers as they enter the viewport. The class gate keeps
  // everything visible if JS fails; reduced-motion disables it in CSS.
  useEffect(() => {
    document.body.classList.add('reveal-ready')
    const heads = document.querySelectorAll('.section-head, .reveal-item')
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            obs.unobserve(e.target)
          }
        })
      },
      { threshold: 0.25 },
    )
    heads.forEach((h) => obs.observe(h))
    return () => obs.disconnect()
  }, [])

  return (
    <>
      <div className="progress" aria-hidden="true"><span ref={progressRef} /></div>
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Intro />
        <Services />
        <Partnership />
        <Blueprint />
        <ClientPlatform />
        <Process />
        <TechEcosystem />
        <Industries />
        <Solutions />
        <Showcase />
        <WhyUgnexa />
        <Tracks />
        <Founders />
        <MissionVision />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
