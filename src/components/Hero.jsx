import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedinIn, FaEnvelope } from 'react-icons/fa'
import { FaFire, FaRocket } from 'react-icons/fa'

const ROLES = [
  'Startup Founder',
  'Frontend Developer',
  'Prompt Engineer',
  'Cybersecurity Learner',
  'Published Poet',
  'BCA Undergrad',
]

function useTyping(roles) {
  const [display, setDisplay]     = useState('')
  const [roleIdx, setRoleIdx]     = useState(0)
  const [charIdx, setCharIdx]     = useState(0)
  const [deleting, setDeleting]   = useState(false)

  useEffect(() => {
    const current = roles[roleIdx]
    let timeout

    if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800)
    } else if (deleting && charIdx === 0) {
      setDeleting(false)
      setRoleIdx(i => (i + 1) % roles.length)
      timeout = setTimeout(() => {}, 400)
    } else {
      const speed = deleting ? 55 : 95
      timeout = setTimeout(() => {
        setDisplay(current.substring(0, deleting ? charIdx - 1 : charIdx + 1))
        setCharIdx(c => deleting ? c - 1 : c + 1)
      }, speed)
    }

    return () => clearTimeout(timeout)
  }, [charIdx, deleting, roleIdx, roles])

  return display
}

export default function Hero() {
  const typed = useTyping(ROLES)

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } }
  }

  const itemVariants = {
    hidden:  { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  }

  return (
    <section id="home" className="hero">
      {/* animated blobs */}
      <div className="hero-blobs">
        <motion.div
          className="blob blob-1"
          animate={{ scale: [1, 1.15, 1], opacity: [0.18, 0.25, 0.18] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="blob blob-2"
          animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.14, 0.08] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        />
        <motion.div
          className="blob blob-3"
          animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.18, 0.1] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
      </div>

      {/* text content */}
      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p className="hero-greeting" variants={itemVariants}>
          👋 Hey there, I'm
        </motion.p>

        <motion.h1 className="hero-name" variants={itemVariants}>
          P Bharath Chowdary
        </motion.h1>

        <motion.p className="hero-roles" variants={itemVariants}>
          I'm a{' '}
          <span className="typed-text">{typed}</span>
          <span className="cursor">|</span>
        </motion.p>

        <motion.p className="hero-tagline" variants={itemVariants}>
          Founder &amp; CEO @ Zuvik &nbsp;|&nbsp; BCA Undergrad &nbsp;|&nbsp;
          Building AI-driven Solutions &nbsp;|&nbsp; Poet &nbsp;|&nbsp; Passion into Potential
        </motion.p>

        <motion.div className="hero-btns" variants={itemVariants}>
          <a href="#projects" className="btn-primary">View My Work</a>
          <a href="#contact"  className="btn-outline">Get In Touch</a>
        </motion.div>

        <motion.div className="hero-socials" variants={itemVariants}>
          {[
            { href: 'https://github.com/pbc198912161',          icon: <FaGithub />,     label: 'GitHub'   },
            { href: 'https://hostlink.site/6qPf6U',              icon: <FaLinkedinIn />, label: 'LinkedIn' },
            { href: 'mailto:bharathchowdary1826@gmail.com',      icon: <FaEnvelope />,   label: 'Email'    },
          ].map(s => (
            <motion.a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className="social-btn"
              title={s.label}
              whileHover={{ scale: 1.15, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              {s.icon}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

     {/* profile image */}
      <motion.div
        className="hero-image-wrap"
        initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
      >
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="profile-ring">
            <img
              src="/Assets/Formal_Blazer_Tie.png"
              alt="Profile"
              className="profile-image"
              loading="lazy"
            />
          </div>
        </motion.div>
        {/* floating badges */}
        <motion.div
          className="hero-badge hb1"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <FaFire style={{ color: '#ef4444', fontSize: '1.2rem' }} />
          <div>
            <strong>Startup Founder</strong>
            <span>Zuvik 🚀</span>
          </div>
        </motion.div>

        <motion.div
          className="hero-badge hb2"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.2, duration: 0.5 }}
        >
          <FaRocket style={{ color: '#a855f7', fontSize: '1.2rem' }} />
          <div>
            <strong>Published Poet</strong>
            <span>3 Books 📖</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
