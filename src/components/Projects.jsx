import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { FaGithub } from 'react-icons/fa'

const PROJECTS = [
  {
    tag: 'HTML · CSS · JS',
    title: 'Interactive Quiz Application',
    desc: 'A dynamic quiz app with timer, instant feedback, scoring, and category-based questions. Built with vanilla JavaScript — no frameworks.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    href: 'https://github.com/pbc198912161/Interactive_Quiz_Application.git',
  },
  {
    tag: 'React · WebSockets',
    title: 'Real-Time Chat Application',
    desc: 'A live chat app built with React and WebSockets. Features real-time messaging, join/leave system, message history and connection status.',
    tech: ['React.js', 'WebSockets', 'Vite'],
    href: 'https://github.com/pbc198912161/Real-Time_Chat_Application.git',
  },
  {
    tag: 'HTML · CSS · JS',
    title: 'Personal Portfolio Website',
    desc: 'This portfolio itself — a responsive, dynamic personal site with smooth scroll, typing animations, and dark theme. Deployed on Netlify.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    href: 'https://github.com/pbc198912161/My_Portfolio.git',
  },
  {
    tag: 'JS · API',
    title: 'Weather Dashboard',
    desc: 'A live weather app that fetches real-time weather data using OpenWeatherMap API. Shows temperature, humidity, wind speed and 5-day forecast.',
    tech: ['JavaScript', 'REST API', 'CSS3'],
    href: 'https://github.com/pbc198912161/Weather_Dashboard.git',
  },
  {
    tag: 'HTML · CSS · JS',
    title: 'Advanced To-Do List',
    desc: 'A feature-rich task manager with priorities, due dates, categories, local storage persistence and drag-to-reorder functionality.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    href: 'https://github.com/pbc198912161/To-Do_List.git',
  },
  {
    tag: 'HTML · CSS · JS',
    title: 'E-Commerce Product Catalogue',
    desc: 'A fully styled product catalogue with search, filter by category, add-to-cart, and a clean responsive grid layout.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    href: 'https://github.com/pbc198912161/E-commerce_Product_Catalog.git',
  },
  {
    tag: 'HTML · CSS · JS',
    title: 'E-Learning Platform UI',
    desc: 'A multi-page e-learning interface with course listings, progress tracking, video embedding, and a clean student dashboard layout.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    href: 'https://github.com/pbc198912161/E-Learning_Platform_UI.git',
  },
  {
    tag: 'JavaScript · SPA',
    title: 'Modern JavaScript SPA',
    desc: 'A single-page application built with modern vanilla JavaScript. Features client-side routing, dynamic component rendering, and state management — no frameworks used.',
    tech: ['JavaScript', 'ES6+', 'CSS3'],
    href: 'https://github.com/pbc198912161/Modern_JavaScript_SPA.git',
  },
  {
    tag: 'CSS · Animations',
    title: 'Advanced CSS Themes & Animations',
    desc: 'A showcase of advanced CSS techniques — custom themes, keyframe animations, transitions, glassmorphism, and micro-interactions built purely in CSS.',
    tech: ['CSS3', 'Animations', 'HTML5'],
    href: 'https://github.com/pbc198912161/Advanced_CSS_Themes-Animations.git',
  },
]

export default function Projects() {
  const [ref, inView] = useInView(0.05)

  return (
    <section id="projects" className="section-wrap" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">My <span>Projects</span></h2>
          <p className="section-sub">Things I've built — from simple apps to full platforms.</p>
        </motion.div>

        <div className="projects-grid">
          {PROJECTS.map((p, i) => (
            <motion.div
              key={p.title}
              className="project-card"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.07 }}
              whileHover={{ y: -6 }}
            >
              <div className="project-top">
                <span className="project-tag">{p.tag}</span>
                <motion.a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="project-github"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                >
                  <FaGithub />
                </motion.a>
              </div>

              <h3>{p.title}</h3>
              <p>{p.desc}</p>

              <div className="project-tech">
                {p.tech.map(t => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
