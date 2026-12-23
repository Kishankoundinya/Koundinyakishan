<<<<<<< HEAD
import React, { useEffect, useState } from 'react'
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar'
import Contact from './Components/Contact/Contact'
import Home from './Components/Home/Home'
=======
import React, { useState } from 'react'
import Navbar from './Components/Navbar/Navbar'
import Contact from './Components/Contact/Contact'
>>>>>>> origin/main
import About from './Components/About/About'
import Education from './Components/Education/Education'
import Skill from './Components/Skills/Skill'
import Work from './Components/Work/Work'
import Loader from './Components/Loader/Loader'
import Chatbot from './Components/Chatbot/Chatbot'
<<<<<<< HEAD
import EyeBackground from './Components/EyeBackground/EyeBackground'
import sectionBg from './assets/bg-dragon.webp'

const SECTION_BG_ROUTES = new Set(['/about', '/skills', '/projects', '/education', '/contact']);

const App = () => {
  const [loading, setLoading] = useState(true);
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const showSectionBg = SECTION_BG_ROUTES.has(pathname);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className='relative min-h-screen bg-page text-primary transition-colors duration-300 flex flex-col'>
      {isHome && <EyeBackground />}
      {showSectionBg && (
        <div
          aria-hidden='true'
          className='pointer-events-none fixed inset-0 z-0 flex items-center justify-center lg:justify-end overflow-hidden p-4 lg:pt-20 lg:pr-6'
        >
          <div
            className='section-bg-dragon h-[82vh] lg:h-[88vh] w-[92vw] lg:w-[58vw] bg-gradient-to-b from-[#7be0f4] via-[#3bb6d0] to-[#17556a] opacity-[0.34] drop-shadow-[0_0_24px_rgba(91,192,215,0.32)]'
            style={{
              WebkitMaskImage: `url("${sectionBg}")`,
              maskImage: `url("${sectionBg}")`,
              WebkitMaskSize: 'contain',
              maskSize: 'contain',
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
            }}
          />
        </div>
      )}
      {loading && <Loader onComplete={() => setLoading(false)} />}
      <Navbar />
      <main className='relative z-10 flex-1 flex flex-col'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/skills' element={<Skill />} />
          <Route path='/projects' element={<Work />} />
          <Route path='/education' element={<Education />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='*' element={<Navigate to='/' replace />} />
        </Routes>
      </main>
      <Chatbot />
=======


const App = () => {
  const [loading, setLoading] = useState(true);

  return (
    <div className='min-h-screen bg-base text-primary transition-colors duration-300' >
      {loading && <Loader onComplete={() => setLoading(false)} />}
     <div className='relative pt-20'>
      <Navbar/>
      <About/>
      <Skill/>
      <Work/>
      <Education/>
      <Contact/>
      <Chatbot/>
     </div>
>>>>>>> origin/main
    </div>
  )
}

export default App
