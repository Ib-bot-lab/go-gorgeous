import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Lenis from 'lenis'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './components/Hero'
import { Feature, Statement } from './components/Statement'
import Services, { Marquee } from './components/Services'
import Gallery from './components/Gallery'
import About from './components/About'
import Contact from './components/Contact'
import { waLink } from './data'

export default function App() {
  const [loading, setLoading] = useState(true)
  const done = useCallback(() => setLoading(false), [])

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.16, wheelMultiplier: 1.1, smoothWheel: true })
    window.lenis = lenis
    let id
    const raf = (t) => {
      lenis.raf(t)
      id = requestAnimationFrame(raf)
    }
    id = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(id)
      lenis.destroy()
      window.lenis = undefined
    }
  }, [])

  useEffect(() => {
    document.body.classList.toggle('is-loading', loading)
    if (loading) {
      window.scrollTo(0, 0)
      window.lenis?.stop()
    } else window.lenis?.start()
  }, [loading])

  return (
    <>
      <AnimatePresence>{loading && <Preloader key="loader" onDone={done} />}</AnimatePresence>
      <Cursor />
      <Nav ready={!loading} />

      <main>
        <Hero ready={!loading} />
        <Statement />
        <Feature />
        <Services />
        <Marquee />
        <Gallery />
        <About />
      </main>
      <Contact />

      <motion.a
        className="wa-float"
        href={waLink()}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        initial={{ scale: 0 }}
        animate={!loading ? { scale: 1 } : {}}
        transition={{ delay: 1.6, type: 'spring', stiffness: 260, damping: 18 }}
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5z" />
          <path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01" />
        </svg>
      </motion.a>
    </>
  )
}
