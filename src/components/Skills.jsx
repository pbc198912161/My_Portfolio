import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import {
  FaBrain, FaShieldAlt, FaTools,
  FaCloud, FaPalette, FaPenNib, FaMagic
} from 'react-icons/fa'

const SKILLS = [
  {
    icon: <FaBrain />,
    title: 'AI & Prompt Engineering',
    items: [
      'Prompt Engineering',
      'Front End with Prompt Engineering',
      'Image Generation with Accuracy',
      'JSON Prompts',
      'Claude AI CLI',
      'Understanding LLMs',
      'Handling LLMs via Prompt Engineering',
      'Mastering AI Agents',
    ]
  },
  {
    icon: <FaShieldAlt />,
    title: 'Cybersecurity & Networking',
    items: [
      'Cybersecurity Fundamentals',
      'Networking Basics',
      'Ethical Hacking & Phases',
      'Ciphers & Hashing',
      'Sniffing & Spoofing',
      'TCP & UDP Deep Dive',
      'Firewalls & VPNs',
    ]
  },
  {
    icon: <FaTools />,
    title: 'Security Tools',
    items: [
      'Wireshark', 'Nmap', 'Hashcat',
      'John the Ripper', 'OpenVPN',
      'Snort', 'SET (Social Engineer Toolkit)',
    ]
  },
  {
    icon: <FaCloud />,
    title: 'Technical & Cloud',
    items: [
      'AWS Basics',
      'Basic Linux Commands',
      'Git & GitHub (Expert)',
      'Version Control & Branching',
      'CI/CD Basics',
    ]
  },
  {
    icon: <FaPalette />,
    title: 'Software & Design',
    items: [
      'Microsoft Office Suite',
      'Canva & Poster Making',
      'Presentation Skills',
      'Self-Directed Technical Upskilling',
    ]
  },
  {
    icon: <FaPenNib />,
    title: 'Creative & Professional',
    items: [
      'Creative Writing & Poetry',
      'Song Lyrics Writing',
      'Community Leadership',
      'Event Organization',
      'Public Speaking',
    ]
  },
  {
    icon: <FaMagic />,
    title: 'Vibe Coding',
    badge: 'Beginner',
    items: [
      'Building UIs with AI assistance',
      'Using basic AI tools (ChatGPT, Claude)',
      'Prompt-to-code workflows',
      'Deploying production-level projects',
      'Debugging AI-generated code',
      'Iterating fast with AI tools',
    ]
  },
]

export default function Skills() {
  const [ref, inView] = useInView(0.05)

  return (
    <section id="skills" className="section-wrap dark" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Skills & <span>Expertise</span></h2>
          <p className="section-sub">A broad and growing skillset across AI, security, development and creativity.</p>
        </motion.div>

        <div className="skills-grid">
          {SKILLS.map((s, i) => (
            <motion.div
              key={s.title}
              className="skill-card"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="skill-icon">{s.icon}</div>
              <h3>
                {s.title}
                {s.badge && <span className="beginner-badge">{s.badge}</span>}
              </h3>
              <ul>
                {s.items.map(item => (
                  <motion.li
                    key={item}
                    whileHover={{ x: 4 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
