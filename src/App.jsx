import React, { useState } from 'react'
import Navbar from './Components/Navbar/Navbar'
import Contact from './Components/Contact/Contact'
import About from './Components/About/About'
import Education from './Components/Education/Education'
import Skill from './Components/Skills/Skill'
import Work from './Components/Work/Work'
import Loader from './Components/Loader/Loader'
import Chatbot from './Components/Chatbot/Chatbot'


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
    </div>
  )
}

export default App
