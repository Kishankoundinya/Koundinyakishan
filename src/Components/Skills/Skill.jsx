import React from 'react'
import { SkillsInfo } from '../../constants'
import Reveal from '../Reveal/Reveal'


<<<<<<< HEAD
const OpenCVLogo = ({ className }) => (
    <svg viewBox='0 0 64 64' className={className} aria-hidden='true'>
        <path
            d='M 25.10 27.33 A 11.2 11.2 0 1 1 38.90 27.33 L 34.71 21.97 A 4.4 4.4 0 1 0 29.29 21.97 Z'
            fill='#FF3B30'
        />
        <path
            d='M 29.09 44.06 A 11.2 11.2 0 1 1 22.20 32.12 L 19.65 38.42 A 4.4 4.4 0 1 0 22.36 43.11 Z'
            fill='#34C759'
        />
        <path
            d='M 52.90 33.67 A 11.2 11.2 0 1 1 39.10 33.67 L 43.29 39.03 A 4.4 4.4 0 1 0 48.71 39.03 Z'
            fill='#007AFF'
        />
    </svg>
);

=======
>>>>>>> origin/main
const Skill = () => {
    
    return (
        <section id='skill'
<<<<<<< HEAD
            className="flex-1 min-h-screen flex flex-col justify-center pt-28 pb-28 md:pb-16 px-5 sm:px-8 md:px-10 lg:px-16 font-sans section-band">
            {/* Shared SVG gradient for Gemini's original brand logo */}
            <svg width='0' height='0' className='absolute pointer-events-none' aria-hidden='true'>
                <defs>
                    <linearGradient id='gemini-brand-grad' x1='0%' y1='0%' x2='100%' y2='100%'>
                        <stop offset='0%' stopColor='#4285F4' />
                        <stop offset='50%' stopColor='#9B72CB' />
                        <stop offset='100%' stopColor='#D96570' />
                    </linearGradient>
                </defs>
            </svg>
=======
            className=" py-24 px-[6vw] md:px-[4vw] lg:px-[10vw] font-sans bg-gradient-to-r from-panel to-panel2">
>>>>>>> origin/main
            <Reveal className='text-center mb-8'>
                <h2 className='text-3xl sm:text-4xl font-bold text-primary'>SKILLS</h2>
                <div className='w-24 h-1 bg-accent mx-auto mt-2'></div>
                <p className='text-secondary mt-4 text-lg font-semibold'></p>
            </Reveal>
<<<<<<< HEAD
            <div className='w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-5'>
=======
            <div className='flex flex-wrap justify-center gap-2 lg:gap-5 py-5 '>
>>>>>>> origin/main
                {SkillsInfo.map((category, index) => (
                    <Reveal
                        key={category.title}
                        direction='up'
                        delay={index * 100}
<<<<<<< HEAD
                        className='h-full'
                    >
                        <div className='glass-card px-5 py-7 h-full rounded-2xl border shadow-[0_0_20px_1px_rgba(29,158,196,0.22)] hover:border-accent hover:scale-[1.03] transition-all duration-300'>
=======
                        className='w-full sm:w-[32%] mb-10'
                    >
                        <div className='bg-card backdrop-blur-md px-3 sm:px-3 py-8 sm:py-6 h-full rounded-2xl border border-line shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] hover:scale-105 transition-transform duration-300'>
>>>>>>> origin/main
                            <h3 className='text-2xl m:text-3xl font-semibold text-secondary mb-4 text-center'>
                                {category.title}
                            </h3>
                            <div className='grid grid-cols-2 sm:grid-cols-3  gap-3 w-full'>
<<<<<<< HEAD
                                {category.skills.map((skills) => {
                                    const Icon = skills.icon;
                                    return (
                                        <div
                                            key={skills.name}
                                            className='flex flex-col items-center justify-center gap-1.5 bg-transparent border-2 border-line rounded-2xl py-2 px-2 sm:py-2 sm:px-2 text-center'
                                        >
                                            {skills.customLogo === 'opencv' ? (
                                                <OpenCVLogo className='w-6 h-6 sm:w-8 sm:h-8' />
                                            ) : Icon ? (
                                                <Icon
                                                    className='w-6 h-6 sm:w-8 sm:h-8'
                                                    style={
                                                        skills.gradient === 'gemini'
                                                            ? { fill: 'url(#gemini-brand-grad)' }
                                                            : { color: skills.color }
                                                    }
                                                    aria-hidden='true'
                                                />
                                            ) : (
                                                <img src={skills.logo} alt={`${skills.name} logo`}
                                                    className='w-6 h-6 sm:w-8 sm:h-8' />
                                            )}
                                            <span className='text-xs sm:text-sm text-secondary'>
                                                {skills.name}
                                            </span>
                                        </div>
                                    );
                                })}
=======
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
>>>>>>> origin/main
                            </div>
                        </div>
                    </Reveal>
                ))}
            </div>
        </section>
    )
}

export default Skill
