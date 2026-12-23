import React from 'react'

const Home = () => {
    return (
        <section
            id='home'
            className='relative flex-1 min-h-screen flex items-end justify-center overflow-hidden px-4 sm:px-8 pb-44 sm:pb-28 lg:pb-20 pt-24 font-serif'
        >
            <h1
                className='relative z-10 text-center text-4xl sm:text-6xl md:text-7xl xl:text-8xl font-bold tracking-wide select-none drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]'
            >
                <span className='bg-gradient-to-r from-[#2ba9c7] via-[#8be7f7] to-[#5bc0d7] bg-clip-text text-transparent'>
                    Kishan
                </span>{' '}
                <span className='text-white'>
                    Koundinya
                </span>
            </h1>
        </section>
    )
}

export default Home
