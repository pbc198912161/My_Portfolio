import React from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedinIn, FaEnvelope } from 'react-icons/fa'

const SOCIALS = [
  { href: 'https://github.com/pbc198912161',           icon: <FaGithub />,     label: 'GitHub'   },
  { href: 'https://hostlink.site/6qPf6U',               icon: <FaLinkedinIn />, label: 'LinkedIn' },
  { href: 'mailto:bharathchowdary1826@gmail.com',       icon: <FaEnvelope />,   label: 'Email'    },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          © 2026 <strong>P Bharath Chowdary</strong>. Designed &amp; Built by me.
        </motion.p>

        <div className="footer-socials">
          {SOCIALS.map((s, i) => (
            <motion.a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              title={s.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.2, color: 'var(--accent2)' }}
            >
              {s.icon}
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  )
}
