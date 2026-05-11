import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const INTERESTS = [
  {
    icon: '📖',
    title: 'Published Poet',
    desc: (
      <>
        Author of three poetry books:{' '}
        <strong style={{ color: 'var(--accent2)' }}>"Heavy With Light"</strong>,{' '}
        <strong style={{ color: 'var(--accent2)' }}>"Where It Hurts to Feel"</strong>, and{' '}
        <strong style={{ color: 'var(--accent2)' }}>"Everything You Left Behind"</strong>.
        Available on{' '}
        <a href="https://pbcpoetry.netlify.app/" target="_blank" rel="noreferrer">
          PBCPoetry
        </a>
        .
      </>
    ),
  },
  {
    icon: '🎵',
    title: 'Music & Lyrics',
    desc: 'Writing song lyrics as a creative outlet. Music appreciation plays a big role in the creative process — complementing the lyric writing and poetry work.',
  },
  {
    icon: '🚴',
    title: 'Fitness & Leisure',
    desc: 'Cycling and skating for fitness and leisure. Staying active helps maintain mental clarity and creative energy for both technical work and writing.',
  },
]

export default function Interests() {
  const [ref, inView] = useInView(0.1)

  return (
    <section id="interests" className="section-wrap dark" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Interests & <span>Hobbies</span></h2>
          <p className="section-sub">Beyond the screen — what keeps me going.</p>
        </motion.div>

        <div className="interests-grid">
          {INTERESTS.map((item, i) => (
            <motion.div
              key={item.title}
              className="interest-card"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.1 + i * 0.12 }}
              whileHover={{ y: -6, scale: 1.02 }}
            >
              <motion.span
                className="interest-icon"
                animate={{ rotate: [0, 8, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
              >
                {item.icon}
              </motion.span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
