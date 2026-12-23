import React, { useState } from 'react'
import { TypeAnimation } from 'react-type-animation'
import Tilt from 'react-parallax-tilt'
import profileImage from '../../assets/profile-cutout.webp'
import Reveal from '../Reveal/Reveal'
import { FaGithub, FaLinkedin, FaDownload } from 'react-icons/fa'

const About = () => {
    const [showPhoto, setShowPhoto] = useState(false);

    return (
        <section
            id='about'
            onMouseEnter={() => setShowPhoto(true)}
            onMouseLeave={() => setShowPhoto(false)}
            className='flex-1 min-h-screen flex flex-col justify-center pt-24 pb-28 md:pb-12 px-5 sm:px-8 md:px-10 lg:px-16 font-serif overflow-x-clip'
        >
            <div className='w-full max-w-6xl mx-auto'>
                <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center'>
                    <Reveal className='relative z-10 order-2 lg:order-1 text-center lg:text-left'>
                        <h3 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 leading-tight'>
                            <span className='text-primary'>Hi, I am </span>
                            <span className='bg-gradient-to-r from-[#2ba9c7] via-[#8be7f7] to-[#5bc0d7] bg-clip-text text-transparent'>
                                Kishan
                            </span>{' '}
                            <span className='text-primary'>Koundinya</span>
                        </h3>
                        <h4 className='text-xl sm:text-2xl lg:text-3xl font-semibold mb-6 text-accent leading-tight'>
                            <span className='text-primary'>I am a</span>
                            <TypeAnimation
                                sequence={[
                                    ' Fullstack developer', 1000,
                                    ' ML-Engineer', 1000,
                                    ' Coder', 1000,
                                ]}
                                wrapper='span'
                                speed={200}
                                repeat={Infinity}
                            />
                        </h4>
                        <p className='text-base sm:text-lg text-secondary mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0'>
                            I'm a full-stack developer and ML engineer focused on building fast, scalable, and intelligent digital experiences. I enjoy creating seamless web applications, designing efficient backend systems, and developing machine-learning solutions that solve real problems with clarity and impact.
                        </p>
                        <div className='flex flex-wrap items-center justify-center lg:justify-start gap-4'>
                            <a
                                href='https://drive.google.com/file/d/19yNtfXegr05dscJNxHY-Jog4gv90LKN3/view?usp=drive_link'
                                target='_blank'
                                rel='noopener noreferrer'
                                className='inline-flex items-center gap-2 bg-gradient-to-r from-accent to-accent2 text-white py-3 px-8 rounded-full text-lg font-bold shadow-[0_0_24px_rgba(59,182,208,0.45)] transition duration-300 transform hover:scale-105'
                            >
                                <FaDownload /> Download CV
                            </a>
                            <div className='flex items-center gap-3'>
                                <a
                                    href='https://github.com/Kishankoundinya'
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    aria-label='GitHub'
                                    className='p-3 rounded-full glass-card border text-secondary hover:text-accent hover:border-accent transition-colors'
                                >
                                    <FaGithub size={22} />
                                </a>
                                <a
                                    href='https://www.linkedin.com/in/kishan-koundinya?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app'
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    aria-label='LinkedIn'
                                    className='p-3 rounded-full glass-card border text-secondary hover:text-accent hover:border-accent transition-colors'
                                >
                                    <FaLinkedin size={22} />
                                </a>
                            </div>
                        </div>
                    </Reveal>

                    {/* Desktop/tablet: profile photo appears only when hovering anywhere in About.
                        Mobile (< 768px): always visible. */}
                    <Reveal direction='right' delay={150} className='order-1 lg:order-2 flex justify-center'>
                        <div
                            className={`transition-all duration-700 ease-out will-change-transform max-md:!opacity-100 max-md:!scale-100 max-md:!blur-none ${
                                showPhoto
                                    ? 'opacity-100 scale-100 blur-0'
                                    : 'opacity-0 scale-90 blur-sm pointer-events-none'
                            }`}
                        >
                            <Tilt
                                className='relative w-72 h-72 sm:w-[22rem] sm:h-[22rem] lg:w-[27rem] lg:h-[27rem] rounded-full border-4 border-accent p-1 glass-card shadow-[0_0_42px_rgba(59,182,208,0.48)] overflow-hidden'
                                tiltMaxAngleX={18}
                                tiltMaxAngleY={18}
                                perspective={1000}
                                scale={1.04}
                                transitionSpeed={1000}
                                gyroscope={true}
                            >
                                <img
                                    src={profileImage}
                                    alt='Kishan Koundinya'
                                    className='w-full h-full rounded-full object-cover object-center scale-105 -translate-x-3 sm:-translate-x-4'
                                />
                            </Tilt>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    )
}

export default About
