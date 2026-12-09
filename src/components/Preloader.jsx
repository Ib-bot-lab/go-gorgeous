import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { BRAND } from '../data'

const ease = [0.76, 0, 0.24, 1]

const root = { exit: { transition: { staggerChildren: 0 } } }
const panelL = { exit: { x: '-100%', transition: { duration: 1.1, ease } } }
const panelR = { exit: { x: '100%', transition: { duration: 1.1, ease } } }
const fade = { exit: { opacity: 0, transition: { duration: 0.35 } } }

export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let raf
    let start
    let timer
    const duration = 2100
    const tick = (t) => {
      if (!start) start = t
      const p = Math.min((t - start) / duration, 1)
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else timer = setTimeout(onDone, 380)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
    }
  }, [onDone])

  return (
    <motion.div className="loader" variants={root} exit="exit">
      <motion.div className="loader__panel loader__panel--l" variants={panelL} />
      <motion.div className="loader__panel loader__panel--r" variants={panelR} />

      <motion.div
        className="loader__line"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.3, ease }}
        variants={fade}
      />

      <motion.div className="loader__center" variants={fade}>
        <motion.img
          className="loader__logo"
          src={BRAND.logo}
          alt={BRAND.fullName}
          initial={{ clipPath: 'inset(0 50% 0 50%)', opacity: 0 }}
          animate={{ clipPath: 'inset(0 0% 0 0%)', opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.7, ease }}
        />
      </motion.div>

      <motion.div
        className="loader__word"
        variants={fade}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        Lace · Ankara · Atampa · Jewelry
      </motion.div>
      <motion.div className="loader__count" variants={fade}>
        {count}
      </motion.div>
    </motion.div>
  )
}
