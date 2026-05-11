import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const TIMELINE = [
  {
    tag: '🎓 Education',
    tagClass: 'education-tag',
    title: 'Bachelor of Computer Applications (BCA)',
    place: 'Akash Group of Institutions, Bengaluru',
    date: '2024 — Expected 2027',
    desc: 'Studying core Computer Science subjects including Data Structures, DBMS, Networking, Web Development and more. Active participant in tech clubs and events.',
  },
  {
    tag: '💼 Role',
    tagClass: 'role-tag',
    title: 'Student Coordinator — Anveshak Tech Club',
    place: 'Akash Group of Institutions',
    date: 'Current',
    desc: 'Coordinating technical events, workshops and seminars. Managing logistics, team collaboration and ensuring smooth execution of all tech activities on campus.',
  },
  {
    tag: '📚 Role',
    tagClass: 'role-tag',
    title: 'Member & Treasurer — English Literature Club (ECLIF)',
    place: 'Akash Group of Institutions',
    date: 'Current',
    desc: 'Serving as Treasurer of ECLIF. Organizing literature events, managing club finances, coordinating intra-college competitions and encouraging creative writing.',
  },
  {
    tag: '🏅 Achievement',
    tagClass: 'achievement-tag',
    title: 'Intra-College Ideathon — Problem Solver',
    place: 'Akash Group of Institutions',
    date: '2024',
    desc: 'Participated in the intra-college ideathon and solved the problem statement of a College Attendance Tracker. Designed and presented a functional solution addressing real attendance management challenges faced by students and faculty.',
  },
  {
    tag: '🤝 Volunteer',
    tagClass: 'volunteer-tag',
    title: 'Technical & Literature Event Organizer',
    place: 'Intra-College Events',
    date: '2024 — Present',
    desc: 'Participated in organizing multiple technical and literature intra-college events. Managed technical setups, coordinated participants, and ensured seamless event execution.',
  },
  {
    tag: '💻 Internship',
    tagClass: 'internship-tag',
    title: 'Frontend Web Development Intern — ✅ Completed',
    place: 'CODTECH IT Solutions Pvt. Ltd.',
    date: 'April 2026 — May 2026',
    desc: 'Successfully completed a 4-week frontend internship building real-world projects: Interactive Quiz App, Real-Time Chat App, Personal Portfolio Website and E-Learning Platform UI.',
  },
]

export default function Education() {
  const [ref, inView] = useInView(0.05)

  return (
    <section id="education" className="section-wrap" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Education & <span>Experience</span></h2>
          <p className="section-sub">My journey — academic, professional and beyond.</p>
        </motion.div>

        <div className="timeline">
          {TIMELINE.map((item, i) => (
            <motion.div
              key={item.title}
              className="timeline-item"
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.1 + i * 0.1 }}
            >
              <div className="timeline-dot" />
              <motion.div
                className="timeline-card"
                whileHover={{ x: 6 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <span className={`timeline-tag ${item.tagClass}`}>{item.tag}</span>
                <h3>{item.title}</h3>
                <p className="timeline-place">{item.place}</p>
                <p className="timeline-date">{item.date}</p>
                <p>{item.desc}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
