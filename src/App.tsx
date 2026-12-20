import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { ClientDock } from './components/ClientDock'
import { Cursor } from './components/Cursor'
import { Footer } from './components/Footer'
import { Intro } from './components/Intro'
import { Navbar } from './components/Navbar'
import { WorldStage } from './components/WorldStage'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion'
import { Home } from './pages/Home'
import { ProjectDetail } from './pages/ProjectDetail'

gsap.registerPlugin(ScrollTrigger)

function ScrollAnimations() {
  const reduced = usePrefersReducedMotion()
  const location = useLocation()

  useEffect(() => {
    if (reduced || location.pathname !== '/') return

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('section:not(#home)').forEach((section) => {
        const items = section.querySelectorAll('h2, article, li, .reveal-item')
        gsap.from(items, {
          opacity: 0,
          y: 46,
          duration: 0.85,
          stagger: 0.06,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            once: true,
          },
        })
      })
    })

    return () => ctx.revert()
  }, [location.pathname, reduced])

  return null
}

function Shell() {
  return (
    <>
      <Intro />
      <WorldStage />
      <Cursor />
      <Navbar />
      <ClientDock />
      <ScrollAnimations />
      <div className="relative z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/:slug" element={<ProjectDetail />} />
        </Routes>
        <Footer />
      </div>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  )
}
