import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import {
  FaGraduationCap, FaMapMarkerAlt,
  FaLightbulb, FaRocket
} from 'react-icons/fa'

const stats = [
  { num: '3',   label: 'Poetry Books'   },
  { num: '9+',  label: 'Projects Built' },
  { num: '2nd', label: 'Year BCA'       },
  { num: '1',   label: 'Startup Founded'},
]

const details = [
  { icon: <FaGraduationCap />, title: 'Education',  text: 'BCA — Akash Group of Institutions, Bengaluru'       },
  { icon: <FaMapMarkerAlt />,  title: 'Location',   text: 'Bengaluru, Karnataka, India'                        },
  { icon: <FaLightbulb />,     title: 'Focus Areas',text: 'AI, Cybersecurity, Full Stack, Startups'             },
  { icon: <FaRocket />,        title: 'Currently',  text: 'Founder & CEO at Zuvik — Building AI-driven solutions' },
]

const fadeUp = (delay = 0) => ({
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay, ease: 'easeOut' } }
})

export default function About() {
  const [ref, inView] = useInView(0.1)

  return (
    <section id="about" className="section-wrap" ref={ref}>
      <div className="container">
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp(0)}
        >
          <h2 className="section-title">About <span>Me</span></h2>
          <p className="section-sub">The story behind the code and the verses.</p>
        </motion.div>

        <div className="about-grid">
          {/* left — text */}
          <motion.div
            className="about-text"
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={fadeUp(0.15)}
          >
            <p>
              I'm <strong>Bharath Chowdary</strong>, a BCA student, a startup founder, and a writer
              who believes that technology is better when it has a soul.
            </p>
            <p>
              I've always lived between two worlds: the logic of computer science and the emotion of
              poetry. As the founder of <strong>Zuvik</strong>, I've realized that I don't have to
              choose between them. I use both every day. Whether I'm leading my team through a new
              challenge, developing a clean front-end experience, or writing a book about the things
              we often keep hidden, my goal is the same: to stay authentic and make a real impact.
            </p>
            <p>
              For me, it's not just about writing code or verses — it's about building things that
              people can actually <strong>feel and use</strong>.
            </p>

            <div className="about-stats">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  className="stat-box"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <span className="stat-num">{s.num}</span>
                  <span className="stat-label">{s.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* right — details */}
          <motion.div
            className="about-details"
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={fadeUp(0.25)}
          >
            {details.map((d, i) => (
              <motion.div
                key={d.title}
                className="detail-item"
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
                transition={{ delay: 0.35 + i * 0.1, duration: 0.5 }}
                whileHover={{ x: 4 }}
              >
                <span style={{ color: 'var(--accent2)', fontSize: '1.1rem', marginTop: 2 }}>
                  {d.icon}
                </span>
                <div>
                  <strong>{d.title}</strong>
                  <span>{d.text}</span>
                </div>
              </motion.div>
            ))}

            <motion.a
              href="#contact"
              className="btn-primary"
              style={{ marginTop: '1.5rem', display: 'inline-flex' }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Hire Me
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
