import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import {
  FaExclamationTriangle, FaLightbulb,
  FaQuoteLeft, FaQuoteRight, FaExternalLinkAlt
} from 'react-icons/fa'

const STATS = [
  { num: 'Gen',   label: 'Replaces Reels — Knowledge in 15s'      },
  { num: 'Syn',   label: 'Replaces Chat — Meaningful conversations' },
  { num: 'Zap',   label: 'Replaces Stories — Real updates'          },
  { num: '600M+', label: 'Smartphone users in India'                },
]

export default function Startup() {
  const [ref, inView] = useInView(0.08)

  return (
    <section id="startup" className="section-wrap dark" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">My <span>Startup</span></h2>
          <p className="section-sub">Something I'm building from scratch — with purpose.</p>
        </motion.div>

        <motion.div
          className="startup-card"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          {/* header */}
          <div className="startup-header">
            <div className="startup-logo-wrap">
              <span className="startup-logo-icon">📱</span>
              <div>
                <h3 className="startup-name">Zuvik</h3>
                <span className="startup-tagline-top">
                  Wake Up. Grow. Every Scroll Counts.
                </span>
              </div>
            </div>
            <motion.a
              href="https://zuvik.netlify.app/"
              target="_blank"
              rel="noreferrer"
              className="startup-visit-btn"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Visit Landing Page&nbsp;
              <FaExternalLinkAlt size={11} />
            </motion.a>
          </div>

          {/* body */}
          <div className="startup-body">

            {/* intro quote box */}
            <motion.div
              className="startup-intro-box"
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <span className="startup-quote-mark">"</span>
              <p>
                I'm building an app that is{' '}
                <strong>not purely educational</strong> and{' '}
                <strong>not purely social media</strong> — it contains both.
                Zuvik has three core products:{' '}
                <strong>Gen</strong> replaces Reels,{' '}
                <strong>Syn</strong> replaces Chat, and{' '}
                <strong>Zap</strong> replaces Stories.
                It feels like social media but works like a teacher.
              </p>
            </motion.div>

            {/* problem / solution */}
            <div className="startup-two-col">
              {[
                {
                  iconClass: 'problem-icon',
                  icon: <FaExclamationTriangle />,
                  title: 'The Problem',
                  text: (
                    <>
                      The average person in India spends{' '}
                      <strong>4.2 hours every day</strong> scrolling
                      through reels, shorts and feeds — and walks away with nothing real.
                      People feel guilty, try to stop, and keep coming back.
                      It's not a willpower problem. It's a design problem —
                      and nobody has solved it the right way yet.
                    </>
                  ),
                  delay: 0.35,
                },
                {
                  iconClass: 'solution-icon',
                  icon: <FaLightbulb />,
                  title: 'The Solution',
                  text: (
                    <>
                      <strong>Zuvik</strong> is the first social platform that makes
                      every swipe worth your time. Built for India, built for everyone.
                      The feed is AI-personalised — from students to senior citizens —
                      so every scroll leaves you smarter, calmer, or more inspired.{' '}
                      <em>The first social platform that makes every swipe worth your time.</em>
                    </>
                  ),
                  delay: 0.45,
                },
              ].map(col => (
                <motion.div
                  key={col.title}
                  className="startup-col"
                  initial={{ opacity: 0, y: 25 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: col.delay }}
                  whileHover={{ y: -3 }}
                >
                  <div className={`startup-col-icon ${col.iconClass}`}>
                    {col.icon}
                  </div>
                  <h4>{col.title}</h4>
                  <p>{col.text}</p>
                </motion.div>
              ))}
            </div>

            {/* stat pills */}
            <div className="startup-stats">
              {STATS.map((s, i) => (
                <motion.div
                  key={s.num}
                  className="startup-stat"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.5 + i * 0.08 }}
                  whileHover={{ scale: 1.05, y: -3 }}
                >
                  <span className="s-num">{s.num}</span>
                  <span className="s-label">{s.label}</span>
                </motion.div>
              ))}
            </div>

            {/* bottom bar */}
            <motion.div
              className="startup-bottom"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <p className="startup-final-quote">
                <FaQuoteLeft style={{ color: 'var(--accent2)', opacity: 0.5, marginRight: 6, fontSize: '0.8rem' }} />
                We kept the scroll. We changed what fills it.
                <FaQuoteRight style={{ color: 'var(--accent2)', opacity: 0.5, marginLeft: 6, fontSize: '0.8rem' }} />
              </p>
              <motion.a
                href="https://zuvik.netlify.app/"
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                See Zuvik
              </motion.a>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  )
}
