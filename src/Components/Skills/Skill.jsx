import React from 'react'
import { SkillsInfo } from '../../constants'
import Reveal from '../Reveal/Reveal'


const Skill = () => {
    
    return (
        <section id='skill'
            className=" py-24 px-[6vw] md:px-[4vw] lg:px-[10vw] font-sans bg-gradient-to-r from-panel to-panel2">
            <Reveal className='text-center mb-8'>
                <h2 className='text-3xl sm:text-4xl font-bold text-primary'>SKILLS</h2>
                <div className='w-24 h-1 bg-accent mx-auto mt-2'></div>
                <p className='text-secondary mt-4 text-lg font-semibold'></p>
            </Reveal>
            <div className='flex flex-wrap justify-center gap-2 lg:gap-5 py-5 '>
                {SkillsInfo.map((category, index) => (
                    <Reveal
                        key={category.title}
                        direction='up'
                        delay={index * 100}
                        className='w-full sm:w-[32%] mb-10'
                    >
                        <div className='bg-card backdrop-blur-md px-3 sm:px-3 py-8 sm:py-6 h-full rounded-2xl border border-line shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] hover:scale-105 transition-transform duration-300'>
                            <h3 className='text-2xl m:text-3xl font-semibold text-secondary mb-4 text-center'>
                                {category.title}
                            </h3>
                            <div className='grid grid-cols-2 sm:grid-cols-3  gap-3 w-full'>
                                {category.skills.map((skills) => (
                                    <div
                                        key={skills.name}
                                        className='flex flex-col items-center justify-center space-x-2 bg-transparent border-2 border-line rounded-2xl py-2 px-2 sm:py-2 sm:px-2 text-center'
                                    >
                                        <img src={skills.logo} alt={`${skills.name} logo`}
                                            className='w-6 h-6 sm:w-8 sm:h-8' />
                                        <span className='text-xs sm:text-sm text-secondary'>
                                            {skills.name}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </Reveal>
                ))}
            </div>
        </section>
    )
}

export default Skill
