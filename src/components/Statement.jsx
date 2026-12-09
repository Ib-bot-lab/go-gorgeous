import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FEATURE_IMAGE, STATEMENT } from '../data'

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  const y = useTransform(progress, range, [8, 0])
  return (
    <motion.span className="w" style={{ opacity, y }}>
      {children}
    </motion.span>
  )
}

export function Statement() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = STATEMENT.split(' ')

  return (
    <section className="statement">
      <p className="eyebrow">( Our Promise )</p>
      <p className="statement__text" ref={ref}>
        {words.map((w, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {w}
          </Word>
        ))}
      </p>
    </section>
  )
}

export function Feature() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const frameScale = useTransform(scrollYProgress, [0, 0.62], [0.72, 1])
  const scale = useTransform(scrollYProgress, [0, 1], [1.3, 1])
  const titleY = useTransform(scrollYProgress, [0.4, 0.75], [60, 0])
  const titleOpacity = useTransform(scrollYProgress, [0.4, 0.75], [0, 1])

  return (
    <section className="feature" ref={ref}>
      <div className="feature__sticky">
        <motion.div className="feature__frame" style={{ scale: frameScale }}>
          <motion.img src={FEATURE_IMAGE} alt="Colourful Nigerian fabrics on display" style={{ scale }} />
          <motion.h3 className="feature__title" style={{ y: titleY, opacity: titleOpacity }}>
            Colours for every <em>celebration</em>
          </motion.h3>
          <motion.div className="feature__tags" style={{ opacity: titleOpacity }}>
            <span className="tag">Ankara</span>
            <span className="tag">Atampa</span>
            <span className="tag">Asoebi</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
