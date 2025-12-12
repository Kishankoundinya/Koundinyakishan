import React from 'react'
import { TypeAnimation } from 'react-type-animation';
import Tilt from 'react-parallax-tilt';
import profileImage from '../../assets/Profileimg.jpeg'

const About = () => {
    return (
        <section
            id='about'
            className='scroll-mt-40 py-4 px-7vw md:px-[7vw] lg-px-[20vw] font-serif mt-10 md:mt-18 lg:mt-20 mb-20 '>
            <div className='flex flex-col-reverse md:flex-row justify-between items-center'>
                <div className='md:w-1/2 p-5 text-center md:text-left mt-8 md:mt-0'>
                    <h1 className='text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-2 leading-tight'
                    >Hi, I am</h1>
                    <h2 className='text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-2 leading-tight'>
                        Kishan Koundinya
                    </h2>
                    <h3 className='text-xl sm:text-2xl md:text-4xl font-semibold mb-4 text-[#8245ec] leading-tight '>
                        <span className='text-white'>
                            I am a
                        </span>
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
                    <p className='text-base sm:text-lg md:text-lg text-gray-400 mb-10 mt-8 leading-relaxed'>
                        I’m a full-stack developer and ML engineer focused on building fast, scalable, and intelligent digital experiences. I enjoy creating seamless web applications, designing efficient backend systems, and developing machine-learning solutions that solve real problems with clarity and impact.
                    </p>
                    <a href="https://drive.google.com/file/d/19xkLvLNvIAJcdIrJLivmyIhSAGxZlqUh/view?usp=drive_link"
                        target='_blank'
                        rel='noopener noreferrer'
                        className='inline-block text-white py-3 px-8 rounded-full mt-5 text-lg font-bold transition duration-300 transform hover:scale-105'
                        style={{
                            background: 'linear-gradient(90deg, #8245ec, #a855f7)',
                            boxShadow: '0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 40px #8245ec',
                        }}>Download CV</a>

                </div>
                <div className='p-5 md:w-1/2 flex justify-center md:justify-end'>
                    <Tilt className='w-48 h-48 sm:w-64 sm:h-64 md:w-[30rem] md:h-[30rem] border-4 border-purple-700 rounded-full'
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
            </div>

        </section>
    )
}

export default About