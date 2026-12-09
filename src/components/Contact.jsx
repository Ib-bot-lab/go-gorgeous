import { motion } from 'framer-motion'
import { BRAND, waLink } from '../data'
import { goTo } from './Nav'
import { rise } from './Services'

const ease = [0.22, 1, 0.36, 1]
const view = { once: true, amount: 0.4 }

const HEADING = [
  ['Let’s', false],
  ['dress', false],
  ['you', false],
  ['for', false],
  ['your', false],
  ['next', true],
  ['occasion.', true],
]

export default function Contact() {
  return (
    <footer className="contact" id="contact">
      <div className="contact__glow" />
      <span className="eyebrow">( Get in touch )</span>

      <motion.h2 initial="hidden" whileInView="show" viewport={view}>
        {HEADING.map(([w, em], i) => (
          <span className="mask" key={i} style={{ marginRight: '0.22em' }}>
            <motion.span style={{ display: 'inline-block' }} variants={rise} custom={i * 0.75}>
              {em ? <em>{w}</em> : w}
            </motion.span>
          </span>
        ))}
      </motion.h2>

      <motion.div
        className="contact__actions"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={view}
        transition={{ duration: 1, delay: 0.4, ease }}
      >
        <a className="pill pill--white" href={waLink()} target="_blank" rel="noreferrer">
          Chat on WhatsApp ↗
        </a>
        <a className="pill pill--line" href={`https://instagram.com/${BRAND.instagram}`} target="_blank" rel="noreferrer">
          Instagram ↗
        </a>
        <a className="pill pill--line" href={`tel:${BRAND.phone.replace(/\s/g, '')}`}>
          Call us
        </a>
      </motion.div>

      <div className="contact__grid">
        <div>
          <h4>WhatsApp</h4>
          <a href={waLink()} target="_blank" rel="noreferrer">
            {BRAND.phone}
          </a>
        </div>
        <div>
          <h4>Instagram</h4>
          <a href={`https://instagram.com/${BRAND.instagram}`} target="_blank" rel="noreferrer">
            @{BRAND.instagram}
          </a>
        </div>
        <div>
          <h4>Email</h4>
          <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
        </div>
        <div>
          <h4>Visit</h4>
          <p>{BRAND.location}</p>
        </div>
      </div>

      <motion.div
        className="contact__word"
        aria-hidden="true"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {BRAND.name.split('').map((l, i) => l === ' ' ? <span key={i} style={{ display: 'inline-block', width: '0.25em' }} /> : (
          <span className="mask" key={i}>
            <motion.span style={{ display: 'inline-block' }} variants={rise} custom={i}>
              {l}
            </motion.span>
          </span>
        ))}
      </motion.div>

      <div className="contact__bottom">
        <span>
          © {new Date().getFullYear()} {BRAND.fullName}. All rights reserved.
        </span>
        <button onClick={() => goTo('top')}>Back to top ↑</button>
      </div>
    </footer>
  )
}
