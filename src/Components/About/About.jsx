<<<<<<< HEAD
import React, { useState } from 'react'
import { TypeAnimation } from 'react-type-animation'
import Tilt from 'react-parallax-tilt'
import profileImage from '../../assets/profile-cutout.webp'
=======
import React from 'react'
import { TypeAnimation } from 'react-type-animation';
import Tilt from 'react-parallax-tilt';
import profileImage from '../../assets/Profileimg.jpeg'
>>>>>>> origin/main
import Reveal from '../Reveal/Reveal'
import { FaGithub, FaLinkedin, FaDownload } from 'react-icons/fa'

const About = () => {
<<<<<<< HEAD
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
=======
    return (
        <section
            id='about'
            className='relative scroll-mt-40 min-h-[92vh] flex items-center overflow-hidden px-6 sm:px-10 lg:px-20 pt-10 pb-20 font-serif'
        >
            {/* Decorative glow blobs */}
            <div className='pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-accent/20 blur-[120px]'></div>
            <div className='pointer-events-none absolute bottom-0 right-0 w-[28rem] h-[28rem] rounded-full bg-accent2/20 blur-[130px]'></div>

            <div className='relative w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center'>

                {/* Text content */}
                <Reveal className='order-2 lg:order-1 text-center lg:text-left'>
                    <p className='inline-block text-accent font-semibold tracking-[0.25em] uppercase text-sm mb-6 px-4 py-1.5 rounded-full bg-tag'>
                        Welcome to my portfolio
                    </p>
                    <h1 className='text-4xl sm:text-6xl lg:text-6xl xl:text-7xl font-bold text-primary mb-4 leading-tight'>
                        Hi, I am
                    </h1>
                    <h2 className='text-4xl sm:text-6xl lg:text-6xl xl:text-7xl font-bold mb-5 leading-tight bg-gradient-to-r from-accent to-accent2 bg-clip-text text-transparent'>
                        Kishan Koundinya
                    </h2>
                    <h3 className='text-xl sm:text-2xl lg:text-3xl font-semibold mb-6 text-accent leading-tight'>
                        <span className='text-primary'>I am a</span>
                        <TypeAnimation
                            sequence={[
                                ' Fullstack developer', 1000,
                                ' ML-Engineer', 1000,
                                ' Coder', 1000,
                            ]}
                            wrapper="span"
                            speed={200}
                            repeat={Infinity}
                        />
                    </h3>
                    <p className='text-base sm:text-lg text-secondary mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0'>
                        I'm a full-stack developer and ML engineer focused on building fast, scalable, and intelligent digital experiences. I enjoy creating seamless web applications, designing efficient backend systems, and developing machine-learning solutions that solve real problems with clarity and impact.
                    </p>
                    <div className='flex flex-wrap items-center justify-center lg:justify-start gap-4'>
                        <a href="https://drive.google.com/file/d/19xkLvLNvIAJcdIrJLivmyIhSAGxZlqUh/view?usp=drive_link"
                            target='_blank'
                            rel='noopener noreferrer'
                            className='inline-flex items-center gap-2 text-white py-3 px-8 rounded-full text-lg font-bold transition duration-300 transform hover:scale-105'
                            style={{
                                background: 'linear-gradient(90deg, #8245ec, #a855f7)',
                                boxShadow: '0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 40px #8245ec',
                            }}>
                            <FaDownload /> Download CV
                        </a>
                        <div className='flex items-center gap-3'>
                            <a href="https://github.com/Kishankoundinya"
                                target='_blank'
                                rel='noopener noreferrer'
                                className='p-3 rounded-full border border-line text-secondary hover:text-accent hover:border-accent transition-colors'
                            >
                                <FaGithub size={22} />
                            </a>
                            <a href="https://www.linkedin.com/in/kishan-koundinya?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                                target='_blank'
                                rel='noopener noreferrer'
                                className='p-3 rounded-full border border-line text-secondary hover:text-accent hover:border-accent transition-colors'
                            >
                                <FaLinkedin size={22} />
                            </a>
                        </div>
                    </div>
                </Reveal>

                {/* Profile image */}
                <Reveal direction='right' delay={150} className='order-1 lg:order-2 flex justify-center'>
                    <div className='relative flex items-center justify-center'>
                        <div className='absolute w-[clamp(12rem, 40vw, 24rem)] h-[clamp(12rem, 40vw, 24rem)] rounded-full bg-gradient-to-tr from-accent to-accent2 blur-3xl opacity-30'></div>
                        <Tilt className='relative w-52 h-52 sm:w-72 sm:h-72 lg:w-[20rem] lg:h-[20rem] xl:w-[24rem] xl:h-[24rem] border-4 border-accent rounded-full'
                            tiltMaxAngleX={20}
                            tiltMaxAngleY={20}
                            perspective={1000}
                            scale={1.05}
                            transitionSpeed={1000}
                            gyroscope={true}
                        >
                            <img src={profileImage} alt="Kishan koundinya"
                                className='w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgba(130,69,236,0.5)]' />
                        </Tilt>
                    </div>
                </Reveal>

>>>>>>> origin/main
            </div>
        </section>
    )
}

export default About
