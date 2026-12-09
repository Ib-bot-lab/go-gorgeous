import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { GALLERY } from '../data'

export default function Gallery() {
  const section = useRef(null)
  const track = useRef(null)
  const [distance, setDistance] = useState(0)

  useLayoutEffect(() => {
    const measure = () => {
      if (track.current) setDistance(Math.max(track.current.scrollWidth - window.innerWidth, 0))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])
  const progress = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section
      className="gallery"
      id="gallery"
      ref={section}
      style={{ height: `calc(100vh + ${distance}px)` }}
    >
      <div className="gallery__sticky">
        <div className="gallery__head">
          <h2>
            The <em style={{ color: 'var(--purple-500)' }}>Gallery</em>
          </h2>
          <div style={{ width: 'min(260px, 40vw)' }}>
            <div className="gallery__count">({String(GALLERY.length).padStart(2, '0')}) looks</div>
            <div style={{ height: 2, background: 'var(--purple-100)', marginTop: 12, borderRadius: 2 }}>
              <motion.div
                style={{ width: progress, height: '100%', background: 'var(--purple-700)', borderRadius: 2 }}
              />
            </div>
          </div>
        </div>

        <motion.div className="gallery__track" ref={track} style={{ x }}>
          {GALLERY.map((g, i) => (
            <div className="gallery__item" key={g.img} data-cursor="View">
              <div className="gallery__img">
                <img src={g.img} alt={g.label} loading="lazy" />
              </div>
              <div className="gallery__label">
                <span>{g.label}</span>
                <span>{String(i + 1).padStart(2, '0')}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
