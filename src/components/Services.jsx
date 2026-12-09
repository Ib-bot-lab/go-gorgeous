import { useRef } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { BRAND, MARQUEE, SERVICES, waLink } from '../data'

const ease = [0.22, 1, 0.36, 1]
const view = { once: true, amount: 0.35 }

export const rise = {
  hidden: { y: '105%' },
  show: (i = 0) => ({ y: '0%', transition: { duration: 1.1, delay: i * 0.08, ease } }),
}

// small round "detail" photo that floats over each card
const DETAILS = [
  'https://images.unsplash.com/photo-1634225234360-7c921a9d2400?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1784123476742-de48239d2fb0?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?auto=format&fit=crop&w=400&q=80',
]

const content = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
}
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
}
const pop = {
  hidden: { opacity: 0, scale: 0.4, rotate: -8 },
  show: { opacity: 1, scale: 1, rotate: 0, transition: { type: 'spring', stiffness: 260, damping: 16 } },
}
const bigNo = {
  hidden: { opacity: 0, x: 120 },
  show: { opacity: 1, x: 0, transition: { duration: 1.4, ease } },
}

function TiltMedia({ s, i }) {
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 150, damping: 15 })
  const sry = useSpring(ry, { stiffness: 150, damping: 15 })
  const gx = useMotionValue(50)
  const gy = useMotionValue(50)
  const glare = useTransform([gx, gy], ([x, y]) => `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.35), transparent 55%)`)

  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * 14)
    rx.set((0.5 - py) * 14)
    gx.set(px * 100)
    gy.set(py * 100)
  }
  const leave = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <div className="card__media-wrap" onMouseMove={move} onMouseLeave={leave}>
      <motion.div className="card__media" data-cursor="View" style={{ rotateX: srx, rotateY: sry }}>
        <motion.div
          className="card__clip"
          variants={{
            hidden: { clipPath: 'inset(50% 50% 50% 50% round 28px)' },
            show: { clipPath: 'inset(0% 0% 0% 0% round 28px)', transition: { duration: 1.3, ease } },
          }}
        >
          <motion.img
            src={s.img}
            alt={s.title}
            loading="lazy"
            variants={{
              hidden: { scale: 1.6, rotate: 4 },
              show: { scale: 1, rotate: 0, transition: { duration: 1.8, ease } },
            }}
          />
          <motion.div className="card__glare" style={{ background: glare }} />
          <span className="card__shine" />
        </motion.div>
      </motion.div>

      <motion.div
        className="card__detail"
        variants={{
          hidden: { opacity: 0, scale: 0, rotate: -90 },
          show: { opacity: 1, scale: 1, rotate: 0, transition: { delay: 0.7, type: 'spring', stiffness: 140, damping: 14 } },
        }}
      >
        <div className="card__float">
          <svg className="card__ring" viewBox="0 0 200 200">
            <defs>
              <path id={`ring-${i}`} d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
            </defs>
            <text fontSize="15" fontWeight="700" letterSpacing="4.2" fontFamily="Manrope, sans-serif">
              <textPath href={`#ring-${i}`}>{`${BRAND.name.toUpperCase()} ✦ ${s.title.toUpperCase()} ✦ `}</textPath>
            </text>
          </svg>
          <img src={DETAILS[i % DETAILS.length]} alt="" loading="lazy" />
        </div>
      </motion.div>
    </div>
  )
}

function Card({ s, i, total, progress }) {

  const targetScale = 1 - (total - i - 1) * 0.06
  const scale = useTransform(progress, [i / total, 1], [1, targetScale])
  const dim = useTransform(progress, [i / total, 1], [0, (total - i - 1) * 0.18])

  return (
    <div className="card-wrap">
      <motion.article
        className={`card card--${i % 3}`}
        style={{ scale, top: `calc(-4vh + ${i * 26}px)` }}
        initial="hidden"
        whileInView="show"
        viewport={view}
      >
        <motion.div className="card__dim" style={{ opacity: dim }} />

        <motion.span className="card__bigno" variants={bigNo} aria-hidden="true">
          {s.no}
        </motion.span>

        <motion.div className="card__body" variants={content}>
          <motion.span className="card__no" variants={fadeUp}>
            ({s.no}) — What we do
          </motion.span>

          <h3 className="card__title">
            {s.title.split(' ').map((w, wi) => (
              <span className="mask" key={wi} style={{ marginRight: '0.2em' }}>
                <motion.span style={{ display: 'inline-block' }} variants={rise} custom={wi + 2}>
                  {w}
                </motion.span>
              </span>
            ))}
          </h3>

          <motion.span
            className="card__line"
            variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.2, ease } } }}
          />

          <motion.p className="card__text" variants={fadeUp}>
            {s.text}
          </motion.p>

          <motion.div className="card__tags" variants={content}>
            {s.tags.map((t) => (
              <motion.span className="tag" key={t} variants={pop} whileHover={{ y: -4, scale: 1.06 }}>
                {t}
              </motion.span>
            ))}
          </motion.div>

          <motion.a
            variants={fadeUp}
            className="card__btn"
            href={waLink(`Hello! I would like to know more about your ${s.title}.`)}
            target="_blank"
            rel="noreferrer"
            whileHover="hover"
          >
            <span>Ask about {s.title}</span>
            <motion.span className="card__btn-icon" variants={{ hover: { rotate: 45, scale: 1.1 } }}>
              ↗
            </motion.span>
          </motion.a>
        </motion.div>

        <div className="card__right">
          <TiltMedia s={s} i={i} />
        </div>
      </motion.article>
    </div>
  )
}

export default function Services() {
  const stack = useRef(null)
  const { scrollYProgress } = useScroll({ target: stack, offset: ['start start', 'end end'] })

  return (
    <section className="services" id="services">
      <motion.div className="section-head" initial="hidden" whileInView="show" viewport={view}>
        <h2>
          {['What', 'we', 'do'].map((w, i) => (
            <span className="mask" key={w} style={{ marginRight: '0.2em' }}>
              <motion.span style={{ display: 'inline-block' }} variants={rise} custom={i}>
                {i === 1 ? <em>{w}</em> : w}
              </motion.span>
            </span>
          ))}
        </h2>
        <motion.p variants={fadeUp}>
          Three things, done beautifully: fine lace, vibrant Ankara and Atampa prints, and gold &amp;
          diamond jewelry to match.
        </motion.p>
      </motion.div>

      <div className="stack" ref={stack}>
        {SERVICES.map((s, i) => (
          <Card key={s.no} s={s} i={i} total={SERVICES.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  )
}

export function Marquee() {
  const items = [...MARQUEE, ...MARQUEE]
  return (
    <div className="marquee" aria-hidden="true">
      <motion.div
        className="marquee__track"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
      >
        {items.map((m, i) => (
          <span className="marquee__item" key={i}>
            {m} <span className="marquee__star">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}
