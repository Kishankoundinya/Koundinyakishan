import React, { useEffect, useState } from 'react'
<<<<<<< HEAD
import blinkGif from '../../assets/blink.gif'
=======
>>>>>>> origin/main

const Loader = ({ onComplete }) => {
    const [progress, setProgress] = useState(0);
    const [fading, setFading] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prev + 1;
            });
<<<<<<< HEAD
        }, 22);
=======
        }, 18);
>>>>>>> origin/main

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (progress === 100) {
<<<<<<< HEAD
            let fadeTimer;
            const doneTimer = setTimeout(() => {
                setFading(true);
                fadeTimer = setTimeout(onComplete, 500);
            }, 250);

            return () => {
                clearTimeout(doneTimer);
                if (fadeTimer) clearTimeout(fadeTimer);
            };
=======
            setTimeout(() => {
                setFading(true);
                setTimeout(onComplete, 600);
            }, 300);
>>>>>>> origin/main
        }
    }, [progress, onComplete]);

    return (
<<<<<<< HEAD
        <div
            className={`fixed inset-0 z-[999] flex flex-col items-center justify-center bg-black px-6 transition-opacity duration-500 ${
                fading ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
        >
            <img
                src={blinkGif}
                alt='Loading dragon'
                className='w-48 sm:w-56 md:w-64 h-auto object-contain select-none'
            />
            <div className='mt-6 w-56 sm:w-64 md:w-72 h-1.5 bg-white/10 rounded-full overflow-hidden'>
                <div
                    className='h-full bg-gradient-to-r from-[#1a6881] via-[#3bb6d0] to-[#9deeff] rounded-full transition-all duration-100'
                    style={{
                        width: `${progress}%`,
                        boxShadow: '0 0 12px rgba(91, 192, 215, 0.85)',
                    }}
                />
            </div>
            <p className='mt-3 text-xs sm:text-sm font-medium tracking-widest text-[#7be0f4] tabular-nums'>
                {progress}%
=======
        <div className={`fixed inset-0 z-[999] flex flex-col items-center justify-center bg-base transition-opacity duration-500 ${fading ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
            <div className='text-5xl md:text-7xl font-bold text-primary'>
                {progress}
                <span className='text-accent'>%</span>
            </div>
            <div className='mt-8 w-64 md:w-96 h-1.5 bg-white/10 rounded-full overflow-hidden'>
                <div
                    className='h-full bg-gradient-to-r from-accent to-accent2 rounded-full transition-all duration-150'
                    style={{ width: `${progress}%` }}
                />
            </div>
            <p className='mt-6 text-secondary tracking-[0.3em] uppercase text-xs md:text-sm'>
                Loading<span className='text-accent'>.</span>
>>>>>>> origin/main
            </p>
        </div>
    )
}

export default Loader
