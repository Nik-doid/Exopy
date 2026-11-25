import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import './styles/global.css'
import { initMotion } from './motion'
import { Nav } from './components/Nav'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Services } from './sections/Services'
import { Products } from './sections/Products'
import { Projects } from './sections/Projects'
import { Process } from './sections/Process'
import { Why } from './sections/Why'
import { Tech } from './sections/Tech'
import { Testimonials } from './sections/Testimonials'
import { Faq } from './sections/Faq'
import { Contact } from './sections/Contact'
import { Footer } from './sections/Footer'

initMotion()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Products />
        <Projects />
        <Process />
        <Why />
        <Tech />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  </StrictMode>,
)
