import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Contact from './Components/Contact/Contact'
import About from './Components/About/About'
import Education from './Components/Education/Education'
import Skill from './Components/Skills/Skill'
import Work from './Components/Work/Work'


const App = () => {
  return (
    <div className='bg-[#050414] ' >      
     <div className='relative pt-20'>
      <Navbar/>
      <About/>
      <Skill/>
      <Work/>
      <Education/>
      <Contact/>
     </div>
    </div>
  )
}

export default App