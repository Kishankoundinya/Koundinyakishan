import React, { useEffect, useState } from 'react'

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
        }, 18);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (progress === 100) {
            setTimeout(() => {
                setFading(true);
                setTimeout(onComplete, 600);
            }, 300);
        }
    }, [progress, onComplete]);

    return (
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
            </p>
        </div>
    )
}

export default Loader
