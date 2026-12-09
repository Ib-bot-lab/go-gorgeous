import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useScroll, useTransform } from 'framer-motion'
import { ABOUT_IMAGE, BRAND, STATS } from '../data'

const ease = [0.22, 1, 0.36, 1]

function Counter({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    const c = animate(0, value, { duration: 2, ease, onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, value])

  return (
    <div className="stat__value" ref={ref}>
      {n.toLocaleString()}
      {suffix}
    </div>
  )
}

function Badge() {
  const text = `QUALITY FABRICS · TRUSTED SINCE ${BRAND.since} · `
  return (
    <motion.svg
      className="about__badge"
      viewBox="0 0 120 120"
      animate={{ rotate: 360 }}
      transition={{ duration: 18, ease: 'linear', repeat: Infinity }}
    >
      <circle cx="60" cy="60" r="60" fill="#5b2a86" />
      <defs>
        <path id="badge-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
      </defs>
      <text fill="#fff" fontSize="10.4" fontWeight="600" letterSpacing="2.2" fontFamily="Manrope, sans-serif">
        <textPath href="#badge-circle">{text}</textPath>
      </text>
      <text x="60" y="68" textAnchor="middle" fill="#c9a8f0" fontSize="24">
        ✦
      </text>
    </motion.svg>
  )
}

export default function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-12%', '0%'])

  return (
    <section className="about" id="about" ref={ref}>
      <motion.div
        className="about__media"
        initial={{ opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.4, ease }}
      >
        <motion.img src={ABOUT_IMAGE} alt="Colourful Nigerian fabrics" style={{ y: imgY }} loading="lazy" />
        <Badge />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.2, ease }}
      >
        <span className="eyebrow">( About Us )</span>
        <h2>
          Dressing Nigeria in <em>style</em> since {BRAND.since}
        </h2>
        <p>
          {BRAND.fullName} began with a simple love for beautiful fabric. Today we bring you carefully
          selected lace, Ankara and Atampa, plus jewelry that completes every look.
        </p>
        <p>
          Planning a wedding or family event? We handle <strong>Asoebi orders</strong> for groups of
          any size, with matching colours, fast delivery and personal attention from start to finish.
        </p>

        <div className="stats">
          {STATS.map((s) => (
            <div key={s.label}>
              <Counter value={s.value} suffix={s.suffix} />
              <div className="stat__label">{s.label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
