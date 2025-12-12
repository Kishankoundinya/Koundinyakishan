import React from 'react'
import { SkillsInfo } from '../../constants'


const Skill = () => {
    
    return (
        <section id='skill'
            className=" py-24 px-[6vw] md:px-[4vw] lg:px-[10vw] font-sans bg-gradient-to-r from-[#0a0824] to-[#242036]">
            <div className='text-center mb-8'>
                <h2 className='text-3xl sm:text-4xl font-bold text-white'>SKILLS</h2>
                <div className='w-24 h-1 bg-[#8245ec] mx-auto mt-2'></div>
                <p className='text-gray-400 mt-4 text-lg font-semibold'></p>
            </div>
            <div className='flex flex-wrap justify-center gap-2 lg:gap-5 py-5 '>
                {SkillsInfo.map((category) => (
                    <div
                        key={category.title}
                        className=' bg-gray-900 backdrop-blur-md px-3 sm:px-3 py-8 sm:py-6 mb-10 w-full sm:w-[32%] rounded-2xl border border-white shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] hover:scale-105'
                    >
                        <h3 className='text-2xl m:text-3xl font-semibold text-gray-400 mb-4 text-center'>
                            {category.title}
                        </h3>
                        <div className='grid grid-cols-2 sm:grid-cols-3  gap-3 w-full'>
                            {category.skills.map((skills) => (
                                <div
                                    key={skills.name}
                                    className='flex flex-col items-center justify-center space-x-2 bg-transparent border-2 border-gray-700 rounded-2xl py-2 px-2 sm:py-2 sm:px-2 text-center'
                                >
                                    <img src={skills.logo} alt={`${skills.name} logo`}
                                        className='w-6 h-6 sm:w-8 sm:h-8' />
                                    <span className='text-xs sm:text-sm text-gray-300'>
                                        {skills.name}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Skill