import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { About } from '../sections/About'
import { ClientCta } from '../sections/ClientCta'
import { Contact } from '../sections/Contact'
import { Education } from '../sections/Education'
import { Experience } from '../sections/Experience'
import { FreelanceDelivery } from '../sections/FreelanceDelivery'
import { Hero } from '../sections/Hero'
import { Process } from '../sections/Process'
import { Projects } from '../sections/Projects'
import { Services } from '../sections/Services'
import { Skills } from '../sections/Skills'
import { scrollToId } from '../lib/scroll'

export function Home() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '')
      window.setTimeout(() => scrollToId(id), 50)
    }
  }, [location.hash])

  return (
    <main>
      <Hero />
      <FreelanceDelivery />
      <About />
      <Education />
      <Skills />
      <Experience />
      <Projects />
      <Services />
      <Process />
      <ClientCta />
      <Contact />
    </main>
  )
}
