import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { FaEnvelope, FaPhone, FaLinkedinIn, FaGithub, FaPaperPlane } from 'react-icons/fa'

const CONTACT_ITEMS = [
  {
    icon: <FaEnvelope />,
    label: 'Email',
    text: 'bharathchowdary1826@gmail.com',
    href: 'mailto:bharathchowdary1826@gmail.com',
  },
  {
    icon: <FaPhone />,
    label: 'Phone',
    text: '+91 8431253489',
    href: 'tel:+918431253489',
  },
  {
    icon: <FaLinkedinIn />,
    label: 'LinkedIn',
    text: 'View Profile',
    href: 'https://hostlink.site/6qPf6U',
  },
  {
    icon: <FaGithub />,
    label: 'GitHub',
    text: 'pbc198912161',
    href: 'https://github.com/pbc198912161',
  },
]

export default function Contact() {
  const [ref, inView] = useInView(0.1)
  const [form, setForm]       = useState({ name: '', email: '', subject: '', message: '' })
  const [success, setSuccess] = useState(false)

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.id]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.name || !form.email || !form.subject || !form.message) {
      alert('Please fill in all fields.')
      return
    }
    setSuccess(true)
    setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSuccess(false), 5000)
  }

  return (
    <section id="contact" className="section-wrap" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Get In <span>Touch</span></h2>
          <p className="section-sub">Open to collaborations, opportunities and interesting conversations.</p>
        </motion.div>

        <div className="contact-grid">
          {/* left */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <h3>Let's Connect</h3>
            <p>Whether you want to discuss a project, collaboration, or just want to say hi — my inbox is always open.</p>

            {CONTACT_ITEMS.map((c, i) => (
              <motion.div
                key={c.label}
                className="contact-item"
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.25 + i * 0.1 }}
              >
                <div className="contact-icon">{c.icon}</div>
                <div>
                  <strong>{c.label}</strong>
                  <a
                    href={c.href}
                    target={c.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                  >
                    {c.text}
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* right — form */}
          <motion.div
            className="contact-form-wrap"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit}>
              {[
                { id: 'name',    label: 'Your Name',  type: 'text',  ph: 'John Doe'               },
                { id: 'email',   label: 'Your Email', type: 'email', ph: 'john@example.com'        },
                { id: 'subject', label: 'Subject',    type: 'text',  ph: 'Project Collaboration'   },
              ].map(f => (
                <div className="form-group" key={f.id}>
                  <label htmlFor={f.id}>{f.label}</label>
                  <input
                    type={f.type}
                    id={f.id}
                    placeholder={f.ph}
                    value={form[f.id]}
                    onChange={handleChange}
                    required
                  />
                </div>
              ))}

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Tell me about your project or idea..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <motion.button
                type="submit"
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                Send Message <FaPaperPlane style={{ marginLeft: 8 }} />
              </motion.button>

              <AnimatePresence>
                {success && (
                  <motion.p
                    className="form-success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    ✅ Thanks! I'll get back to you soon.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
