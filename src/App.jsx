import React from 'react'
import Navbar    from './components/Navbar'
import Hero      from './components/Hero'
import About     from './components/About'
import Skills    from './components/Skills'
import Projects  from './components/Projects'
import Startup   from './components/Startup'
import Education from './components/Education'
import Interests from './components/Interests'
import Contact   from './components/Contact'
import Footer    from './components/Footer'
import BackToTop from './components/BackToTop'
import './App.css'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Startup />
        <Education />
        <Interests />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
