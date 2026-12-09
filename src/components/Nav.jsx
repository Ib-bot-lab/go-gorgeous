import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BRAND, waLink } from '../data'

export const LINKS = [
  ['Home', 'top'],
  ['What We Do', 'services'],
  ['Gallery', 'gallery'],
  ['About', 'about'],
  ['Contact', 'contact'],
]

export const goTo = (id) => {
  if (id === 'top') window.lenis?.scrollTo(0)
  else window.lenis?.scrollTo(`#${id}`, { offset: -60 })
}

export default function Nav({ ready }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (open) window.lenis?.stop()
    else window.lenis?.start()
  }, [open])

  const click = (id) => {
    setOpen(false)
    setTimeout(() => goTo(id), open ? 350 : 0)
  }

  return (
    <>
      <motion.header
        className={`nav ${scrolled && !open ? 'is-scrolled' : ''}`}
        initial={{ y: -90, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <button className="nav__logo" onClick={() => click('top')} aria-label="Back to top">
          <img src={BRAND.logo} alt={BRAND.fullName} />
        </button>

        <nav className="nav__links">
          {LINKS.map(([label, id]) => (
            <button key={id} onClick={() => click(id)}>
              {label}
            </button>
          ))}
        </nav>

        <a className="pill pill--solid nav__cta" href={waLink()} target="_blank" rel="noreferrer">
          Chat on WhatsApp ↗
        </a>

        <button
          className={`nav__burger ${open ? 'is-open' : ''}`}
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
        >
          <span />
          <span />
        </button>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="menu"
            initial={{ clipPath: 'circle(0% at 92% 4%)' }}
            animate={{ clipPath: 'circle(150% at 92% 4%)' }}
            exit={{ clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            {LINKS.map(([label, id], i) => (
              <span className="mask" key={id}>
                <motion.button
                  onClick={() => click(id)}
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  {label}
                </motion.button>
              </span>
            ))}
            <a className="pill pill--white" href={waLink()} target="_blank" rel="noreferrer">
              Chat on WhatsApp ↗
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
