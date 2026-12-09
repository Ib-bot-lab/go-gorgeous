import { motion, useScroll, useTransform } from 'framer-motion'
import { BRAND, HERO_IMAGES } from '../data'

const ease = [0.22, 1, 0.36, 1]
const speeds = [140, 60, 180, 90, 160, 70]

function HeroCard({ src, i, ready }) {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 900], [0, -speeds[i]])
  const imgY = useTransform(scrollY, [0, 900], ['0%', '-10%'])

  return (
    <motion.div className="hero__card" style={{ y }} data-cursor="View">
      <motion.div
        style={{ height: '100%' }}
        initial={{ y: '105%' }}
        animate={ready ? { y: '0%' } : {}}
        transition={{ duration: 1.3, delay: 0.15 + i * 0.09, ease }}
      >
        <motion.img
          src={src}
          alt="Go Gorgeous fabric and jewelry"
          style={{ y: imgY }}
          initial={{ scale: 1.35 }}
          animate={ready ? { scale: 1 } : {}}
          transition={{ duration: 1.8, delay: 0.15 + i * 0.09, ease }}
        />
      </motion.div>
    </motion.div>
  )
}

export default function Hero({ ready }) {
  const letters = BRAND.name.split('')

  return (
    <section className="hero" id="top">
      <div className="hero__row">
        {HERO_IMAGES.map((src, i) => (
          <HeroCard key={src} src={src} i={i} ready={ready} />
        ))}
      </div>

      <h1 className="hero__word" aria-label={BRAND.fullName}>
        {letters.map((l, i) => l === ' ' ? <span key={i} style={{ display: 'inline-block', width: '0.25em' }} /> : (
          <span className="mask" key={i}>
            <motion.span
              style={{ display: 'inline-block' }}
              initial={{ y: '110%', rotate: 8 }}
              animate={ready ? { y: '0%', rotate: 0 } : {}}
              transition={{ duration: 1.2, delay: 0.55 + i * 0.08, ease }}
            >
              {l}
            </motion.span>
          </span>
        ))}
      </h1>

      <motion.div
        className="hero__foot"
        initial={{ opacity: 0, y: 20 }}
        animate={ready ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, delay: 1.2, ease }}
      >
        <p>
          Premium <strong>Lace, Ankara &amp; Atampa</strong> fabrics and gold &amp; diamond jewelry, carefully
          selected for weddings, owambe and everyday elegance.
        </p>
        <span className="eyebrow">{BRAND.location}</span>
        <div className="scroll">
          <span className="scroll__dot" /> Scroll
        </div>
      </motion.div>
    </section>
  )
}
